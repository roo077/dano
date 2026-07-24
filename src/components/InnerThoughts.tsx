import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ChevronLeft, ChevronRight, Moon, Star } from 'lucide-react';
import React, { useState, useEffect } from 'react';

const THOUGHTS_TEXTS = [
  "the place i was in, lost and working every waking hour...and here she came...the sweetest girl<3",
  "i had forgotten how it felt to be chosen, then i met her...not when i had everything together...but especially when i didnt, i felt reborn,",
  "her teaching me how to be human again, in a world where i felt unease and unfamiliar, she made it all feel like home<3",
  "and now just how you a human brain cant think of a new color, or cant think of something out of their human capacity...thats how life it is for me without her"
];

export function InnerThoughts({ onBack, onComplete }: { onBack: () => void; onComplete: () => void; key?: React.Key }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    if (currentIndex < THOUGHTS_TEXTS.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      onComplete();
    }
  };

  const prevSlide = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    } else {
      onBack();
    }
  };

  return (
    <motion.div
      key="inner-thoughts"
      initial={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
      exit={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
      transition={{ duration: 1.2, ease: "easeInOut" }}
      className="absolute inset-0 w-full h-full bg-[#fff5f5] text-[#4a3b3b] font-serif flex flex-col items-center justify-center overflow-hidden z-20"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-[#ffe5ec]/30 via-transparent to-[#fdf2f2]/90 pointer-events-none" />
      
      <FloatingStars />

      <div className="relative z-10 w-full max-w-4xl px-6 flex flex-col items-center">
        <motion.div 
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="mb-12 flex flex-col items-center gap-4"
        >
          <div className="flex gap-4 text-[#d63384]">
            <Star className="fill-current animate-pulse opacity-70" size={20} />
            <Moon className="fill-current" size={28} />
            <Star className="fill-current animate-pulse opacity-70" size={20} />
          </div>
          <h2 className="text-sm md:text-base uppercase tracking-[0.4em] text-[#d63384] font-sans font-bold text-center">
            Some inner thoughts I had...
          </h2>
        </motion.div>

        <div className="relative w-full h-[350px] md:h-[400px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, rotateY: 90, z: -200 }}
              animate={{ opacity: 1, rotateY: 0, z: 0 }}
              exit={{ opacity: 0, rotateY: -90, z: -200 }}
              transition={{ duration: 0.8, type: "spring", bounce: 0.3 }}
              className="absolute w-full max-w-2xl px-4 md:px-0"
            >
              <div className="bg-white/80 backdrop-blur-xl p-8 md:p-14 rounded-[32px] md:rounded-[40px] shadow-2xl shadow-[#ffcad4]/30 border-2 border-[#ffb3c1] relative overflow-hidden group">
                {/* Decorative corners */}
                <div className="absolute top-0 left-0 w-12 md:w-16 h-12 md:h-16 border-t-4 border-l-4 border-[#ff85a1] rounded-tl-[28px] md:rounded-tl-[36px] opacity-30 m-2 transition-all group-hover:scale-110 group-hover:opacity-60" />
                <div className="absolute bottom-0 right-0 w-12 md:w-16 h-12 md:h-16 border-b-4 border-r-4 border-[#ff85a1] rounded-br-[28px] md:rounded-br-[36px] opacity-30 m-2 transition-all group-hover:scale-110 group-hover:opacity-60" />
                
                <Sparkles className="absolute top-6 right-6 md:top-8 md:right-8 text-[#ff85a1] opacity-40 group-hover:animate-spin" size={28} />
                
                <p className="text-lg md:text-3xl text-[#5e503f] leading-loose italic text-center relative z-10">
                  "{THOUGHTS_TEXTS[currentIndex]}"
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-8 md:mt-12 flex items-center justify-center gap-6 md:gap-12 relative z-10">
          <button
            onClick={prevSlide}
            className="p-3 md:p-4 rounded-full transition-all border-2 border-[#ffb3c1] bg-white text-[#ff85a1] hover:bg-[#fff5f5] hover:text-[#d63384] hover:scale-110 shadow-lg"
            aria-label="Previous"
          >
            <ChevronLeft className="w-6 h-6 md:w-7 md:h-7" />
          </button>
          
          <div className="flex gap-2.5 md:gap-4 flex-wrap justify-center">
            {THOUGHTS_TEXTS.map((_, i) => (
              <motion.div
                key={i}
                initial={false}
                animate={{ 
                  scale: i === currentIndex ? 1.5 : 1,
                  backgroundColor: i === currentIndex ? '#d63384' : '#ffcad4'
                }}
                className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full"
              />
            ))}
          </div>

          <button
            onClick={nextSlide}
            className="p-3 md:p-4 rounded-full transition-all border-2 border-[#ffb3c1] bg-white text-[#ff85a1] hover:bg-[#fff5f5] hover:text-[#d63384] hover:scale-110 shadow-lg"
            aria-label="Next"
          >
            <ChevronRight className="w-6 h-6 md:w-7 md:h-7" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

function FloatingStars() {
  const [stars, setStars] = useState<Array<{ id: number; x: number; y: number; size: number; delay: number; duration: number }>>([]);

  useEffect(() => {
    const newStars = Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 12 + 8,
      delay: Math.random() * 5,
      duration: Math.random() * 5 + 5
    }));
    setStars(newStars);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute text-[#ffb3c1]/60"
          style={{ left: `${star.x}%`, top: `${star.y}%` }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.8, 0.2],
            scale: [1, 1.2, 1],
            rotate: [0, 90, 180]
          }}
          transition={{
            duration: star.duration,
            repeat: Infinity,
            delay: star.delay,
            ease: "easeInOut"
          }}
        >
          <Star size={star.size} fill="currentColor" />
        </motion.div>
      ))}
    </div>
  );
}
