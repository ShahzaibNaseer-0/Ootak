import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/src/lib/utils";

const menuCategories = ["BBQ", "Karahi", "Sides", "Desserts", "Drinks"];

const menuItems = {
  BBQ: [
    { name: "Mutton Chops", price: "Rs. 2,850", desc: "Tender mutton chops marinated in secret spices and grilled over charcoal." },
    { name: "Chicken Tikka", price: "Rs. 850", desc: "Classic chicken tikka with a smoky, spicy kick." },
    { name: "Beef Seekh Kabab", price: "Rs. 1,250", desc: "Succulent beef kababs with a blend of traditional herbs." },
    { name: "Fish Tikka", price: "Rs. 1,650", desc: "Fresh river fish marinated in lemon and spices." },
  ],
  Karahi: [
    { name: "Mutton Karahi", price: "Rs. 2,450", desc: "Traditional mutton karahi cooked in a wok with fresh tomatoes and ginger." },
    { name: "Chicken Karahi", price: "Rs. 1,850", desc: "Spicy chicken karahi with a rich, thick gravy." },
    { name: "White Karahi", price: "Rs. 2,050", desc: "Creamy chicken karahi with a mild, buttery flavor." },
  ],
  Sides: [
    { name: "Garlic Naan", price: "Rs. 150", desc: "Freshly baked naan with a hint of garlic and butter." },
    { name: "Raita", price: "Rs. 250", desc: "Refreshing yogurt dip with cucumber and mint." },
    { name: "Fresh Salad", price: "Rs. 350", desc: "A mix of fresh garden vegetables." },
  ],
  Desserts: [
    { name: "Gulab Jamun", price: "Rs. 450", desc: "Warm, sweet milk dumplings in sugar syrup." },
    { name: "Kheer", price: "Rs. 550", desc: "Traditional rice pudding with nuts and saffron." },
  ],
  Drinks: [
    { name: "Mint Margarita", price: "Rs. 450", desc: "Refreshing mint and lime drink." },
    { name: "Fresh Lime", price: "Rs. 250", desc: "Classic fresh lime soda." },
    { name: "Lassi", price: "Rs. 350", desc: "Traditional yogurt-based drink." },
  ],
};

export function Menu() {
  const [activeCategory, setActiveCategory] = useState("BBQ");

  return (
    <section id="menu" className="py-24 md:py-40 bg-luxury-gray relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-gold font-display uppercase tracking-[0.3em] text-sm mb-4 block"
          >
            Our Menu
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-serif font-bold text-white leading-tight"
          >
            Discover the <span className="text-gold italic">Flavors.</span>
          </motion.h2>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-16">
          {menuCategories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "relative px-6 py-2 text-sm font-display uppercase tracking-widest transition-colors",
                activeCategory === category ? "text-gold" : "text-white/40 hover:text-white/60"
              )}
            >
              {category}
              {activeCategory === category && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 w-full h-[2px] bg-gold"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Menu Items */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
          <AnimatePresence mode="wait">
            {menuItems[activeCategory as keyof typeof menuItems].map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group flex justify-between items-start border-b border-white/5 pb-8"
              >
                <div className="space-y-2">
                  <h3 className="text-xl font-serif font-bold text-white group-hover:text-gold transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-sm text-white/40 font-light max-w-sm">
                    {item.desc}
                  </p>
                </div>
                <span className="text-gold font-display font-bold">{item.price}</span>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="mt-20 text-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-12 py-4 border border-gold text-gold font-display font-bold uppercase tracking-widest text-sm rounded-full hover:bg-gold hover:text-luxury-black transition-all"
          >
            Download Full Menu (PDF)
          </motion.button>
        </div>
      </div>
    </section>
  );
}
