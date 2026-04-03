import { motion } from "motion/react";
import { Instagram, Facebook, Twitter, Youtube } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-20 bg-luxury-black border-t border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2 space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-4xl font-serif font-bold tracking-tighter text-gold"
            >
              OOTAK<span className="text-white">.</span>
            </motion.div>
            <p className="text-white/40 text-lg font-light max-w-md leading-relaxed">
              Elevating the traditional Pakistani dining experience through authentic flavors and modern luxury.
            </p>
            <div className="flex gap-6">
              {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ y: -5, color: "#D4AF37" }}
                  className="text-white/40 transition-colors"
                >
                  <Icon size={24} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-8">
            <h4 className="text-white font-serif font-bold text-xl">Quick Links</h4>
            <ul className="space-y-4">
              {["Home", "About Us", "Our Menu", "Gallery", "Location"].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replace(" ", "-")}`} className="text-white/40 hover:text-gold transition-colors text-sm font-display uppercase tracking-widest">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-8">
            <h4 className="text-white font-serif font-bold text-xl">Newsletter</h4>
            <p className="text-white/40 text-sm font-light">Join our list for exclusive offers and updates.</p>
            <div className="relative group">
              <input
                type="email"
                placeholder="Your Email"
                className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 text-white text-sm focus:outline-none focus:border-gold/40 transition-all"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-gold text-luxury-black px-6 py-2 rounded-full font-display text-[10px] font-bold uppercase tracking-widest">
                Join
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:row items-center justify-between gap-8">
          <p className="text-white/20 text-xs font-display uppercase tracking-widest">
            © {currentYear} OOTAK Restaurant. All Rights Reserved.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-white/20 hover:text-white/40 transition-colors text-xs font-display uppercase tracking-widest">Privacy Policy</a>
            <a href="#" className="text-white/20 hover:text-white/40 transition-colors text-xs font-display uppercase tracking-widest">Terms of Service</a>
          </div>
        </div>
      </div>

      {/* Decorative Gradient Line */}
      <motion.div
        animate={{
          x: ["-100%", "100%"],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold/40 to-transparent"
      />
    </footer>
  );
}
