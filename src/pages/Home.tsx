import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { useProducts, useFeaturedProducts } from "@/hooks/useProducts";
import { ProductCard } from "@/components/ProductCard";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

const CATEGORIES = ["All", "Rings", "Necklaces", "Earrings", "Bracelets", "Sets"];

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const { data: featuredData, isLoading: isLoadingFeatured } = useFeaturedProducts();
  const { data: searchResults, isLoading: isLoadingSearch } = useProducts({
    category: activeCategory !== "All" ? activeCategory : undefined,
    search: searchQuery || undefined,
    active_only: true,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const titleWordVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden mb-24">
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#0a0a0a] to-[#050505] z-0" />
        
        {/* Background Logo */}
        <div 
          className="absolute inset-0 z-0 opacity-[0.03] bg-no-repeat bg-center bg-contain pointer-events-none"
          style={{ backgroundImage: "url('/logoimg.png')" }}
        />

        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#FF4FA3]/5 rounded-full blur-[120px] pointer-events-none" />

        {/* Mobile Only Logo (Pinned to top) */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 md:hidden w-full px-4 flex justify-center pointer-events-none">
          <motion.img
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            src="/logoimg.png"
            alt="House of Prime Jewels"
            className="w-48 sm:w-56 object-contain pointer-events-auto"
          />
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center mt-12 md:mt-0">
          <motion.h1
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-serif uppercase tracking-widest leading-tight mb-6 bg-gradient-to-br from-[#D4AF37] via-[#F5E27A] to-[#D4AF37] text-transparent bg-clip-text pb-2"
          >
            {["Rare.", "Refined.", "Yours."].map((word, i) => (
              <motion.span key={i} variants={titleWordVariants} className="inline-block mr-2 sm:mr-4">
                {word}
              </motion.span>
            ))}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-muted-foreground text-base sm:text-lg md:text-xl font-light tracking-wide mb-10 max-w-2xl"
          >
            Step into our private atelier. Discover high-end pieces curated for those who demand the pinnacle of craftsmanship.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <Link href="/collections">
              <button className="bg-transparent border border-[#D4AF37] text-[#D4AF37] px-6 py-3 sm:px-8 sm:py-4 uppercase tracking-[0.2em] text-xs sm:text-sm hover:bg-[#D4AF37] hover:text-black transition-all duration-500 shadow-[0_0_20px_rgba(212,175,55,0.1)] hover:shadow-[0_0_30px_rgba(212,175,55,0.3)]">
                Explore Collections
              </button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Main Container */}
      <div className="container mx-auto px-4 md:px-6">
        {/* Search & Filter */}
        <section className="mb-20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 border-b border-border/50 pb-6">
            <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 no-scrollbar">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`whitespace-nowrap px-4 sm:px-6 py-2 rounded-full text-xs sm:text-sm uppercase tracking-wider transition-all duration-300 ${
                    activeCategory === category
                      ? "bg-[#D4AF37] text-black shadow-[0_0_15px_rgba(212,175,55,0.3)]"
                      : "bg-[#111111] text-muted-foreground hover:text-foreground border border-white/5"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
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
        </section>

        {/* Search Results or Featured Sections */}
        {searchQuery || activeCategory !== "All" ? (
          <section className="mb-24">
            <h2 className="text-xl sm:text-2xl font-serif uppercase tracking-widest text-foreground mb-8">
              {searchQuery ? "Search Results" : `${activeCategory} Collection`}
            </h2>
            {isLoadingSearch ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="aspect-[4/5] bg-[#111111] animate-pulse rounded-lg border border-white/5" />
                ))}
              </div>
            ) : searchResults?.length ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {searchResults.map((product, i) => (
                  <ProductCard key={product.id} product={product} index={i} />
                ))}
              </div>
            ) : (
              <div className="py-24 text-center text-muted-foreground">
                No pieces found matching your criteria.
              </div>
            )}
          </section>
        ) : (
          <>
            {/* Trending Now */}
            <section className="mb-24">
              <div className="flex justify-between items-end mb-8">
                <h2 className="text-xl sm:text-2xl font-serif uppercase tracking-widest bg-gradient-to-br from-[#D4AF37] to-[#F5E27A] text-transparent bg-clip-text">
                  Trending Now
                </h2>
                <Link href="/collections"><span className="text-xs sm:text-sm uppercase tracking-widest text-muted-foreground hover:text-[#D4AF37] transition-colors cursor-pointer border-b border-transparent hover:border-[#D4AF37]">View All</span></Link>
              </div>

              {isLoadingFeatured ? (
                <div className="flex gap-4 sm:gap-6 overflow-hidden">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="min-w-[260px] sm:min-w-[280px] w-[260px] sm:w-[280px] aspect-[4/5] bg-[#111111] animate-pulse rounded-lg border border-white/5" />
                  ))}
                </div>
              ) : (
                <div className="flex gap-4 sm:gap-6 overflow-x-auto pb-8 snap-x snap-mandatory no-scrollbar">
                  {featuredData?.trending.map((product, i) => (
                    <div key={product.id} className="min-w-[260px] sm:min-w-[280px] w-[260px] sm:w-[280px] snap-start">
                      <ProductCard product={product} index={i} />
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Cinematic Banner */}
            <section className="mb-24 relative rounded-xl overflow-hidden aspect-auto md:aspect-[21/9] min-h-[400px] flex items-center bg-[#111111] border border-white/5">
              <div className="absolute inset-0 z-0">
                {/* Background Logo */}
                <div 
                  className="absolute inset-0 z-0 opacity-[0.03] bg-no-repeat bg-center bg-contain pointer-events-none"
                  style={{ backgroundImage: "url('/logoimg.png')" }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 md:via-black/50 to-transparent z-10" />
                <div className="w-full h-full opacity-20" style={{ backgroundImage: "radial-gradient(#D4AF37 1px, transparent 1px)", backgroundSize: "30px 30px" }} />
              </div>
              <div className="relative z-20 p-6 md:p-16 max-w-2xl text-center md:text-left">
                <span className="text-[#D4AF37] text-xs uppercase tracking-[0.3em] font-medium mb-4 block">The Heritage Collection</span>
                <h2 className="text-3xl md:text-5xl font-serif leading-tight mb-6">ECHOES OF ETERNITY</h2>
                <p className="text-muted-foreground mb-8 text-base md:text-lg font-light">Diamonds that capture the light of a thousand stars, set in masterfully crafted platinum and gold.</p>
                <Link href="/bespoke">
                  <button className="bg-white text-black px-6 py-3 md:px-8 md:py-3 uppercase tracking-wider text-xs md:text-sm hover:bg-[#D4AF37] transition-colors">
                    Discover High Jewelry
                  </button>
                </Link>
              </div>
            </section>

            {/* Best Sellers */}
            <section className="mb-24">
              <h2 className="text-2xl font-serif uppercase tracking-widest text-center mb-12 bg-gradient-to-br from-[#D4AF37] to-[#F5E27A] text-transparent bg-clip-text">
                Iconic Signatures
              </h2>
              {isLoadingFeatured ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                  {[...Array(8)].map((_, i) => (
                    <div key={i} className="aspect-[4/5] bg-[#111111] animate-pulse rounded-lg border border-white/5" />
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                  {featuredData?.best_sellers.map((product, i) => (
                    <ProductCard key={product.id} product={product} index={i} />
                  ))}
                </div>
              )}
            </section>
          </>
        )}
      </div>
    </div>
  );
}
