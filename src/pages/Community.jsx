import { motion } from 'framer-motion';
import { FiUsers, FiCpu, FiShield, FiGlobe, FiTarget, FiMessageSquare, FiTrendingUp, FiArrowRight, FiAward, FiCalendar, FiCheckCircle } from 'react-icons/fi';

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Community() {
  return (
    <div className="bg-[#010c22] text-white overflow-hidden min-h-screen font-['Inter']">
      
      {/* --- HERO SECTION --- */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-[#010c22]">
        
        {/* Apple-style Animated Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 cyber-grid opacity-10"></div>
          
          {/* Moving Gradient Orbs */}
          <motion.div 
            animate={{ 
              x: [0, 50, 0], 
              y: [0, 30, 0],
              scale: [1, 1.1, 1] 
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute top-1/4 -left-20 w-[800px] h-[800px] bg-[#00AEEF]/10 rounded-full blur-[150px]"
          />
          <motion.div 
            animate={{ 
              x: [0, -40, 0], 
              y: [0, 50, 0],
              scale: [1.1, 1, 1.1] 
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute -bottom-20 -right-20 w-[600px] h-[600px] bg-primary-600/10 rounded-full blur-[120px]"
          />

          {/* Animated Network Lines (SVG) */}
          <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 100 100" preserveAspectRatio="none">
            <motion.path 
              d="M 10 10 Q 50 50 90 10" 
              stroke="#00AEEF" strokeWidth="0.1" fill="none"
              animate={{ pathLength: [0, 1, 0], opacity: [0, 1, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.path 
              d="M 10 90 Q 50 50 90 90" 
              stroke="#00AEEF" strokeWidth="0.1" fill="none"
              animate={{ pathLength: [0, 1, 0], opacity: [0, 0.8, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 w-full py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Left Content - Apple Style Messaging */}
            <div className="text-left">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Live Activity Indicator */}
                <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-md">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                  </span>
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/80">120 Researchers Online Now</span>
                </div>

                <h2 className="text-[#00AEEF] text-sm font-black uppercase tracking-[0.3em] mb-6">Global Cybersecurity Community</h2>

                <h1 className="text-5xl md:text-7xl font-black mb-8 leading-[1.05] tracking-tight">
                  Join the World's <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/40 italic">
                    Fastest Growing
                  </span> <br />
                  Security Network.
                </h1>
                
                <p className="text-lg text-gray-400 mb-10 max-w-lg leading-relaxed font-medium">
                  Networking, events, and research collaboration for the next generation of cybersecurity leaders. Connect with top hackers and security speakers today.
                </p>

                <div className="flex flex-wrap gap-5 mb-16">
                  <button className="px-12 py-5 bg-[#00AEEF] hover:bg-cyan-400 text-white rounded-full font-black text-lg transition-all box-glow-cyan transform hover:-translate-y-1 active:scale-95 uppercase tracking-widest shadow-2xl shadow-cyan-500/20">
                    Join Community
                  </button>
                  <button className="px-12 py-5 bg-transparent hover:bg-white/5 text-white border border-white/20 rounded-full font-black text-lg transition-all backdrop-blur-md transform hover:-translate-y-1 active:scale-95 uppercase tracking-widest">
                    Explore Events
                  </button>
                </div>

                {/* Minimal Global Stats */}
                <div className="flex gap-12 items-center text-white/40">
                  <div className="flex -space-x-4">
                    {[1, 2, 3, 4].map(i => (
                      <img key={i} src={`https://i.pravatar.cc/100?u=a${i}`} className="w-10 h-10 rounded-full border-2 border-[#010c22]" alt="User" />
                    ))}
                    <div className="w-10 h-10 rounded-full border-2 border-[#010c22] bg-white/10 flex items-center justify-center text-[10px] font-bold text-white">+50k</div>
                  </div>
                  <div className="h-8 w-px bg-white/10"></div>
                  <div className="text-xs font-bold uppercase tracking-widest">Trusted by 500+ <br/> Security Teams</div>
                </div>
              </motion.div>
            </div>

            {/* Right Side Visual - Floating Network & Cards */}
            <div className="relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="relative z-10"
              >
                {/* Main Premium Visual */}
                <img 
                  src="/community_hero_3d.png" 
                  alt="Global Network" 
                  className="w-full h-auto drop-shadow-[0_0_100px_rgba(0,174,239,0.3)] rounded-[4rem]"
                />

                {/* Floating Glass Cards - Dynamic Positions */}
                <motion.div 
                  animate={{ y: [0, -20, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -top-6 right-10 p-5 rounded-2xl bg-white/5 backdrop-blur-2xl border border-white/10 shadow-2xl z-20 hidden xl:block min-w-[180px]"
                >
                  <div className="text-3xl font-black text-white mb-1">50+</div>
                  <div className="text-[10px] font-bold text-[#00AEEF] uppercase tracking-widest">Countries Connected</div>
                </motion.div>

                <motion.div 
                  animate={{ y: [0, 20, 0] }}
                  transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="absolute top-1/2 -right-12 p-5 rounded-2xl bg-white/5 backdrop-blur-2xl border border-white/10 shadow-2xl z-20 hidden xl:block min-w-[180px]"
                >
                  <div className="text-3xl font-black text-white mb-1">10K+</div>
                  <div className="text-[10px] font-bold text-primary-500 uppercase tracking-widest">Active Members</div>
                </motion.div>

                <motion.div 
                  animate={{ x: [0, 15, 0] }}
                  transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                  className="absolute bottom-10 left-10 p-5 rounded-2xl bg-white/5 backdrop-blur-2xl border border-white/10 shadow-2xl z-20 hidden xl:block min-w-[200px]"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></div>
                    <div className="text-[10px] font-bold text-white uppercase tracking-widest">24/7 Collaboration</div>
                  </div>
                </motion.div>
              </motion.div>

              {/* Central Energy Glow */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[#00AEEF]/10 blur-[150px] -z-10 rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Apple Style Smooth Transition to Next Section */}
        <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-white to-transparent z-20 pointer-events-none"></div>
      </section>

      {/* --- COMMUNITY ACTIVITIES --- */}
      <section className="py-32 px-6 lg:px-8 bg-white relative z-30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-primary-500 text-xs font-black uppercase tracking-[0.3em] mb-4">Community Activities</h2>
            <h3 className="text-4xl md:text-6xl font-black text-[#011235] leading-tight">Learn, connect, and grow through <br />interactive experiences</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "CTF", desc: "Participate in real-world challenges and sharpen your hacking skills.", icon: <FiTarget /> },
              { title: "SB Meetups", desc: "Connect with peers, share ideas, and learn through discussions.", icon: <FiUsers /> },
              { title: "Job Board", desc: "Discover opportunities and connect with top cybersecurity companies.", icon: <FiTrendingUp /> },
              { title: "Volunteer", desc: "Support the event, gain experience, and be part of the community.", icon: <FiAward /> }
            ].map((activity, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -10 }}
                className="p-10 rounded-[2.5rem] bg-gray-50 border border-gray-100 hover:bg-white hover:shadow-3xl transition-all duration-500 group text-center"
              >
                <div className="w-20 h-20 mx-auto rounded-3xl bg-primary-500/10 flex items-center justify-center text-4xl text-primary-500 mb-8 group-hover:bg-primary-500 group-hover:text-white transition-all duration-500">
                  {activity.icon}
                </div>
                <h4 className="text-2xl font-black text-[#011235] mb-4">{activity.title}</h4>
                <p className="text-gray-500 font-medium leading-relaxed">{activity.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- LOGO MARQUEE --- */}
      <section className="py-20 bg-[#011235] relative z-10 overflow-hidden border-y border-white/5">
        <div className="flex overflow-hidden">
          <motion.div 
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="flex gap-16 items-center whitespace-nowrap py-4"
          >
            {[...Array(2)].map((_, i) => (
              <div key={i} className="flex gap-16 items-center">
                {["amazon", "AMD", "CISCO", "dropcam", "logitech", "Spotify", "google", "microsoft", "Meta"].map((logo) => (
                  <span key={logo} className="text-4xl font-black text-white/20 hover:text-white/40 transition-colors cursor-default uppercase tracking-tighter">
                    {logo}
                  </span>
                ))}
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* --- COMMUNITY PILLARS --- */}
      <section className="py-32 px-6 lg:px-8 bg-white relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            {/* Left Content */}
            <div>
              <h2 className="text-4xl md:text-6xl font-black text-[#011235] mb-12 leading-tight">
                Building a Stronger <br />
                <span className="text-primary-500">SecurityBoat Community</span>
              </h2>
              
              <div className="space-y-12">
                {[
                  { num: "01", title: "Networking & Collaboration", desc: "Connect, collaborate, and grow together in a secure environment.", icon: <FiUsers /> },
                  { num: "02", title: "Learning & Growth", desc: "Upskill and stay ahead in cybersecurity through specialized workshops.", icon: <FiTrendingUp /> },
                  { num: "03", title: "Community Impact", desc: "Create impact through shared knowledge and peer mentorship.", icon: <FiTarget /> }
                ].map((pillar, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.2 }}
                    className="flex gap-8 group"
                  >
                    <div className="text-5xl font-black text-gray-100 group-hover:text-primary-500/20 transition-colors">{pillar.num}</div>
                    <div className="flex-1 p-6 rounded-3xl border border-gray-100 hover:border-primary-500/20 hover:shadow-xl transition-all">
                      <div className="flex items-center gap-4 mb-3">
                        <div className="p-2 rounded-lg bg-primary-500/10 text-primary-500">{pillar.icon}</div>
                        <h4 className="text-xl font-black text-[#011235]">{pillar.title}</h4>
                      </div>
                      <p className="text-gray-500 font-medium">{pillar.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right Visual Representation */}
            <div className="relative">
              <div className="relative rounded-[4rem] overflow-hidden shadow-3xl">
                <img 
                  src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80" 
                  alt="Community Event" 
                  className="w-full h-[600px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#011235]/80 via-transparent to-transparent"></div>
                
                {/* Floating Badge */}
                <motion.div 
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute bottom-10 right-10 bg-white p-6 rounded-3xl shadow-2xl flex items-center gap-4 border border-gray-100"
                >
                  <div className="flex -space-x-3">
                    {[1, 2, 3].map(i => (
                      <img key={i} src={`https://i.pravatar.cc/100?u=v${i}`} className="w-10 h-10 rounded-full border-2 border-white" alt="Avatar" />
                    ))}
                  </div>
                  <div>
                    <div className="text-xl font-black text-[#011235]">10K +</div>
                    <div className="text-[10px] font-black text-primary-500 uppercase tracking-widest">Global Members</div>
                  </div>
                </motion.div>
              </div>
              
              {/* Background Accent */}
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary-500/10 rounded-full blur-[80px]"></div>
            </div>
          </div>
        </div>
      </section>

      {/* --- JOIN CTA --- */}
      <section className="py-32 px-6 lg:px-8 bg-[#010c22] relative z-10 overflow-hidden">
        <div className="max-w-5xl mx-auto">
          <div className="relative rounded-[4rem] bg-gradient-to-br from-primary-600 to-[#011235] p-16 md:p-28 text-center overflow-hidden border border-white/10 shadow-3xl">
            {/* Animated Background Mesh */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px] opacity-20"></div>
            
            <div className="relative z-10">
              <h2 className="text-4xl md:text-7xl font-black mb-8 text-white">Join the Global <br />Movement</h2>
              <p className="text-xl text-white/70 max-w-2xl mx-auto mb-14 font-medium leading-relaxed">
                Be part of a community that is shaping the future of cybersecurity. Exclusive access to resources, events, and networking awaits.
              </p>
              <button className="px-14 py-6 bg-white text-primary-900 rounded-2xl font-black text-xl hover:shadow-[0_0_50px_rgba(255,255,255,0.4)] transition-all transform hover:-translate-y-1 active:scale-95">
                JOIN NOW
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
