import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const scheduleData = {
  1: [
    {
      id: "d1-1",
      time: "09:00 AM",
      tag: "AI",
      speaker: "DR. JANE COOPER",
      title: "Keynote: The Future of AI in Offensive Security",
      description: "Exploring how adversarial machine learning is reshaping the landscape of persistent threats."
    },
    {
      id: "d1-2",
      time: "11:00 AM",
      tag: "NETWORK",
      speaker: "ROBERT FOX",
      title: "Deep Dive: Circumventing Zero-Trust Architectures",
      description: "A technical breakdown of recent bypass techniques used against modern zero-trust boundaries."
    },
    {
      id: "d1-3",
      time: "02:00 PM",
      tag: "WORKSHOP",
      speaker: "ELENA RUSTOV",
      title: "Red Team: Cloud Infrastructure Exploitation",
      description: "Live workshop on identifying and exploiting misconfigurations in multi-cloud environments."
    }
  ],
  2: [
    {
      id: "d2-1",
      time: "10:00 AM",
      tag: "CRYPTOGRAPHY",
      speaker: "DR. MARCUS CHEN",
      title: "Post-Quantum Cryptography Migration",
      description: "Strategic frameworks for upgrading enterprise systems to quantum-resistant algorithms."
    },
    {
      id: "d2-2",
      time: "01:30 PM",
      tag: "THREAT INTEL",
      speaker: "SARAH JENNINGS",
      title: "Analyzing APT Targeting Patterns",
      description: "Deep statistical analysis of state-sponsored threat actors and their shifting methodologies."
    }
  ],
  3: [
    {
      id: "d3-1",
      time: "09:30 AM",
      tag: "ZERO-DAY",
      speaker: "CODY FISHER",
      title: "Live Zero-Day Disclosures",
      description: "Exclusive unveilings of critical vulnerabilities across major enterprise operating systems."
    },
    {
      id: "d3-2",
      time: "11:45 AM",
      tag: "CLOSING",
      speaker: "JAMES WILSON",
      title: "Closing Keynote: The Decade Ahead",
      description: "Visionary predictions for the evolution of the global cyber warfare landscape."
    }
  ]
};

export default function Schedule() {
  const [activeDay, setActiveDay] = useState(1);

  return (
    <section className="py-24 lg:py-32 bg-[#053259] dark:bg-[#001229] transition-colors duration-300 relative overflow-hidden">
      {/* Background abstract elements */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-0 right-0 w-[50rem] h-[50rem] bg-[radial-gradient(ellipse_at_center,rgba(72,165,202,0.15)_0%,transparent_60%)] rounded-full blur-[100px]"></div>
      </div>

      <div className="mx-auto max-w-5xl px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="max-w-2xl mb-12">
          <motion.h3 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-[#8FB3D9] text-xs font-bold tracking-[0.2em] uppercase mb-6"
          >
            Event Schedule
          </motion.h3>
          
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex items-center gap-4 mb-6"
          >
            <div className="w-1.5 h-10 bg-[#48A5CA] rounded-full"></div>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
              TECHNICAL TIMELINE
            </h2>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-white/80 leading-relaxed font-medium"
          >
            Strictly curated sessions documenting the pulse of the global security landscape.
          </motion.p>
        </div>

        {/* Day Tabs */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex gap-4 mb-16"
        >
          {[1, 2, 3].map(day => (
            <button
              key={day}
              onClick={() => setActiveDay(day)}
              className={`px-8 py-3 rounded-xl font-bold text-sm tracking-wide transition-all duration-300 shadow-md hover:-translate-y-1 ${
                activeDay === day 
                  ? 'bg-[#194073] text-white shadow-[#194073]/30' 
                  : 'bg-white text-[#002A6A] hover:bg-white/90'
              }`}
            >
              DAY {day}
            </button>
          ))}
        </motion.div>

        {/* Timeline Grid */}
        <div className="relative pl-6 sm:pl-10 border-l border-white/20">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeDay}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col gap-10"
            >
              {scheduleData[activeDay].map((session, idx) => (
                <div key={session.id} className="relative group">
                  {/* Timeline Dot */}
                  <div className="absolute -left-[31px] sm:-left-[47px] top-8 w-3 h-3 bg-white rounded-full shadow-[0_0_15px_rgba(255,255,255,0.8)] group-hover:bg-[#48A5CA] group-hover:shadow-[0_0_20px_#48A5CA] transition-all duration-300 border-2 border-[#053259]"></div>
                  
                  {/* Session Card */}
                  <div className="bg-white rounded-[1.5rem] p-8 shadow-[0_15px_40px_rgba(0,0,0,0.15)] group-hover:shadow-[0_20px_50px_rgba(0,0,0,0.25)] hover:-translate-y-1 transition-all duration-300">
                    
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                      <div className="flex items-center gap-4">
                        <span className="text-[#556987] font-bold text-sm tracking-wide">
                          {session.time}
                        </span>
                        <span className="bg-[#F0F5FA] text-[#002A6A] px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                          {session.tag}
                        </span>
                      </div>
                      <span className="text-[#8FB3D9] text-xs font-bold tracking-[0.15em] uppercase">
                        {session.speaker}
                      </span>
                    </div>

                    <h4 className="text-2xl font-extrabold text-[#002A6A] mb-3">
                      {session.title}
                    </h4>
                    
                    <p className="text-[#556987] font-medium leading-relaxed">
                      {session.description}
                    </p>

                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
