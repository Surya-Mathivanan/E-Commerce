import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const CONTENT = {
  privacy: {
    title: "Privacy Policy",
    body: (
      <div className="space-y-6 text-muted-foreground leading-relaxed">
        <p>At House of Prime Jewels, we are committed to protecting your privacy and ensuring the security of your personal information.</p>
        <h3 className="text-foreground font-serif text-xl mt-8 mb-4">Information Collection</h3>
        <p>We collect information when you register on our site, place an order, subscribe to our newsletter, or fill out a form. This may include your name, email address, mailing address, phone number, or credit card information.</p>
        <h3 className="text-foreground font-serif text-xl mt-8 mb-4">How We Use Your Information</h3>
        <p>Any of the information we collect from you may be used to personalize your experience, improve our website, process transactions, or send periodic emails regarding your order or other products and services.</p>
        <h3 className="text-foreground font-serif text-xl mt-8 mb-4">Information Protection</h3>
        <p>We implement a variety of security measures to maintain the safety of your personal information when you place an order or enter, submit, or access your personal information.</p>
      </div>
    )
  },
  terms: {
    title: "Terms of Service",
    body: (
      <div className="space-y-6 text-muted-foreground leading-relaxed">
        <p>Welcome to House of Prime Jewels. By accessing or using our website, you agree to be bound by these Terms of Service.</p>
        <h3 className="text-foreground font-serif text-xl mt-8 mb-4">Use of the Site</h3>
        <p>You may use our site only for lawful purposes. You are responsible for ensuring that your use of the site complies with all applicable laws and regulations.</p>
        <h3 className="text-foreground font-serif text-xl mt-8 mb-4">Intellectual Property</h3>
        <p>All content included on this site, such as text, graphics, logos, images, and software, is the property of House of Prime Jewels and protected by international copyright laws.</p>
        <h3 className="text-foreground font-serif text-xl mt-8 mb-4">Product Information</h3>
        <p>We make every effort to display as accurately as possible the colors and images of our products. However, we cannot guarantee that your computer monitor's display of any color will be accurate.</p>
      </div>
    )
  },
  care: {
    title: "Care & Repair",
    body: (
      <div className="space-y-6 text-muted-foreground leading-relaxed">
        <p>House of Prime jewelry is crafted to the highest standards. With proper care, your pieces will last for generations.</p>
        <h3 className="text-foreground font-serif text-xl mt-8 mb-4">Daily Care</h3>
        <p>We recommend removing your jewelry before engaging in physical activities, bathing, or sleeping. Avoid exposing your pieces to harsh chemicals, perfumes, or cosmetics.</p>
        <h3 className="text-foreground font-serif text-xl mt-8 mb-4">Cleaning</h3>
        <p>Gently clean your diamond and gold jewelry with a soft brush, warm water, and mild soap. For delicate gemstones, please consult our concierge for specific care instructions.</p>
        <h3 className="text-foreground font-serif text-xl mt-8 mb-4">Repair Services</h3>
        <p>We offer comprehensive repair and maintenance services for all House of Prime creations, including complimentary lifetime cleaning and prong inspection at any of our boutiques.</p>
      </div>
    )
  },
  sizing: {
    title: "Ring Sizing Guide",
    body: (
      <div className="space-y-6 text-muted-foreground leading-relaxed">
        <p>Finding the perfect fit is essential for the comfort and security of your ring.</p>
        <h3 className="text-foreground font-serif text-xl mt-8 mb-4">How to Measure</h3>
        <p>Your ring should fit comfortably—snug enough so it will not fall off, but loose enough to slide over your knuckle. Temperature and time of day can affect your finger size. Measure your finger at the end of the day when it is warm.</p>
        <h3 className="text-foreground font-serif text-xl mt-8 mb-4">Complimentary Resizing</h3>
        <p>We offer one complimentary resizing for all engagement rings and most standard bands within 60 days of purchase.</p>
      </div>
    )
  },
  careers: {
    title: "Careers at House of Prime",
    body: (
      <div className="space-y-6 text-muted-foreground leading-relaxed">
        <p>Join a team dedicated to the art of perfection.</p>
        <h3 className="text-foreground font-serif text-xl mt-8 mb-4">Our Culture</h3>
        <p>At House of Prime, we cultivate an environment of creativity, precision, and mutual respect. We seek individuals who share our passion for high jewelry and exceptional client service.</p>
        <h3 className="text-foreground font-serif text-xl mt-8 mb-4">Current Opportunities</h3>
        <p>We are currently seeking passionate professionals for our New York flagship and our private ateliers. Please send your resume and cover letter to careers@houseofprime.com.</p>
      </div>
    )
  }
};

type PageKey = keyof typeof CONTENT;

export default function Legal() {
  const [page, setPage] = useState<PageKey>("privacy");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const pageParam = params.get("page") as PageKey;
    if (pageParam && CONTENT[pageParam]) {
      setPage(pageParam);
    }
  }, []);

  const content = CONTENT[page];

  return (
    <div className="container mx-auto px-4 md:px-6 py-12 md:py-24 max-w-4xl">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-4xl md:text-5xl font-serif uppercase tracking-widest bg-gradient-to-br from-[#D4AF37] to-[#F5E27A] text-transparent bg-clip-text mb-12 text-center border-b border-white/10 pb-8">
          {content.title}
        </h1>
        
        <div className="prose prose-invert max-w-none prose-p:text-muted-foreground prose-p:leading-relaxed">
          {content.body}
        </div>
      </motion.div>
    </div>
  );
}
