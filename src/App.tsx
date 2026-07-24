import { motion, AnimatePresence } from 'motion/react';
import { Heart, ChevronLeft, ChevronRight, Volume2, VolumeX } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { FloatingBackground } from './components/FloatingBackground';
import { InnerThoughts } from './components/InnerThoughts';
import { EndingScreen } from './components/EndingScreen';
import { HeartBurst } from './components/HeartBurst';

const LETTER_TEXTS = [
  "to my girl, my sweetheart, my joy and my love Danya,",
  "thank you always for caring for me, thank you for being patient and understanding with me, thank you for everything, wouldnt have done any of it without you<3",
  "i hope you heart becomes full of happiness that it heals all the parts of you that once felt hurt:) and i hope i heal it with you<3",
  "i cant wait for the day to open my eyes and youre the first thing i see...no texts needed just you and me....",
  "you are every lovely word i can think of...and home...maybe home can be a person that makes me feel at peace:) and my head less loud and less stressed.",
  "until we live together, the distance between me and you.... sky, stars and the moon will be forced to witness how badly i want and miss you",
];

export default function App() {
  const [phase, setPhase] = useState<'intro' | 'letter' | 'thoughts' | 'ending'>('intro');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [heartBurstTrigger, setHeartBurstTrigger] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
      audioRef.current.muted = isMuted;
    }
  }, [volume, isMuted]);

  const handleStart = () => {
    setPhase('letter');
    if (audioRef.current) {
      audioRef.current.play().catch(e => console.error("Audio playback failed", e));
    }
  };

  const nextSlide = () => {
    if (currentIndex < LETTER_TEXTS.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setPhase('thoughts');
    }
  };

  const prevSlide = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  return (
    <div className="min-h-screen bg-[#fffcf9] text-[#4a3b3b] font-serif flex flex-col items-center justify-center overflow-hidden relative selection:bg-[#ffb3c1] border-[8px] md:border-[12px] border-[#fde2e4]">
      {/* Decorative Background Elements */}
      <div className="absolute top-[-20px] left-[-20px] w-64 h-64 bg-[#ffe5ec] rounded-full blur-3xl opacity-40 pointer-events-none"></div>
      <div className="absolute bottom-[-20px] right-[-20px] w-80 h-80 bg-[#fdf2f2] rounded-full blur-3xl opacity-50 pointer-events-none"></div>

      <FloatingBackground />
      
      {/* Hidden audio element */}
      <audio ref={audioRef} src={`${import.meta.env.BASE_URL}song.mp3`} loop />

      {/* Audio Controls */}
      {phase !== 'intro' && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute bottom-6 md:bottom-8 right-6 md:right-8 z-50 flex items-center gap-3 bg-white/90 backdrop-blur-md px-4 py-2.5 rounded-full shadow-lg border border-[#fde2e4]"
        >
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={(e) => {
              setVolume(parseFloat(e.target.value));
              if (parseFloat(e.target.value) > 0 && isMuted) {
                setIsMuted(false);
              }
            }}
            className="w-20 md:w-24 accent-[#d63384] cursor-pointer"
          />
          <button
            onClick={() => setIsMuted(!isMuted)}
            className="text-[#d63384] hover:text-[#ff85a1] transition-colors p-1"
            aria-label={isMuted ? "Unmute" : "Mute"}
          >
            {isMuted || volume === 0 ? <VolumeX size={20} /> : <Volume2 size={20} />}
          </button>
        </motion.div>
      )}

      <HeartBurst trigger={heartBurstTrigger} />

      <AnimatePresence mode="wait">
        {phase === 'intro' && (
          <motion.div
            key="intro"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center justify-center text-center space-y-8 relative z-10 w-full max-w-3xl px-6"
          >
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            >
              <Heart size={64} className="text-[#ff85a1] fill-[#ff85a1]" />
            </motion.div>
            <h1 className="text-4xl md:text-5xl font-light italic text-[#d63384] tracking-tight mb-1">
              To my girl, Danya
            </h1>
            <p className="text-xs uppercase tracking-[0.2em] text-[#9a8c98] font-sans">My Sweetheart, My Joy, My Love</p>
            
            <button
              onClick={handleStart}
              className="mt-8 px-8 py-3 rounded-full bg-[#d63384] text-white shadow-lg shadow-[#ffcad4] hover:bg-[#ff85a1] hover:scale-105 transition-all duration-300 font-sans font-medium text-lg flex items-center gap-2"
            >
              Open <Heart size={20} className="fill-white" />
            </button>
          </motion.div>
        )}

        {phase === 'letter' && (
          <motion.div
            key="letter"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-center justify-center min-h-[60vh] relative z-10 w-full max-w-3xl px-4 md:px-6"
          >
            <div className="absolute -top-12 right-2 md:top-0 md:-right-12 z-20">
              <button 
                onClick={() => setHeartBurstTrigger(prev => prev + 1)}
                className="p-3 bg-white/80 rounded-full text-[#d63384] hover:bg-[#ffe5ec] hover:scale-110 transition-all shadow-sm border border-[#fde2e4]"
                aria-label="Send Hearts"
              >
                <Heart size={24} fill="currentColor" />
              </button>
            </div>

            <div className="bg-white/60 p-6 md:p-12 rounded-2xl shadow-sm border border-[#fde2e4] text-center max-w-2xl mx-auto w-full relative mt-8 md:mt-0">
              <div className="absolute -left-2 top-0 text-6xl text-[#fde2e4] opacity-50 font-serif">&#8220;</div>
              <p className="text-xl md:text-3xl text-[#5e503f] leading-relaxed italic" style={{ wordSpacing: '0.1em' }}>
                {LETTER_TEXTS[currentIndex]}
              </p>
            </div>

            <div className="mt-8 md:mt-12 flex items-center justify-center gap-4 md:gap-8 relative z-10 w-full max-w-[280px] md:max-w-none mx-auto">
              <button
                onClick={prevSlide}
                disabled={currentIndex === 0}
                className={`p-2 md:p-3 shrink-0 rounded-full transition-all border border-[#fde2e4] ${currentIndex === 0 ? 'opacity-0 cursor-default' : 'bg-white/80 text-[#ff85a1] hover:bg-[#fff5f5] hover:text-[#d63384] shadow-sm'}`}
                aria-label="Previous"
              >
                <ChevronLeft size={20} className="md:w-6 md:h-6" />
              </button>
              
              <div className="flex gap-1.5 md:gap-2 flex-wrap justify-center">
                {LETTER_TEXTS.map((_, i) => (
                  <div
                    key={i}
                    className={`h-1.5 md:h-2 rounded-full transition-all duration-500 ${i === currentIndex ? 'w-4 md:w-6 bg-[#d63384]' : 'w-1.5 md:w-2 bg-[#ffcad4]'}`}
                  />
                ))}
              </div>

              <button
                onClick={nextSlide}
                className="p-2 md:p-3 shrink-0 rounded-full transition-all border border-[#fde2e4] bg-white/80 text-[#ff85a1] hover:bg-[#fff5f5] hover:text-[#d63384] shadow-sm"
                aria-label="Next"
              >
                <ChevronRight size={20} className="md:w-6 md:h-6" />
              </button>
            </div>
          </motion.div>
        )}

        {phase === 'thoughts' && (
          <InnerThoughts key="thoughts" onBack={() => setPhase('letter')} onComplete={() => setPhase('ending')} />
        )}

        {phase === 'ending' && (
          <EndingScreen key="ending" />
        )}
      </AnimatePresence>

      {/* Flower Corner Decorations */}
      <div className="absolute bottom-4 left-4 text-3xl opacity-40 pointer-events-none z-10">💐</div>
      <div className="absolute top-4 right-4 text-3xl opacity-40 rotate-90 pointer-events-none z-10">🌿</div>
    </div>
  );
}
