import { motion } from 'framer-motion';
import { useState, useRef } from 'react';
import { ArrowLeftIcon, ArrowRightIcon } from '@heroicons/react/24/outline';

const events = [
  {
    id: 1,
    title: 'The Future of WebAssembly',
    time: 'Day 1 • 10:00 AM',
    speaker: 'Jane Cooper',
    role: 'HEAD OF RESEARCH @ GOOGLE',
    category: 'Architecture',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 2,
    title: 'Zero-Trust at Global Scale',
    time: 'Day 1 • 2:00 PM',
    speaker: 'Robert Fox',
    role: 'SECURITY ARCHITECT @ MICROSOFT',
    category: 'Security',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 3,
    title: 'Next-Gen Edge Computing',
    time: 'Day 2 • 11:30 AM',
    speaker: 'Jenny Wilson',
    role: 'MALWARE LEAD @ CISCO',
    category: 'Performance',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 4,
    title: 'React Server Components Deep Dive',
    time: 'Day 2 • 3:00 PM',
    speaker: 'Cody Fisher',
    role: 'CISO @ CROWDSTRIKE',
    category: 'Frameworks',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 5,
    title: 'Building Resilient Microservices',
    time: 'Day 3 • 9:30 AM',
    speaker: 'Aisha Patel',
    role: 'STAFF ENGINEER @ STRIPE',
    category: 'Architecture',
    image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 6,
    title: 'The Post-REST Era (GraphQL & RPC)',
    time: 'Day 3 • 1:00 PM',
    speaker: 'James Wilson',
    role: 'FOUNDER @ APOLLO',
    category: 'API Design',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=800&auto=format&fit=crop',
  },
];

export default function Events() {
  const scrollContainerRef = useRef(null);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -280, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 280, behavior: 'smooth' });
    }
  };

  return (
    <section id="events" className="py-24 sm:py-32 bg-[#F8FAFC] dark:bg-[#001639] transition-colors duration-300 overflow-hidden">
      <div className="mx-auto max-w-[90rem] px-6 lg:px-8">
        
        {/* Top Header Area */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <motion.h3 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-[#0E6489] dark:text-[#48A5CA] text-xs font-bold tracking-[0.3em] uppercase mb-4"
            >
              Featured Sessions
            </motion.h3>
            <motion.h2 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl font-extrabold text-[#001639] dark:text-white tracking-tight mb-6"
            >
              Learn from the absolute best
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-[#556987] dark:text-gray-300 leading-relaxed font-medium"
            >
              Explore our lineup of highly technical, zero-fluff talks delivered by the engineers actively shaping the future of the web.
            </motion.p>
          </div>

          {/* Navigation Arrows */}
          <div className="flex gap-4">
            <button 
              onClick={scrollLeft}
              className="w-12 h-12 rounded-full bg-white dark:bg-[#001D40] border border-gray-200 dark:border-[#48A5CA]/30 flex items-center justify-center text-[#002A6A] dark:text-white shadow-sm hover:shadow-md hover:bg-[#F0F5FA] dark:hover:bg-[#48A5CA] hover:border-[#002A6A] dark:hover:border-[#48A5CA] transition-all duration-300 group"
            >
              <ArrowLeftIcon className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" />
            </button>
            <button 
              onClick={scrollRight}
              className="w-12 h-12 rounded-full bg-white dark:bg-[#001D40] border border-gray-200 dark:border-[#48A5CA]/30 flex items-center justify-center text-[#002A6A] dark:text-white shadow-sm hover:shadow-md hover:bg-[#F0F5FA] dark:hover:bg-[#48A5CA] hover:border-[#002A6A] dark:hover:border-[#48A5CA] transition-all duration-300 group"
            >
              <ArrowRightIcon className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>

        {/* Carousel Area */}
        <div className="relative -mx-6 lg:-mx-8 px-6 lg:px-8">
          <div 
            ref={scrollContainerRef}
            className="flex gap-6 overflow-x-auto pb-12 pt-4 snap-x snap-mandatory hide-scrollbar"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {events.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="snap-start shrink-0 w-[240px] sm:w-[280px] bg-white dark:bg-[#031B3A] rounded-[2rem] p-4 shadow-[0_8px_30px_rgba(0,42,106,0.06)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.3)] border border-gray-100 dark:border-white/5 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(0,42,106,0.12)] dark:hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-all duration-300 cursor-pointer group flex flex-col"
              >
                {/* Image Container with Padding */}
                <div className="w-full aspect-[4/5] rounded-[1.5rem] overflow-hidden mb-6 relative">
                  <img
                    src={event.image}
                    alt={event.speaker}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 border border-black/5 dark:border-white/10 rounded-[1.5rem] pointer-events-none"></div>
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4 bg-white/90 dark:bg-[#001D40]/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider text-[#002A6A] dark:text-[#48A5CA] border border-white/20">
                    {event.category}
                  </div>
                </div>

                {/* Speaker Info */}
                <div className="px-2 pb-2 flex-grow flex flex-col justify-end">
                  <h3 className="text-xl font-extrabold text-[#002A6A] dark:text-white mb-2">
                    {event.speaker}
                  </h3>
                  <p className="text-[10px] font-bold tracking-[0.15em] text-[#556987] dark:text-[#48A5CA] uppercase mb-4">
                    {event.role}
                  </p>
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mt-auto pt-4 border-t border-gray-100 dark:border-white/10">
                    {event.title}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
      
      {/* CSS to hide scrollbar for webkit browsers */}
      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}} />
    </section>
  );
}
