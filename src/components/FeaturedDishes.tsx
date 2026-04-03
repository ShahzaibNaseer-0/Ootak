import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";

interface DishCardProps {
  title: string;
  price: string;
  image: string;
  tag: string;
  delay: number;
}

const DishCard: React.FC<DishCardProps> = ({ title, price, image, tag, delay }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["17.5deg", "-17.5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-17.5deg", "17.5deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay }}
      viewport={{ once: true }}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="relative group h-[500px] w-full rounded-3xl overflow-hidden cursor-pointer bg-luxury-gray border border-white/5"
    >
      <div
        style={{ transform: "translateZ(75px)", transformStyle: "preserve-3d" }}
        className="absolute inset-0 z-10 p-8 flex flex-col justify-between"
      >
        <div className="flex justify-between items-start">
          <span className="px-4 py-1.5 bg-gold/10 backdrop-blur-md border border-gold/20 text-gold text-[10px] font-display uppercase tracking-[0.2em] rounded-full">
            {tag}
          </span>
          <motion.div
            whileHover={{ rotate: 45 }}
            className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white border border-white/10"
          >
            <ArrowUpRight size={20} />
          </motion.div>
        </div>

        <div className="space-y-4">
          <h3 className="text-3xl font-serif font-bold text-white leading-tight">
            {title}
          </h3>
          <div className="flex items-center justify-between">
            <span className="text-gold font-display text-xl font-bold">{price}</span>
            <motion.button
              initial={{ opacity: 0, x: -20 }}
              whileHover={{ opacity: 1, x: 0 }}
              className="bg-gold text-luxury-black px-6 py-2 rounded-full font-display text-xs uppercase tracking-widest font-bold"
            >
              Order Now
            </motion.button>
          </div>
        </div>
      </div>

      <motion.div
        style={{ transform: "translateZ(25px)" }}
        className="absolute inset-0 z-0"
      >
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-80"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/40 to-transparent" />
      </motion.div>
    </motion.div>
  );
}

export function FeaturedDishes() {
  const dishes = [
    {
      title: "Signature Mutton Karahi",
      price: "Rs. 2,450",
      image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&q=80&w=2070",
      tag: "Best Seller",
    },
    {
      title: "Open-Fire Beef Seekh Kabab",
      price: "Rs. 1,250",
      image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=2069",
      tag: "Chef's Special",
    },
    {
      title: "Royal Peshawari Chapli Kabab",
      price: "Rs. 1,150",
      image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?auto=format&fit=crop&q=80&w=2070",
      tag: "Authentic",
    },
  ];

  return (
    <section id="featured" className="py-24 md:py-40 bg-luxury-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-gold font-display uppercase tracking-[0.3em] text-sm mb-4 block"
          >
            The Masterpieces
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-serif font-bold text-white leading-tight"
          >
            Featured <span className="text-gold italic">Signature Dishes.</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {dishes.map((dish, i) => (
            <DishCard
              key={dish.title}
              title={dish.title}
              price={dish.price}
              image={dish.image}
              tag={dish.tag}
              delay={i * 0.2}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
