import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeftIcon, 
  ArrowRightIcon,
  ShieldCheckIcon, 
  CloudIcon, 
  ServerStackIcon, 
  CommandLineIcon 
} from '@heroicons/react/24/outline';

const tracks = [
  {
    id: 'web-security',
    category: 'Application Security',
    title: 'Advanced Web Security',
    description: 'Learn practical techniques to identify and fix real-world vulnerabilities in web applications. This session focuses on hands-on exercises, real attack scenarios, and secure coding practices to help you build safer applications.',
    tags: ['Hands-on', 'Intermediate', 'Real-world Scenarios'],
    icon: ShieldCheckIcon,
    color: 'from-[#00E5FF] to-[#007BFF]'
  },
  {
    id: 'cloud-security',
    category: 'Cloud Infrastructure',
    title: 'Cloud Security Architecture',
    description: 'Master the principles of securing multi-cloud environments. Understand identity and access management, container security, and how to configure robust perimeters in AWS, Azure, and Google Cloud against emerging advanced threats.',
    tags: ['Architecture', 'Advanced', 'Best Practices'],
    icon: CloudIcon,
    color: 'from-[#8B5CF6] to-[#6D28D9]'
  },
  {
    id: 'network-security',
    category: 'Enterprise Defense',
    title: 'Zero-Trust Network Defense',
    description: 'Dive deep into zero-trust architecture, advanced packet analysis, and intrusion detection systems. Learn how to protect enterprise networks from sophisticated DDoS attacks, ransomware proliferation, and lateral movement techniques.',
    tags: ['Enterprise', 'Infrastructure', 'Deep Dive'],
    icon: ServerStackIcon,
    color: 'from-[#10B981] to-[#047857]'
  },
  {
    id: 'ethical-hacking',
    category: 'Offensive Security',
    title: 'Offensive Ethical Hacking',
    description: 'Get hands-on experience with the latest penetration testing tools and methodologies. From reconnaissance to exploitation and privilege escalation, learn to think exactly like an attacker to better defend your crucial systems.',
    tags: ['Offensive Security', 'Live Demos', 'Red Team'],
    icon: CommandLineIcon,
    color: 'from-[#F59E0B] to-[#B45309]'
  }
];

export default function ExploreTracks() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const nextTrack = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % tracks.length);
  };

  const prevTrack = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + tracks.length) % tracks.length);
  };

  const activeTrack = tracks[currentIndex];

  const variants = {
    enter: (direction) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
      scale: 0.95,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (direction) => ({
      x: direction < 0 ? 100 : -100,
      opacity: 0,
      scale: 0.95,
    }),
  };

  return (
    <section className="py-24 sm:py-32 bg-white dark:bg-[#000814] relative overflow-hidden border-t border-gray-100 dark:border-white/5">
      {/* Background Tech Elements */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 opacity-20 dark:opacity-10 pointer-events-none">
        <svg width="600" height="600" viewBox="0 0 600 600" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="300" cy="300" r="299.5" stroke="currentColor" strokeDasharray="4 4" className="text-[#00E5FF]"/>
          <circle cx="300" cy="300" r="200" stroke="currentColor" strokeDasharray="8 8" className="text-[#00E5FF]"/>
          <path d="M300 0v600M0 300h600" stroke="currentColor" strokeOpacity="0.2"/>
        </svg>
      </div>

      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#00E5FF]/10 via-[#00E5FF]/0 to-transparent pointer-events-none rounded-full blur-[80px]"></div>

      <div className="relative z-10 max-w-[85rem] mx-auto px-6 lg:px-8">
        
        <div className="flex flex-col-reverse lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* Left Column: Track Card Carousel */}
          <div className="w-full lg:w-1/2 relative h-[450px] sm:h-[400px]">
            <AnimatePresence custom={direction} mode="wait">
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <div className="w-full h-full bg-white dark:bg-[#061226] rounded-[2rem] p-8 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.1)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-gray-100 dark:border-white/10 flex flex-col relative overflow-hidden group">
                  
                  {/* Card Top Glow */}
                  <div className={`absolute top-0 left-0 w-full h-2 bg-gradient-to-r ${activeTrack.color}`}></div>

                  <div className="flex items-center justify-between mb-8">
                    <span className="text-sm font-bold uppercase tracking-widest text-[#556987] dark:text-gray-400">
                      {activeTrack.category}
                    </span>
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br ${activeTrack.color} shadow-lg shrink-0`}>
                      <activeTrack.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>

                  <h4 className="text-2xl sm:text-3xl font-extrabold text-[#001D40] dark:text-white mb-4">
                    {activeTrack.title}
                  </h4>
                  
                  <p className="text-[#556987] dark:text-gray-300 leading-relaxed font-medium mb-auto">
                    {activeTrack.description}
                  </p>

                  <div className="flex flex-wrap gap-3 mt-8 pt-6 border-t border-gray-100 dark:border-white/5">
                    {activeTrack.tags.map((tag, idx) => (
                      <span 
                        key={idx} 
                        className="text-sm font-bold text-[#00E5FF] dark:text-[#48A5CA]"
                      >
                        {tag} {idx < activeTrack.tags.length - 1 && <span className="mx-2 text-gray-300 dark:text-gray-700">•</span>}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Column: Text & Controls */}
          <div className="w-full lg:w-1/2 flex flex-col text-center lg:text-left">
            <motion.h3 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-[#00E5FF] dark:text-[#48A5CA] font-bold text-sm tracking-[0.2em] uppercase mb-4"
            >
              Explore Tracks
            </motion.h3>
            <motion.h2 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#001D40] dark:text-white tracking-tight leading-tight mb-6"
            >
              Select a track to explore sessions based on your interests
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed font-medium mb-12 max-w-xl mx-auto lg:mx-0"
            >
              Our tracks are designed to provide hands-on, practical learning experiences led by industry experts. Participants will work on real-world scenarios, use industry-standard tools, and gain actionable skills.
            </motion.p>

            {/* Navigation Arrows */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="flex items-center justify-center lg:justify-start gap-4"
            >
              <button 
                onClick={prevTrack}
                className="w-14 h-14 rounded-full bg-white dark:bg-[#001D40] border border-gray-200 dark:border-white/10 flex items-center justify-center text-[#001D40] dark:text-white shadow-sm hover:shadow-lg hover:border-[#00E5FF] dark:hover:border-[#00E5FF] hover:text-[#00E5FF] transition-all duration-300 group"
              >
                <ArrowLeftIcon className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={nextTrack}
                className="w-14 h-14 rounded-full bg-white dark:bg-[#001D40] border border-gray-200 dark:border-white/10 flex items-center justify-center text-[#001D40] dark:text-white shadow-sm hover:shadow-lg hover:border-[#00E5FF] dark:hover:border-[#00E5FF] hover:text-[#00E5FF] transition-all duration-300 group"
              >
                <ArrowRightIcon className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
