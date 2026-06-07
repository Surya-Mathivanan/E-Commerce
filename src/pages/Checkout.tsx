import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useCart } from "@/hooks/useCart";
import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import * as db from "@/services/supabase";
import { processPayment } from "@/services/payment";
import { createOrder, createOrderItems, clearCart } from "@/services/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { ShieldCheck, Loader2, Minus, Plus, X } from "lucide-react";
import type { ShippingDetails } from "@/types";
import { useQueryClient } from "@tanstack/react-query";

const formatter = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" });

export default function Checkout() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const { user } = useAuth();
  const { items: cartItems, isLoading: cartLoading, updateQty, removeFromCart } = useCart();
  const queryClient = useQueryClient();

  const { data: profile } = useQuery({
    queryKey: ["profile", user?.id],
    queryFn: () => db.getProfile(user!.id),
    enabled: !!user,
  });

  const [isProcessing, setIsProcessing] = useState(false);
  const [shipping, setShipping] = useState<ShippingDetails>({
    name: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  useEffect(() => {
    if (profile) {
      setShipping((prev) => ({
        ...prev,
        name: profile.name ?? "",
        phone: profile.phone ?? "",
        address: profile.address ?? "",
        city: profile.city ?? "",
        state: profile.state ?? "",
        pincode: profile.pincode ?? "",
      }));
    }
  }, [profile]);

  if (cartLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh] gap-3">
        <Loader2 className="w-6 h-6 animate-spin text-[#D4AF37]" />
        <span className="text-muted-foreground uppercase tracking-widest text-sm">Initializing Secure Checkout...</span>
      </div>
    );
  }

  if (!cartItems || cartItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-24 flex flex-col items-center text-center">
        <h1 className="text-3xl font-serif mb-4">Your Cart is Empty</h1>
        <p className="text-muted-foreground mb-8">Please add items to your cart before proceeding to checkout.</p>
        <Button onClick={() => setLocation("/cart")} className="bg-[#D4AF37] text-black hover:bg-[#F5E27A] uppercase tracking-widest">
          Return to Cart
        </Button>
      </div>
    );
  }

  const totalAmount = cartItems.reduce(
    (acc, item) => acc + (item.product.discount_price ?? item.product.price) * item.quantity,
    0
  );

  const handleShippingChange = (field: keyof ShippingDetails, value: string) => {
    setShipping((prev) => ({ ...prev, [field]: value }));
  };

  const handleUpdateQuantity = async (cartItemId: string, quantity: number) => {
    if (quantity < 1) return;
    await updateQty({ cartItemId, quantity });
  };

  const handleRemove = async (cartItemId: string) => {
    await removeFromCart(cartItemId);
  };

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate shipping
    for (const [key, val] of Object.entries(shipping)) {
      if (!val) {
        toast({ title: "Missing Information", description: `Please fill in ${key}.`, variant: "destructive" });
        return;
      }
    }

    setIsProcessing(true);

    // Save profile address implicitly so it remembers for next time
    try {
      if (user) {
        await db.upsertProfile({
          id: user.id,
          name: shipping.name,
          phone: shipping.phone,
          address: shipping.address,
          city: shipping.city,
          state: shipping.state,
          pincode: shipping.pincode,
        });
        queryClient.invalidateQueries({ queryKey: ["profile", user.id] });
      }
    } catch (err) {
      console.error("Failed to update profile", err);
    }

    processPayment({
      amount: Math.round(totalAmount * 100), // paise
      name: shipping.name,
      email: user?.email ?? "",
      phone: shipping.phone,
      onSuccess: async (paymentId) => {
        try {
          // Create order in Supabase
          const orderId = await createOrder({
            user_id: user!.id,
            total_amount: totalAmount,
            payment_id: paymentId,
            payment_status: "paid",
            order_status: "placed",
            shipping_name: shipping.name,
            shipping_phone: shipping.phone,
            shipping_address: shipping.address,
            shipping_city: shipping.city,
            shipping_state: shipping.state,
            shipping_pincode: shipping.pincode,
          });

          // Create order items
          await createOrderItems(
            orderId,
            cartItems.map((item) => ({
              product_id: item.product_id,
              quantity: item.quantity,
              price: item.product.discount_price ?? item.product.price,
            }))
          );

          // Clear cart
          await clearCart(user!.id);
          queryClient.invalidateQueries({ queryKey: ["cart", user?.id] });
          queryClient.invalidateQueries({ queryKey: ["orders", user?.id] });

          toast({
            title: "Order Placed Successfully! 🎉",
            description: "Your exclusive pieces are being prepared.",
          });
          setLocation("/orders");
        } catch (err) {
          console.error("Order creation failed:", err);
          toast({
            title: "Order Processing Error",
            description: "Payment received but order creation failed. Please contact support.",
            variant: "destructive",
          });
        } finally {
          setIsProcessing(false);
        }
      },
      onFailure: () => {
        setIsProcessing(false);
        toast({ title: "Payment Cancelled", description: "Your payment was not completed.", variant: "destructive" });
      },
    });
  };

  const fields: { id: keyof ShippingDetails; label: string; colSpan?: boolean }[] = [
    { id: "name", label: "Full Name", colSpan: true },
    { id: "phone", label: "Phone Number", colSpan: true },
    { id: "address", label: "Address", colSpan: true },
    { id: "city", label: "City" },
    { id: "state", label: "State" },
    { id: "pincode", label: "PIN Code" },
  ];

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <div className="flex items-center justify-center gap-3 mb-12">
        <ShieldCheck className="w-6 h-6 text-[#D4AF37]" />
        <h1 className="text-3xl font-serif uppercase tracking-widest text-center">Secure Checkout</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Shipping Form */}
        <form onSubmit={handleCheckout} className="space-y-8">
          <div>
            <h2 className="text-xl font-serif mb-6 uppercase tracking-wider border-b border-white/10 pb-4">
              Shipping & Address
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {fields.map((field) => (
                <div key={field.id} className={`space-y-2 ${field.colSpan ? "md:col-span-2" : ""}`}>
                  <Label htmlFor={field.id} className="text-muted-foreground uppercase text-xs tracking-wider">
                    {field.label}
                  </Label>
                  <Input
                    id={field.id}
                    value={shipping[field.id]}
                    onChange={(e) => handleShippingChange(field.id, e.target.value)}
                    className="bg-[#111111] border-white/10 h-12 focus-visible:ring-[#D4AF37]/50"
                  />
                </div>
              ))}
            </div>
            <p className="text-xs text-muted-foreground mt-3">Your address will be saved securely for future orders.</p>
          </div>

          {/* Order Summary */}
          <div>
            <h2 className="text-xl font-serif mb-6 uppercase tracking-wider border-b border-white/10 pb-4">
              Order Summary
            </h2>
            <div className="space-y-4 mb-6">
              {cartItems.map((item) => (
                <div key={item.id} className="flex gap-4 items-center bg-[#111111] p-3 rounded-lg border border-white/5">
                  <div className="w-16 h-16 bg-black rounded overflow-hidden shrink-0">
                    <img src={item.product.image_urls?.[0] ?? ""} alt={item.product.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <p className="font-serif text-sm truncate">{item.product.title}</p>
                    <div className="flex items-center gap-3 mt-2">
                      <div className="flex items-center gap-2 border border-white/10 rounded-full bg-black px-1 py-0.5">
                        <button
                          type="button"
                          onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                          className="p-1 text-muted-foreground hover:text-white transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-4 text-center text-xs">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                          disabled={item.quantity >= item.product.stock}
                          className="p-1 text-muted-foreground hover:text-white transition-colors disabled:opacity-50"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemove(item.id)}
                        className="text-xs text-muted-foreground hover:text-destructive transition-colors"
                      >
                        <X className="w-3 h-3 inline mr-1" />
                        Remove
                      </button>
                    </div>
                  </div>
                  <span className="text-[#D4AF37] text-sm font-medium">
                    {formatter.format((item.product.discount_price ?? item.product.price) * item.quantity)}
                  </span>
                </div>
              ))}
            </div>
            <div className="border-t border-white/10 pt-4 flex justify-between font-serif text-xl">
              <span>Total</span>
              <span className="text-[#D4AF37]">{formatter.format(totalAmount)}</span>
            </div>
          </div>

          <Button
            type="submit"
            disabled={isProcessing}
            className="w-full h-14 bg-gradient-to-r from-[#D4AF37] to-[#F5E27A] text-black uppercase tracking-widest text-sm font-medium hover:brightness-110"
          >
            {isProcessing ? (
              <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Processing...</>
            ) : (
              `Pay ${formatter.format(totalAmount)} via Razorpay`
            )}
          </Button>
        </form>

        {/* Right side — Payment info */}
        <div className="hidden lg:flex flex-col justify-center">
          <div className="bg-[#111111] border border-white/10 rounded-2xl p-10 text-center">
            <ShieldCheck className="w-16 h-16 text-[#D4AF37] mx-auto mb-6" />
            <h3 className="text-xl font-serif mb-3 uppercase tracking-widest">Secure Payment</h3>
            <p className="text-muted-foreground text-sm leading-relaxed mb-8">
              Your payment is processed securely through Razorpay. We support UPI, Net Banking, Credit/Debit Cards, and Wallets.
            </p>
            <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
              <div className="bg-black/50 rounded-lg p-3">🔒 256-bit SSL</div>
              <div className="bg-black/50 rounded-lg p-3">🛡️ PCI Compliant</div>
              <div className="bg-black/50 rounded-lg p-3">🏦 Bank Transfer</div>
              <div className="bg-black/50 rounded-lg p-3">📱 UPI / QR</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
