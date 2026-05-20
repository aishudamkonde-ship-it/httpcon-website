import { useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { FiSend, FiCpu, FiShield, FiGlobe, FiZap, FiCheckCircle, FiCalendar, FiAward, FiMessageSquare, FiSearch, FiFileText, FiUploadCloud, FiCheckSquare, FiMic, FiActivity } from 'react-icons/fi';


const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function CFP() {
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);
  const [isSpeakModalOpen, setIsSpeakModalOpen] = useState(false);

  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <div className="bg-[#010c22] text-white overflow-hidden min-h-screen font-['Inter']">
      {/* Cinematic Hero Section - DARK */}
      <section className="relative min-h-[85vh] flex items-center pt-28 pb-16 sm:pt-32 sm:pb-20 px-6 lg:px-8 z-10 overflow-hidden">
        {/* Background Layers */}
        <motion.div 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
          className="absolute inset-0 z-[-2]"
        >
          <img 
            src="/cfp_hero_abstract_cyber_1778737329435.png" 
            alt="Abstract Cyber Background" 
            className="w-full h-full object-cover opacity-50"
          />
        </motion.div>

        {/* Advanced Animation Layers */}
        <div className="absolute inset-0 z-[-1] pointer-events-none">
          {/* Animated Grid */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>
          
          {/* Floating Digital Documents / Paper Elements */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={`doc-${i}`}
              initial={{ 
                x: Math.random() * 100 + "%", 
                y: Math.random() * 100 + "%",
                rotate: Math.random() * 20,
                opacity: 0
              }}
              animate={{ 
                y: [null, "-40px", "40px"],
                rotate: [null, 10, -10],
                opacity: [0, 0.15, 0]
              }}
              transition={{ 
                duration: Math.random() * 20 + 15, 
                repeat: Infinity, 
                ease: "easeInOut",
                delay: i * 2
              }}
              className="absolute w-32 h-44 border border-primary-500/20 rounded-lg bg-white/[0.02] backdrop-blur-[1px] p-4 flex flex-col gap-2"
            >
              <div className="w-1/2 h-1 bg-primary-500/20 rounded-full"></div>
              <div className="w-full h-1 bg-white/10 rounded-full"></div>
              <div className="w-full h-1 bg-white/10 rounded-full"></div>
              <div className="w-3/4 h-1 bg-white/10 rounded-full"></div>
            </motion.div>
          ))}

          {/* Pulsing Glows */}
          <motion.div 
            animate={{ opacity: [0.1, 0.3, 0.1], scale: [1, 1.2, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[20%] left-[30%] w-[500px] h-[500px] bg-primary-500/20 rounded-full blur-[120px]"
          />
          <motion.div 
            animate={{ opacity: [0.05, 0.2, 0.05], scale: [1.2, 1, 1.2] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="absolute bottom-[20%] right-[20%] w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[150px]"
          />
        </div>

        {/* Global Overlays for Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#010c22]/90 via-transparent to-[#010c22] z-[-1]"></div>
        <div className="absolute inset-0 bg-radial-gradient(circle_at_center,#010c22_0,transparent_100%) opacity-40 z-[-1]"></div>

        <div className="max-w-7xl mx-auto relative w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center text-left">
            {/* Left Content */}
            <div className="relative z-10">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="inline-flex items-center gap-3 px-5 py-2 rounded-2xl bg-white/5 border border-white/10 text-primary-300 text-sm font-black mb-8 backdrop-blur-xl shadow-2xl"
              >
                <div className="flex gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary-400 animate-pulse"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-primary-400 animate-pulse delay-75"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-primary-400 animate-pulse delay-150"></span>
                </div>
                CALL FOR PAPERS 2026
              </motion.div>
              
              <motion.h1 
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-5xl md:text-7xl font-black tracking-tight mb-8 leading-[1.1] bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-gray-500 drop-shadow-2xl"
              >
                UNLEASH YOUR <br />
                <span className="text-primary-400">RESEARCH.</span>
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-lg md:text-xl text-gray-400 max-w-xl mb-12 leading-relaxed font-semibold tracking-wide"
              >
                Join the elite circle of security architects. 
                India's most technical stage is waiting for your submission.
              </motion.p>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="flex flex-col sm:flex-row items-center justify-start gap-6"
              >
                <button className="w-full sm:w-auto px-10 py-4.5 bg-primary-500 hover:bg-primary-600 text-white rounded-2xl font-black text-lg transition-all shadow-[0_15px_40px_rgba(1,88,123,0.3)] flex items-center justify-center gap-3 group relative overflow-hidden">
                  <span className="relative z-10">SUBMIT NOW</span>
                  <FiSend className="relative z-10 group-hover:translate-x-1.5 transition-transform" />
                  <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                </button>
                <button className="w-full sm:w-auto px-10 py-4.5 bg-[#011235]/40 hover:bg-[#011235]/60 text-white border border-white/10 rounded-2xl font-black text-lg transition-all backdrop-blur-2xl hover:border-primary-500/30 flex items-center justify-center">
                  GUIDELINES
                </button>
              </motion.div>
            </div>

            {/* Right Illustration */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative hidden lg:flex justify-center items-center"
            >
              {/* Localized Glow for Visibility */}
              <div className="absolute inset-0 bg-primary-500/20 blur-[120px] rounded-full scale-110"></div>
              
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="relative z-10"
              >
                <img 
                  src="/cfp_vector_no_text_1778738654638.png" 
                  alt="Call for Papers Illustration" 
                  className="w-full max-w-[550px] mx-auto drop-shadow-[0_20px_50px_rgba(1,88,123,0.3)] transition-all duration-500 hover:scale-[1.02]"
                />
              </motion.div>
              
              {/* Decorative Tech Rings */}
              <div className="absolute inset-0 border-2 border-primary-500/10 rounded-full animate-[spin_20s_linear_infinite] scale-125"></div>
              <div className="absolute inset-0 border border-cyan-500/5 rounded-full animate-[spin_15s_linear_infinite_reverse] scale-110"></div>
            </motion.div>
          </div>
        </div>


      </section>


      {/* Submission Process - WHITE */}
      <section className="py-24 px-6 lg:px-8 bg-white relative z-10 overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-black text-[#011235] mb-4 tracking-tight"
            >
              Submission Journey
            </motion.h2>
            <div className="h-1 w-16 bg-primary-500 mx-auto rounded-full"></div>
          </div>
          
          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative"
          >
            {[
              { icon: <FiZap />, title: "The Concept", desc: "Formulate your innovative cybersecurity research or discovery." },
              { icon: <FiSend />, title: "Initial Submit", desc: "Share your detailed proposal via our secure speaker portal." },
              { icon: <FiCheckSquare />, title: "Peer Review", desc: "Our expert board evaluates submissions for novelty and depth." },
              { icon: <FiMic />, title: "Main Stage", desc: "Present your work to an audience of global industry leaders." }
            ].map((step, idx) => (
              <motion.div 
                key={idx}
                variants={fadeInUp}
                className="relative group bg-gray-50 p-6 rounded-[2rem] border border-gray-100 hover:border-primary-500/30 hover:bg-white hover:shadow-xl hover:shadow-primary-500/5 transition-all duration-500 z-10"
              >
                {/* Step Marker */}
                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-primary-500 text-white text-[10px] font-black flex items-center justify-center shadow-lg shadow-primary-500/20 opacity-0 group-hover:opacity-100 transition-opacity">
                  0{idx + 1}
                </div>

                <div className="w-16 h-16 mb-6 rounded-2xl bg-primary-500/10 flex items-center justify-center text-3xl text-primary-600 group-hover:bg-primary-500 group-hover:text-white transition-all duration-500 shadow-sm">
                  {step.icon}
                </div>
                
                <h3 className="text-lg font-black text-[#011235] mb-2 group-hover:text-primary-600 transition-colors">{step.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed font-medium">{step.desc}</p>

                {/* Desktop Connector Lines */}
                {idx < 3 && (
                  <div className="hidden lg:block absolute top-12 left-[90%] w-[40%] h-[2px] bg-gradient-to-r from-primary-500/30 to-transparent z-[-1] group-hover:from-primary-500 transition-all duration-700" />
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>


      {/* Who Should Apply - BLUE DARK */}
      <section className="py-24 px-6 lg:px-8 bg-[#011235] relative z-10 overflow-hidden border-y border-white/5">
        {/* Section Heading Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-40 bg-primary-500/10 blur-[100px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 relative">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-black mb-4 drop-shadow-[0_10px_30px_rgba(1,88,123,0.5)] text-white"
            >
              Who Should <span className="text-primary-400">Apply?</span>
            </motion.h2>
            <div className="h-1 w-16 bg-primary-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { 
                title: "Researchers", 
                desc: "Exploring zero-day vulnerabilities and advanced security concepts.",
                img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=600",
                icon: <FiSearch />
              },
              { 
                title: "Ethical Hackers", 
                desc: "Skilled in identifying weaknesses and defense strategies.",
                img: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=600",
                icon: <FiZap />
              },
              { 
                title: "DevSecOps", 
                desc: "Building secure applications and automated pipelines.",
                img: "https://images.unsplash.com/photo-1558494949-ef010cbdcc51?auto=format&fit=crop&q=80&w=600",
                icon: <FiCpu />
              },
              { 
                title: "Policy Experts", 
                desc: "Insights into the future of digital governance.",
                img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=600",
                icon: <FiGlobe />
              }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -8 }}
                className="group relative h-[320px] rounded-[2.5rem] overflow-hidden border-2 border-white shadow-2xl bg-white transition-all duration-500"
              >
                {/* Background Image with Lighter Overlay */}
                <img src={item.img} alt={item.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-20" />


                
                {/* Subtle Gradient for Depth */}
                <div className="absolute inset-0 bg-gradient-to-t from-gray-50/80 via-transparent to-transparent"></div>

                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <div className="w-12 h-12 rounded-2xl bg-primary-500/10 flex items-center justify-center text-primary-600 mb-6 group-hover:bg-primary-500 group-hover:text-white transition-all duration-500 shadow-sm">
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-black mb-2 text-[#011235] group-hover:text-primary-600 transition-colors">{item.title}</h3>
                  <p className="text-gray-600 text-xs leading-relaxed font-semibold">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}

          </div>
        </div>
      </section>

      {/* Hall of Fame - BLUE PRESTIGE */}
      <section className="py-32 px-6 lg:px-8 bg-[#011235] relative z-10 overflow-hidden border-y border-white/5">
        {/* Background Spotlight / Mesh */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(5,88,123,0.2)_0,transparent_70%)] pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto relative">
          <div className="text-center mb-24">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-white/10 border border-white/20 text-primary-300 text-xs font-black mb-6 tracking-widest uppercase backdrop-blur-md"
            >
              Elite Recognition
            </motion.div>
            <h2 className="text-5xl md:text-7xl font-black mb-6 tracking-tight text-white drop-shadow-2xl">
              Join Our <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary-400 via-white to-primary-400">Hall of Fame</span>
            </h2>
            <div className="h-1.5 w-32 bg-gradient-to-r from-transparent via-primary-500 to-transparent mx-auto rounded-full mb-8"></div>
            <p className="text-primary-100/70 text-xl font-medium max-w-2xl mx-auto">
              Immortalize your research alongside the world's most elite cybersecurity minds.
            </p>
          </div>


          {/* Prestige Grid - WHITE CARDS ON BLUE BG */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {[
              { name: "Dr. Sarah Chen", role: "Quantum Security @ Google", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=300", badge: "Legendary" },
              { name: "Marcus Thorne", role: "Chief Architect @ Cloudflare", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=300", badge: "Elite" },
              { name: "Elena Rodriguez", role: "Security Lead @ NASA", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300", badge: "Elite" },
              { name: "James Wilson", role: "Founder @ CyberCore", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=300", badge: "Innovator" }
            ].map((hero, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -10 }}
                className="group relative bg-white rounded-[2.5rem] p-8 border border-white/20 shadow-2xl transition-all duration-500"
              >
                {/* Badge Overlay - Darker for White Card */}
                <div className="absolute top-6 right-6 px-3 py-1 rounded-lg bg-primary-500/10 border border-primary-500/20 text-[10px] font-black text-primary-600 uppercase tracking-tighter opacity-0 group-hover:opacity-100 transition-opacity">
                  {hero.badge}
                </div>

                <div className="relative w-32 h-32 mx-auto mb-8">
                  <div className="absolute inset-0 bg-primary-500 rounded-full blur-2xl opacity-0 group-hover:opacity-20 transition-opacity"></div>
                  <img src={hero.img} alt={hero.name} className="relative w-full h-full object-cover rounded-full border-4 border-gray-50 group-hover:border-primary-500 transition-colors shadow-lg" />
                </div>
                
                <h3 className="text-xl font-black text-[#011235] text-center mb-2 group-hover:text-primary-600 transition-colors">{hero.name}</h3>
                <p className="text-gray-500 text-[10px] font-black uppercase tracking-widest text-center leading-relaxed px-4">{hero.role}</p>

                {/* Subtle Shadow Glow */}
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3/4 h-4 bg-primary-900/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </motion.div>
            ))}
          </div>

          {/* Stats Bar - High Contrast */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-12 py-12 px-8 bg-white rounded-[3rem] border border-white/20 shadow-2xl"
          >
            {[
              { label: "Elite Speakers", val: "120+" },
              { label: "Countries Represented", val: "45+" },
              { label: "Vulnerabilities Disclosed", val: "1.2k+" },
              { label: "Research Citations", val: "5k+" }
            ].map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="text-3xl font-black text-[#011235] mb-2">{stat.val}</div>
                <div className="text-[10px] font-black text-primary-600 uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </motion.div>

        </div>
      </section>


      {/* Core Tracks - WHITE THEME WITH BLUE CARDS */}
      <section className="py-32 px-6 lg:px-8 bg-white relative z-10 overflow-hidden border-y border-gray-100">
        {/* Background Decorative Element */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary-500/[0.03] blur-[120px] -skew-x-12 translate-x-1/2"></div>
        
        <div className="max-w-7xl mx-auto relative">
          <div className="flex flex-col lg:flex-row justify-between items-end mb-20 gap-10">
            <div className="max-w-3xl">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-600 text-xs font-black mb-6 tracking-widest uppercase"
              >
                Conference Domains
              </motion.div>
              <h2 className="text-5xl md:text-8xl font-black mb-8 leading-[0.9] tracking-tighter text-[#011235]">
                Core Tracks <br /><span className="text-primary-500">& Topics</span>
              </h2>
              <p className="text-gray-500 text-xl font-medium leading-relaxed max-w-xl">
                Whether you're exploring the edge or deep in the kernel, our tracks cover the full spectrum of modern security.
              </p>
            </div>

            <div className="hidden lg:block">
              <div className="flex flex-col items-end text-right">
                <div className="text-4xl font-black text-[#011235] mb-2">06+</div>
                <div className="text-[10px] font-black text-primary-500 uppercase tracking-widest">Specialized Domains</div>
              </div>
            </div>
          </div>

          {/* Infinite Auto-Scrolling Marquee - BLUE CARDS */}
          <div className="relative mb-20">
            {/* Gradient Fades for Marquee */}
            <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
            <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>
            
            <div className="flex overflow-hidden group">
              <motion.div 
                animate={{ x: ["0%", "-50%"] }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="flex gap-6 whitespace-nowrap py-4 group-hover:[animation-play-state:paused]"
              >
                {[...Array(2)].map((_, i) => (
                  <div key={i} className="flex gap-6">
                    {[
                      { title: "Cloud & Infrastructure", icon: <FiShield /> },
                      { title: "AI & Machine Learning", icon: <FiCpu /> },
                      { title: "Web & API Security", icon: <FiGlobe /> },
                      { title: "Network Defense", icon: <FiCheckCircle /> },
                      { title: "Zero Trust Arch", icon: <FiShield /> },
                      { title: "Edge & IoT Security", icon: <FiCpu /> },
                      { title: "Hardware Hacking", icon: <FiShield /> },
                      { title: "OSINT & Privacy", icon: <FiGlobe /> }
                    ].map((topic, idx) => (
                      <div 
                        key={`${i}-${idx}`}
                        className="px-8 py-6 rounded-3xl bg-[#011235] shadow-2xl flex items-center gap-4 group/item cursor-default"
                      >
                        <div className="text-2xl text-primary-400 group-hover/item:scale-110 transition-transform">
                          {topic.icon}
                        </div>
                        <span className="text-lg font-black text-white group-hover/item:text-primary-400 transition-colors">
                          {topic.title}
                        </span>
                      </div>
                    ))}
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { 
                title: "Threat Intelligence", 
                sub: "Advanced Detection", 
                icon: <FiShield />,
                img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=600"
              },
              { 
                title: "Hardware Hacking", 
                sub: "Low Level Exploit", 
                icon: <FiCpu />,
                img: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=600"
              },
              { 
                title: "OSINT & Privacy", 
                sub: "Digital Footprinting", 
                icon: <FiSearch />,
                img: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=600"
              },
              { 
                title: "Cloud Defense", 
                sub: "Infrastructure Sec", 
                icon: <FiUploadCloud />,
                img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=600"
              }
            ].map((track, idx) => (
              <div key={idx} className="h-64 rounded-[3rem] bg-[#011235] p-10 flex flex-col justify-end group transition-all duration-500 relative overflow-hidden shadow-2xl border border-white/5">
                {/* Background Image with Overlay */}
                <img src={track.img} alt={track.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-30" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#011235] via-[#011235]/40 to-transparent"></div>

                <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:opacity-40 transition-opacity text-white text-4xl relative z-10">
                  {track.icon}
                </div>
                
                <div className="relative z-10">
                  <h4 className="text-2xl font-black text-white group-hover:text-primary-400 transition-colors">{track.title}</h4>
                  <p className="text-primary-400 text-[10px] mt-2 font-black uppercase tracking-widest">{track.sub}</p>
                </div>

                <div className="absolute bottom-0 left-0 h-1 bg-primary-500 w-0 group-hover:w-full transition-all duration-700 shadow-[0_0_15px_rgba(59,130,246,0.5)] z-20"></div>
              </div>
            ))}
          </div>
        </div>
      </section>





      {/* Important Dates - PREMIUM EVENT SHOWCASE (Non-Linear) */}
      <section className="py-32 px-6 lg:px-8 bg-[#010c22] relative z-10 overflow-hidden">
        {/* Background Ambient Elements */}
        <div className="absolute inset-0 z-[-1]">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_30%,rgba(5,88,123,0.15)_0,transparent_50%)]"></div>
          <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_80%_70%,rgba(59,130,246,0.1)_0,transparent_50%)]"></div>
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between mb-24 gap-8">
            <div className="text-left">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-xs font-black mb-6 tracking-widest uppercase"
              >
                Key Milestones
              </motion.div>
              <h2 className="text-5xl md:text-7xl font-black text-white leading-tight">Important <span className="text-primary-400">Dates</span></h2>
              <p className="text-gray-400 text-xl font-medium mt-4">Mark your calendar for the road to HTTPCON 2026</p>
            </div>
            
            <div className="hidden lg:block">
              <div className="w-24 h-24 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center animate-pulse">
                <FiCalendar className="text-4xl text-primary-400" />
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { date: "Oct 15", year: "2025", event: "Submission Opens", desc: "Speaker portal officially opens for all technical tracks.", icon: <FiZap /> },
              { date: "Jan 15", year: "2026", event: "CFP Deadline", desc: "The final cutoff for all technical paper and workshop proposals.", icon: <FiFileText /> },
              { date: "Feb 01", year: "2026", event: "Review Process", desc: "Expert panel begins evaluating submissions for novelty and depth.", icon: <FiSearch /> },
              { date: "Feb 15", year: "2026", event: "Acceptance", desc: "Final notification of selected speakers and agenda release.", icon: <FiCheckCircle /> },
              { date: "Mar 10", year: "2026", event: "Final Submission", desc: "Deadline for updated presentation slides and whitepapers.", icon: <FiUploadCloud /> },
              { date: "May 20", year: "2026", event: "Conference Kickoff", desc: "HTTPCON 2026 begins in the digital heart of Mumbai.", icon: <FiGlobe /> }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                whileHover={{ y: -8 }}
                className="group relative"
              >
                {/* Premium Ticket Style Card - WHITE THEME */}
                <div className="relative h-full bg-white border border-gray-100 rounded-[2rem] p-8 transition-all duration-500 hover:shadow-2xl flex flex-col justify-between overflow-hidden">
                  
                  {/* Digital Perforation Aesthetic */}
                  <div className="absolute top-1/2 -left-3 w-6 h-6 rounded-full bg-[#010c22] border-r border-gray-100 hidden lg:block"></div>
                  <div className="absolute top-1/2 -right-3 w-6 h-6 rounded-full bg-[#010c22] border-l border-gray-100 hidden lg:block"></div>

                  <div>
                    <div className="flex justify-between items-start mb-6">
                      <div className="flex flex-col">
                        <span className="text-3xl font-black text-[#011235] group-hover:text-primary-600 transition-colors">{item.date}</span>
                        <span className="text-primary-500 text-[10px] font-black tracking-widest mt-1 opacity-80 uppercase">{item.year}</span>
                      </div>
                      <div className="w-12 h-12 rounded-xl bg-primary-500/5 flex items-center justify-center text-xl text-primary-600 group-hover:bg-primary-500 group-hover:text-white transition-all duration-500">
                        {item.icon}
                      </div>
                    </div>
                    
                    <h3 className="text-xl font-black text-[#011235] mb-3 leading-tight">{item.event}</h3>
                    <p className="text-gray-500 leading-relaxed font-medium text-xs">
                      {item.desc}
                    </p>
                  </div>

                  {/* Subtle Footer Bar */}
                  <div className="mt-8 pt-5 border-t border-gray-50 flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary-500 animate-pulse"></div>
                    <span className="text-[9px] font-black text-gray-300 uppercase tracking-[0.2em]">Confirmed Milestone</span>
                  </div>

                  {/* Corner Accent */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-primary-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-tr-[2rem]"></div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>





      {/* Research & Speaker CTA - PREMIUM CLEAN SECTION */}
      <section className="py-32 px-6 lg:px-8 relative z-10 bg-white overflow-hidden border-t border-gray-100">
        {/* Background Decorative Element */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary-500/[0.02] blur-[120px] -skew-x-12 translate-x-1/2"></div>

        <div className="max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-4xl md:text-6xl font-black text-[#011235] mb-6 leading-tight">
              Share Your Research. <br />
              <span className="text-primary-500">Take the Stage.</span>
            </h2>
            <p className="text-gray-500 text-xl font-medium max-w-2xl mx-auto">
              Join the most technical cybersecurity stage of 2026. Whether you have a ground-breaking tool or deep research, we want to hear it.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Submit Proposal Card */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              onClick={() => setIsSubmitModalOpen(true)}
              className="group relative cursor-pointer rounded-[3rem] bg-[#011235] p-10 flex flex-col items-center gap-6 shadow-2xl transition-all duration-500 overflow-hidden"
            >
              {/* Decorative Glow */}
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary-500/10 blur-[80px] group-hover:bg-primary-500/20 transition-colors"></div>
              
              <div className="w-20 h-20 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-4xl text-primary-400 group-hover:bg-primary-500 group-hover:text-white transition-all duration-500">
                <FiUploadCloud />
              </div>
              <div className="text-center relative z-10">
                <h3 className="text-2xl font-black text-white mb-2">Submit Your Proposal</h3>
                <p className="text-gray-400 text-sm font-medium px-4">Ready to showcase your technical research? Send us your abstract.</p>
              </div>
              <div className="mt-4 px-10 py-4 bg-primary-500 text-white text-xs font-black tracking-[0.2em] uppercase rounded-2xl shadow-xl shadow-primary-500/30 group-hover:bg-primary-600 group-hover:scale-105 transition-all duration-300 relative z-10">
                Get Started
              </div>
            </motion.div>

            {/* Apply to Speak Card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              onClick={() => setIsSpeakModalOpen(true)}
              className="group relative cursor-pointer rounded-[3rem] bg-[#011235] p-10 flex flex-col items-center gap-6 shadow-2xl transition-all duration-500 overflow-hidden"
            >
              {/* Decorative Glow */}
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-cyan-500/10 blur-[80px] group-hover:bg-cyan-500/20 transition-colors"></div>

              <div className="w-20 h-20 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-4xl text-cyan-400 group-hover:bg-cyan-500 group-hover:text-white transition-all duration-500">
                <FiMic />
              </div>
              <div className="text-center relative z-10">
                <h3 className="text-2xl font-black text-white mb-2">Apply to Speak</h3>
                <p className="text-gray-400 text-sm font-medium px-4">Interested in a keynote or workshop? Share your expertise with us.</p>
              </div>
              <div className="mt-4 px-10 py-4 bg-cyan-500 text-white text-xs font-black tracking-[0.2em] uppercase rounded-2xl shadow-xl shadow-cyan-500/30 group-hover:bg-cyan-600 group-hover:scale-105 transition-all duration-300 relative z-10">
                Apply Now
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Modal Components */}
      <AnimatePresence>
        {isSubmitModalOpen && (
          <Modal title="Submit Your Proposal" close={() => setIsSubmitModalOpen(false)}>
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <Input label="Full Name" placeholder="John Doe" />
                <Input label="Email" type="email" placeholder="john@example.com" />
              </div>
              <Input label="Organization" placeholder="Tech Sec Inc." />
              <Input label="Research Topic" placeholder="e.g. Zero-day exploit analysis" />
              <div>
                <label className="block text-primary-600 text-xs font-black uppercase tracking-widest mb-3">Abstract Upload</label>
                <div className="w-full p-8 border-2 border-dashed border-gray-200 rounded-2xl bg-gray-50 hover:border-primary-500/50 transition-colors flex flex-col items-center gap-4 cursor-pointer">
                  <FiUploadCloud className="text-3xl text-gray-400" />
                  <span className="text-gray-500 text-xs font-medium">Drag and drop your PDF or DOCX here</span>
                </div>
              </div>
              <button className="w-full py-5 bg-primary-500 text-white rounded-2xl font-black text-lg shadow-xl shadow-primary-500/20 hover:scale-[1.01] transition-all">
                SUBMIT PROPOSAL
              </button>
            </form>
          </Modal>
        )}

        {isSpeakModalOpen && (
          <Modal title="Apply to Speak" close={() => setIsSpeakModalOpen(false)} accentColor="cyan">
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <Input label="Full Name" placeholder="Jane Smith" />
                <Input label="Email" type="email" placeholder="jane@example.com" />
              </div>
              <Input label="Designation" placeholder="Lead Security Engineer" />
              <Input label="Topic of Interest" placeholder="e.g. AI-driven Threat Detection" />
              <div>
                <label className="block text-primary-600 text-xs font-black uppercase tracking-widest mb-3">Relevant Experience</label>
                <textarea 
                  className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-6 py-4 text-[#011235] focus:border-cyan-500 outline-none transition-colors min-h-[120px] placeholder:text-gray-400" 
                  placeholder="Tell us about your previous speaking experience..."
                />
              </div>
              <button className="w-full py-5 bg-cyan-500 text-white rounded-2xl font-black text-lg shadow-xl shadow-cyan-500/20 hover:scale-[1.01] transition-all">
                SUBMIT APPLICATION
              </button>
            </form>
          </Modal>
        )}
      </AnimatePresence>
    </div>
  );
}

// Helper Components
function Modal({ title, children, close, accentColor = "primary" }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-[#010c22]/90 backdrop-blur-md"
      onClick={close}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="relative w-full max-w-2xl bg-white border border-gray-100 p-10 rounded-[3rem] shadow-3xl"
        onClick={e => e.stopPropagation()}
      >
        <button 
          onClick={close}
          className="absolute top-8 right-8 text-gray-300 hover:text-primary-600 transition-colors"
        >
          <FiSend className="rotate-45 text-2xl" />
        </button>
        <h2 className="text-3xl font-black text-[#011235] mb-10 flex items-center gap-4">
          <span className={`w-2 h-8 rounded-full ${accentColor === "cyan" ? "bg-cyan-500" : "bg-primary-500"}`}></span>
          {title}
        </h2>
        {children}
      </motion.div>
    </motion.div>
  );
}

function Input({ label, ...props }) {
  return (
    <div>
      <label className="block text-primary-600 text-xs font-black uppercase tracking-widest mb-3 ml-1">{label}</label>
      <input 
        className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-6 py-4 text-[#011235] focus:border-primary-500 outline-none transition-colors placeholder:text-gray-400" 
        {...props}
      />
    </div>
  );
}

