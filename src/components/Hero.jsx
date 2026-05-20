import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPinIcon, CalendarIcon, UserGroupIcon, ArrowRightIcon, ArrowLeftIcon, CloudIcon, GlobeAltIcon, UserIcon } from '@heroicons/react/24/outline';

const speakers = [
  {
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=600&auto=format&fit=crop",
    name: "Dr. Jane Cooper",
    designation: "HEAD OF RESEARCH @ GOOGLE"
  },
  {
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=600&auto=format&fit=crop",
    name: "Robert Fox",
    designation: "SECURITY ARCHITECT @ MICROSOFT"
  },
  {
    image: "https://images.unsplash.com/photo-1531123897727-8f129e1b40ce?q=80&w=600&auto=format&fit=crop",
    name: "Alice Smith",
    designation: "CISO @ AMAZON"
  }
];

const networkNodes = [
  { x: 20, y: 30, Icon: UserGroupIcon, delay: 0 },
  { x: 45, y: 40, Icon: GlobeAltIcon, delay: 1 },
  { x: 35, y: 70, Icon: UserIcon, delay: 2 },
  { x: 65, y: 25, Icon: UserGroupIcon, delay: 0.5 },
  { x: 75, y: 55, Icon: CloudIcon, delay: 1.5 },
  { x: 60, y: 75, Icon: UserIcon, delay: 2.5 },
  { x: 85, y: 35, Icon: UserGroupIcon, delay: 1 },
  { x: 90, y: 65, Icon: GlobeAltIcon, delay: 2 },
  { x: 45, y: 85, Icon: UserGroupIcon, delay: 0.8 },
];

const cyberTopics = [
  "Threat Intelligence", "Cloud Security", "Red Teaming", "Zero Trust", 
  "AI Security", "SOC Operations", "Malware Analysis", "Ethical Hacking",
  "Penetration Testing", "Threat Hunting", "Incident Response", "Bug Bounty",
  "Digital Forensics", "Web Security", "API Security", "DevSecOps",
  "Network Security", "Cyber Defense", "Blockchain Security", "Security Automation"
];

const CyberBackground = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 2, ease: "easeOut" }}
      className="absolute inset-0 z-0 overflow-hidden pointer-events-none bg-[#000B18]"
    >
      {/* 1. Deep Background Glows & Hex Grid Infrastructure */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.3, scale: 1 }}
        transition={{ duration: 3, ease: "easeOut" }}
        className="absolute top-[20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-[#1EA5FC] blur-[160px]"
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.2, scale: 1 }}
        transition={{ duration: 4, ease: "easeOut", delay: 0.5 }}
        className="absolute bottom-[10%] right-[10%] w-[50%] h-[50%] rounded-full bg-[#002A6A] blur-[150px]"
      />

      {/* 2. Hexagonal Grid Layer - Step 1: Grid powers on */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.1]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="hexagons" width="50" height="43.4" patternUnits="userSpaceOnUse" patternTransform="scale(2) rotate(0)">
            <path d="M25 0 L50 14.4 L50 43.4 L25 57.8 L0 43.4 L0 14.4 Z" fill="none" stroke="#48A5CA" strokeWidth="1" />
          </pattern>
        </defs>
        <motion.rect 
          width="100%" 
          height="100%" 
          fill="url(#hexagons)" 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, delay: 0.1 }}
        />
      </svg>

      {/* 2.5 Coding / Terminal Stream Layer - Deep Background */}
      <div className="absolute inset-0 overflow-hidden opacity-[0.06] select-none pointer-events-none font-mono text-[9px] text-[#48A5CA] leading-none mix-blend-screen">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={`code-stream-${i}`}
            className="absolute whitespace-nowrap"
            style={{ 
              top: `${5 + i * 8}%`,
              left: i % 2 === 0 ? '-20%' : '120%'
            }}
            animate={{ 
              x: i % 2 === 0 ? ['0%', '140%'] : ['0%', '-140%']
            }}
            transition={{ 
              duration: 30 + i * 10, 
              repeat: Infinity, 
              ease: "linear" 
            }}
          >
            {"01011010011011110111001001101111 HTTP_SECURE_AUTH_KEY_EXCHANGE [OK] 0x7F2A3B9C5E1D4 SOCKET_CONN_ESTABLISHED ".repeat(6)}
          </motion.div>
        ))}
      </div>

      {/* 2.6 Cybersecurity Topic Streams - Mid Layer */}
      <div className="absolute inset-0 overflow-hidden opacity-[0.15] select-none pointer-events-none font-sans text-[11px] font-bold text-[#1EA5FC] tracking-[0.2em] uppercase">
        {cyberTopics.slice(0, 10).map((topic, i) => (
          <motion.div
            key={`topic-r-${i}`}
            className="absolute whitespace-nowrap bg-[#001D40]/30 px-4 py-1 border-y border-[#1EA5FC]/10"
            style={{ 
              top: `${15 + i * 9}%`,
              left: '-20%'
            }}
            animate={{ 
              x: ['0vw', '120vw'],
              opacity: [0, 1, 1, 0]
            }}
            transition={{ 
              duration: 25 + i * 4, 
              repeat: Infinity, 
              ease: "linear",
              delay: i * 2.5
            }}
          >
            {topic}
          </motion.div>
        ))}
        {cyberTopics.slice(10, 20).map((topic, i) => (
          <motion.div
            key={`topic-l-${i}`}
            className="absolute whitespace-nowrap bg-[#001D40]/30 px-4 py-1 border-y border-[#48A5CA]/10 text-[#48A5CA]"
            style={{ 
              bottom: `${15 + i * 9}%`,
              right: '-20%'
            }}
            animate={{ 
              x: ['0vw', '-120vw'],
              opacity: [0, 1, 1, 0]
            }}
            transition={{ 
              duration: 28 + i * 3, 
              repeat: Infinity, 
              ease: "linear",
              delay: i * 3
            }}
          >
            {topic}
          </motion.div>
        ))}
      </div>

      {/* 3. Global Network Paths - Step 3: Lines animate across screen */}
      <svg className="absolute inset-0 w-full h-full opacity-40" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" preserveAspectRatio="none">
        {[
          "M-100 200 C 300 500, 700 100, 1100 400",
          "M-100 600 C 400 300, 600 800, 1100 600",
          "M-100 800 C 300 900, 800 500, 1100 900",
          "M-100 400 C 200 100, 800 900, 1100 200",
          "M-100 100 C 500 100, 500 900, 1100 900"
        ].map((d, i) => (
          <g key={`curve-${i}`}>
            <motion.path 
              d={d} 
              stroke="#48A5CA" 
              strokeWidth="1" 
              fill="none" 
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.2 }}
              transition={{ duration: 2, delay: 0.3 + i * 0.1, ease: "easeInOut" }}
            />
            
            {/* AI Signal Pulses - Flowing Left to Right and Right to Left */}
            <motion.path 
              d={d} 
              stroke="#1EA5FC" 
              strokeWidth="2" 
              fill="none" 
              strokeDasharray="100 1500"
              initial={{ strokeDashoffset: 1600, opacity: 0 }}
              animate={{ strokeDashoffset: -1600, opacity: 1 }}
              transition={{ 
                duration: 8 + i * 2, 
                repeat: Infinity, 
                ease: "linear",
                delay: 3 + i 
              }}
              style={{ filter: 'drop-shadow(0 0 5px #1EA5FC)' }}
            />
          </g>
        ))}
      </svg>

      {/* 4. Glowing Intersections - Inspired by reference image dots */}
      <div className="absolute inset-0">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={`node-pulse-${i}`}
            className="absolute rounded-full bg-[#1EA5FC]"
            style={{ 
              width: '4px', 
              height: '4px',
              left: `${15 + Math.random() * 70}%`,
              top: `${15 + Math.random() * 70}%`,
              boxShadow: '0 0 10px #1EA5FC'
            }}
            animate={{ 
              opacity: [0.2, 1, 0.2],
              scale: [1, 1.5, 1]
            }}
            transition={{ 
              duration: 2 + Math.random() * 3, 
              repeat: Infinity, 
              delay: Math.random() * 5 
            }}
          />
        ))}
      </div>

      {/* 5. Network Nodes - Step 2: Main Icons appearing */}
      {networkNodes.map((node, i) => (
        <motion.div 
          key={`node-html-${i}`} 
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5 + i * 0.1, ease: "backOut" }}
          className="absolute transform -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
          style={{ left: `${node.x}%`, top: `${node.y}%` }}
        >
          {/* Node pulse ring */}
          <motion.div
            className="absolute rounded-full border border-[#1EA5FC] opacity-40"
            style={{ width: '40px', height: '40px' }}
            animate={{ scale: [1, 1.5, 1], opacity: [0.2, 0, 0.2] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: node.delay }}
          />
          {/* Node inner circle */}
          <div className="w-10 h-10 rounded-full bg-[#001229] border border-[#48A5CA] flex items-center justify-center shadow-[0_0_15px_rgba(30,165,252,0.4)] z-10">
            <node.Icon className="w-5 h-5 text-[#48A5CA]" />
          </div>
        </motion.div>
      ))}

      {/* 6. Digital Wave Motion & Cyber Particles */}
      <div className="absolute inset-0">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={`dust-${i}`}
            className="absolute rounded-full bg-[#48A5CA]"
            style={{
              width: Math.random() * 2 + 1 + 'px',
              height: Math.random() * 2 + 1 + 'px',
              boxShadow: '0 0 8px rgba(30,165,252,0.6)'
            }}
            initial={{ 
              x: Math.random() * 100 + 'vw', 
              y: Math.random() * 100 + 'vh',
              opacity: 0
            }}
            animate={{ 
              y: [null, `${Math.random() * 100}vh`],
              opacity: [0, 0.6, 0]
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              ease: "linear",
              delay: Math.random() * 5
            }}
          />
        ))}
      </div>

      {/* 7. Dark Overlay for Text Readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#000B18]/85 via-[#000B18]/50 to-transparent"></div>
    </motion.div>
  );
};

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % speakers.length);
  const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + speakers.length) % speakers.length);

  return (
    <div className="relative min-h-screen pt-32 pb-20 flex items-center overflow-hidden bg-[#001D40] font-sans">
      <CyberBackground />

      <div className="relative mx-auto max-w-[90rem] px-6 lg:px-8 w-full z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8 items-center">
        {/* Left Side Content - Step 4: Text fades in smoothly */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
          className="max-w-2xl relative"
        >
          {/* Tagline */}
          <div className="flex items-center gap-4 mb-6">
            <div className="h-[2px] w-12 bg-white/40"></div>
            <span className="text-white/80 font-bold tracking-[0.2em] text-[11px] uppercase">Cybersecurity X AI</span>
          </div>
          
          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-[4rem] font-extrabold tracking-tight text-white mb-6 leading-[1.1]">
            HTTPCON 2026
          </h1>
          
          {/* Subtitle */}
          <h2 className="text-2xl sm:text-3xl lg:text-[2.5rem] font-bold text-[#48A5CA] tracking-tight mb-8 leading-tight">
            Global Cybersecurity Conference
          </h2>
          
          {/* Description */}
          <p className="text-lg md:text-xl text-white/80 mb-12 max-w-xl font-normal leading-relaxed">
            Connecting 1000+ elite researchers in Pune for three days of deep-technical briefings and industry-shaping intelligence sessions.
          </p>

          {/* Info Boxes */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-14 w-full max-w-[600px]">
            <div className="bg-[#032145] rounded-[1rem] p-5 border border-[#0B3A6C] shadow-lg flex flex-col group hover:-translate-y-1 transition-transform duration-300">
              <div className="bg-[#0A3362] p-2.5 rounded-lg w-fit mb-6 text-white group-hover:bg-[#48A5CA] transition-colors">
                <MapPinIcon className="w-5 h-5" />
              </div>
              <p className="text-[9px] text-[#48A5CA] font-bold uppercase tracking-widest mb-1.5">Location</p>
              <p className="text-[13px] text-white font-bold">Pune, India</p>
            </div>
            
            <div className="bg-[#032145] rounded-[1rem] p-5 border border-[#0B3A6C] shadow-lg flex flex-col group hover:-translate-y-1 transition-transform duration-300">
              <div className="bg-[#0A3362] p-2.5 rounded-lg w-fit mb-6 text-white group-hover:bg-[#48A5CA] transition-colors">
                <CalendarIcon className="w-5 h-5" />
              </div>
              <p className="text-[9px] text-[#48A5CA] font-bold uppercase tracking-widest mb-1.5">Conference Date</p>
              <p className="text-[13px] text-white font-bold">Oct 14–16, 2026</p>
            </div>

            <div className="bg-[#032145] rounded-[1rem] p-5 border border-[#0B3A6C] shadow-lg flex flex-col group hover:-translate-y-1 transition-transform duration-300">
              <div className="bg-[#0A3362] p-2.5 rounded-lg w-fit mb-6 text-white group-hover:bg-[#48A5CA] transition-colors">
                <UserGroupIcon className="w-5 h-5" />
              </div>
              <p className="text-[9px] text-[#48A5CA] font-bold uppercase tracking-widest mb-1.5">Participants</p>
              <p className="text-[13px] text-white font-bold">1000+ Professionals</p>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/register" className="bg-gradient-to-r from-[#1EA5FC] to-[#0D85D8] hover:from-[#35AFFE] hover:to-[#1793E8] text-white px-8 py-3.5 rounded-xl text-xs font-bold tracking-widest uppercase shadow-[0_0_20px_rgba(30,165,252,0.4)] hover:-translate-y-0.5 transition-all duration-300">
              Register Now
            </Link>
            <Link to="/cfp" className="bg-[#0D85D8] hover:bg-[#1EA5FC] text-white px-8 py-3.5 rounded-xl text-xs font-bold tracking-widest uppercase shadow-[0_0_20px_rgba(13,133,216,0.3)] hover:-translate-y-0.5 transition-all duration-300 border border-[#48A5CA]/30">
              Submit CFP
            </Link>
          </div>
        </motion.div>

        {/* Right Side Cards & Countdown - Step 5: Right-side visuals animate in last */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
          className="relative w-full flex flex-col h-full pl-0 lg:pl-6 justify-center"
        >
          {/* Speaker Cards Row */}
          <div className="relative w-full overflow-hidden pb-6">
            <div 
              className="flex gap-6 transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * (240 + 24)}px)` }}
            >
              {speakers.map((speaker, idx) => (
                <div 
                  key={idx} 
                  className="w-[240px] shrink-0 bg-white rounded-[1.75rem] p-3 shadow-2xl flex flex-col hover:-translate-y-2 transition-transform duration-300 cursor-pointer"
                >
                  <div className="w-full h-[240px] rounded-[1.25rem] overflow-hidden mb-4">
                    <img src={speaker.image} alt={speaker.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="text-center px-4 pb-3">
                    <h3 className="text-[#002A6A] font-extrabold text-lg mb-1">{speaker.name}</h3>
                    <p className="text-[#556987] text-[9px] font-bold tracking-widest uppercase">{speaker.designation}</p>
                  </div>
                </div>
              ))}
              {/* Extra card for visual overflow to match reference */}
              <div className="w-[80px] shrink-0 bg-white rounded-[2rem] p-3 shadow-2xl opacity-50">
                  <div className="w-full h-[280px] rounded-[1.5rem] overflow-hidden">
                    <img src={speakers[0].image} alt="Next" className="w-full h-full object-cover" />
                  </div>
              </div>
            </div>
          </div>

          {/* Nav Arrows */}
          <div className="flex justify-end gap-4 mt-2 mb-12 pr-4 sm:pr-8">
            <button 
              onClick={prevSlide}
              className="w-11 h-11 rounded-full bg-[#001D40] border border-[#48A5CA]/30 flex items-center justify-center text-white hover:bg-[#48A5CA] hover:border-[#48A5CA] transition-all duration-300 shadow-lg"
            >
              <ArrowLeftIcon className="w-5 h-5" />
            </button>
            <button 
              onClick={nextSlide}
              className="w-11 h-11 rounded-full bg-[#001D40] border border-[#48A5CA]/30 flex items-center justify-center text-white hover:bg-[#48A5CA] hover:border-[#48A5CA] transition-all duration-300 shadow-lg"
            >
              <ArrowRightIcon className="w-5 h-5" />
            </button>
          </div>

          {/* Countdown Section */}
          <div className="flex justify-end pr-4 sm:pr-8">
            <div className="bg-[#02132D] rounded-[2rem] p-6 sm:p-8 border border-white/5 shadow-[0_20px_50px_rgba(0,0,0,0.3)] flex flex-col items-start w-full sm:w-auto">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse shadow-[0_0_8px_#4ade80]"></div>
                <p className="text-[11px] font-bold text-white tracking-[0.2em] uppercase">Happening In</p>
              </div>
              
              <div className="flex gap-4 sm:gap-5">
                {[
                  { value: '155' },
                  { value: '22' },
                  { value: '46' },
                  { value: '00' }
                ].map((item, idx) => (
                  <div key={idx} className="bg-white rounded-2xl w-[56px] h-[60px] sm:w-[68px] sm:h-[72px] flex items-center justify-center shadow-xl hover:-translate-y-1 transition-transform">
                    <span className="text-xl sm:text-2xl font-extrabold text-[#002A6A]">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
        </motion.div>
      </div>
    </div>
  );
}
