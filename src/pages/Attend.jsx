import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShieldCheckIcon, 
  TicketIcon, 
  BuildingOfficeIcon, 
  GlobeAltIcon, 
  QuestionMarkCircleIcon, 
  HeartIcon, 
  VideoCameraIcon, 
  DocumentTextIcon,
  MapPinIcon, 
  SparklesIcon, 
  PlusIcon, 
  MinusIcon, 
  CheckCircleIcon,
  PhoneIcon, 
  EnvelopeIcon, 
  StarIcon,
  MicrophoneIcon,
  CommandLineIcon,
  ChartBarSquareIcon,
  CalendarIcon,
  ClockIcon,
  XMarkIcon,
  PaperAirplaneIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline';

const navItems = [
  { id: 'details', label: 'Conference Details', icon: ShieldCheckIcon },
  { id: 'register', label: 'Register / Tickets', icon: TicketIcon },
  { id: 'venue', label: 'Venue & Hotel', icon: BuildingOfficeIcon },
  { id: 'travel', label: 'Travel / Visa Info', icon: GlobeAltIcon },
  { id: 'faq', label: 'FAQ', icon: QuestionMarkCircleIcon },
  { id: 'safety', label: 'Health & Safety', icon: HeartIcon },
  { id: 'media', label: 'Media Registration', icon: VideoCameraIcon },
  { id: 'conduct', label: 'Code of Conduct', icon: DocumentTextIcon },
];

const FaqItem = ({ q, a }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border border-white/10 bg-white/5 rounded-2xl overflow-hidden transition-all duration-300 hover:bg-white/10 hover:border-white/20">
      <button onClick={() => setIsOpen(!isOpen)} className="w-full flex items-center justify-between p-6 text-left focus:outline-none">
        <span className="font-semibold text-white text-lg">{q}</span>
        {isOpen ? <MinusIcon className="w-5 h-5 text-[#1EA5FC] flex-shrink-0" /> : <PlusIcon className="w-5 h-5 text-[#1EA5FC] flex-shrink-0" />}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="px-6 pb-6 text-gray-300 leading-relaxed">
            {a}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Modal = ({ isOpen, onClose, config }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            className="absolute inset-0 bg-[#000814]/80 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-lg bg-white dark:bg-[#0B1623] rounded-3xl shadow-[0_0_60px_rgba(30,165,252,0.15)] border border-gray-200 dark:border-white/10 overflow-hidden z-10"
          >
            {/* Header */}
            <div className="p-6 sm:p-8 border-b border-gray-100 dark:border-white/5 bg-gray-50 dark:bg-white/5 flex justify-between items-start">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{config.title}</h3>
                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{config.description}</p>
              </div>
              <button onClick={onClose} className="p-2 bg-gray-200/50 dark:bg-white/10 rounded-full text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">
                <XMarkIcon className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <form className="p-6 sm:p-8 space-y-5 bg-white dark:bg-[#0B1623]" onSubmit={(e) => { e.preventDefault(); alert('Form submitted successfully!'); onClose(); }}>
              {config.type === 'ticket' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Full Name</label>
                    <input required type="text" className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-black/20 border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#1EA5FC] focus:border-transparent outline-none transition-all placeholder-gray-400 dark:placeholder-gray-600" placeholder="Jane Doe" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Work Email</label>
                    <input required type="email" className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-black/20 border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#1EA5FC] focus:border-transparent outline-none transition-all placeholder-gray-400 dark:placeholder-gray-600" placeholder="jane@company.com" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Company / Organization</label>
                    <input type="text" className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-black/20 border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#1EA5FC] focus:border-transparent outline-none transition-all placeholder-gray-400 dark:placeholder-gray-600" placeholder="Acme Corp" />
                  </div>
                </>
              )}

              {config.type === 'visa' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Passport Name</label>
                    <input required type="text" className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-black/20 border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#1EA5FC] focus:border-transparent outline-none transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Passport Number</label>
                    <input required type="text" className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-black/20 border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#1EA5FC] focus:border-transparent outline-none transition-all" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Nationality</label>
                    <input required type="text" className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-black/20 border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#1EA5FC] focus:border-transparent outline-none transition-all" />
                  </div>
                </>
              )}

              {config.type === 'media' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Publication / Media Outlet</label>
                    <input required type="text" className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-black/20 border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#1EA5FC] focus:border-transparent outline-none transition-all" placeholder="Tech Crunch" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Links to Previous Coverage</label>
                    <textarea required rows={3} className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-black/20 border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#1EA5FC] focus:border-transparent outline-none transition-all resize-none placeholder-gray-400 dark:placeholder-gray-600" placeholder="https://..." />
                  </div>
                </>
              )}

              <button type="submit" className="w-full mt-4 py-3.5 rounded-xl bg-[#1EA5FC] text-white font-bold tracking-wide hover:scale-[1.02] transition-transform shadow-[0_0_20px_rgba(30,165,252,0.3)]">
                Submit Request
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default function Attend() {
  const [activeSection, setActiveSection] = useState('details');
  const [modalConfig, setModalConfig] = useState({ isOpen: false, type: null, title: '', description: '' });

  const openModal = (type, title, description) => {
    setModalConfig({ isOpen: true, type, title, description });
  };
  const closeModal = () => {
    setModalConfig({ ...modalConfig, isOpen: false });
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map(item => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 250; // Offset for sticky header logic

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(section.id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    // Initial check
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 100; // Header offset
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="pt-32 pb-20 sm:pt-40 sm:pb-24">
      {/* Refined Premium Hero Section */}
      <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-[2.5rem] overflow-hidden bg-gradient-to-b from-[#001D40] to-[#000814] border border-[#1EA5FC]/20 shadow-[0_20px_60px_rgba(0,11,24,0.4)] py-24 px-6 sm:py-32 sm:px-12 flex flex-col items-center text-center"
        >
          {/* Subtle Background Effects & Watermark */}
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden">
             <div className="absolute w-[800px] h-[400px] bg-[#1EA5FC] rounded-[100%] blur-[120px] opacity-[0.15]"></div>
             <img src="/logo.png" alt="" className="absolute w-[90%] max-w-[900px] opacity-[0.04] brightness-200 object-contain pointer-events-none mix-blend-screen" />
          </div>

          <div className="relative z-10 max-w-4xl w-full">
            <motion.h1 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-6 drop-shadow-md"
            >
              Attend HTTPCON Mumbai 2026
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
              className="text-lg text-[#8FB3D9] mb-10 font-normal tracking-wide max-w-2xl mx-auto"
            >
              Be part of a leading cybersecurity conference for learning and networking
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
            >
              <button onClick={() => scrollToSection('register')} className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-white text-[#000814] font-bold text-sm tracking-widest uppercase hover:scale-105 hover:bg-gray-100 hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all duration-300">
                Register Now
              </button>
              <button onClick={() => scrollToSection('details')} className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-white/5 border border-white/20 text-white font-bold text-sm tracking-widest uppercase backdrop-blur-md hover:scale-105 hover:bg-white/10 hover:border-white/40 hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] transition-all duration-300">
                View Passes
              </button>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Main Content Layout */}
      <div className="max-w-[85rem] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          
          {/* Sticky Sidebar Navigation */}
          <div className="w-full lg:w-1/4 flex-shrink-0">
            <div className="sticky top-32 glass-card bg-white/80 dark:bg-[#001D40]/80 p-6 rounded-3xl border border-gray-200 dark:border-[#1EA5FC]/20 shadow-xl overflow-hidden backdrop-blur-xl">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#1EA5FC] rounded-full blur-[80px] opacity-20 pointer-events-none"></div>
              
              <h3 className="text-xs font-bold text-[#1EA5FC] tracking-[0.2em] uppercase mb-6 flex items-center gap-3">
                <ShieldCheckIcon className="w-5 h-5 text-[#1EA5FC]"/> 
                On this page
              </h3>
              
              <nav className="flex flex-col space-y-1 relative z-10">
                {navItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => scrollToSection(item.id)}
                      className={`flex items-center gap-3 w-full text-left px-4 py-3.5 rounded-xl transition-all duration-300 ${
                        isActive 
                          ? 'bg-[#1EA5FC]/10 text-[#1EA5FC] font-semibold scale-[1.02]' 
                          : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/5 hover:text-gray-900 dark:hover:text-white'
                      }`}
                    >
                      <item.icon className={`w-5 h-5 transition-colors ${isActive ? 'text-[#1EA5FC]' : 'text-gray-400 dark:text-gray-500'}`} />
                      <span className="text-sm tracking-wide">{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>

          {/* Right Content Sections */}
          <div className="w-full lg:w-3/4 flex flex-col space-y-12 pb-32">
            
            {/* 1. Conference Details (Blue Theme) */}
            <section id="details" className="scroll-mt-32 rounded-[2rem] p-8 sm:p-12 bg-gradient-to-br from-[#001D40] to-[#000814] border border-[#1EA5FC]/20 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#1EA5FC] rounded-full blur-[100px] opacity-10 pointer-events-none"></div>
              
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-2xl bg-[#1EA5FC]/20 flex items-center justify-center border border-[#1EA5FC]/30 shadow-inner">
                    <ShieldCheckIcon className="w-6 h-6 text-[#1EA5FC]" />
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">Conference Details</h2>
                </div>
                
                <div className="prose prose-lg prose-invert max-w-none">
                  <p className="text-gray-300 leading-relaxed mb-10 text-lg">
                    Step into the future of cybersecurity at HTTPCON 2026 — a premier conference bringing together security professionals, ethical hackers, developers, and industry leaders under one roof.
                  </p>
                  
                  <h3 className="text-xl font-bold text-white mb-6">Attendees will gain access to:</h3>
                  <ul className="space-y-4 text-gray-300 mb-12">
                    <li className="flex items-start gap-4">
                      <MicrophoneIcon className="w-6 h-6 text-[#1EA5FC] flex-shrink-0 mt-0.5" />
                      <span className="text-[1.05rem]"><strong className="text-white font-semibold">Keynote sessions</strong> from industry experts</span>
                    </li>
                    <li className="flex items-start gap-4">
                      <CommandLineIcon className="w-6 h-6 text-[#1EA5FC] flex-shrink-0 mt-0.5" />
                      <span className="text-[1.05rem]"><strong className="text-white font-semibold">Hands-on workshops</strong> and live hacking demonstrations</span>
                    </li>
                    <li className="flex items-start gap-4">
                      <ChartBarSquareIcon className="w-6 h-6 text-[#1EA5FC] flex-shrink-0 mt-0.5" />
                      <span className="text-[1.05rem]"><strong className="text-white font-semibold">Real-world case studies</strong> and security insights</span>
                    </li>
                  </ul>

                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="rounded-2xl p-6 flex items-start gap-4 bg-white/5 border border-white/10 hover:bg-white/10 transition-colors duration-300">
                      <div className="w-10 h-10 rounded-xl bg-[#1EA5FC]/20 flex items-center justify-center flex-shrink-0 border border-[#1EA5FC]/30 shadow-inner">
                        <CalendarIcon className="w-5 h-5 text-[#1EA5FC]" />
                      </div>
                      <div>
                        <h4 className="font-bold text-white mb-1">Date</h4>
                        <p className="text-sm text-gray-400">24 March 2026</p>
                      </div>
                    </div>
                    <div className="rounded-2xl p-6 flex items-start gap-4 bg-white/5 border border-white/10 hover:bg-white/10 transition-colors duration-300">
                      <div className="w-10 h-10 rounded-xl bg-[#1EA5FC]/20 flex items-center justify-center flex-shrink-0 border border-[#1EA5FC]/30 shadow-inner">
                        <ClockIcon className="w-5 h-5 text-[#1EA5FC]" />
                      </div>
                      <div>
                        <h4 className="font-bold text-white mb-1">Time</h4>
                        <p className="text-sm text-gray-400">Full-day session</p>
                      </div>
                    </div>
                    <div className="rounded-2xl p-6 flex items-start gap-4 bg-white/5 border border-white/10 hover:bg-white/10 transition-colors duration-300">
                      <div className="w-10 h-10 rounded-xl bg-[#1EA5FC]/20 flex items-center justify-center flex-shrink-0 border border-[#1EA5FC]/30 shadow-inner">
                        <MapPinIcon className="w-5 h-5 text-[#1EA5FC]" />
                      </div>
                      <div>
                        <h4 className="font-bold text-white mb-1">Venue</h4>
                        <p className="text-sm text-gray-400">Premium Location</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 2. Register / Tickets (Light Theme) */}
            <section id="register" className="scroll-mt-32 rounded-[2rem] p-8 sm:p-12 bg-white dark:bg-[#0B1623] border border-gray-100 dark:border-white/5 shadow-xl relative overflow-hidden">
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-2xl bg-gray-100 dark:bg-white/5 flex items-center justify-center border border-gray-200 dark:border-white/10">
                    <TicketIcon className="w-6 h-6 text-gray-900 dark:text-white" />
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">Register / Tickets</h2>
                </div>
                
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                  {[
                    { name: 'Standard Pass', price: '$799', desc: 'Standard conference pass with full access to sessions.', features: ['All Keynotes', 'Workshop Access', 'Swag Bag', 'Recordings'] },
                    { name: 'VIP Pass', price: '$1299', desc: 'Premium access with exclusive perks and dining.', features: ['All Standard Features', 'VIP Dinner', 'Speaker Lounge Access', 'Priority Seating'] },
                  ].map((tier, i) => (
                    <motion.div 
                      key={tier.name}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="rounded-2xl p-8 flex flex-col justify-between bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 hover:-translate-y-2 transition-all duration-300 hover:shadow-2xl hover:border-[#1EA5FC]/30"
                    >
                      <div>
                        <div className="inline-block px-4 py-1.5 rounded-full bg-[#1EA5FC]/10 text-[#1EA5FC] text-xs font-bold tracking-widest uppercase mb-4">
                          {tier.name}
                        </div>
                        <p className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white">{tier.price}</p>
                        <p className="mt-4 text-sm text-gray-600 dark:text-gray-400 font-normal leading-relaxed">{tier.desc}</p>
                        <ul className="mt-8 space-y-4">
                          {tier.features.map(f => (
                            <li key={f} className="flex items-center gap-3 text-sm text-gray-700 dark:text-gray-300 font-normal">
                              <ShieldCheckIcon className="w-5 h-5 text-[#1EA5FC] flex-shrink-0" />
                              {f}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <button onClick={() => openModal('ticket', `Select ${tier.name}`, 'Fill in your details to secure your pass for HTTPCON 2026.')} className="mt-10 w-full py-3.5 rounded-xl bg-gray-900 dark:bg-[#1EA5FC] text-white font-semibold hover:scale-[1.02] transition-transform shadow-lg shadow-gray-900/20 dark:shadow-[#1EA5FC]/20">
                        Select {tier.name}
                      </button>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>

            {/* 3. Venue & Hotel (Blue) */}
            <section id="venue" className="scroll-mt-32 rounded-[2rem] p-8 sm:p-12 bg-gradient-to-br from-[#001D40] to-[#000814] border border-[#1EA5FC]/20 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#1EA5FC] rounded-full blur-[100px] opacity-10 pointer-events-none"></div>
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-2xl bg-[#1EA5FC]/20 flex items-center justify-center border border-[#1EA5FC]/30 shadow-inner">
                    <BuildingOfficeIcon className="w-6 h-6 text-[#1EA5FC]" />
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">Venue & Hotel</h2>
                </div>
                
                <div className="grid lg:grid-cols-2 gap-12 items-center mb-12">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-4">Jio World Convention Centre</h3>
                    <p className="text-gray-300 leading-relaxed mb-6">
                      Experience HTTPCON 2026 at India's foremost destination for conventions. Located in the heart of Mumbai, this architectural marvel provides a world-class, premium environment tailored for high-end tech events.
                    </p>
                    <div className="space-y-4">
                      <div className="flex items-center gap-3 text-gray-300">
                        <MapPinIcon className="w-5 h-5 text-[#1EA5FC]" />
                        <span>G Block, Bandra Kurla Complex, Mumbai</span>
                      </div>
                      <div className="flex items-center gap-3 text-gray-300">
                        <SparklesIcon className="w-5 h-5 text-[#1EA5FC]" />
                        <span>1.2 Million sq.ft of premium networking space</span>
                      </div>
                    </div>
                  </div>
                  <div className="relative rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(30,165,252,0.2)] ring-1 ring-[#1EA5FC]/50 group">
                    <img src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" alt="Convention Centre" className="w-full h-[300px] object-cover group-hover:scale-105 transition-transform duration-700 brightness-110 contrast-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#001D40]/40 via-[#1EA5FC]/10 to-transparent mix-blend-overlay"></div>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-white mb-6">Recommended Partner Hotels</h3>
                <div className="grid sm:grid-cols-2 gap-6">
                  {[
                    { name: 'Trident Bandra Kurla', dist: '0.5 km away', rating: '5 Star Premium' },
                    { name: 'Sofitel Mumbai BKC', dist: '0.8 km away', rating: 'Luxury Stay' }
                  ].map((hotel, i) => (
                    <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 hover:-translate-y-1 hover:border-white/20">
                      <div className="flex justify-between items-start mb-4">
                        <h4 className="text-lg font-bold text-white">{hotel.name}</h4>
                        <StarIcon className="w-5 h-5 text-yellow-400 fill-yellow-400/20" />
                      </div>
                      <p className="text-gray-400 text-sm mb-1">{hotel.dist}</p>
                      <p className="text-[#1EA5FC] text-sm font-medium">{hotel.rating}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 4. Travel & Venue Unified Banner (Reference Exact Match) */}
            {/* 4. Travel & Visa Info Section (Ultra-Minimal 4-Column Layout) */}
            <section id="travel" className="scroll-mt-32 relative pt-24 pb-32 w-full bg-[#F8FAFC] overflow-hidden border-t border-gray-100">
              
              {/* Background ambient glow */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-[#1EA5FC]/5 to-transparent blur-[100px] pointer-events-none"></div>

              {/* Top Center Heading Area */}
              <div className="text-center max-w-3xl mx-auto mb-20 px-4 relative z-10">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#1EA5FC]/20 text-[#1EA5FC] text-xs font-bold uppercase tracking-widest mb-6 shadow-sm">
                  <GlobeAltIcon className="w-4 h-4" />
                  <span>Destination Guide</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#001D40] tracking-tight mb-5 leading-[1.1]">
                  Travel / Visa Info
                </h2>
                <p className="text-gray-500 font-medium text-lg leading-relaxed">
                  Everything you need for a seamless conference experience.
                </p>
              </div>



              {/* Ultra-Minimal 4-Column Card Grid */}
              <div className="relative z-20 px-6 sm:px-8 lg:px-12 max-w-[1200px] mx-auto">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                  
                  {/* Card 1: Air Travel */}
                  <div className="bg-white rounded-[2rem] p-8 lg:p-10 border border-gray-100/80 shadow-[0_10px_30px_rgba(0,30,80,0.03)] hover:shadow-[0_25px_50px_rgba(30,165,252,0.1)] hover:-translate-y-2 transition-all duration-500 relative group overflow-hidden flex flex-col items-center text-center cursor-pointer">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#1EA5FC]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                    
                    <div className="w-[88px] h-[88px] rounded-full bg-[#F8FAFC] flex items-center justify-center mb-6 border border-gray-100 group-hover:border-[#1EA5FC]/30 group-hover:bg-white group-hover:shadow-[0_0_30px_rgba(30,165,252,0.15)] transition-all duration-500 relative z-10">
                      <div className="w-[68px] h-[68px] rounded-full bg-blue-50/50 flex items-center justify-center group-hover:bg-blue-50 transition-colors shadow-inner">
                        <svg className="w-8 h-8 text-[#1EA5FC] drop-shadow-sm group-hover:scale-110 transition-transform duration-500" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor">
                          {/* Modern Plane Icon */}
                          <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.2-1.1.6L3 8l6 4-3 3-3-1-1.5 1.5L6 18l1.5 1.5 1.5-1.5-1-3 3-3 4 6l1.2-.7c.4-.2.7-.6.6-1.1Z" />
                        </svg>
                      </div>
                    </div>
                    
                    <h3 className="text-[20px] font-bold text-[#001D40] group-hover:text-[#1EA5FC] transition-colors relative z-10 tracking-tight">Air Travel</h3>
                  </div>

                  {/* Card 2: Train */}
                  <div className="bg-white rounded-[2rem] p-8 lg:p-10 border border-gray-100/80 shadow-[0_10px_30px_rgba(0,30,80,0.03)] hover:shadow-[0_25px_50px_rgba(126,34,206,0.1)] hover:-translate-y-2 transition-all duration-500 relative group overflow-hidden flex flex-col items-center text-center cursor-pointer">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#7E22CE]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                    
                    <div className="w-[88px] h-[88px] rounded-full bg-[#F8FAFC] flex items-center justify-center mb-6 border border-gray-100 group-hover:border-[#7E22CE]/30 group-hover:bg-white group-hover:shadow-[0_0_30px_rgba(126,34,206,0.15)] transition-all duration-500 relative z-10">
                      <div className="w-[68px] h-[68px] rounded-full bg-purple-50/50 flex items-center justify-center group-hover:bg-purple-50 transition-colors shadow-inner">
                        <svg className="w-8 h-8 text-[#7E22CE] drop-shadow-sm group-hover:scale-110 transition-transform duration-500" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor">
                           {/* Modern Train/Metro Icon */}
                           <path d="M8 3.1V7a4 4 0 0 0 8 0V3.1" />
                           <path d="m9 15-1-1" />
                           <path d="m15 15 1-1" />
                           <path d="M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z" />
                           <path d="m8 19-2 3" />
                           <path d="m16 19 2 3" />
                        </svg>
                      </div>
                    </div>
                    
                    <h3 className="text-[20px] font-bold text-[#001D40] group-hover:text-[#7E22CE] transition-colors relative z-10 tracking-tight">Train</h3>
                  </div>

                  {/* Card 3: Bus */}
                  <div className="bg-white rounded-[2rem] p-8 lg:p-10 border border-gray-100/80 shadow-[0_10px_30px_rgba(0,30,80,0.03)] hover:shadow-[0_25px_50px_rgba(30,165,252,0.1)] hover:-translate-y-2 transition-all duration-500 relative group overflow-hidden flex flex-col items-center text-center cursor-pointer">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#1EA5FC]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                    
                    <div className="w-[88px] h-[88px] rounded-full bg-[#F8FAFC] flex items-center justify-center mb-6 border border-gray-100 group-hover:border-[#1EA5FC]/30 group-hover:bg-white group-hover:shadow-[0_0_30px_rgba(30,165,252,0.15)] transition-all duration-500 relative z-10">
                      <div className="w-[68px] h-[68px] rounded-full bg-blue-50/50 flex items-center justify-center group-hover:bg-blue-50 transition-colors shadow-inner">
                        <svg className="w-8 h-8 text-[#1EA5FC] drop-shadow-sm group-hover:scale-110 transition-transform duration-500" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor">
                           {/* Modern Bus/Transit Icon */}
                           <path d="M8 6v6" />
                           <path d="M15 6v6" />
                           <path d="M2 12h19.6" />
                           <path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3" />
                           <circle cx="7" cy="18" r="2" />
                           <path d="M9 18h5" />
                           <circle cx="16" cy="18" r="2" />
                        </svg>
                      </div>
                    </div>
                    
                    <h3 className="text-[20px] font-bold text-[#001D40] group-hover:text-[#1EA5FC] transition-colors relative z-10 tracking-tight">Bus</h3>
                  </div>

                  {/* Card 4: Visa Info */}
                  <div className="bg-white rounded-[2rem] p-8 lg:p-10 border border-gray-100/80 shadow-[0_10px_30px_rgba(0,30,80,0.03)] hover:shadow-[0_25px_50px_rgba(126,34,206,0.1)] hover:-translate-y-2 transition-all duration-500 relative group overflow-hidden flex flex-col items-center text-center cursor-pointer">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#7E22CE]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                    
                    <div className="w-[88px] h-[88px] rounded-full bg-[#F8FAFC] flex items-center justify-center mb-6 border border-gray-100 group-hover:border-[#7E22CE]/30 group-hover:bg-white group-hover:shadow-[0_0_30px_rgba(126,34,206,0.15)] transition-all duration-500 relative z-10">
                      <div className="w-[68px] h-[68px] rounded-full bg-purple-50/50 flex items-center justify-center group-hover:bg-purple-50 transition-colors shadow-inner">
                        <svg className="w-8 h-8 text-[#7E22CE] drop-shadow-sm group-hover:scale-110 transition-transform duration-500" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" stroke="currentColor">
                           {/* Modern Passport/Visa Icon */}
                           <rect width="14" height="18" x="5" y="3" rx="2" />
                           <path d="M12 10a2 2 0 1 0 0 4 2 2 0 1 0 0-4z" />
                           <path d="M8 16h8" />
                           <path d="M12 16v2" />
                           <path d="M12 6h.01" />
                        </svg>
                      </div>
                    </div>
                    
                    <h3 className="text-[20px] font-bold text-[#001D40] group-hover:text-[#7E22CE] transition-colors relative z-10 tracking-tight">Visa Info</h3>
                  </div>

                </div>
              </div>
            </section>

            {/* 5. FAQ (Blue) */}
            <section id="faq" className="scroll-mt-32 rounded-[2rem] p-8 sm:p-12 bg-gradient-to-br from-[#001D40] to-[#000814] border border-[#1EA5FC]/20 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#1EA5FC] rounded-full blur-[100px] opacity-10 pointer-events-none"></div>
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-2xl bg-[#1EA5FC]/20 flex items-center justify-center border border-[#1EA5FC]/30 shadow-inner">
                    <QuestionMarkCircleIcon className="w-6 h-6 text-[#1EA5FC]" />
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">FAQ</h2>
                </div>
                
                <div className="space-y-4 max-w-3xl">
                  <FaqItem q="Can I transfer or cancel my ticket?" a="Yes, ticket transfers are permitted up to 14 days before the event. Cancellations are subject to our refund policy outlined during registration." />
                  <FaqItem q="Will sessions be recorded?" a="All keynote and standard track sessions will be recorded and made available to attendees via the HTTPCON portal within 48 hours of the event." />
                  <FaqItem q="Is there a dress code?" a="We suggest smart casual or business casual. Keep in mind that conference halls can be heavily air-conditioned, so bringing a light jacket is recommended." />
                  <FaqItem q="Do you offer group discounts?" a="Yes, we offer special rates for groups of 5 or more. Please contact our ticketing team for bulk registration options." />
                </div>
              </div>
            </section>

            {/* 6. Health & Safety (Light) */}
            <section id="safety" className="scroll-mt-32 rounded-[2rem] p-8 sm:p-12 bg-white dark:bg-[#0B1623] border border-gray-100 dark:border-white/5 shadow-xl relative overflow-hidden">
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-2xl bg-gray-100 dark:bg-white/5 flex items-center justify-center border border-gray-200 dark:border-white/10">
                    <HeartIcon className="w-6 h-6 text-gray-900 dark:text-white" />
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">Health & Safety</h2>
                </div>
                
                <div className="prose prose-lg dark:prose-invert max-w-none mb-10">
                  <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
                    Your well-being is our top priority. We operate under the highest international safety standards to ensure a secure and comfortable environment for all attendees, staff, and speakers.
                  </p>
                </div>
                
                <div className="grid sm:grid-cols-3 gap-6">
                  {[
                    { title: 'Medical Support', desc: 'On-site medical team and first-aid response units available 24/7.' },
                    { title: 'Sanitization', desc: 'High-contact areas are continuously sanitized using hospital-grade equipment.' },
                    { title: 'Emergency Protocols', desc: 'Advanced fire safety and structured emergency evacuation protocols in place.' }
                  ].map((item, i) => (
                    <div key={i} className="p-6 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 hover:shadow-xl hover:border-gray-200 dark:hover:border-white/20 transition-all duration-300 hover:-translate-y-1">
                      <CheckCircleIcon className="w-8 h-8 text-[#1EA5FC] mb-4" />
                      <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{item.title}</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 7. Media Registration (Premium SaaS Redesign) */}
            <section id="media" className="scroll-mt-32 rounded-[2.5rem] p-8 sm:p-12 lg:p-16 bg-[#001229] border border-white/5 shadow-2xl relative overflow-hidden group/media">
              
              {/* Premium Background Effects */}
              <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] bg-[#1EA5FC]/[0.08] rounded-full blur-[140px] pointer-events-none transition-all duration-1000 group-hover/media:bg-[#1EA5FC]/[0.12]"></div>
              <div className="absolute bottom-[-20%] left-[-10%] w-[60%] h-[60%] bg-[#00E5FF]/[0.05] rounded-full blur-[140px] pointer-events-none transition-all duration-1000 group-hover/media:bg-[#00E5FF]/[0.08]"></div>

              <div className="relative z-10 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                
                {/* Left Side: Content & Perks */}
                <div>
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-[#00E5FF] text-xs font-bold uppercase tracking-widest mb-6 backdrop-blur-md">
                    <VideoCameraIcon className="w-4 h-4" />
                    <span>Press & Media Portal</span>
                  </div>
                  <h2 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight mb-6">Media Registration</h2>
                  <p className="text-lg text-white/70 font-medium leading-relaxed mb-10 max-w-xl">
                    We welcome credentialed journalists, analysts, and tech creators to cover HTTPCON 2026. Get exclusive access to the core of the conference.
                  </p>
                  
                  {/* Media Perks - Stacked Cards */}
                  <div className="flex flex-col gap-4">
                    
                    {/* Perk 1 */}
                    <div className="flex items-start gap-4 p-5 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/10 transition-all duration-300 group/perk backdrop-blur-sm">
                      <div className="w-12 h-12 shrink-0 rounded-xl bg-[#1EA5FC]/10 flex items-center justify-center border border-[#1EA5FC]/20 group-hover/perk:bg-[#1EA5FC] group-hover/perk:shadow-[0_0_20px_rgba(30,165,252,0.4)] transition-all duration-300">
                        <MicrophoneIcon className="w-6 h-6 text-[#1EA5FC] group-hover/perk:text-white transition-colors" />
                      </div>
                      <div>
                        <h4 className="text-white font-bold mb-1">Dedicated Interview Rooms</h4>
                        <p className="text-white/60 text-sm leading-relaxed">Book private, acoustically treated rooms for 1-on-1 speaker interviews and podcast recordings.</p>
                      </div>
                    </div>

                    {/* Perk 2 */}
                    <div className="flex items-start gap-4 p-5 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/10 transition-all duration-300 group/perk backdrop-blur-sm">
                      <div className="w-12 h-12 shrink-0 rounded-xl bg-[#00E5FF]/10 flex items-center justify-center border border-[#00E5FF]/20 group-hover/perk:bg-[#00E5FF] group-hover/perk:shadow-[0_0_20px_rgba(0,229,255,0.4)] transition-all duration-300">
                        <StarIcon className="w-6 h-6 text-[#00E5FF] group-hover/perk:text-[#001229] transition-colors" />
                      </div>
                      <div>
                        <h4 className="text-white font-bold mb-1">VIP Press Lounge</h4>
                        <p className="text-white/60 text-sm leading-relaxed">Access to the exclusive media lounge with high-speed ethernet, charging stations, and premium catering.</p>
                      </div>
                    </div>

                  </div>
                </div>

                {/* Right Side: Visual & CTA Card */}
                <div className="relative w-full">
                  {/* Premium Cinematic Card */}
                  <div className="relative w-full rounded-[2rem] overflow-hidden bg-[#001D40]/50 border border-white/10 backdrop-blur-md shadow-[0_30px_60px_rgba(0,0,0,0.4)] group/card">
                    {/* Image Header inside Card */}
                    <div className="relative w-full h-[220px] overflow-hidden">
                      <img src="https://images.unsplash.com/photo-1505373877841-8d25f7d46678?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Media Coverage" className="absolute inset-0 w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-[1500ms] ease-out brightness-110" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#001D40] to-transparent z-10"></div>
                      <div className="absolute inset-0 bg-[#1EA5FC]/20 mix-blend-overlay z-10"></div>
                    </div>
                    
                    {/* Card Content (Bottom Half) */}
                    <div className="relative z-20 p-8 sm:p-10 -mt-12">
                      <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-[1.5rem] shadow-2xl relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-r from-[#1EA5FC]/20 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-500"></div>
                        
                        <div className="relative z-10">
                          <h3 className="text-2xl font-bold text-white mb-2">Official Press Passes</h3>
                          <p className="text-white/70 text-sm leading-relaxed mb-8">
                            Applications are reviewed on a rolling basis. Due to high demand, please submit your credentials early.
                          </p>
                          
                          {/* Premium Gradient CTA */}
                          <button onClick={() => openModal('media', 'Press Pass Application', 'Apply for official media credentials for HTTPCON 2026.')} className="w-full flex items-center justify-between px-6 py-4 rounded-xl bg-gradient-to-r from-[#1EA5FC] to-[#00E5FF] text-[#001D40] font-bold text-sm tracking-widest uppercase hover:scale-[1.02] shadow-[0_10px_30px_rgba(30,165,252,0.3)] hover:shadow-[0_15px_40px_rgba(0,229,255,0.4)] transition-all duration-300 focus:outline-none group/btn relative overflow-hidden">
                            <span className="relative z-10">Apply for Press Pass</span>
                            <ArrowRightIcon className="w-5 h-5 relative z-10 group-hover/btn:translate-x-1 transition-transform" />
                            {/* Inner glow effect on hover */}
                            <div className="absolute inset-0 bg-white/20 opacity-0 group-hover/btn:opacity-100 transition-opacity"></div>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Decorative Floating Elements */}
                  <div className="absolute -top-6 -right-6 w-20 h-20 rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)] flex items-center justify-center animate-[float_4s_ease-in-out_infinite] pointer-events-none z-30">
                     <VideoCameraIcon className="w-8 h-8 text-[#00E5FF]" />
                  </div>
                </div>

              </div>
            </section>

            {/* 8. Code of Conduct (Light) */}
            <section id="conduct" className="scroll-mt-32 rounded-[2rem] p-8 sm:p-12 bg-white dark:bg-[#0B1623] border border-gray-100 dark:border-white/5 shadow-xl relative overflow-hidden">
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-2xl bg-gray-100 dark:bg-white/5 flex items-center justify-center border border-gray-200 dark:border-white/10">
                    <DocumentTextIcon className="w-6 h-6 text-gray-900 dark:text-white" />
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">Code of Conduct</h2>
                </div>
                
                <div className="prose prose-lg dark:prose-invert max-w-none">
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    HTTPCON is dedicated to providing a harassment-free conference experience for everyone, regardless of gender, gender identity and expression, sexual orientation, disability, physical appearance, body size, race, or religion.
                  </p>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-4">
                    We do not tolerate harassment of conference participants in any form. Sexual language and imagery is not appropriate for any conference venue, including talks, workshops, parties, and online media. Conference participants violating these rules may be sanctioned or expelled without a refund at the discretion of the organizers.
                  </p>
                  <div className="mt-8 p-6 rounded-2xl bg-blue-50 dark:bg-[#1EA5FC]/5 border border-blue-100 dark:border-[#1EA5FC]/20 flex items-start gap-4">
                    <PhoneIcon className="w-6 h-6 text-[#1EA5FC] flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white">Reporting Issues</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 leading-relaxed">If you are being harassed, notice that someone else is being harassed, or have any other concerns, please contact a member of conference staff immediately.</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

          </div>
        </div>
      </div>
      
      {/* Global Form Modal */}
      <Modal isOpen={modalConfig.isOpen} onClose={closeModal} config={modalConfig} />
    </div>
  );
}
