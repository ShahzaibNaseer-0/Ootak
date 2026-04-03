import { useEffect } from "react";
import Lenis from "lenis";
import { CustomCursor } from "./components/CustomCursor";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { FeaturedDishes } from "./components/FeaturedDishes";
import { Menu } from "./components/Menu";
import { Reviews } from "./components/Reviews";
import { Gallery } from "./components/Gallery";
import { Location } from "./components/Location";
import { OrderCTA } from "./components/OrderCTA";
import { Footer } from "./components/Footer";
import { LoadingScreen } from "./components/LoadingScreen";

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.5,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <main className="bg-luxury-black min-h-screen selection:bg-gold selection:text-luxury-black">
      <LoadingScreen />
      <CustomCursor />
      <Navbar />
      <Hero />
      <About />
      <FeaturedDishes />
      <Menu />
      <Reviews />
      <Gallery />
      <Location />
      <OrderCTA />
      <Footer />
    </main>
  );
}
