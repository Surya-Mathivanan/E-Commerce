import { useState } from "react";
import { useWishlist } from "@/hooks/useWishlist";
import { useCart } from "@/hooks/useCart";
import { ProductCard } from "@/components/ProductCard";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { HeartCrack, ShoppingBag, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";

export default function Wishlist() {
  const { items: wishlistItems, isLoading, removeFromWishlist, isToggling } = useWishlist();
  const { addToCart } = useCart();
  const { toast } = useToast();
  
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 15;

  const handleRemove = async (productId: string) => {
    await removeFromWishlist(productId);
    toast({ title: "Removed from Wishlist" });
  };

  const handleMoveToCart = async (productId: string) => {
    const item = wishlistItems.find((i) => i.product_id === productId);
    if (!item) return;
    await addToCart({ product: item.product, quantity: 1 });
    await removeFromWishlist(productId);
    toast({ title: "Moved to Cart" });
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-16 animate-pulse">
        <div className="h-10 bg-[#111111] rounded w-64 mb-12 mx-auto" />
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="aspect-[4/5] bg-[#111111] rounded-lg" />
          ))}
        </div>
      </div>
    );
  }

  if (!wishlistItems || wishlistItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-24 flex flex-col items-center justify-center text-center">
        <HeartCrack className="w-16 h-16 text-muted-foreground/30 mb-6" />
        <h1 className="text-3xl font-serif mb-4">Your Wishlist is Empty</h1>
        <p className="text-muted-foreground max-w-md mb-8">
          You haven't saved any pieces yet. Explore our collections to find something exceptional.
        </p>
        <Link href="/">
          <Button className="bg-[#D4AF37] text-black hover:bg-[#F5E27A] uppercase tracking-widest">
            Discover Collections
          </Button>
        </Link>
      </div>
    );
  }

  const totalItems = wishlistItems.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const paginatedItems = wishlistItems.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  // Auto-adjust page if current page becomes empty after removing items
  if (paginatedItems.length === 0 && currentPage > 1) {
    setCurrentPage(p => p - 1);
  }

  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-3xl md:text-4xl font-serif text-center mb-16 uppercase tracking-widest bg-gradient-to-br from-[#D4AF37] to-[#F5E27A] text-transparent bg-clip-text">
        Your Private Selection
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        <AnimatePresence>
          {paginatedItems.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative group"
            >
              <button
                onClick={() => handleRemove(item.product_id)}
                disabled={isToggling}
                className="absolute top-2 right-2 z-30 bg-black/50 backdrop-blur rounded-full p-2 text-white hover:text-destructive transition-colors opacity-0 group-hover:opacity-100"
                aria-label="Remove from wishlist"
              >
                <X className="w-4 h-4" />
              </button>

              <ProductCard product={item.product} />

              <div className="mt-4">
                <Button
                  onClick={() => handleMoveToCart(item.product_id)}
                  disabled={item.product.stock === 0}
                  className="w-full bg-white/5 border border-white/10 hover:bg-[#D4AF37] hover:text-black uppercase tracking-widest text-xs h-10"
                >
                  <ShoppingBag className="w-4 h-4 mr-2" />
                  {item.product.stock === 0 ? "Out of Stock" : "Move to Cart"}
                </Button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-4 mt-16">
          <button
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="px-6 py-2 border border-white/10 rounded-full text-sm uppercase tracking-wider hover:bg-white/5 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Previous
          </button>
          <span className="text-muted-foreground text-sm">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="px-6 py-2 border border-white/10 rounded-full text-sm uppercase tracking-wider hover:bg-white/5 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
