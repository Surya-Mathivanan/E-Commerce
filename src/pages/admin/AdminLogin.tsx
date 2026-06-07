import { useState } from "react";
import { useLocation, Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { LockKeyhole, Eye, EyeOff, ArrowLeft, ShieldCheck, Loader2 } from "lucide-react";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    // Simulate a brief async check (mirrors a real API call UX)
    await new Promise((r) => setTimeout(r, 600));

    const adminEmail = import.meta.env.VITE_ADMIN_EMAIL;
    const adminPassword = import.meta.env.VITE_ADMIN_PASSWORD;

    if (!adminEmail || !adminPassword) {
      setError("Admin credentials are not configured. Please set VITE_ADMIN_EMAIL and VITE_ADMIN_PASSWORD in your .env file.");
      setIsLoading(false);
      return;
    }

    if (email === adminEmail && password === adminPassword) {
      sessionStorage.setItem("adminAuthenticated", "true");
      sessionStorage.setItem("adminEmail", email);
      toast({
        title: "Access Granted",
        description: "Welcome to the House of Prime Atelier.",
      });
      setLocation("/admin/dashboard");
    } else {
      setError("Invalid credentials. Please verify your admin email and password.");
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center relative overflow-hidden">
      {/* Background ambient light */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#D4AF37]/5 rounded-full blur-[150px] pointer-events-none" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#FF4FA3]/3 rounded-full blur-[150px] pointer-events-none" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "radial-gradient(#D4AF37 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      {/* Back to store link */}
      <Link href="/">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="absolute top-8 left-8 flex items-center gap-2 text-muted-foreground hover:text-[#D4AF37] transition-colors cursor-pointer group z-10"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span className="text-sm uppercase tracking-widest">Back to Store</span>
        </motion.div>
      </Link>

      <div className="w-full max-w-md relative z-10 px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Logo / Branding */}
          <div className="text-center mb-10">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="w-20 h-20 rounded-2xl border border-[#D4AF37]/30 flex items-center justify-center mx-auto mb-6 bg-[#D4AF37]/5 backdrop-blur-sm shadow-[0_0_40px_rgba(212,175,55,0.1)]"
            >
              <LockKeyhole className="w-9 h-9 text-[#D4AF37]" />
            </motion.div>
            <h1 className="text-3xl font-serif uppercase tracking-widest bg-gradient-to-br from-[#D4AF37] via-[#F5E27A] to-[#D4AF37] text-transparent bg-clip-text mb-2">
              Admin Portal
            </h1>
            <p className="text-xs text-muted-foreground uppercase tracking-[0.3em]">
              House of Prime · Authorized Access Only
            </p>
          </div>

          {/* Card */}
          <div className="bg-[#0d0d0d]/90 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl">
            {/* Security badge */}
            <div className="flex items-center gap-2 bg-[#D4AF37]/5 border border-[#D4AF37]/20 rounded-lg px-4 py-2.5 mb-6">
              <ShieldCheck className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <span className="text-xs text-[#D4AF37]/80 uppercase tracking-wider">
                Secured admin session
              </span>
            </div>

            {/* Error message */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-5 p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm"
              >
                {error}
              </motion.div>
            )}

            <form onSubmit={handleLogin} className="space-y-5">
              <div className="space-y-2">
                <label
                  htmlFor="admin-email"
                  className="text-xs uppercase tracking-widest text-muted-foreground block"
                >
                  Admin Email
                </label>
                <Input
                  id="admin-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="username"
                  placeholder="admin@houseofjewels.com"
                  className="bg-black/50 border-white/10 h-12 focus-visible:ring-[#D4AF37]/50 placeholder:text-muted-foreground/40"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="admin-password"
                  className="text-xs uppercase tracking-widest text-muted-foreground block"
                >
                  Passcode
                </label>
                <div className="relative">
                  <Input
                    id="admin-password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    autoComplete="current-password"
                    placeholder="••••••••••••"
                    className="bg-black/50 border-white/10 h-12 focus-visible:ring-[#D4AF37]/50 pr-12 tracking-widest font-mono placeholder:tracking-normal"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <Button
                type="submit"
                disabled={isLoading || !email || !password}
                className="w-full h-13 bg-gradient-to-r from-[#D4AF37] to-[#F5E27A] text-black font-semibold tracking-widest uppercase transition-all hover:brightness-110 hover:shadow-[0_0_25px_rgba(212,175,55,0.4)] disabled:opacity-60 disabled:cursor-not-allowed h-12 mt-2"
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Verifying...
                  </span>
                ) : (
                  "Unlock Admin Panel"
                )}
              </Button>
            </form>

            <div className="mt-6 pt-5 border-t border-white/5 text-center">
              <p className="text-xs text-muted-foreground/60">
                Not an admin?{" "}
                <Link href="/">
                  <span className="text-[#D4AF37]/70 hover:text-[#D4AF37] transition-colors cursor-pointer underline underline-offset-2">
                    Return to the store
                  </span>
                </Link>
              </p>
            </div>
          </div>

          {/* Help text */}
          <p className="text-center text-xs text-muted-foreground/40 mt-6 leading-relaxed">
            Admin credentials are configured via environment variables.
            <br />
            Contact your system administrator if you need access.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
