import { motion } from "motion/react";
import { ShoppingCart } from "lucide-react";

export function OrderCTA() {
  return (
    <section className="py-24 md:py-40 bg-luxury-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="relative rounded-[4rem] overflow-hidden bg-gradient-to-br from-gold/20 via-warm-orange/10 to-luxury-black border border-white/10 p-12 md:p-24 text-center"
        >
          {/* Pulsing Light Animation */}
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/10 blur-[120px] rounded-full pointer-events-none"
          />

          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-gold font-display uppercase tracking-[0.4em] text-sm mb-6 block"
          >
            Ready to Feast?
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-5xl md:text-8xl font-serif font-bold text-white leading-tight mb-12"
          >
            Experience the <span className="text-gold italic">Soul of Islamabad.</span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row items-center justify-center gap-8"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group relative px-12 py-5 bg-gold text-luxury-black font-display font-bold uppercase tracking-widest text-sm rounded-full overflow-hidden transition-all hover:shadow-[0_0_50px_rgba(212,175,55,0.6)] flex items-center gap-4"
            >
              <ShoppingCart size={20} />
              <span className="relative z-10">Order Now</span>
              <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-12 py-5 border border-white/20 text-white font-display font-bold uppercase tracking-widest text-sm rounded-full hover:bg-white hover:text-luxury-black transition-all"
            >
              Book a Table
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
