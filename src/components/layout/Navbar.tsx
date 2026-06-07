import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { ShoppingBag, Heart, User, Menu, Search, X, LogOut, Shield } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";
import { useAuthModal } from "@/context/AuthModalContext";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSideNavOpen, setIsSideNavOpen] = useState(false);
  const [, setLocation] = useLocation();
  const { user, signOut } = useAuth();
  const { openAuthModal } = useAuthModal();

  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isSideNavOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isSideNavOpen]);

  const handleUserAction = (path: string) => {
    if (!user) {
      openAuthModal(() => setLocation(path));
    } else {
      setLocation(path);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    setLocation("/");
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/80 backdrop-blur-md border-b border-border/50 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        {/* Menu Button */}
        <div className="flex-1">
          <button
            className="text-foreground hover:text-primary transition-colors flex items-center gap-2"
            onClick={() => setIsSideNavOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6" />
            <span className="hidden sm:block text-xs tracking-[0.2em] uppercase font-medium mt-0.5">Menu</span>
          </button>
        </div>

        {/* Logo */}
        <div className="flex-1 flex justify-center shrink-0">
          <Link href="/">
            <div className="cursor-pointer group flex flex-col items-center">
              <h1 className="text-base sm:text-xl md:text-2xl font-serif tracking-widest uppercase bg-gradient-to-br from-[#D4AF37] via-[#F5E27A] to-[#D4AF37] text-transparent bg-clip-text whitespace-nowrap">
                House of Prime
              </h1>
              <span className="text-[8px] sm:text-[10px] md:text-xs tracking-[0.3em] text-muted-foreground group-hover:text-primary/70 transition-colors uppercase whitespace-nowrap">
                Jewels
              </span>
            </div>
          </Link>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end space-x-4 md:space-x-6 flex-1">
          <button className="text-foreground hover:text-primary transition-colors hidden sm:block" aria-label="Search">
            <Search className="w-5 h-5" />
          </button>

          {user ? (
            <>
              <Link href="/wishlist">
                <div className="relative text-foreground hover:text-primary transition-colors cursor-pointer hidden sm:block">
                  <Heart className="w-5 h-5" />
                  {wishlistCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                      {wishlistCount}
                    </span>
                  )}
                </div>
              </Link>
              <Link href="/cart">
                <div className="relative text-foreground hover:text-primary transition-colors cursor-pointer">
                  <ShoppingBag className="w-5 h-5" />
                  {cartCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                      {cartCount}
                    </span>
                  )}
                </div>
              </Link>
              <div className="relative group">
                <button className="flex items-center gap-2 text-foreground hover:text-primary transition-colors">
                  <div className="w-8 h-8 rounded-full border border-primary/50 flex items-center justify-center bg-[#111]">
                    <span className="text-xs text-primary font-medium uppercase">
                      {(user.email ?? user.phone ?? "U").charAt(0)}
                    </span>
                  </div>
                </button>
                <div className="absolute right-0 top-full mt-2 w-48 bg-[#111] border border-white/10 rounded-xl overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 shadow-xl">
                  <Link href="/account">
                    <div className="flex items-center gap-3 px-4 py-3 hover:bg-white/5 cursor-pointer transition-colors">
                      <User className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">My Account</span>
                    </div>
                  </Link>
                  <Link href="/orders">
                    <div className="flex items-center gap-3 px-4 py-3 hover:bg-white/5 cursor-pointer transition-colors">
                      <ShoppingBag className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">My Orders</span>
                    </div>
                  </Link>
                  <div className="border-t border-white/10" />
                  <Link href="/admin">
                    <div className="flex items-center gap-3 px-4 py-3 hover:bg-white/5 cursor-pointer transition-colors">
                      <Shield className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">Admin Portal</span>
                    </div>
                  </Link>
                  <div className="border-t border-white/10" />
                  <button
                    onClick={handleSignOut}
                    className="flex items-center gap-3 px-4 py-3 hover:bg-red-500/10 cursor-pointer transition-colors w-full text-red-400"
                  >
                    <LogOut className="w-4 h-4" />
                    <span className="text-sm">Sign Out</span>
                  </button>
                </div>
              </div>
            </>
          ) : (
            <>
              <button
                onClick={() => openAuthModal()}
                className="text-foreground hover:text-primary transition-colors"
                aria-label="Sign in"
              >
                <User className="w-5 h-5" />
              </button>
              <button
                onClick={() => handleUserAction("/cart")}
                className="relative text-foreground hover:text-primary transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-5 h-5" />
              </button>
            </>
          )}
        </div>
      </div>

      {/* Side Navigation Drawer */}
      <AnimatePresence>
        {isSideNavOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSideNavOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 bottom-0 w-[80vw] max-w-xs bg-[#0a0a0a] border-r border-border/50 z-50 p-6 md:p-8 flex flex-col shadow-2xl overflow-y-auto scrollbar-hide"
            >
              <div className="flex justify-between items-center mb-12">
                <div className="flex flex-col items-start">
                  <h1 className="text-lg font-serif tracking-widest uppercase bg-gradient-to-br from-[#D4AF37] via-[#F5E27A] to-[#D4AF37] text-transparent bg-clip-text">
                    House of Prime
                  </h1>
                </div>
                <button
                  onClick={() => setIsSideNavOpen(false)}
                  className="text-muted-foreground hover:text-foreground transition-colors p-2"
                  aria-label="Close menu"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex flex-col space-y-6 flex-1">
                <Link href="/collections"><span onClick={() => setIsSideNavOpen(false)} className="text-xl font-serif uppercase tracking-widest hover:text-[#D4AF37] cursor-pointer transition-colors block">Collections</span></Link>
                <Link href="/collections?new=true"><span onClick={() => setIsSideNavOpen(false)} className="text-xl font-serif uppercase tracking-widest hover:text-[#D4AF37] cursor-pointer transition-colors block">New Arrivals</span></Link>
                <Link href="/bespoke"><span onClick={() => setIsSideNavOpen(false)} className="text-xl font-serif uppercase tracking-widest hover:text-[#D4AF37] cursor-pointer transition-colors block">Bespoke Design</span></Link>
                <Link href="/about"><span onClick={() => setIsSideNavOpen(false)} className="text-xl font-serif uppercase tracking-widest hover:text-[#D4AF37] cursor-pointer transition-colors block">The House</span></Link>
                <Link href="/contact"><span onClick={() => setIsSideNavOpen(false)} className="text-xl font-serif uppercase tracking-widest hover:text-[#D4AF37] cursor-pointer transition-colors block">Contact Us</span></Link>
                
                <div className="border-t border-white/10 my-4" />

                <Link href="/wishlist"><span onClick={() => setIsSideNavOpen(false)} className="text-sm font-medium uppercase tracking-wider text-muted-foreground hover:text-foreground cursor-pointer transition-colors block flex items-center gap-3"><Heart className="w-4 h-4"/> Wishlist</span></Link>
                <Link href="/orders"><span onClick={() => setIsSideNavOpen(false)} className="text-sm font-medium uppercase tracking-wider text-muted-foreground hover:text-foreground cursor-pointer transition-colors block flex items-center gap-3"><ShoppingBag className="w-4 h-4"/> My Orders</span></Link>
                <Link href="/account"><span onClick={() => setIsSideNavOpen(false)} className="text-sm font-medium uppercase tracking-wider text-muted-foreground hover:text-foreground cursor-pointer transition-colors block flex items-center gap-3"><User className="w-4 h-4"/> Account</span></Link>
                <Link href="/admin"><span onClick={() => setIsSideNavOpen(false)} className="text-sm font-medium uppercase tracking-wider text-[#D4AF37]/70 hover:text-[#D4AF37] cursor-pointer transition-colors block flex items-center gap-3"><Shield className="w-4 h-4"/> Admin Portal</span></Link>
              </div>

              <div className="mt-8 pt-8 border-t border-white/10">
                {!user ? (
                  <Button
                    className="bg-gradient-to-r from-[#D4AF37] to-[#F5E27A] text-black w-full h-12 text-sm tracking-widest uppercase hover:brightness-110"
                    onClick={() => {
                      setIsSideNavOpen(false);
                      openAuthModal();
                    }}
                  >
                    Sign In
                  </Button>
                ) : (
                  <button
                    onClick={() => { setIsSideNavOpen(false); handleSignOut(); }}
                    className="flex items-center justify-center gap-2 text-red-400 hover:text-red-300 transition-colors w-full p-2"
                  >
                    <LogOut className="w-4 h-4" />
                    <span className="uppercase text-xs tracking-widest">Sign Out</span>
                  </button>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
