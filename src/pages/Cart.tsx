import { useCart } from "@/hooks/useCart";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Minus, Plus, ShoppingBag, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const formatter = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" });

export default function Cart() {
  const { items: cartItems, isLoading, removeFromCart, updateQty } = useCart();
  const [, setLocation] = useLocation();

  const handleUpdateQuantity = async (cartItemId: string, quantity: number) => {
    if (quantity < 1) return;
    await updateQty({ cartItemId, quantity });
  };

  const handleRemove = async (cartItemId: string) => {
    await removeFromCart(cartItemId);
  };

  if (isLoading) {
    return <div className="container mx-auto px-4 py-16 text-center animate-pulse">Loading...</div>;
  }

  if (!cartItems || cartItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-24 flex flex-col items-center text-center">
        <ShoppingBag className="w-16 h-16 text-muted-foreground/30 mb-6" />
        <h1 className="text-3xl font-serif mb-4">Your Cart is Empty</h1>
        <p className="text-muted-foreground mb-8">Begin your journey to extraordinary elegance.</p>
        <Link href="/">
          <Button className="bg-[#D4AF37] text-black hover:bg-[#F5E27A] uppercase tracking-widest">
            Explore Collections
          </Button>
        </Link>
      </div>
    );
  }

  const subtotal = cartItems.reduce((acc, item) => {
    const price = item.product.discount_price ?? item.product.price;
    return acc + price * item.quantity;
  }, 0);

  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-3xl md:text-4xl font-serif mb-12 uppercase tracking-widest text-center bg-gradient-to-br from-[#D4AF37] to-[#F5E27A] text-transparent bg-clip-text">
        Your Cart
      </h1>

      <div className="flex flex-col lg:flex-row gap-12">
        <div className="flex-1 space-y-6">
          <AnimatePresence>
            {cartItems.map((item) => {
              const price = item.product.discount_price ?? item.product.price;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex gap-6 p-4 border border-white/10 bg-[#111111] rounded-lg"
                >
                  <div className="w-24 h-24 sm:w-32 sm:h-32 shrink-0 bg-black rounded overflow-hidden">
                    <img src={item.product.image_urls?.[0] ?? ""} alt={item.product.title} className="w-full h-full object-cover" />
                  </div>

                  <div className="flex flex-col flex-grow justify-between py-1">
                    <div className="flex justify-between items-start">
                      <div>
                        <Link href={`/product/${item.product.id}`}>
                          <h3 className="font-serif text-lg hover:text-[#D4AF37] transition-colors">{item.product.title}</h3>
                        </Link>
                        <p className="text-sm text-muted-foreground mt-1">{formatter.format(price)}</p>
                      </div>
                      <button
                        onClick={() => handleRemove(item.id)}
                        className="text-muted-foreground hover:text-destructive transition-colors p-1"
                        aria-label="Remove item"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="flex items-center gap-4 border border-white/10 rounded-full bg-black w-max">
                      <button
                        onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                        className="p-2 text-muted-foreground hover:text-white transition-colors"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-6 text-center text-sm">{item.quantity}</span>
                      <button
                        onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                        disabled={item.quantity >= item.product.stock}
                        className="p-2 text-muted-foreground hover:text-white transition-colors disabled:opacity-50"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        <div className="w-full lg:w-1/3 shrink-0">
          <div className="border border-white/10 bg-[#111111] rounded-lg p-6 sticky top-24">
            <h3 className="text-lg font-serif uppercase tracking-widest mb-6 border-b border-white/10 pb-4">Order Summary</h3>

            <div className="space-y-4 text-sm mb-6">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span>{formatter.format(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Insured Shipping</span>
                <span className="text-[#D4AF37]">Complimentary</span>
              </div>
              <div className="flex justify-between border-t border-white/10 pt-4 mt-4 font-serif text-xl">
                <span>Total</span>
                <span>{formatter.format(subtotal)}</span>
              </div>
            </div>

            <Link href="/checkout">
              <Button
                className="w-full bg-gradient-to-r from-[#D4AF37] to-[#F5E27A] hover:from-[#F5E27A] hover:to-[#D4AF37] text-black h-14 uppercase tracking-widest"
              >
                Proceed to Checkout
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
