import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Diamond, Sparkles, PenTool } from "lucide-react";

export default function Bespoke() {
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Consultation Request Received",
      description: "A House of Prime concierge will contact you within 24 hours.",
    });
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden mb-24">
        <div className="absolute inset-0 bg-black z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-background via-black/50 to-transparent z-10" />
          <div className="absolute top-0 left-0 w-full h-full opacity-30 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#D4AF37]/20 via-black to-black" />
        </div>
        
        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[#D4AF37] text-xs md:text-sm uppercase tracking-[0.3em] font-medium mb-4 block"
          >
            The Ultimate Luxury
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-6xl lg:text-7xl font-serif uppercase tracking-widest leading-tight mb-6"
          >
            Bespoke Design
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-muted-foreground text-lg md:text-xl font-light tracking-wide max-w-2xl mx-auto"
          >
            Bring your unique vision to life with our master jewelers. A journey from imagination to an heirloom masterpiece.
          </motion.p>
        </div>
      </section>

      {/* The Process */}
      <section className="container mx-auto px-4 md:px-6 mb-32">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-serif uppercase tracking-widest bg-gradient-to-br from-[#D4AF37] to-[#F5E27A] text-transparent bg-clip-text mb-4">
            The Process
          </h2>
          <div className="w-24 h-px bg-[#D4AF37]/50 mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="flex flex-col items-center text-center p-8 bg-[#111] rounded-2xl border border-white/5">
            <div className="w-16 h-16 rounded-full bg-black border border-[#D4AF37]/30 flex items-center justify-center mb-6">
              <PenTool className="w-6 h-6 text-[#D4AF37]" />
            </div>
            <h3 className="text-xl font-serif uppercase tracking-widest mb-4">1. Consultation</h3>
            <p className="text-muted-foreground leading-relaxed">
              Meet privately with our lead designers to discuss your inspiration, select precious metals, and outline the vision for your piece.
            </p>
          </div>

          <div className="flex flex-col items-center text-center p-8 bg-[#111] rounded-2xl border border-white/5">
            <div className="w-16 h-16 rounded-full bg-black border border-[#D4AF37]/30 flex items-center justify-center mb-6">
              <Sparkles className="w-6 h-6 text-[#D4AF37]" />
            </div>
            <h3 className="text-xl font-serif uppercase tracking-widest mb-4">2. Design & Sourcing</h3>
            <p className="text-muted-foreground leading-relaxed">
              Review intricate 3D renders of your design while our gemologists source the rarest, conflict-free diamonds and gemstones globally.
            </p>
          </div>

          <div className="flex flex-col items-center text-center p-8 bg-[#111] rounded-2xl border border-white/5">
            <div className="w-16 h-16 rounded-full bg-black border border-[#D4AF37]/30 flex items-center justify-center mb-6">
              <Diamond className="w-6 h-6 text-[#D4AF37]" />
            </div>
            <h3 className="text-xl font-serif uppercase tracking-widest mb-4">3. Craftsmanship</h3>
            <p className="text-muted-foreground leading-relaxed">
              Our master artisans meticulously cast, set, and polish your piece by hand in our private atelier, taking 4 to 8 weeks to perfect.
            </p>
          </div>
        </div>
      </section>

      {/* Inquiry Form */}
      <section className="container mx-auto px-4 md:px-6 mb-32 max-w-3xl">
        <div className="bg-[#111] border border-white/10 rounded-2xl p-8 md:p-12 shadow-2xl">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-serif uppercase tracking-widest mb-3">Begin Your Journey</h2>
            <p className="text-muted-foreground">Request a private consultation with our bespoke team.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-muted-foreground">First Name</label>
                <Input required className="bg-black border-white/10 h-12" />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-muted-foreground">Last Name</label>
                <Input required className="bg-black border-white/10 h-12" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-muted-foreground">Email</label>
                <Input type="email" required className="bg-black border-white/10 h-12" />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-muted-foreground">Phone</label>
                <Input type="tel" className="bg-black border-white/10 h-12" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wider text-muted-foreground">Project Details</label>
              <textarea 
                required 
                rows={4}
                placeholder="Briefly describe what you are looking to create..."
                className="w-full bg-black border border-white/10 rounded-md p-4 text-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF37]/50"
              />
            </div>

            <Button 
              type="submit" 
              className="w-full h-14 bg-gradient-to-r from-[#D4AF37] to-[#F5E27A] text-black uppercase tracking-widest text-sm hover:brightness-110 mt-8"
            >
              Request Consultation
            </Button>
          </form>
        </div>
      </section>
    </div>
  );
}
