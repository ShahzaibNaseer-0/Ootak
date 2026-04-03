import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "Ahmed Khan",
    role: "Food Critic",
    text: "OOTAK is a revelation. The mutton karahi is easily the best in Islamabad. The smoky aroma and the perfect blend of spices are unmatched.",
    rating: 5,
  },
  {
    name: "Sara Malik",
    role: "Regular Guest",
    text: "The ambiance is just as good as the food. A truly premium experience that doesn't compromise on the authentic desi taste.",
    rating: 5,
  },
  {
    name: "Zainab Ali",
    role: "Influencer",
    text: "If you're looking for a place to impress your guests, OOTAK is it. The service is impeccable and the BBQ is to die for.",
    rating: 5,
  },
];

export function Reviews() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="reviews" className="py-24 md:py-40 bg-luxury-black relative overflow-hidden">
      {/* Floating Particles */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -100, 0],
              opacity: [0, 0.5, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 5 + 5,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
            className="absolute w-1 h-1 bg-gold rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="w-20 h-20 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-12 border border-gold/20"
        >
          <Quote className="text-gold" size={32} />
        </motion.div>

        <div className="relative h-[300px] md:h-[250px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="space-y-8"
            >
              <div className="flex justify-center gap-1">
                {[...Array(reviews[activeIndex].rating)].map((_, i) => (
                  <Star key={i} className="text-gold fill-gold" size={20} />
                ))}
              </div>
              <p className="text-2xl md:text-3xl font-serif italic text-white leading-relaxed">
                "{reviews[activeIndex].text}"
              </p>
              <div>
                <h4 className="text-lg font-serif font-bold text-gold">{reviews[activeIndex].name}</h4>
                <p className="text-xs font-display uppercase tracking-widest text-white/40">{reviews[activeIndex].role}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Indicators */}
        <div className="flex justify-center gap-4 mt-12">
          {reviews.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className="group relative w-12 h-1 bg-white/10 rounded-full overflow-hidden transition-all hover:bg-white/20"
            >
              {activeIndex === i && (
                <motion.div
                  layoutId="indicator"
                  className="absolute inset-0 bg-gold"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
