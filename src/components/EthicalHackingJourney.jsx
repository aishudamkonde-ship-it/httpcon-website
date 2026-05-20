import { motion } from 'framer-motion';
import { 
  MagnifyingGlassIcon,
  SignalIcon,
  BugAntIcon,
  BoltIcon,
  ArrowTrendingUpIcon,
  ShieldCheckIcon
} from '@heroicons/react/24/outline';

const stages = [
  {
    id: 1,
    title: 'Reconnaissance',
    description: 'Gathering intelligence and identifying the target footprint using passive and active techniques. Establishing the baseline for potential attack vectors.',
    icon: MagnifyingGlassIcon,
  },
  {
    id: 2,
    title: 'Scanning & Enum',
    description: 'Mapping network topologies, open ports, and running services. Deep-scanning infrastructure to find exposed entry points and vulnerable configurations.',
    icon: SignalIcon,
  },
  {
    id: 3,
    title: 'Vulnerability Analysis',
    description: 'Analyzing discovered services to pinpoint misconfigurations, outdated software, and known security flaws against CVE databases.',
    icon: BugAntIcon,
  },
  {
    id: 4,
    title: 'Exploitation',
    description: 'Leveraging identified vulnerabilities to gain unauthorized access. Bypassing security perimeters and executing precision payloads.',
    icon: BoltIcon,
  },
  {
    id: 5,
    title: 'Privilege Escalation',
    description: 'Elevating access rights from standard user to administrator or root level to gain unrestricted, full control over the compromised environment.',
    icon: ArrowTrendingUpIcon,
  },
  {
    id: 6,
    title: 'Defense & Reporting',
    description: 'Creating highly technical, actionable reports. Recommending robust patches, architecture redesigns, and fortifying the overall infrastructure.',
    icon: ShieldCheckIcon,
  }
];

export default function EthicalHackingJourney() {
  return (
    <section className="py-24 sm:py-32 bg-white relative overflow-hidden border-t border-gray-100">
      {/* Immersive Dark Background Effects with Floating Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Subtle Cyber Grid */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCI+CjxwYXRoIGQ9Ik0wIDBoNjB2NjBIMHoiIGZpbGw9Im5vbmUiLz4KPHBhdGggZD0iTTAgNjBoNjBNNjAgMHY2MCIgc3Ryb2tlPSJyZ2JhKDAsMjI5LDI1NSwwLjA1KSIgc3Ryb2tlLXdpZHRoPSIxIi8+Cjwvc3ZnPg==')]"></div>
        
        {/* Ambient Glows */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#1746A2]/[0.05] via-transparent to-transparent blur-[120px] rounded-full"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#00E5FF]/[0.04] via-transparent to-transparent blur-[120px] rounded-full"></div>

        {/* Floating Particles */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ 
              y: [0, -40, 0], 
              opacity: [0.1, 0.4, 0.1],
              scale: [1, 1.2, 1]
            }}
            transition={{ 
              duration: 4 + i * 2, 
              repeat: Infinity, 
              ease: "easeInOut",
              delay: i * 0.5 
            }}
            className="absolute rounded-full bg-[#1746A2] blur-[2px]"
            style={{
              width: Math.random() * 4 + 2 + 'px',
              height: Math.random() * 4 + 2 + 'px',
              top: Math.random() * 100 + '%',
              left: Math.random() * 100 + '%',
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-[85rem] mx-auto px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-20 lg:mb-32">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#1746A2]/10 border border-[#1746A2]/20 mb-6 backdrop-blur-md shadow-[0_0_15px_rgba(23,70,162,0.1)]"
          >
            <div className="w-2 h-2 rounded-full bg-[#1746A2] animate-pulse shadow-[0_0_10px_#1746A2]"></div>
            <span className="text-[#001D40] font-bold text-xs tracking-[0.2em] uppercase">
              Interactive Path
            </span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 15, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#001D40] tracking-tight leading-tight mb-8"
          >
            Ethical Hacking Journey
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-lg sm:text-xl text-gray-600 leading-relaxed font-medium"
          >
            A meticulously structured learning path. Master the art of offensive security and fortify networks by thinking exactly like an advanced persistent threat.
          </motion.p>
        </div>

        {/* Vertical Alternating Timeline Container */}
        <div className="relative max-w-5xl mx-auto">
          
          {/* Main Central Glowing White Line */}
          <div className="absolute left-[28px] lg:left-1/2 top-4 bottom-4 w-[2px] bg-gradient-to-b from-transparent via-[#1746A2]/40 to-transparent -translate-x-1/2">
            {/* Travelling Light Particle */}
            <motion.div 
              animate={{ top: ["0%", "100%"] }}
              transition={{ duration: 6, ease: "linear", repeat: Infinity }}
              className="absolute left-1/2 -translate-x-1/2 w-[3px] h-40 bg-gradient-to-b from-transparent via-[#00E5FF] to-transparent shadow-[0_0_20px_#00E5FF]"
            />
          </div>
          
          <div className="space-y-16 lg:space-y-32 relative">
            {stages.map((stage, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div 
                  key={stage.id}
                  initial={{ opacity: 0, y: 50, filter: 'blur(10px)' }}
                  whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative flex flex-col lg:flex-row items-center justify-between ${isEven ? 'lg:flex-row-reverse' : ''}`}
                >
                  
                  {/* Timeline Node (Dot) */}
                  <div className="absolute left-[28px] lg:left-1/2 w-6 h-6 rounded-full bg-white border-[3px] border-[#1746A2]/60 flex items-center justify-center shadow-[0_0_15px_rgba(23,70,162,0.3)] -translate-x-1/2 z-20 group-hover:border-[#00E5FF] group-hover:shadow-[0_0_20px_rgba(0,229,255,0.6)] transition-all duration-500">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#1746A2] shadow-[0_0_8px_#1746A2]"></div>
                  </div>

                  {/* Empty space block for opposing side (Desktop) */}
                  <div className="hidden lg:block w-[45%]"></div>

                  {/* Stage Card */}
                  <div className={`w-full lg:w-[45%] pl-20 lg:pl-0`}>
                    <div className={`relative group p-6 lg:p-8 rounded-3xl bg-[#001D40] border border-[#1746A2]/40 backdrop-blur-xl hover:bg-[#002A6A] hover:border-[#00E5FF] transition-all duration-500 shadow-2xl hover:shadow-[0_0_30px_rgba(0,229,255,0.2)] overflow-hidden ${isEven ? 'lg:text-right' : 'text-left'}`}>
                      
                      {/* Interactive Glow on Hover */}
                      <div className="absolute inset-0 bg-gradient-to-br from-[#00E5FF]/0 to-[#00E5FF]/0 group-hover:from-[#00E5FF]/[0.05] group-hover:to-transparent transition-colors duration-500 pointer-events-none"></div>

                      {/* Giant Ghost Number */}
                      <div className={`absolute -top-6 ${isEven ? 'lg:-left-4 right-4 lg:right-auto' : '-right-4'} text-[120px] font-black text-white/[0.03] select-none pointer-events-none group-hover:text-white/[0.08] group-hover:-translate-y-2 transition-all duration-700 leading-none`}>
                        0{stage.id}
                      </div>

                      {/* Content Wrap */}
                      <div className="relative z-10">
                        {/* Dynamic Icon Block */}
                        <div className={`w-11 h-11 rounded-xl bg-[#00E5FF]/10 border border-[#00E5FF]/20 flex items-center justify-center mb-5 group-hover:bg-[#00E5FF] group-hover:shadow-[0_0_20px_rgba(0,229,255,0.5)] transition-all duration-500 ease-out ${isEven ? 'lg:ml-auto' : ''}`}>
                          <stage.icon className="w-5 h-5 text-[#00E5FF] group-hover:text-[#001D40] transition-colors duration-500" />
                        </div>

                        <h4 className="text-base sm:text-lg font-bold text-white mb-2 group-hover:text-[#00E5FF] transition-colors duration-300">
                          {stage.title}
                        </h4>
                        
                        <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-medium group-hover:text-white transition-colors duration-300">
                          {stage.description}
                        </p>
                      </div>
                      
                      {/* Subtle connection line to center (Desktop) */}
                      <div className={`hidden lg:block absolute top-1/2 -translate-y-1/2 w-[10vw] h-[2px] bg-gradient-to-r ${isEven ? 'from-transparent to-[#1746A2] right-full' : 'from-[#1746A2] to-transparent left-full'} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>

                    </div>
                  </div>

                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
