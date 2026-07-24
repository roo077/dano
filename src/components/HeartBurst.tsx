import { motion, AnimatePresence } from 'motion/react';
import { Heart } from 'lucide-react';
import { useState, useEffect } from 'react';

export function HeartBurst({ trigger }: { trigger: number }) {
  const [bursts, setBursts] = useState<Array<{ id: string; x: number; y: number; delay: number; scale: number; rotation: number; color: string }>>([]);

  useEffect(() => {
    if (trigger > 0) {
      const colors = ['#d63384', '#ff85a1', '#ffb3c1', '#ffcad4'];
      const newHearts = Array.from({ length: 25 }).map((_, i) => ({
        id: `${trigger}-${i}`,
        x: Math.random() * window.innerWidth,
        y: window.innerHeight + 50,
        delay: Math.random() * 0.4,
        scale: Math.random() * 1.5 + 0.5,
        rotation: Math.random() * 360,
        color: colors[Math.floor(Math.random() * colors.length)],
      }));
      setBursts(prev => [...prev, ...newHearts]);

      setTimeout(() => {
        setBursts(prev => prev.filter(h => !h.id.startsWith(`${trigger}-`)));
      }, 4000);
    }
  }, [trigger]);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      <AnimatePresence>
        {bursts.map(heart => (
          <motion.div
            key={heart.id}
            initial={{ x: heart.x, y: heart.y, scale: 0, rotate: 0, opacity: 1 }}
            animate={{ 
              y: -100,
              x: heart.x + (Math.random() - 0.5) * 300,
              scale: heart.scale,
              rotate: heart.rotation,
              opacity: 0
            }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 2.5 + Math.random(),
              delay: heart.delay,
              ease: "easeOut"
            }}
            className="absolute"
            style={{ color: heart.color }}
          >
            <Heart size={32} fill="currentColor" />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
