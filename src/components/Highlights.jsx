import { motion } from 'framer-motion';
import { 
  ShieldCheckIcon, 
  GlobeAltIcon, 
  UserGroupIcon, 
  WrenchScrewdriverIcon 
} from '@heroicons/react/24/outline';

export default function Highlights() {
  const features = [
    {
      title: "Expert Training",
      description: "Hands-on deep dives led by sector pioneers into the latest offensive research.",
      icon: ShieldCheckIcon,
      delay: 0.1
    },
    {
      title: "Global Briefings",
      description: "Zero-day disclosures and mitigations that shape global security policies.",
      icon: GlobeAltIcon,
      delay: 0.2
    },
    {
      title: "Network Hub",
      description: "Engage with 15k+ elite researchers and industry leaders globally.",
      icon: UserGroupIcon,
      delay: 0.3
    },
    {
      title: "Tool Demos",
      description: "Live demonstrations of next-gen security tools and industrial techniques.",
      icon: WrenchScrewdriverIcon,
      delay: 0.4
    }
  ];

  return (
    <section className="relative py-24 lg:py-32 bg-gradient-to-b from-[#001639] to-[#001D40] overflow-hidden">
      
      {/* Background Cyber Grid */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        
        {/* Top Heading Area */}
        <div className="max-w-2xl mb-16">
          <motion.h3 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-white/60 text-xs font-bold tracking-[0.3em] uppercase mb-6"
          >
            Core Services
          </motion.h3>
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-6 tracking-tight"
          >
            Technical Excellence
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-white/70 leading-relaxed font-normal max-w-xl"
          >
            Rigorous, data-backed sessions designed for the next generation of global strategic leaders in cybersecurity.
          </motion.p>
        </div>

        {/* Highlight Cards Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: feature.delay }}
              className="group bg-white rounded-[1.5rem] p-8 shadow-[0_10px_30px_rgba(0,0,0,0.1)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.25)] hover:-translate-y-2 transition-all duration-300 flex flex-col items-start h-full relative overflow-hidden"
            >
              {/* Subtle blue accent bar at the top */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#002A6A] to-[#48A5CA] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              <div className="bg-[#194073] rounded-[1rem] p-4 mb-8 shadow-md group-hover:bg-[#11315B] transition-colors w-fit">
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              
              <h3 className="text-lg font-bold text-[#002A6A] mb-4">
                {feature.title}
              </h3>
              
              <p className="text-sm text-[#556987] font-medium leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
