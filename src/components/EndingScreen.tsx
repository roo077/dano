import { motion } from 'motion/react';
import { Flower2, Heart } from 'lucide-react';
import { useEffect, useState } from 'react';

export function EndingScreen() {
  const [flowers, setFlowers] = useState<Array<{ id: number; x: number; y: number; scale: number; delay: number; rotation: number; color: string }>>([]);

  useEffect(() => {
    const colors = ['#d63384', '#ff85a1', '#ffb3c1', '#ffcad4'];
    const newFlowers = Array.from({ length: 80 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      scale: Math.random() * 2 + 1,
      delay: Math.random() * 2,
      rotation: Math.random() * 360,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));
    setFlowers(newFlowers);
  }, []);

  return (
    <motion.div
      key="ending-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.5 }}
      className="absolute inset-0 w-full h-full bg-[#fffcf9] z-30 flex items-center justify-center overflow-hidden"
    >
      {/* Background Flowers */}
      {flowers.map((flower) => (
        <motion.div
          key={flower.id}
          className="absolute"
          style={{ 
            left: `${flower.x}%`, 
            top: `${flower.y}%`,
            color: flower.color 
          }}
          initial={{ scale: 0, opacity: 0, rotate: flower.rotation - 90 }}
          animate={{ scale: flower.scale, opacity: 0.6, rotate: flower.rotation }}
          transition={{
            duration: 1.5,
            delay: flower.delay,
            ease: [0.34, 1.56, 0.64, 1],
          }}
        >
          <Flower2 size={48} fill="currentColor" />
        </motion.div>
      ))}

      {/* Main Content */}
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 2.5, duration: 2, ease: "easeOut" }}
        className="relative z-10 bg-white/80 backdrop-blur-md p-12 rounded-[50px] shadow-2xl shadow-[#ffcad4]/50 border-[4px] border-[#ffb3c1] text-center flex flex-col items-center max-w-xl mx-4"
      >
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="mb-6"
        >
          <Heart size={80} className="text-[#d63384] fill-[#d63384]" />
        </motion.div>
        
        <h1 className="text-4xl md:text-6xl font-serif italic text-[#d63384] tracking-tight leading-tight">
          i love you<br/>Danya {"<3"}
        </h1>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 4, duration: 2 }}
          className="mt-8 text-[#9a8c98] font-sans text-sm uppercase tracking-widest"
        >
          Forever & Always
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
