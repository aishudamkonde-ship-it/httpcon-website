import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function LogoReveal({ onComplete }) {
  const [isVisible, setIsVisible] = useState(true);
  const [isAssembled, setIsAssembled] = useState(false);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    
    // Total duration of the animation phases
    const assemblyDuration = 3000;
    const holdDuration = 1500;
    
    const assemblyTimer = setTimeout(() => setIsAssembled(true), assemblyDuration);
    const exitTimer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(() => {
        document.body.style.overflow = 'auto';
        onComplete();
      }, 1000);
    }, assemblyDuration + holdDuration);

    return () => {
      document.body.style.overflow = 'auto';
      clearTimeout(assemblyTimer);
      clearTimeout(exitTimer);
    };
  }, [onComplete]);

  // SVG paths for "HTTPCON" - Clean wireframe lines
  const letterPaths = [
    "M20,80 L20,20 M20,50 L50,50 M50,80 L50,20", // H
    "M70,20 L110,20 M90,20 L90,80", // T
    "M130,20 L170,20 M150,20 L150,80", // T
    "M190,80 L190,20 L220,20 C235,20 235,50 220,50 L190,50", // P
    "M280,30 C270,20 250,20 240,30 C230,40 230,60 240,70 C250,80 270,80 280,70", // C
    "M320,50 C320,30 300,30 300,50 C300,70 320,70 320,50", // O
    "M340,80 L340,20 L380,80 L380,20", // N
  ];

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0,
            scale: 1.05,
            filter: 'blur(15px)'
          }}
          transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#000814] overflow-hidden"
        >
          {/* Soft Atmospheric Background */}
          <div className="absolute inset-0">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.1, 0.05] }}
              transition={{ duration: 3 }}
              className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#1EA5FC22_0%,_transparent_70%)]"
            />
          </div>

          <div className="relative w-full max-w-4xl flex items-center justify-center">
            
            {/* 1. Elegant Wireframe Assembly Phase */}
            {!isAssembled && (
              <svg 
                viewBox="0 0 400 100" 
                className="w-[70%] max-w-[500px] h-auto overflow-visible"
              >
                <defs>
                  <linearGradient id="traceGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#1EA5FC" stopOpacity="0" />
                    <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#1EA5FC" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {/* Drawing Paths */}
                {letterPaths.map((path, i) => (
                  <g key={i}>
                    {/* Base faint wireframe */}
                    <motion.path
                      d={path}
                      fill="none"
                      stroke="white"
                      strokeWidth="0.5"
                      strokeOpacity="0.05"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1.5, delay: i * 0.05 }}
                    />
                    
                    {/* Glowing tracer pulse */}
                    <motion.path
                      d={path}
                      fill="none"
                      stroke="url(#traceGradient)"
                      strokeWidth="1"
                      initial={{ pathLength: 0, pathOffset: -1 }}
                      animate={{ pathLength: 0.3, pathOffset: 1 }}
                      transition={{ 
                        duration: 1.2, 
                        delay: i * 0.1, 
                        repeat: Infinity,
                        repeatDelay: 0.2,
                        ease: "easeInOut" 
                      }}
                    />
                  </g>
                ))}
              </svg>
            )}

            {/* 2. Premium Logo Fusion Phase */}
            <AnimatePresence>
              {isAssembled && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="relative flex flex-col items-center justify-center"
                >
                  {/* Main Sharp Logo */}
                  <motion.div
                    initial={{ scale: 0.95, opacity: 0, filter: 'blur(5px)' }}
                    animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    className="relative flex items-center justify-center"
                  >
                    <img 
                      src="/logo.png" 
                      alt="HTTPCON Logo" 
                      className="w-[380px] md:w-[540px] h-auto relative z-10"
                      style={{ filter: 'brightness(0) invert(1) drop-shadow(0 0 15px rgba(255,255,255,0.1))' }}
                    />
                    
                    {/* Elegant Finishing Shimmer */}
                    <motion.div
                      initial={{ x: '-150%', skewX: -25 }}
                      animate={{ x: '150%' }}
                      transition={{ duration: 2, ease: "easeInOut", delay: 0.3 }}
                      className="absolute inset-0 z-20 bg-gradient-to-r from-transparent via-white/5 to-transparent pointer-events-none"
                    />
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
