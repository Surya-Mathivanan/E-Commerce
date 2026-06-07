import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Mail, Phone, Chrome, Eye, EyeOff, Loader2, Shield } from "lucide-react";
import { Link } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import { useAuthModal } from "@/context/AuthModalContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Tab = "google" | "email" | "phone";
type EmailMode = "signin" | "signup";

export function AuthModal() {
  const { isOpen, closeAuthModal, triggerSuccess } = useAuthModal();
  const { signInWithGoogle, signInWithEmail, signUpWithEmail, sendOTP, verifyOTP } = useAuth();

  const [tab, setTab] = useState<Tab>("google");
  const [emailMode, setEmailMode] = useState<EmailMode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const resetState = () => {
    setEmail("");
    setPassword("");
    setPhone("");
    setOtp("");
    setOtpSent(false);
    setError(null);
    setSuccessMessage(null);
    setIsLoading(false);
  };

  const handleClose = () => {
    resetState();
    closeAuthModal();
  };

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    setError(null);
    await signInWithGoogle();
    // Redirect happens via OAuth, triggerSuccess is called on redirect
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    const fn = emailMode === "signin" ? signInWithEmail : signUpWithEmail;
    const { error } = await fn(email, password);

    if (error) {
      setError(error.message);
      setIsLoading(false);
    } else {
      if (emailMode === "signup") {
        setSuccessMessage("Check your email to confirm your account!");
      } else {
        triggerSuccess();
      }
      setIsLoading(false);
    }
  };

  const handleSendOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    const formatted = phone.startsWith("+") ? phone : `+91${phone}`;
    const { error } = await sendOTP(formatted);
    if (error) {
      setError(error.message);
    } else {
      setOtpSent(true);
      setSuccessMessage("OTP sent to your phone!");
    }
    setIsLoading(false);
  };

  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    const formatted = phone.startsWith("+") ? phone : `+91${phone}`;
    const { error } = await verifyOTP(formatted, otp);
    if (error) {
      setError(error.message);
      setIsLoading(false);
    } else {
      triggerSuccess();
    }
  };

  const TABS: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: "google", label: "Google", icon: <Chrome className="w-4 h-4" /> },
    { id: "email", label: "Email", icon: <Mail className="w-4 h-4" /> },
    { id: "phone", label: "Phone", icon: <Phone className="w-4 h-4" /> },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[100]"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed inset-0 z-[101] flex items-center justify-center p-4"
          >
            <div className="w-full max-w-md bg-[#0a0a0a] border border-white/10 rounded-2xl shadow-2xl overflow-hidden">
              {/* Header */}
              <div className="relative p-8 pb-0">
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); handleClose(); }}
                  className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors z-[110]"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
                <h2 className="text-2xl font-serif uppercase tracking-widest bg-gradient-to-br from-[#D4AF37] to-[#F5E27A] text-transparent bg-clip-text mb-1">
                  Welcome Back
                </h2>
                <p className="text-muted-foreground text-sm">Sign in to your HouseOfPrime account</p>
              </div>

              {/* Tabs */}
              <div className="flex gap-1 mx-8 mt-6 bg-[#111111] rounded-lg p-1">
                {TABS.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => { setTab(t.id); resetState(); }}
                    className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-md text-xs uppercase tracking-wider font-medium transition-all duration-200 ${
                      tab === t.id
                        ? "bg-[#D4AF37] text-black"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {t.icon}
                    {t.label}
                  </button>
                ))}
              </div>

              {/* Content */}
              <div className="p-8 pt-6">
                {error && (
                  <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm">
                    {error}
                  </div>
                )}
                {successMessage && (
                  <div className="mb-4 p-3 bg-green-500/10 border border-green-500/30 rounded-lg text-green-400 text-sm">
                    {successMessage}
                  </div>
                )}

                {/* Google Tab */}
                {tab === "google" && (
                  <div className="space-y-4">
                    <p className="text-muted-foreground text-sm text-center">
                      Continue with your Google account for a seamless experience.
                    </p>
                    <Button
                      onClick={handleGoogleSignIn}
                      disabled={isLoading}
                      className="w-full h-12 bg-white text-black hover:bg-gray-100 font-medium flex items-center justify-center gap-3"
                    >
                      {isLoading ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden>
                          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                        </svg>
                      )}
                      Continue with Google
                    </Button>
                  </div>
                )}

                {/* Email Tab */}
                {tab === "email" && (
                  <form onSubmit={handleEmailSubmit} className="space-y-4">
                    <div className="flex rounded-lg overflow-hidden border border-white/10 text-xs">
                      <button
                        type="button"
                        onClick={() => setEmailMode("signin")}
                        className={`flex-1 py-2 uppercase tracking-wider transition-colors ${
                          emailMode === "signin" ? "bg-[#D4AF37] text-black" : "text-muted-foreground"
                        }`}
                      >
                        Sign In
                      </button>
                      <button
                        type="button"
                        onClick={() => setEmailMode("signup")}
                        className={`flex-1 py-2 uppercase tracking-wider transition-colors ${
                          emailMode === "signup" ? "bg-[#D4AF37] text-black" : "text-muted-foreground"
                        }`}
                      >
                        Register
                      </button>
                    </div>
                    <div>
                      <label className="text-xs uppercase tracking-wider text-muted-foreground block mb-1">Email</label>
                      <Input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        placeholder="your@email.com"
                        className="bg-[#111111] border-white/10 h-11 focus-visible:ring-[#D4AF37]/50"
                      />
                    </div>
                    <div>
                      <label className="text-xs uppercase tracking-wider text-muted-foreground block mb-1">Password</label>
                      <div className="relative">
                        <Input
                          type={showPassword ? "text" : "password"}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          required
                          placeholder="••••••••"
                          className="bg-[#111111] border-white/10 h-11 focus-visible:ring-[#D4AF37]/50 pr-10"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>
                    <Button
                      type="submit"
                      disabled={isLoading}
                      className="w-full h-12 bg-gradient-to-r from-[#D4AF37] to-[#F5E27A] text-black font-medium uppercase tracking-wider hover:brightness-110"
                    >
                      {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : emailMode === "signin" ? "Sign In" : "Create Account"}
                    </Button>
                  </form>
                )}

                {/* Phone OTP Tab */}
                {tab === "phone" && (
                  <div className="space-y-4">
                    {!otpSent ? (
                      <form onSubmit={handleSendOTP} className="space-y-4">
                        <div>
                          <label className="text-xs uppercase tracking-wider text-muted-foreground block mb-1">Phone Number</label>
                          <div className="flex gap-2">
                            <div className="bg-[#111111] border border-white/10 rounded-md px-3 flex items-center text-sm text-muted-foreground whitespace-nowrap">+91</div>
                            <Input
                              type="tel"
                              value={phone}
                              onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                              required
                              placeholder="9876543210"
                              maxLength={10}
                              className="bg-[#111111] border-white/10 h-11 focus-visible:ring-[#D4AF37]/50"
                            />
                          </div>
                        </div>
                        <Button
                          type="submit"
                          disabled={isLoading || phone.length < 10}
                          className="w-full h-12 bg-gradient-to-r from-[#D4AF37] to-[#F5E27A] text-black font-medium uppercase tracking-wider hover:brightness-110"
                        >
                          {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Send OTP"}
                        </Button>
                      </form>
                    ) : (
                      <form onSubmit={handleVerifyOTP} className="space-y-4">
                        <p className="text-sm text-muted-foreground">Enter the 6-digit OTP sent to +91{phone}</p>
                        <div>
                          <label className="text-xs uppercase tracking-wider text-muted-foreground block mb-1">OTP Code</label>
                          <Input
                            type="text"
                            inputMode="numeric"
                            value={otp}
                            onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                            required
                            maxLength={6}
                            placeholder="000000"
                            className="bg-[#111111] border-white/10 h-11 text-center text-xl tracking-[0.5em] focus-visible:ring-[#D4AF37]/50 font-mono"
                          />
                        </div>
                        <Button
                          type="submit"
                          disabled={isLoading || otp.length < 6}
                          className="w-full h-12 bg-gradient-to-r from-[#D4AF37] to-[#F5E27A] text-black font-medium uppercase tracking-wider hover:brightness-110"
                        >
                          {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Verify OTP"}
                        </Button>
                        <button
                          type="button"
                          onClick={() => { setOtpSent(false); setOtp(""); setError(null); }}
                          className="text-xs text-muted-foreground hover:text-[#D4AF37] transition-colors w-full text-center"
                        >
                          Change phone number
                        </button>
                      </form>
                    )}
                  </div>
                )}
              </div>

              {/* Admin Access Footer */}
              <div className="px-8 pb-5 border-t border-white/5 pt-4">
                <Link href="/admin">
                  <button
                    onClick={handleClose}
                    className="flex items-center gap-1.5 text-xs text-muted-foreground/50 hover:text-[#D4AF37]/70 transition-colors w-full justify-center group"
                  >
                    <Shield className="w-3 h-3 group-hover:text-[#D4AF37]/70 transition-colors" />
                    Admin Access
                  </button>
                </Link>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
