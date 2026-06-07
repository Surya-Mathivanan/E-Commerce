import { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { AuthModal } from "@/components/auth/AuthModal";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation, Link } from "wouter";

export function UserLayout({ children }: { children: ReactNode }) {
  const [location] = useLocation();

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col selection:bg-primary/30 selection:text-primary">
      <Navbar />
      <AuthModal />
      
      <AnimatePresence mode="wait">
        <motion.main 
          key={location}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className="flex-grow pt-24 pb-12"
        >
          {children}
        </motion.main>
      </AnimatePresence>

      <footer className="bg-card border-t border-border/50 pt-16 pb-8">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-10 md:gap-12 mb-12">
            <div className="col-span-2 md:col-span-1">
              <div className="mb-6 flex flex-col items-start">
                <h2 className="text-xl font-serif tracking-widest uppercase bg-gradient-to-br from-[#D4AF37] via-[#F5E27A] to-[#D4AF37] text-transparent bg-clip-text">
                  House of Prime
                </h2>
                <span className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase mt-1">
                  Jewels
                </span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Curating the world's most exquisite and rare pieces for those who demand nothing but the absolute pinnacle of craftsmanship.
              </p>
            </div>
            
            <div className="col-span-1">
              <h3 className="text-sm font-semibold uppercase tracking-wider mb-6 text-foreground">Discover</h3>
              <ul className="space-y-4 text-sm text-muted-foreground">
                <li><Link href="/collections?new=true"><span className="hover:text-primary transition-colors cursor-pointer">New Arrivals</span></Link></li>
                <li><Link href="/collections"><span className="hover:text-primary transition-colors cursor-pointer">High Jewelry</span></Link></li>
                <li><Link href="/collections?category=Rings"><span className="hover:text-primary transition-colors cursor-pointer">Engagement</span></Link></li>
                <li><Link href="/collections?category=Sets"><span className="hover:text-primary transition-colors cursor-pointer">Gifts</span></Link></li>
              </ul>
            </div>
            
            <div className="col-span-1">
              <h3 className="text-sm font-semibold uppercase tracking-wider mb-6 text-foreground">Services</h3>
              <ul className="space-y-4 text-sm text-muted-foreground">
                <li><Link href="/bespoke"><span className="hover:text-primary transition-colors cursor-pointer">Bespoke Design</span></Link></li>
                <li><Link href="/legal?page=care"><span className="hover:text-primary transition-colors cursor-pointer">Care & Repair</span></Link></li>
                <li><Link href="/contact"><span className="hover:text-primary transition-colors cursor-pointer">Book an Appointment</span></Link></li>
                <li><Link href="/legal?page=sizing"><span className="hover:text-primary transition-colors cursor-pointer">Ring Sizing Guide</span></Link></li>
              </ul>
            </div>
            
            <div className="col-span-2 md:col-span-1">
              <h3 className="text-sm font-semibold uppercase tracking-wider mb-6 text-foreground">The House</h3>
              <ul className="space-y-4 text-sm text-muted-foreground">
                <li><Link href="/about"><span className="hover:text-primary transition-colors cursor-pointer">About Us</span></Link></li>
                <li><Link href="/contact"><span className="hover:text-primary transition-colors cursor-pointer">Boutiques</span></Link></li>
                <li><Link href="/contact"><span className="hover:text-primary transition-colors cursor-pointer">Contact</span></Link></li>
                <li><Link href="/legal?page=careers"><span className="hover:text-primary transition-colors cursor-pointer">Careers</span></Link></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-border/50 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} House of Prime Jewels. All rights reserved.
            </p>
            <div className="flex gap-6 text-xs text-muted-foreground">
              <Link href="/admin"><span className="hover:text-primary transition-colors cursor-pointer">Admin Access</span></Link>
              <Link href="/legal?page=privacy"><span className="hover:text-primary transition-colors cursor-pointer">Privacy Policy</span></Link>
              <Link href="/legal?page=terms"><span className="hover:text-primary transition-colors cursor-pointer">Terms of Service</span></Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
