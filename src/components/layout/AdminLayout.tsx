import { ReactNode, useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { LayoutDashboard, Diamond, ShoppingBag, LogOut, Menu, X } from "lucide-react";

export function AdminLayout({ children }: { children: ReactNode }) {
  const [location, setLocation] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const isAuthenticated = sessionStorage.getItem("adminAuthenticated");
    if (!isAuthenticated && location !== "/admin") {
      setLocation("/admin");
    }
  }, [location, setLocation]);

  if (location === "/admin") {
    return <div className="min-h-screen bg-[#050505]">{children}</div>;
  }

  const SidebarContent = () => (
    <>
      <div className="h-20 flex items-center justify-between md:justify-center border-b border-white/10 px-6">
        <div className="text-center">
          <h1 className="text-sm font-serif tracking-widest uppercase text-[#D4AF37]">
            House of Prime
          </h1>
          <span className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase">
            Admin
          </span>
        </div>
        <button 
          className="md:hidden text-muted-foreground hover:text-white"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      <nav className="flex-1 py-8 px-4 space-y-2">
        <Link href="/admin/dashboard">
          <div onClick={() => setIsMobileMenuOpen(false)} className={`flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition-colors ${
            location === '/admin/dashboard' ? 'bg-[#D4AF37]/10 text-[#D4AF37]' : 'text-muted-foreground hover:bg-white/5 hover:text-white'
          }`}>
            <LayoutDashboard className="w-5 h-5" />
            <span className="text-sm font-medium tracking-wide uppercase">Dashboard</span>
          </div>
        </Link>
        <Link href="/admin/products">
          <div onClick={() => setIsMobileMenuOpen(false)} className={`flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition-colors ${
            location.startsWith('/admin/products') ? 'bg-[#D4AF37]/10 text-[#D4AF37]' : 'text-muted-foreground hover:bg-white/5 hover:text-white'
          }`}>
            <Diamond className="w-5 h-5" />
            <span className="text-sm font-medium tracking-wide uppercase">Products</span>
          </div>
        </Link>
        <Link href="/admin/orders">
          <div onClick={() => setIsMobileMenuOpen(false)} className={`flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition-colors ${
            location === '/admin/orders' ? 'bg-[#D4AF37]/10 text-[#D4AF37]' : 'text-muted-foreground hover:bg-white/5 hover:text-white'
          }`}>
            <ShoppingBag className="w-5 h-5" />
            <span className="text-sm font-medium tracking-wide uppercase">Orders</span>
          </div>
        </Link>
      </nav>

      <div className="p-4 border-t border-white/10">
        <button 
          onClick={() => {
            sessionStorage.removeItem("adminAuthenticated");
            setLocation("/admin");
          }}
          className="flex items-center gap-3 px-4 py-3 rounded-lg w-full text-muted-foreground hover:bg-white/5 hover:text-destructive transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span className="text-sm font-medium tracking-wide uppercase">Sign Out</span>
        </button>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col md:flex-row">
      {/* Mobile Header */}
      <div className="md:hidden h-16 border-b border-white/10 flex items-center px-4 bg-[#111111] shrink-0 sticky top-0 z-40">
        <button 
          onClick={() => setIsMobileMenuOpen(true)}
          className="text-muted-foreground hover:text-white"
        >
          <Menu className="w-6 h-6" />
        </button>
        <div className="flex-1 text-center pr-6">
          <h1 className="text-sm font-serif tracking-widest uppercase text-[#D4AF37]">
            House of Prime
          </h1>
        </div>
      </div>

      {/* Desktop Sidebar */}
      <aside className="w-64 border-r border-white/10 bg-[#111111] hidden md:flex flex-col shrink-0 fixed top-0 bottom-0 left-0">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="md:hidden fixed inset-0 bg-black/80 z-40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="md:hidden fixed top-0 bottom-0 left-0 w-64 bg-[#111111] z-50 flex flex-col border-r border-white/10"
            >
              <SidebarContent />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 bg-[#050505] min-h-screen">
        <motion.div
          key={location}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 md:p-8 lg:p-12"
        >
          {children}
        </motion.div>
      </main>
    </div>
  );
}
