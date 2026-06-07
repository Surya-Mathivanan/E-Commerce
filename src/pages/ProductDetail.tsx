import { useState } from "react";
import { useRoute } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { useProduct, useRelatedProducts } from "@/hooks/useProducts";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";
import { useAuth } from "@/hooks/useAuth";
import { useAuthModal } from "@/context/AuthModalContext";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Heart, ShoppingBag, Check, Plus, Minus, Share2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";

const formatter = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", minimumFractionDigits: 0 });

export default function ProductDetail() {
  const [, params] = useRoute("/product/:id");
  const id = params?.id ?? "";

  const { data: product, isLoading } = useProduct(id);
  const { data: relatedProducts } = useRelatedProducts(product?.category ?? undefined, id || undefined);

  const [quantity, setQuantity] = useState(1);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const { user } = useAuth();
  const { openAuthModal } = useAuthModal();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const { addToCart, isAdding } = useCart();
  const { toggleWishlist, isInWishlist, isToggling } = useWishlist();

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-12 flex flex-col md:flex-row gap-12 animate-pulse">
        <div className="w-full md:w-1/2 aspect-[4/5] bg-[#111111] rounded-lg" />
        <div className="w-full md:w-1/2 space-y-6">
          <div className="h-10 bg-[#111111] rounded w-3/4" />
          <div className="h-6 bg-[#111111] rounded w-1/4" />
          <div className="h-32 bg-[#111111] rounded w-full" />
        </div>
      </div>
    );
  }

  if (!product) return <div className="text-center py-24">Product not found.</div>;

  const isWishlisted = user ? isInWishlist(product.id) : false;

  const handleAddToCart = async () => {
    if (!user) {
      openAuthModal(async () => {
        await addToCart({ product, quantity });
        toast({ title: "Added to Cart", description: `${quantity}x ${product.title} added to your cart.` });
      });
      return;
    }
    await addToCart({ product, quantity });
    toast({ title: "Added to Cart", description: `${quantity}x ${product.title} added to your cart.` });
  };

  const handleBuyNow = async () => {
    if (!user) {
      openAuthModal(async () => {
        await addToCart({ product, quantity });
        setLocation("/checkout");
      });
      return;
    }
    await addToCart({ product, quantity });
    setLocation("/checkout");
  };

  const handleWishlist = async () => {
    if (!user) {
      openAuthModal(async () => {
        await toggleWishlist(product.id);
        toast({ title: "Saved to Wishlist", description: `${product.title} saved.` });
      });
      return;
    }
    await toggleWishlist(product.id);
    toast({
      title: isWishlisted ? "Removed from Wishlist" : "Saved to Wishlist",
      description: isWishlisted ? `${product.title} removed.` : `${product.title} saved.`,
    });
  };

  const priceToDisplay = product.discount_price ?? product.price;

  return (
    <div className="container mx-auto px-4 py-8 md:py-16">
      <div className="flex flex-col md:flex-row gap-12 lg:gap-24 mb-24">
        {/* Images */}
        <div className="w-full md:w-1/2 flex flex-col-reverse md:flex-row gap-4">
          {product.image_urls && product.image_urls.length > 1 && (
            <div className="flex md:flex-col gap-4 overflow-x-auto md:overflow-y-auto no-scrollbar md:w-24 shrink-0">
              {product.image_urls.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImageIndex(idx)}
                  className={`relative aspect-square w-20 md:w-full shrink-0 border transition-colors ${currentImageIndex === idx ? "border-[#D4AF37]" : "border-white/10 hover:border-white/30"}`}
                >
                  <img src={img} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
          <div className="relative aspect-[4/5] flex-grow bg-black border border-white/5 group overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentImageIndex}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                src={product.image_urls?.[currentImageIndex] ?? ""}
                alt={product.title}
                className="w-full h-full object-cover origin-center transition-transform duration-500 hover:scale-125"
              />
            </AnimatePresence>
            {product.stock <= 5 && product.stock > 0 && (
              <div className="absolute top-4 left-4 bg-background/80 backdrop-blur text-xs uppercase tracking-wider px-3 py-1.5 border border-border text-muted-foreground">
                Only {product.stock} Left
              </div>
            )}
            {product.stock === 0 && (
              <div className="absolute top-4 left-4 bg-background/80 backdrop-blur text-xs uppercase tracking-wider px-3 py-1.5 border border-border text-muted-foreground">
                Sold Out
              </div>
            )}
          </div>
        </div>

        {/* Details */}
        <div className="w-full md:w-1/2 flex flex-col justify-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            {product.category && (
              <span className="text-[#D4AF37] text-xs uppercase tracking-[0.3em] font-medium mb-4 block">
                {product.category}
              </span>
            )}
            <h1 className="text-3xl md:text-5xl font-serif leading-tight mb-4">{product.title}</h1>

            <div className="flex items-end gap-4 mb-8">
              {product.discount_price ? (
                <>
                  <span className="text-2xl text-[#D4AF37] font-medium">{formatter.format(priceToDisplay)}</span>
                  <span className="text-muted-foreground line-through text-lg">{formatter.format(product.price)}</span>
                </>
              ) : (
                <span className="text-2xl text-[#D4AF37] font-medium">{formatter.format(product.price)}</span>
              )}
            </div>

            <div className="prose prose-invert max-w-none mb-10 text-muted-foreground font-light leading-relaxed">
              {product.description}
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-6">
                <span className="text-sm uppercase tracking-wider text-muted-foreground">Quantity</span>
                <div className="flex items-center border border-white/10 rounded-full bg-[#111111]">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-3 text-muted-foreground hover:text-white transition-colors">
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-8 text-center">{quantity}</span>
                  <button onClick={() => setQuantity(Math.min(product.stock, quantity + 1))} disabled={quantity >= product.stock} className="p-3 text-muted-foreground hover:text-white transition-colors disabled:opacity-50">
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mt-4">
                <Button
                  onClick={handleAddToCart}
                  disabled={product.stock === 0 || isAdding}
                  className="flex-1 bg-gradient-to-r from-[#D4AF37] to-[#F5E27A] hover:from-[#F5E27A] hover:to-[#D4AF37] text-black h-14 text-sm uppercase tracking-widest"
                >
                  <ShoppingBag className="w-4 h-4 mr-2" />
                  {product.stock === 0 ? "Out of Stock" : isAdding ? "Adding..." : "Add to Cart"}
                </Button>

                <Button
                  onClick={handleBuyNow}
                  disabled={product.stock === 0}
                  className="flex-1 bg-transparent border border-[#D4AF37] text-[#D4AF37] h-14 text-sm uppercase tracking-widest hover:bg-[#D4AF37] hover:text-black"
                >
                  Buy Now
                </Button>

                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    onClick={handleWishlist}
                    disabled={isToggling}
                    className="flex-1 sm:flex-none sm:w-14 h-14 border-white/20 hover:bg-[#111111] hover:border-[#FF4FA3]/50 hover:text-[#FF4FA3] transition-colors"
                  >
                    <Heart className="w-5 h-5" fill={isWishlisted ? "#FF4FA3" : "none"} stroke={isWishlisted ? "#FF4FA3" : "currentColor"} />
                  </Button>
                  <Button
                    variant="outline"
                    onClick={async () => {
                      try {
                        await navigator.clipboard.writeText(window.location.href);
                        toast({ title: "Link Copied", description: "Product URL copied to clipboard." });
                      } catch (err) {
                        toast({ title: "Error", description: "Failed to copy link.", variant: "destructive" });
                      }
                    }}
                    className="flex-1 sm:flex-none sm:w-14 h-14 border-white/20 hover:bg-[#111111] hover:border-[#D4AF37]/50 hover:text-[#D4AF37] transition-colors"
                    title="Share Product"
                  >
                    <Share2 className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-white/10 flex flex-col gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-3"><Check className="w-4 h-4 text-[#D4AF37]" /><span>Complimentary insured shipping on all orders</span></div>
              <div className="flex items-center gap-3"><Check className="w-4 h-4 text-[#D4AF37]" /><span>30-day return policy for unblemished pieces</span></div>
              <div className="flex items-center gap-3"><Check className="w-4 h-4 text-[#D4AF37]" /><span>Certificate of authenticity included</span></div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts && relatedProducts.length > 0 && (
        <section className="border-t border-border pt-16 mt-16">
          <h2 className="text-2xl font-serif uppercase tracking-widest mb-12 bg-gradient-to-br from-[#D4AF37] to-[#F5E27A] text-transparent bg-clip-text">
            Related Pieces
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {relatedProducts.slice(0, 4).map((rp, i) => (
              <ProductCard key={rp.id} product={rp} index={i} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
