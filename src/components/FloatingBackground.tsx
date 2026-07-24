import { motion } from 'motion/react';
import { Heart, Flower2 } from 'lucide-react';
import { useEffect, useState } from 'react';

export function FloatingBackground() {
  const [elements, setElements] = useState<Array<{ id: number; x: number; delay: number; duration: number; type: 'heart' | 'flower'; size: number }>>([]);

  useEffect(() => {
    // Generate elements only on client side to avoid hydration mismatches if we had SSR, but here it's just to be safe
    const newElements = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 20, // Stagger start times
      duration: 15 + Math.random() * 25, // Slow float
      type: Math.random() > 0.5 ? 'heart' : 'flower' as const,
      size: 20 + Math.random() * 30,
    }));
    setElements(newElements);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {elements.map((el) => (
        <motion.div
          key={el.id}
          className="absolute bottom-[-100px] text-[#ffb3c1]/40"
          initial={{ y: 0, x: 0, rotate: 0 }}
          animate={{
            y: -window.innerHeight - 200,
            x: Math.sin(el.id) * 100, // Slight horizontal drift
            rotate: 360,
          }}
          transition={{
            duration: el.duration,
            repeat: Infinity,
            delay: el.delay,
            ease: 'linear',
          }}
          style={{
            left: `${el.x}vw`,
          }}
        >
          {el.type === 'heart' ? (
            <Heart size={el.size} fill="currentColor" className="text-[#ffcad4]/50" />
          ) : (
            <Flower2 size={el.size} className="text-[#ff85a1]/50" />
          )}
        </motion.div>
      ))}
    </div>
  );
}
