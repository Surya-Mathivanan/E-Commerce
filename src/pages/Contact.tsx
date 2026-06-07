import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { MapPin, Phone, Mail, Clock, Instagram, MessageCircle } from "lucide-react";

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
  </svg>
);

export default function Contact() {
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    // We allow the native form submission to happen for FormSubmit.co
    // But we show a toast right before it redirects.
    toast({
      title: "Sending Message...",
      description: "You will be redirected shortly.",
    });
  };

  return (
    <div className="container mx-auto px-4 md:px-6 py-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <h1 className="text-4xl md:text-5xl font-serif uppercase tracking-widest bg-gradient-to-br from-[#D4AF37] to-[#F5E27A] text-transparent bg-clip-text mb-4">
          Contact The House
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Whether you are seeking a specific piece, require assistance with an order, or wish to arrange a private viewing, our concierge is at your service.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
        {/* Contact Information & Boutiques */}
        <div className="space-y-12">
          <div>
            <h2 className="text-2xl font-serif uppercase tracking-widest mb-6">Client Services</h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <Phone className="w-5 h-5 text-[#D4AF37] mt-1" />
                <div>
                  <p className="font-medium text-foreground">Call Us</p>
                  <p className="text-muted-foreground mb-1">+91 93448 59103</p>
                  <p className="text-sm text-muted-foreground/70">Monday - Saturday, 9am - 8pm IST</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="w-5 h-5 text-[#D4AF37] mt-1" />
                <div>
                  <p className="font-medium text-foreground">Email</p>
                  <p className="text-muted-foreground">kit26.ad59@gmail.com</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-serif uppercase tracking-widest mb-6">Flagship Boutique</h2>
            <div className="bg-[#111] border border-white/5 p-6 rounded-xl space-y-4">
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-[#D4AF37] mt-1" />
                <div>
                  <p className="font-medium text-foreground">Tiruppur</p>
                  <p className="text-muted-foreground">Tiruppur District</p>
                  <p className="text-muted-foreground">Tamil Nadu, India</p>
                </div>
              </div>
              <div className="flex items-start gap-4 pt-4 border-t border-white/5">
                <Clock className="w-5 h-5 text-[#D4AF37] mt-1" />
                <div>
                  <p className="text-sm text-muted-foreground">Mon - Sat: 10:00 AM - 7:00 PM</p>
                  <p className="text-sm text-muted-foreground">Sunday: 12:00 PM - 6:00 PM</p>
                  <p className="text-xs text-[#D4AF37] mt-2 italic">* Private appointments available</p>
                </div>
              </div>
            </div>
          </div>

          <div>
             <h2 className="text-2xl font-serif uppercase tracking-widest mb-6">Connect With Us</h2>
             <div className="flex gap-4">
               <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="bg-[#111] border border-white/10 p-4 rounded-full hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors">
                 <Instagram className="w-6 h-6" />
               </a>
               <a href="https://wa.me/919344859103" target="_blank" rel="noopener noreferrer" className="bg-[#111] border border-white/10 p-4 rounded-full hover:border-[#25D366] hover:text-[#25D366] transition-colors">
                 <WhatsAppIcon className="w-6 h-6" />
               </a>
             </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-[#111] border border-white/10 rounded-2xl p-8 shadow-2xl">
          <h2 className="text-2xl font-serif uppercase tracking-widest mb-6">Send a Message</h2>
          <form action="https://formsubmit.co/kit26.ad59@gmail.com" method="POST" onSubmit={handleSubmit} className="space-y-6">
            <input type="hidden" name="_subject" value="New Inquiry from House of Prime" />
            <input type="hidden" name="_captcha" value="false" />
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-muted-foreground">First Name</label>
                <Input name="First Name" required className="bg-black border-white/10 h-12" />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-muted-foreground">Last Name</label>
                <Input name="Last Name" required className="bg-black border-white/10 h-12" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wider text-muted-foreground">Email</label>
              <Input type="email" name="email" required className="bg-black border-white/10 h-12" />
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wider text-muted-foreground">Subject</label>
              <select name="Category" required className="w-full bg-black border border-white/10 rounded-md h-12 px-3 text-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF37]/50 text-foreground">
                <option value="">Select a topic...</option>
                <option value="Product Inquiry">Product Inquiry</option>
                <option value="Book an Appointment">Book an Appointment</option>
                <option value="Order Status">Order Status</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wider text-muted-foreground">Message</label>
              <textarea 
                name="message"
                required 
                rows={5}
                className="w-full bg-black border border-white/10 rounded-md p-4 text-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF37]/50"
              />
            </div>

            <Button 
              type="submit" 
              className="w-full h-14 bg-gradient-to-r from-[#D4AF37] to-[#F5E27A] text-black uppercase tracking-widest text-sm hover:brightness-110"
            >
              Send Message
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
