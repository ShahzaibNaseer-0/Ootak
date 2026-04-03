import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

export function About() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-100, 100]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);

  return (
    <section id="about" ref={sectionRef} className="relative py-24 md:py-40 overflow-hidden bg-luxury-black">
      {/* Morphing Blobs */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
            borderRadius: ["30% 70% 70% 30% / 30% 30% 70% 70%", "50% 50% 20% 80% / 25% 80% 20% 75%", "30% 70% 70% 30% / 30% 30% 70% 70%"],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/4 -left-20 w-[600px] h-[600px] bg-gold/10 blur-[100px]"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [0, -90, 0],
            borderRadius: ["50% 50% 20% 80% / 25% 80% 20% 75%", "30% 70% 70% 30% / 30% 30% 70% 70%", "50% 50% 20% 80% / 25% 80% 20% 75%"],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-warm-orange/10 blur-[100px]"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <motion.div
            style={{ y: y1, scale }}
            className="relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=2069"
                alt="OOTAK Interior"
                className="w-full h-[600px] object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/80 to-transparent" />
            </div>
            {/* Decorative Elements */}
            <div className="absolute -top-10 -right-10 w-40 h-40 border-t-2 border-r-2 border-gold/40 rounded-tr-3xl" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 border-b-2 border-l-2 border-gold/40 rounded-bl-3xl" />
          </motion.div>

          {/* Text Side */}
          <motion.div
            style={{ y: y2 }}
            className="space-y-8"
          >
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <span className="text-gold font-display uppercase tracking-[0.3em] text-sm mb-4 block">Our Story</span>
              <h2 className="text-4xl md:text-6xl font-serif font-bold text-white leading-tight mb-8">
                Where Tradition Meets <span className="text-gold italic">Modern Luxury.</span>
              </h2>
              <div className="space-y-6 text-white/60 text-lg font-light leading-relaxed">
                <p>
                  OOTAK was born from a passion for the authentic, smoky flavors of Islamabad's traditional BBQ culture. We've taken the soul of the street and elevated it into a premium dining experience.
                </p>
                <p>
                  Every dish is a masterpiece, crafted with hand-picked spices and the finest local ingredients. Our open-fire kitchen is the heart of our restaurant, where the magic of the karahi and the sizzle of the grill come to life.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-8 pt-8"
            >
              <div>
                <span className="text-4xl font-serif font-bold text-gold block mb-2">15+</span>
                <span className="text-xs font-display uppercase tracking-widest text-white/40">Years of Heritage</span>
              </div>
              <div>
                <span className="text-4xl font-serif font-bold text-gold block mb-2">50+</span>
                <span className="text-xs font-display uppercase tracking-widest text-white/40">Signature Dishes</span>
              </div>
            </motion.div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group flex items-center gap-4 text-gold font-display uppercase tracking-widest text-sm font-bold pt-8"
            >
              Learn More About Us
              <motion.div
                animate={{ x: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="w-10 h-[1px] bg-gold"
              />
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
