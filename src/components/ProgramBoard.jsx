import { motion } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { CpuChipIcon, ShieldCheckIcon, CloudIcon, ServerStackIcon } from '@heroicons/react/24/outline';

const advisors = [
  {
    id: 1,
    name: "David Lee",
    role: "Hardware Research",
    experience: "15+ Years in Hardware",
    icon: CpuChipIcon,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop"
  },
  {
    id: "2",
    name: "Sarah Jenkins",
    role: "AppSec Intelligence",
    experience: "12+ Years in Cybersecurity",
    icon: ShieldCheckIcon,
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop"
  },
  {
    id: "3",
    name: "Marcus Kane",
    role: "Network Operations",
    experience: "10+ Years in NetSec",
    icon: CloudIcon,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop"
  },
  {
    id: "4",
    name: "Elena Rodriguez",
    role: "Cloud Architecture",
    experience: "14+ Years in Cloud",
    icon: ServerStackIcon,
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&auto=format&fit=crop"
  },
  {
    id: "5",
    name: "James Wilson",
    role: "Zero-Day Research",
    experience: "18+ Years in SecOps",
    icon: CpuChipIcon,
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop"
  }
];

export default function ProgramBoard() {
  const scrollContainerRef = useRef(null);

  return (
    <section className="py-24 lg:py-32 bg-[#F8FAFC] dark:bg-[#001229] transition-colors duration-300 overflow-hidden">
      <div className="mx-auto max-w-[90rem] px-6 lg:px-8">
        
        {/* Top Header Area */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <motion.h3 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-[#0E6489] dark:text-[#48A5CA] text-xs font-bold tracking-[0.3em] uppercase mb-6"
            >
              Program Board
            </motion.h3>
            
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="flex items-stretch gap-6 mb-6"
            >
              <div className="w-2 bg-[#002A6A] dark:bg-[#48A5CA]"></div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#002A6A] dark:text-white tracking-tight leading-tight">
                BOARD OF<br />ADVISORS.
              </h2>
            </motion.div>
            
            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-[#556987] dark:text-gray-300 font-normal pl-8"
            >
              Guided by Industry Leaders in Cybersecurity.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Link 
              to="/board"
              className="inline-flex items-center justify-center px-8 py-4 text-sm font-bold tracking-widest uppercase text-white bg-[#194073] hover:bg-[#11315B] rounded-xl shadow-[0_10px_20px_rgba(25,64,115,0.3)] hover:shadow-[0_15px_30px_rgba(25,64,115,0.4)] transition-all duration-300 hover:-translate-y-1"
            >
              Meet the Board
            </Link>
          </motion.div>
        </div>

        {/* Carousel Area */}
        <div className="relative -mx-6 lg:-mx-8 px-6 lg:px-8">
          <div 
            ref={scrollContainerRef}
            className="flex gap-8 overflow-x-auto pb-16 pt-4 snap-x snap-mandatory hide-scrollbar"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {advisors.map((advisor, index) => (
              <motion.div
                key={advisor.id}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="snap-start shrink-0 w-[260px] sm:w-[300px] bg-white dark:bg-[#031B3A] rounded-[2rem] p-8 shadow-[0_10px_30px_rgba(0,42,106,0.04)] dark:shadow-[0_10px_30px_rgba(0,0,0,0.3)] border border-gray-100 dark:border-white/5 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(0,42,106,0.12)] dark:hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-all duration-300 cursor-pointer group flex flex-col justify-between min-h-[320px]"
              >
                {/* Top Row: Icon & Image */}
                <div className="flex justify-between items-start w-full mb-10">
                  <div className="bg-[#F0F5FA] dark:bg-white/10 p-4 rounded-2xl group-hover:scale-105 transition-transform">
                    <advisor.icon className="w-6 h-6 text-[#002A6A] dark:text-[#48A5CA]" />
                  </div>
                  <div className="w-16 h-16 rounded-xl overflow-hidden shadow-sm">
                    <img 
                      src={advisor.image} 
                      alt={advisor.name}
                      className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-500"
                    />
                  </div>
                </div>

                {/* Middle Content */}
                <div className="mb-8">
                  <h3 className="text-xl font-bold text-[#002A6A] dark:text-white mb-2">
                    {advisor.name}
                  </h3>
                  <p className="text-[#194073] dark:text-[#48A5CA] font-semibold text-sm">
                    {advisor.role}
                  </p>
                </div>

                {/* Bottom Stats */}
                <div className="pt-6 border-t border-gray-100 dark:border-white/10">
                  <p className="text-xs font-bold tracking-[0.15em] text-[#556987] dark:text-gray-500 uppercase mb-2">
                    Experience
                  </p>
                  <p className="text-[#556987] dark:text-gray-300 text-sm font-semibold">
                    {advisor.experience}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}} />
    </section>
  );
}
