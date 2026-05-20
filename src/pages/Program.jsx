import Events from '../components/Events';
import ExploreTracks from '../components/ExploreTracks';
import EthicalHackingJourney from '../components/EthicalHackingJourney';
import { motion } from 'framer-motion';
import { ClockIcon, UserIcon, MapPinIcon } from '@heroicons/react/24/outline';

const scheduleData = [
  {
    time: "09:00 - 10:00",
    title: "Opening Keynote: The Future of Cybersecurity",
    speakerName: "Dr. Sarah Chen",
    speakerRole: "Chief Security Officer, Tech",
    speakerInitials: "SC",
    avatarBg: "bg-[#00E5FF] text-[#001D40]",
    badgeLabel: "Keynote",
    badgeColor: "bg-[#00E5FF] text-[#001D40]",
    location: "Main Hall"
  },
  {
    time: "10:30 - 11:30",
    title: "AI-Powered Threat Detection & Response",
    speakerName: "Marcus Rodriguez",
    speakerRole: "VP of Threat Intelligence, SecureNet",
    speakerInitials: "MR",
    avatarBg: "bg-[#E11D48] text-white",
    badgeLabel: "AI & Security",
    badgeColor: "bg-[#E11D48] text-white",
    location: "Room A"
  },
  {
    time: "11:45 - 12:45",
    title: "Zero Trust Architecture: Hands-on Workshop",
    speakerName: "Dr. Aisha Kumar",
    speakerRole: "Security Architect, Fortress Tech",
    speakerInitials: "AK",
    avatarBg: "bg-[#10B981] text-white",
    badgeLabel: "Workshop",
    badgeColor: "bg-[#10B981] text-white",
    location: "Room B"
  },
  {
    time: "13:00 - 14:00",
    title: "Lunch & Networking Break",
    speakerName: "-",
    speakerRole: "",
    speakerInitials: "",
    avatarBg: "",
    badgeLabel: "Break",
    badgeColor: "bg-[#8CA3B8] text-white",
    location: "Exhibition Hall"
  },
  {
    time: "14:15 - 15:15",
    title: "Cloud Security Best Practices in Multi-Cloud",
    speakerName: "Emily Watson",
    speakerRole: "Principal Security Researcher, CloudShield",
    speakerInitials: "EW",
    avatarBg: "bg-[#0EA5E9] text-white",
    badgeLabel: "Cloud Security",
    badgeColor: "bg-[#0EA5E9] text-white",
    location: "Main Hall"
  },
  {
    time: "15:30 - 16:30",
    title: "Advanced Incident Response Strategies",
    speakerName: "James Park",
    speakerRole: "Director of Cybersecurity, DataCore",
    speakerInitials: "JP",
    avatarBg: "bg-[#F59E0B] text-white",
    badgeLabel: "Threat Intelligence",
    badgeColor: "bg-[#F59E0B] text-white",
    location: "Room A"
  }
];

export default function Program() {
  return (
    <div className="pt-24 bg-white dark:bg-[#000814]">
      {/* Hero Section Container */}
      <div className="relative w-full overflow-hidden bg-[#001D40]">
        {/* Background Image with Overlays */}
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
            alt="Conference Audience" 
            className="w-full h-full object-cover object-center"
          />
          {/* Darken overlay to ensure text readability */}
          <div className="absolute inset-0 bg-[#000814]/60 mix-blend-multiply"></div>
          {/* Left-to-right gradient overlay matching the reference */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#001D40]/95 via-[#001D40]/70 to-transparent"></div>
        </div>

        {/* Content Container */}
        <div className="relative z-10 max-w-[85rem] mx-auto px-6 lg:px-8 pt-20 pb-16 sm:pt-28 sm:pb-20">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-12">
            <div className="max-w-4xl">
              <h1 className="text-4xl md:text-5xl lg:text-[56px] font-bold text-white mb-6 tracking-tight leading-[1.1]">
                Experience the Future of Cybersecurity
              </h1>
              <p className="text-xl md:text-[22px] text-white font-medium mb-8 leading-relaxed max-w-3xl">
                Join industry experts, ethical hackers, and security professionals at one of the most impactful cybersecurity conferences of the year.
              </p>
              {/* Cyan horizontal divider */}
              <div className="w-40 h-[4px] bg-[#00E5FF] mb-8"></div>
            </div>

            {/* Provided Logo on the Right */}
            <div className="hidden lg:flex shrink-0 w-full max-w-[300px] xl:max-w-[360px] pt-4 pr-2">
              <img 
                src="/logo.png" 
                alt="HTTPCON" 
                className="w-full h-auto object-contain brightness-0 invert"
              />
            </div>
          </div>
          
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 mt-4">
            <p className="text-gray-200 text-lg md:text-xl max-w-4xl leading-relaxed font-normal">
              Gain hands-on experience, learn from real-world case studies, and explore the latest trends in cybersecurity through keynotes, workshops, and training sessions. Connect with like-minded professionals and elevate your skills.
            </p>
            <div className="shrink-0 pb-2">
              <button className="px-10 py-4 bg-white text-[#001D40] font-bold text-lg rounded-lg hover:bg-gray-100 transition-colors shadow-lg whitespace-nowrap">
                Register Now
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Partner Logo Banner – Infinite Marquee */}
      <div className="w-full bg-gradient-to-r from-[#1746A2] to-[#2563EB] py-8 sm:py-10 border-b border-t border-white/10 relative z-10 overflow-hidden">
        <style>{`
          @keyframes marquee {
            0%   { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .marquee-track {
            display: flex;
            width: max-content;
            animation: marquee 28s linear infinite;
          }
          .marquee-track:hover {
            animation-play-state: paused;
          }
        `}</style>
        <div className="marquee-track">
          {/* First set */}
          <div className="flex items-center gap-16 lg:gap-24 px-8">
            <img src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" className="h-8 sm:h-9 brightness-0 invert object-contain shrink-0" alt="Amazon" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/7/7c/AMD_Logo.svg" className="h-6 sm:h-7 brightness-0 invert object-contain shrink-0" alt="AMD" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/0/08/Cisco_logo_blue_2016.svg" className="h-10 sm:h-12 brightness-0 invert object-contain shrink-0" alt="Cisco" />
            <div className="text-white font-bold text-2xl sm:text-[28px] tracking-tight flex items-center gap-2 shrink-0">
               <svg className="w-7 h-7 sm:w-8 sm:h-8 fill-white" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
               dropcam
            </div>
            <img src="https://upload.wikimedia.org/wikipedia/commons/1/17/Logitech_logo.svg" className="h-6 sm:h-7 brightness-0 invert object-contain shrink-0" alt="Logitech" />
          </div>
          {/* Duplicate set for seamless loop */}
          <div className="flex items-center gap-16 lg:gap-24 px-8">
            <img src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" className="h-8 sm:h-9 brightness-0 invert object-contain shrink-0" alt="Amazon" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/7/7c/AMD_Logo.svg" className="h-6 sm:h-7 brightness-0 invert object-contain shrink-0" alt="AMD" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/0/08/Cisco_logo_blue_2016.svg" className="h-10 sm:h-12 brightness-0 invert object-contain shrink-0" alt="Cisco" />
            <div className="text-white font-bold text-2xl sm:text-[28px] tracking-tight flex items-center gap-2 shrink-0">
               <svg className="w-7 h-7 sm:w-8 sm:h-8 fill-white" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
               dropcam
            </div>
            <img src="https://upload.wikimedia.org/wikipedia/commons/1/17/Logitech_logo.svg" className="h-6 sm:h-7 brightness-0 invert object-contain shrink-0" alt="Logitech" />
          </div>
        </div>
      </div>


      {/* NEW TIMELINE SECTION (Inspired by Reference) */}
      <div className="relative w-full pt-28 pb-36 sm:pb-52 -mt-2" style={{background: 'linear-gradient(160deg, #020C1B 0%, #061226 40%, #0A1F3D 70%, #061226 100%)'}}>

        {/* Smooth curved top entry wave – animated */}
        <div className="absolute top-0 left-0 w-full overflow-hidden leading-none pointer-events-none" style={{transform: 'rotate(180deg)'}}>
          <svg viewBox="0 0 1440 80" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="relative block w-full h-[60px] sm:h-[80px]">
            <motion.path
              d="M0,0 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80 Z"
              fill="#2563EB"
              animate={{ opacity: [0.06, 0.14, 0.06] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.path
              d="M0,40 C360,0 720,80 1080,40 C1260,20 1380,60 1440,80 L0,80 Z"
              fill="#1746A2"
              animate={{ opacity: [0.10, 0.22, 0.10] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            />
          </svg>
        </div>

        {/* Abstract Tech Background Elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
           {/* Layered radial glows – floating */}
           <motion.div
             animate={{ y: [0, -24, 0], opacity: [0.9, 1, 0.9] }}
             transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
             className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#1EA5FC]/15 via-[#1746A2]/5 to-transparent"
           />
           <motion.div
             animate={{ x: [0, 40, 0], y: [0, -30, 0], scale: [1, 1.08, 1] }}
             transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
             className="absolute bottom-1/3 right-0 w-[700px] h-[500px] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#0A84FF]/10 via-transparent to-transparent blur-[80px] rounded-full"
           />
           <motion.div
             animate={{ x: [0, -30, 0], y: [0, 20, 0], scale: [1, 1.1, 1] }}
             transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
             className="absolute top-1/4 left-0 w-[500px] h-[400px] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#00E5FF]/[0.06] via-transparent to-transparent blur-[80px] rounded-full"
           />
           {/* Grid Pattern */}
           <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+CjxwYXRoIGQ9Ik0wIDBoNDB2NDBIMHoiIGZpbGw9Im5vbmUiLz4KPHBhdGggZD0iTTAgNDBoNDBNNDAgMHY0MCIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDQpIiBzdHJva2Utd2lkdGg9IjEiLz4KPC9zdmc+')] opacity-30"></div>
           {/* Animated horizontal scan line */}
           <motion.div
             animate={{ x: ['-100%', '100%'] }}
             transition={{ duration: 10, repeat: Infinity, ease: 'linear', repeatDelay: 4 }}
             className="absolute left-0 top-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-[#1EA5FC]/40 to-transparent"
           />
        </div>

        {/* Curved bottom SVG – animated double-wave exit */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none pointer-events-none">
          <svg viewBox="0 0 1440 100" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="relative block w-full h-[70px] sm:h-[120px]">
            <motion.path
              d="M0,60 C200,100 400,20 720,60 C1040,100 1280,30 1440,60 L1440,100 L0,100 Z"
              fill="white"
              animate={{ opacity: [0.03, 0.10, 0.03] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            />
            <path d="M0,80 C300,20 600,100 900,60 C1100,35 1300,80 1440,100 L0,100 Z" fill="white" className="dark:fill-[#000814]"/>
          </svg>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-4xl mx-auto mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 tracking-tight">
              Explore the complete timeline of the conference.
            </h2>
            <p className="text-base sm:text-lg text-gray-300 leading-relaxed font-medium">
              Our conference schedule is carefully designed to deliver maximum value across all sessions. From keynote talks to hands-on workshops, each segment is planned to ensure learning, networking, and engagement throughout the event. Attendees can explore session timings, topics, and speakers in detail.
            </p>
          </motion.div>

          {/* Schedule Table Card */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full bg-white dark:bg-[#0B1623] rounded-[1.5rem] shadow-[0_30px_80px_rgba(0,0,0,0.4)] overflow-hidden border border-gray-200 dark:border-white/10"
          >
            {/* Desktop Table Header */}
            <div className="hidden lg:grid grid-cols-12 gap-4 bg-[#144765] text-white px-8 py-5 text-sm font-bold tracking-widest uppercase">
               <div className="col-span-2 flex items-center gap-2"><ClockIcon className="w-4 h-4 text-white/70"/> Time</div>
               <div className="col-span-3">Session Title</div>
               <div className="col-span-3 flex items-center gap-2"><UserIcon className="w-4 h-4 text-white/70"/> Speaker</div>
               <div className="col-span-2">Track</div>
               <div className="col-span-2 flex items-center gap-2"><MapPinIcon className="w-4 h-4 text-white/70"/> Location</div>
            </div>

            {/* Table Rows */}
            <div className="flex flex-col divide-y divide-gray-100 dark:divide-white/5">
              {scheduleData.map((row, idx) => (
                <div key={idx} className="flex flex-col lg:grid lg:grid-cols-12 gap-4 lg:gap-4 px-6 py-6 lg:px-8 lg:py-7 items-start lg:items-center hover:bg-gray-50/50 dark:hover:bg-white/[0.02] transition-colors even:bg-[#F8FAFC] dark:even:bg-[#0F1D2F]">
                  
                  {/* Time */}
                  <div className="col-span-2 text-[15px] font-bold text-gray-700 dark:text-gray-300 whitespace-nowrap">
                    {row.time}
                  </div>
                  
                  {/* Title */}
                  <div className="col-span-3 text-base font-bold text-[#001D40] dark:text-white pr-4">
                    {row.title}
                  </div>
                  
                  {/* Speaker */}
                  <div className="col-span-3 flex items-center gap-4 mt-2 lg:mt-0">
                    {row.speakerInitials ? (
                      <>
                        <div className={`w-10 h-10 rounded-md flex items-center justify-center font-bold text-[15px] shrink-0 ${row.avatarBg}`}>
                          {row.speakerInitials}
                        </div>
                        <div>
                          <div className="font-bold text-[#001D40] dark:text-white text-sm">{row.speakerName}</div>
                          <div className="text-[13px] text-gray-500 dark:text-gray-400 mt-0.5 leading-tight">{row.speakerRole}</div>
                        </div>
                      </>
                    ) : (
                      <span className="text-gray-300 dark:text-gray-600 hidden lg:inline-block">-</span>
                    )}
                  </div>
                  
                  {/* Track Badge */}
                  <div className="col-span-2 mt-3 lg:mt-0">
                    <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[12px] font-bold tracking-wide ${row.badgeColor}`}>
                      <div className="w-1.5 h-1.5 rounded-full bg-current opacity-80"></div>
                      {row.badgeLabel}
                    </div>
                  </div>
                  
                  {/* Location */}
                  <div className="col-span-2 mt-3 lg:mt-0 text-[14px] text-gray-600 dark:text-gray-400 font-medium flex items-center gap-2">
                    <MapPinIcon className="w-4 h-4 lg:hidden" />
                    {row.location}
                  </div>
                  
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <div className="pb-10">
        <Events />
      </div>

      <ExploreTracks />
      <EthicalHackingJourney />
    </div>
  );
}
