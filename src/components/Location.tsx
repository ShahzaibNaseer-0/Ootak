import { motion } from "motion/react";
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter } from "lucide-react";

export function Location() {
  const contactInfo = [
    { icon: MapPin, title: "Address", text: "F-7 Markaz, Islamabad, Pakistan" },
    { icon: Phone, title: "Phone", text: "03135135811" },
    { icon: Mail, title: "Email", text: "info@ootak.pk" },
    { icon: Clock, title: "Opening Hours", text: "Mon - Sun: 12:00 PM - 12:00 AM" },
  ];

  return (
    <section id="location" className="py-24 md:py-40 bg-luxury-gray relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Map Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="relative h-[500px] rounded-3xl overflow-hidden border border-white/10 shadow-2xl group"
          >
            {/* Placeholder for Map */}
            <div className="absolute inset-0 bg-luxury-black flex items-center justify-center">
              <img
                src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=2066"
                alt="Map Background"
                className="w-full h-full object-cover opacity-40 grayscale group-hover:grayscale-0 transition-all duration-1000"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/40 to-transparent" />
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="relative z-10 w-16 h-16 bg-gold rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(212,175,55,0.6)]"
              >
                <MapPin className="text-luxury-black" size={32} />
              </motion.div>
            </div>
          </motion.div>

          {/* Info Side */}
          <div className="space-y-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <span className="text-gold font-display uppercase tracking-[0.3em] text-sm mb-4 block">Visit Us</span>
              <h2 className="text-4xl md:text-6xl font-serif font-bold text-white leading-tight mb-8">
                Find Your Way to <span className="text-gold italic">OOTAK.</span>
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {contactInfo.map((info, i) => (
                <motion.div
                  key={info.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="flex gap-4 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-luxury-black transition-all duration-500">
                    <info.icon size={20} />
                  </div>
                  <div>
                    <h4 className="text-white font-serif font-bold mb-1">{info.title}</h4>
                    <p className="text-white/40 text-sm font-light">{info.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="flex gap-4 pt-8"
            >
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-gold hover:border-gold/40 transition-all"
                >
                  <Icon size={20} />
                </motion.a>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
