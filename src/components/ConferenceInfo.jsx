import { motion } from 'framer-motion';
import { MapPinIcon, CalendarDaysIcon, UserGroupIcon } from '@heroicons/react/24/outline';

export default function ConferenceInfo() {
  return (
    <section className="relative py-24 bg-white dark:bg-[#001639] transition-colors duration-300 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        
        {/* Top 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center mb-24">
          
          {/* Left Column: Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="flex flex-col"
          >
            <h3 className="text-[#0E6489] dark:text-[#48A5CA] text-xs font-extrabold tracking-[0.2em] uppercase mb-6">
              About The Summit
            </h3>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#002A6A] dark:text-white tracking-tight leading-[1.1] mb-8">
              Elite Intelligence<br />
              Meet Strategic<br />
              Defense.
            </h2>
            <p className="text-lg leading-relaxed text-[#556987] dark:text-gray-300 font-normal max-w-lg">
              HTTPCon 2026 is the premier destination for offensive security researchers and strategic defenders. We unite over 15,000 global experts in Mumbai for a week of rigorous technical discovery and industry-shaping zero-day sessions.
            </p>
          </motion.div>

          {/* Right Column: Visual Area */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative w-full h-[320px] lg:h-[400px]"
          >
            <div className="w-full h-full rounded-[2rem] overflow-hidden shadow-[0_20px_50px_rgba(0,42,106,0.15)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
              <img 
                src="https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?q=80&w=1200&auto=format&fit=crop" 
                alt="Mumbai Premium Venue" 
                className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
              />
              <div className="absolute inset-0 border border-black/5 dark:border-white/10 rounded-[2rem] pointer-events-none"></div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Information Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Card 1 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-white dark:bg-[#031B3A] border border-gray-100 dark:border-white/5 rounded-[1.5rem] p-8 shadow-[0_10px_40px_rgba(0,42,106,0.04)] dark:shadow-[0_10px_40px_rgba(0,0,0,0.2)] hover:-translate-y-2 hover:shadow-[0_15px_40px_rgba(0,42,106,0.08)] transition-all duration-300 flex flex-col items-start h-full"
          >
            <div className="bg-[#F0F5FA] dark:bg-white/10 rounded-2xl p-4 mb-8">
              <MapPinIcon className="w-6 h-6 text-[#002A6A] dark:text-[#48A5CA]" />
            </div>
            <p className="text-xs font-bold text-[#556987] dark:text-gray-400 tracking-[0.15em] uppercase mb-3">Location</p>
            <h4 className="text-xl font-extrabold text-[#002A6A] dark:text-white mb-2">Grand Hyatt, Mumbai</h4>
            <p className="text-sm font-medium text-[#556987] dark:text-gray-400">Convention Centre West</p>
          </motion.div>

          {/* Card 2 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white dark:bg-[#031B3A] border border-gray-100 dark:border-white/5 rounded-[1.5rem] p-8 shadow-[0_10px_40px_rgba(0,42,106,0.04)] dark:shadow-[0_10px_40px_rgba(0,0,0,0.2)] hover:-translate-y-2 hover:shadow-[0_15px_40px_rgba(0,42,106,0.08)] transition-all duration-300 flex flex-col items-start h-full"
          >
            <div className="bg-[#F0F5FA] dark:bg-white/10 rounded-2xl p-4 mb-8">
              <CalendarDaysIcon className="w-6 h-6 text-[#002A6A] dark:text-[#48A5CA]" />
            </div>
            <p className="text-xs font-bold text-[#556987] dark:text-gray-400 tracking-[0.15em] uppercase mb-3">Date</p>
            <h4 className="text-xl font-extrabold text-[#002A6A] dark:text-white mb-2">Oct 12–15, 2026</h4>
            <p className="text-sm font-medium text-[#556987] dark:text-gray-400">4 Days of Content</p>
          </motion.div>

          {/* Card 3 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-white dark:bg-[#031B3A] border border-gray-100 dark:border-white/5 rounded-[1.5rem] p-8 shadow-[0_10px_40px_rgba(0,42,106,0.04)] dark:shadow-[0_10px_40px_rgba(0,0,0,0.2)] hover:-translate-y-2 hover:shadow-[0_15px_40px_rgba(0,42,106,0.08)] transition-all duration-300 flex flex-col items-start h-full"
          >
            <div className="bg-[#F0F5FA] dark:bg-white/10 rounded-2xl p-4 mb-8">
              <UserGroupIcon className="w-6 h-6 text-[#002A6A] dark:text-[#48A5CA]" />
            </div>
            <p className="text-xs font-bold text-[#556987] dark:text-gray-400 tracking-[0.15em] uppercase mb-3">Community</p>
            <h4 className="text-xl font-extrabold text-[#002A6A] dark:text-white mb-2">15K+ Attendees</h4>
            <p className="text-sm font-medium text-[#556987] dark:text-gray-400">Global Scale</p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
