import { motion } from 'framer-motion';
import { MicrophoneIcon, HeartIcon, BuildingOfficeIcon, ChevronRightIcon } from '@heroicons/react/24/outline';
import { Link } from 'react-router-dom';

export default function Collaboration() {
  const cards = [
    {
      title: "JOIN AS SPEAKER",
      description: "Share your knowledge with global audience",
      icon: MicrophoneIcon,
      iconBg: "bg-[#194073]",
      link: "/cfp",
      delay: 0.1
    },
    {
      title: "JOIN AS VOLUNTEER",
      description: "Be part of event operations and community support",
      icon: HeartIcon,
      iconBg: "bg-[#48A5CA]",
      link: "/contact",
      delay: 0.2
    },
    {
      title: "JOIN AS VENUE PARTNER",
      description: "Host cybersecurity events at your venue",
      icon: BuildingOfficeIcon,
      iconBg: "bg-[#194073]",
      link: "/contact",
      delay: 0.3
    }
  ];

  return (
    <section className="py-24 lg:py-32 bg-white dark:bg-[#001639] transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* Header Area */}
        <div className="text-center mb-20">
          <motion.h3 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-[#556987] dark:text-[#48A5CA] text-xs font-bold tracking-[0.2em] uppercase mb-4"
          >
            Collaboration Framework
          </motion.h3>
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-extrabold text-[#002A6A] dark:text-white tracking-tight"
          >
            JOIN OUR PROGRAM NETWORK
          </motion.h2>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {cards.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: card.delay }}
              className="bg-white dark:bg-[#031B3A] rounded-[2rem] p-8 shadow-[0_10px_40px_rgba(0,42,106,0.06)] dark:shadow-[0_10px_40px_rgba(0,0,0,0.3)] border border-gray-100 dark:border-white/5 flex flex-col items-start hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(0,42,106,0.12)] transition-all duration-300"
            >
              {/* Icon Container */}
              <div className={`${card.iconBg} rounded-2xl p-4 mb-8 shadow-md`}>
                <card.icon className="w-7 h-7 text-white" />
              </div>
              
              <h3 className="text-lg font-extrabold text-[#002A6A] dark:text-white mb-3 uppercase tracking-wide">
                {card.title}
              </h3>
              
              <p className="text-[#556987] dark:text-gray-400 text-[15px] font-medium leading-relaxed mb-10 flex-grow">
                {card.description}
              </p>

              {/* Apply Button */}
              <Link 
                to={card.link}
                className="w-full bg-[#F8FAFC] dark:bg-white/5 hover:bg-[#F0F5FA] dark:hover:bg-white/10 text-[#556987] dark:text-gray-300 font-bold text-[11px] tracking-[0.15em] uppercase py-4 rounded-xl flex items-center justify-center gap-2 transition-colors group"
              >
                Apply Now
                <ChevronRightIcon className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
