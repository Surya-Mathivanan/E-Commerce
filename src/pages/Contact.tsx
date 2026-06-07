import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Contact() {
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent",
      description: "Our concierge team will respond shortly.",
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
                  <p className="text-muted-foreground mb-1">+1 (800) PRIME-JW</p>
                  <p className="text-sm text-muted-foreground/70">Monday - Saturday, 9am - 8pm EST</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="w-5 h-5 text-[#D4AF37] mt-1" />
                <div>
                  <p className="font-medium text-foreground">Email</p>
                  <p className="text-muted-foreground">concierge@houseofprime.com</p>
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
                  <p className="font-medium text-foreground">New York</p>
                  <p className="text-muted-foreground">724 5th Avenue</p>
                  <p className="text-muted-foreground">New York, NY 10019</p>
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
        </div>

        {/* Contact Form */}
        <div className="bg-[#111] border border-white/10 rounded-2xl p-8 shadow-2xl">
          <h2 className="text-2xl font-serif uppercase tracking-widest mb-6">Send a Message</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-muted-foreground">First Name</label>
                <Input required className="bg-black border-white/10 h-12" />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-muted-foreground">Last Name</label>
                <Input required className="bg-black border-white/10 h-12" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wider text-muted-foreground">Email</label>
              <Input type="email" required className="bg-black border-white/10 h-12" />
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wider text-muted-foreground">Subject</label>
              <select required className="w-full bg-black border border-white/10 rounded-md h-12 px-3 text-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF37]/50 text-foreground">
                <option value="">Select a topic...</option>
                <option value="inquiry">Product Inquiry</option>
                <option value="appointment">Book an Appointment</option>
                <option value="order">Order Status</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-wider text-muted-foreground">Message</label>
              <textarea 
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
