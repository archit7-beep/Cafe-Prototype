'use client';
import { useState, useRef, useEffect } from 'react';
import { products } from '@/data/products';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductBottleScroll from '@/components/ProductBottleScroll';
import ProductDetails from '@/components/ProductDetails';
import BuyNow from '@/components/BuyNow';
import MenuSection from '@/components/MenuSection';

function Marquee() {
  const items = ['EST. 2019', 'ROASTED WITH PRECISION', 'SINGLE ORIGIN', 'ETHICALLY SOURCED', 'SMALL BATCH', 'PARIS · TOKYO · NEW YORK'];
  return (
    <div className="relative overflow-hidden py-4 md:py-6 bg-surface-low">
      <div className="flex whitespace-nowrap" style={{ animation: 'marquee 30s linear infinite' }}>
        {[...items, ...items].map((item, i) => (
          <span key={i} className="mx-8 text-[10px] md:text-[11px] uppercase tracking-luxury text-on-surface-variant/20 font-medium flex items-center gap-8">
            {item}
            <span className="w-1 h-1 bg-gold-400/25 rotate-45" />
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const containerRef = useRef(null);

  const product = products[currentIndex];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % products.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + products.length) % products.length);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentIndex]);

  return (
    <main className="bg-surface min-h-screen text-on-surface">
      <Navbar />

      <AnimatePresence mode="wait">
        <motion.div
          key={product.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="relative"
          ref={containerRef}
        >
          {/* 1. SCROLL STORY SECTION */}
          <div className="relative">
            <ProductBottleScroll
              folderPath={product.folderPath}
              numFrames={147}
            />
          </div>

          {/* Marquee Divider */}
          <Marquee />

          {/* 2. DETAILS & COMMERCE */}
          <div className="relative z-10 bg-surface">
            <ProductDetails product={product} />
            <BuyNow product={product} />
          </div>

          {/* 3. MENU SECTION */}
          <MenuSection />
        </motion.div>
      </AnimatePresence>

      {/* NAVIGATION CONTROLS */}
      <div className="fixed bottom-4 md:bottom-8 left-1/2 -translate-x-1/2 z-50 flex items-center gap-4 md:gap-6 backdrop-blur-[20px] bg-[#221F1E]/70 px-4 md:px-5 py-2 md:py-2.5 rounded-full shadow-2xl">
        <button onClick={handlePrev} className="hover:text-gold-400 transition-colors text-on-surface-variant/50 hover:scale-110 active:scale-95 transition-transform p-1">
          <ChevronLeft size={18} strokeWidth={1.5} />
        </button>

        <div className="flex gap-2 items-center">
          {products.map((p, i) => (
            <button
              key={p.id}
              onClick={() => setCurrentIndex(i)}
              className="group relative p-1 md:p-0"
            >
              <div className={`h-1.5 transition-all duration-500 ${i === currentIndex
                  ? 'bg-gold-400 w-6 md:w-8 glow-gold rounded-full'
                  : 'bg-on-surface-variant/15 w-1.5 hover:bg-on-surface-variant/40 rounded-full'
                }`} />

              {/* Tooltip */}
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none hidden md:block">
                <div className="bg-surface-high text-on-surface text-[9px] uppercase tracking-luxury px-3 py-1.5 rounded-lg whitespace-nowrap">
                  {p.name}
                </div>
              </div>
            </button>
          ))}
        </div>

        <button onClick={handleNext} className="hover:text-gold-400 transition-colors text-on-surface-variant/50 hover:scale-110 active:scale-95 transition-transform p-1">
          <ChevronRight size={18} strokeWidth={1.5} />
        </button>
      </div>

      <Footer />
    </main>
  );
}
