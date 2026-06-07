import { Link } from "wouter";
import { motion } from "framer-motion";
import { Heart, ShoppingBag } from "lucide-react";
import type { Product } from "@/types";
import { useAuth } from "@/hooks/useAuth";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";
import { useAuthModal } from "@/context/AuthModalContext";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { memo } from "react";

interface ProductCardProps {
  product: Product;
  index?: number;
}

const formatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 0,
});

export const ProductCard = memo(function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { user } = useAuth();
  const { openAuthModal } = useAuthModal();
  const { toast } = useToast();
  const [isHovered, setIsHovered] = useState(false);

  const { addToCart, isAdding } = useCart();
  const { toggleWishlist, isInWishlist, isToggling } = useWishlist();

  const isWishlisted = user ? isInWishlist(product.id) : false;
  const priceToDisplay = product.discount_price ?? product.price;
  const hasDiscount = !!product.discount_price && product.discount_price < product.price;

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!user) {
      openAuthModal(async () => {
        await addToCart({ product, quantity: 1 });
        toast({ title: "Added to Cart", description: `${product.title} has been added to your cart.` });
      });
      return;
    }
    await addToCart({ product, quantity: 1 });
    toast({ title: "Added to Cart", description: `${product.title} has been added to your cart.` });
  };

  const handleToggleWishlist = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!user) {
      openAuthModal(async () => {
        await toggleWishlist(product.id);
        toast({ title: "Saved to Wishlist", description: `${product.title} has been saved.` });
      });
      return;
    }
    await toggleWishlist(product.id);
    toast({
      title: isWishlisted ? "Removed from Wishlist" : "Saved to Wishlist",
      description: isWishlisted ? `${product.title} removed.` : `${product.title} has been saved.`,
    });
  };

  const handleShare = async (e: React.MouseEvent) => {
    e.preventDefault();
    const url = `${window.location.origin}/product/${product.id}`;
    if (navigator.share) {
      await navigator.share({ title: product.title, url });
    } else {
      await navigator.clipboard.writeText(url);
      toast({ title: "Link Copied", description: "Product link copied to clipboard." });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group relative flex flex-col bg-[#111111]/80 backdrop-blur-md border border-[#D4AF37]/10 rounded-lg overflow-hidden hover:border-[#D4AF37]/50 transition-colors duration-500"
    >
      {/* Shimmer Effect */}
      <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden rounded-lg">
        <motion.div
          initial={{ x: "-100%" }}
          animate={isHovered ? { x: "200%" } : { x: "-100%" }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className="w-1/2 h-full bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-12"
        />
      </div>

      <Link href={`/product/${product.id}`} className="block relative aspect-[4/5] overflow-hidden bg-black">
        {product.image_urls && product.image_urls.length > 0 ? (
          <>
            <img
              src={product.image_urls[0]}
              alt={product.title}
              loading="lazy"
              className="object-cover w-full h-full transition-transform duration-700 ease-out group-hover:scale-110"
            />
            {product.image_urls[1] && (
              <img
                src={product.image_urls[1]}
                alt={`${product.title} alternate view`}
                loading="lazy"
                className="absolute inset-0 object-cover w-full h-full opacity-0 transition-opacity duration-700 ease-out group-hover:opacity-100"
              />
            )}
          </>
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted-foreground/30 font-serif">
            House of Prime
          </div>
        )}

        {/* Stock Badges */}
        {product.stock <= 5 && product.stock > 0 && (
          <div className="absolute top-3 left-3 z-20 bg-background/80 backdrop-blur text-xs uppercase tracking-wider px-2 py-1 border border-border text-muted-foreground">
            Only {product.stock} Left
          </div>
        )}
        {product.stock === 0 && (
          <div className="absolute top-3 left-3 z-20 bg-background/80 backdrop-blur text-xs uppercase tracking-wider px-2 py-1 border border-border text-muted-foreground">
            Sold Out
          </div>
        )}
      </Link>

      <div className="p-4 flex flex-col flex-grow relative z-20">
        <div className="flex justify-between items-start mb-2 gap-4">
          <Link href={`/product/${product.id}`} className="hover:text-primary transition-colors">
            <h3 className="font-serif text-lg leading-tight line-clamp-2">{product.title}</h3>
          </Link>
          <button
            onClick={handleToggleWishlist}
            disabled={isToggling}
            className="text-muted-foreground hover:text-[#FF4FA3] transition-colors p-1 flex-shrink-0"
            aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          >
            <Heart
              className="w-5 h-5 transition-all"
              fill={isWishlisted ? "#FF4FA3" : "none"}
              stroke={isWishlisted ? "#FF4FA3" : "currentColor"}
            />
          </button>
        </div>

        <div className="mt-auto flex items-end justify-between">
          <div className="flex flex-col">
            {hasDiscount ? (
              <>
                <span className="text-muted-foreground line-through text-sm">{formatter.format(product.price)}</span>
                <span className="text-[#D4AF37] font-medium">{formatter.format(priceToDisplay)}</span>
              </>
            ) : (
              <span className="text-[#D4AF37] font-medium">{formatter.format(priceToDisplay)}</span>
            )}
          </div>

          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0 || isAdding}
            className="w-10 h-10 rounded-full flex items-center justify-center bg-white/5 border border-white/10 hover:bg-[#D4AF37] hover:text-black hover:border-[#D4AF37] hover:shadow-[0_0_15px_rgba(212,175,55,0.4)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Add to cart"
          >
            <ShoppingBag className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
});
