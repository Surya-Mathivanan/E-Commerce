import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden mb-24">
        <div className="absolute inset-0 bg-[#0a0a0a] z-0" />
        
        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[#D4AF37] text-xs md:text-sm uppercase tracking-[0.3em] font-medium mb-4 block"
          >
            Our Heritage
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-6xl lg:text-7xl font-serif uppercase tracking-widest leading-tight mb-6"
          >
            The House of Prime
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-muted-foreground text-lg md:text-xl font-light tracking-wide max-w-2xl mx-auto"
          >
            A legacy of uncompromising excellence. We curate the world's most exquisite and rare pieces for those who demand the pinnacle of craftsmanship.
          </motion.p>
        </div>
      </section>

      {/* Content */}
      <section className="container mx-auto px-4 md:px-6 mb-32 max-w-4xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-24">
          <div className="aspect-[4/5] bg-[#111] rounded-2xl border border-white/5 relative overflow-hidden">
            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(#D4AF37 1px, transparent 1px)", backgroundSize: "20px 20px" }} />
          </div>
          <div>
            <h2 className="text-3xl font-serif uppercase tracking-widest mb-6">The Art of High Jewelry</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Founded on the principle that true luxury lies in details unseen by most, House of Prime has established itself as the premier destination for collectors of rare gems and masterful designs.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Every piece in our collection is selected not just for its intrinsic value, but for the story it tells and the breathtaking artistry required to bring it to life. We partner exclusively with master artisans whose techniques have been refined over generations.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1">
            <h2 className="text-3xl font-serif uppercase tracking-widest mb-6">Ethical Brilliance</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Our commitment to excellence extends beyond aesthetics to the very origins of our materials. House of Prime adheres to the strictest ethical sourcing standards in the industry.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              We trace every diamond and precious stone in our bespoke and high jewelry collections to conflict-free origins, ensuring that the beauty of your jewelry is matched only by the integrity with which it was created.
            </p>
          </div>
          <div className="order-1 md:order-2 aspect-[4/5] bg-[#111] rounded-2xl border border-white/5 relative overflow-hidden">
             <div className="absolute inset-0 opacity-10 bg-gradient-to-tr from-[#D4AF37] to-transparent" />
          </div>
        </div>
      </section>
    </div>
  );
}
