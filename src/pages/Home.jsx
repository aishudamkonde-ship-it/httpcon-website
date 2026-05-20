import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Hero from '../components/Hero';
import ConferenceInfo from '../components/ConferenceInfo';
import Highlights from '../components/Highlights';
import Features from '../components/Features';
import About from '../components/About';
import Events from '../components/Events';
import Collaboration from '../components/Collaboration';
import Schedule from '../components/Schedule';
import ProgramBoard from '../components/ProgramBoard';
import Partners from '../components/Partners';
import LogoReveal from '../components/LogoReveal';

export default function Home() {
  const [showContent, setShowContent] = useState(false);

  return (
    <>
      {!showContent && <LogoReveal onComplete={() => setShowContent(true)} />}
      
      <AnimatePresence>
        {showContent && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <Hero />
            <ConferenceInfo />
            <Highlights />
            <Features />
            <About />
            <Events />
            <Collaboration />
            <Schedule />
            <ProgramBoard />
            <Partners />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
