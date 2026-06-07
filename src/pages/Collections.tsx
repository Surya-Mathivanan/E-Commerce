import { useState, useEffect } from "react";
import { useProducts } from "@/hooks/useProducts";
import { ProductCard } from "@/components/ProductCard";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const CATEGORIES = ["All", "Rings", "Necklaces", "Earrings", "Bracelets", "Sets"];

export default function Collections() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [isNewArrivals, setIsNewArrivals] = useState(false);
  const [priceRange, setPriceRange] = useState("All");

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 15;

  useEffect(() => {
    // Parse URL parameters
    const params = new URLSearchParams(window.location.search);
    const cat = params.get("category");
    const isNew = params.get("new");
    
    if (cat && CATEGORIES.includes(cat)) {
      setActiveCategory(cat);
    }
    if (isNew === "true") {
      setIsNewArrivals(true);
      setActiveCategory("All"); // Override to all for new arrivals
    }
  }, []);

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [activeCategory, searchQuery, priceRange]);

  const { data: searchResults, isLoading } = useProducts({
    category: activeCategory !== "All" ? activeCategory : undefined,
    search: searchQuery || undefined,
    active_only: true,
  });

  // If new arrivals, just take the first 12 products (already sorted by newest in backend)
  const displayResults = isNewArrivals && !searchQuery && activeCategory === "All"
    ? searchResults?.slice(0, 12)
    : searchResults;

  // Apply Price Filter
  const finalResults = displayResults?.filter(product => {
    if (priceRange === "All") return true;
    const price = product.discount_price ?? product.price;
    if (priceRange === "0-50") return price >= 0 && price <= 50;
    if (priceRange === "50-100") return price > 50 && price <= 100;
    if (priceRange === "100-300") return price > 100 && price <= 300;
    if (priceRange === "300+") return price > 300;
    return true;
  });

  // Pagination logic
  const totalItems = finalResults?.length || 0;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const paginatedResults = finalResults?.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="container mx-auto px-4 md:px-6 py-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <h1 className="text-4xl md:text-5xl font-serif uppercase tracking-widest bg-gradient-to-br from-[#D4AF37] to-[#F5E27A] text-transparent bg-clip-text mb-4">
          {isNewArrivals ? "New Arrivals" : "The Collections"}
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          {isNewArrivals 
            ? "Discover our latest high jewelry creations, where contemporary design meets timeless elegance."
            : "Explore our masterfully crafted pieces, designed to be treasured for generations."}
        </p>
      </motion.div>

      <div className="flex flex-col md:flex-row justify-between items-center gap-6 border-b border-border/50 pb-6 mb-12">
        <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 no-scrollbar">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => {
                setActiveCategory(category);
                setIsNewArrivals(false); // Reset new arrivals filter
                // Update URL gently
                window.history.pushState({}, '', `/collections${category !== "All" ? `?category=${category}` : ''}`);
              }}
              className={`whitespace-nowrap px-6 py-2 rounded-full text-sm uppercase tracking-wider transition-all duration-300 ${
                activeCategory === category && !isNewArrivals
                  ? "bg-[#D4AF37] text-black shadow-[0_0_15px_rgba(212,175,55,0.3)]"
                  : "bg-[#111111] text-muted-foreground hover:text-foreground border border-white/5"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <Select value={priceRange} onValueChange={setPriceRange}>
            <SelectTrigger className="w-full sm:w-[180px] bg-[#111111] border-white/10 rounded-full h-10 px-4 text-sm focus:ring-[#D4AF37]/50 text-muted-foreground">
              <SelectValue placeholder="All Prices" />
            </SelectTrigger>
            <SelectContent className="bg-[#111111] border-white/10 text-muted-foreground">
              <SelectItem value="All" className="focus:bg-[#D4AF37]/20 focus:text-[#D4AF37] cursor-pointer">All Prices</SelectItem>
              <SelectItem value="0-50" className="focus:bg-[#D4AF37]/20 focus:text-[#D4AF37] cursor-pointer">₹0 - ₹50</SelectItem>
              <SelectItem value="50-100" className="focus:bg-[#D4AF37]/20 focus:text-[#D4AF37] cursor-pointer">₹50 - ₹100</SelectItem>
              <SelectItem value="100-300" className="focus:bg-[#D4AF37]/20 focus:text-[#D4AF37] cursor-pointer">₹100 - ₹300</SelectItem>
              <SelectItem value="300+" className="focus:bg-[#D4AF37]/20 focus:text-[#D4AF37] cursor-pointer">Over ₹300</SelectItem>
            </SelectContent>
          </Select>

          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search pieces..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#111111] border-white/10 pl-10 focus-visible:ring-[#D4AF37]/50 placeholder:text-muted-foreground/50 rounded-full h-10"
            />
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="aspect-[4/5] bg-[#111111] animate-pulse rounded-lg border border-white/5" />
          ))}
        </div>
      ) : paginatedResults?.length ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {paginatedResults.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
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
        </>
      ) : (
        <div className="py-24 flex flex-col items-center justify-center text-center">
          <Search className="w-12 h-12 text-muted-foreground/30 mb-4" />
          <h3 className="text-xl font-serif text-foreground mb-2">No pieces found</h3>
          <p className="text-muted-foreground">Try adjusting your search or filter criteria.</p>
        </div>
      )}
    </div>
  );
}
