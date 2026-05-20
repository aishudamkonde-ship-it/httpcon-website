import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Bars3Icon, XMarkIcon, ChevronDownIcon
} from '@heroicons/react/24/outline';
import { motion, AnimatePresence } from 'framer-motion';

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'Attend', href: '/attend' },
  { name: 'Program', href: '/program' },
  { name: 'CFP', href: '/cfp' },
  { name: 'Community', href: '/community' },
  { name: 'Sponsors', href: '/sponsors' },
  { name: 'Board', href: '/board' },
  { name: 'Archive', href: '/archive', hasDropdown: true },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Determine if the current page has a dark background at the top (like Home or CFP)
  const isDarkTop = location.pathname === '/' || location.pathname === '/cfp' || location.pathname === '/community';
  
  // If we are at the top of a page with a dark background, use light (white) text.
  // Otherwise, use dark text for contrast against light backgrounds or the sticky white header.
  const useLightText = !scrolled && isDarkTop;

  return (
    <header 
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-in-out ${
        scrolled 
          ? 'bg-white/90 backdrop-blur-md border-b border-black/5 shadow-[0_4px_30px_rgba(0,0,0,0.03)] py-4' 
          : 'bg-transparent border-transparent py-6'
      }`}
    >
      <nav className="flex items-center justify-between px-6 lg:px-10 max-w-[100rem] mx-auto" aria-label="Global">
        
        <div className="flex lg:flex-1 lg:justify-start">
          <Link to="/" className="-m-1.5 p-1.5 flex items-center gap-1.5 group">
            <span className="sr-only">HTTPCON</span>
            <span className={`font-extrabold text-xl tracking-tight transition-colors duration-300 ${useLightText ? 'text-white' : 'text-[#001639]'}`}>
              HTTP
            </span>
            <span className="font-semibold text-xl tracking-tight text-[#48A5CA]">
              CON
            </span>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex lg:hidden">
          <button
            type="button"
            className={`-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 transition-colors ${useLightText ? 'text-white' : 'text-[#001639]'}`}
            onClick={() => setMobileMenuOpen(true)}
          >
            <span className="sr-only">Open main menu</span>
            <Bars3Icon className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>

        {/* Center: Navigation Links */}
        <div className="hidden lg:flex lg:gap-x-8 items-center justify-center">
          {navigation.map((item) => {
            const isActive = location.pathname === item.href || (item.href !== '/' && location.pathname.startsWith(item.href));
            
            return (
              <div key={item.name} className="relative group">
                <Link 
                  to={item.href} 
                  className={`flex items-center gap-1 text-sm font-medium tracking-tight transition-all duration-300 py-2 ${
                    isActive 
                      ? (useLightText ? 'text-white' : 'text-[#001639]')
                      : (useLightText ? 'text-[#8FB3D9] hover:text-white' : 'text-[#556987] hover:text-[#001639]')
                  }`}
                >
                  {item.name}
                  {item.hasDropdown && (
                    <ChevronDownIcon className="w-3.5 h-3.5 ml-0.5 opacity-70" />
                  )}
                </Link>
                
                {/* Active Underline Indicator */}
                <span 
                  className={`absolute bottom-0 left-0 h-[2px] transition-all duration-300 ease-out rounded-t-sm ${
                    useLightText ? 'bg-white' : 'bg-[#48A5CA]'
                  } ${isActive ? 'w-full' : 'w-0 group-hover:w-full'}`}
                ></span>
              </div>
            );
          })}
        </div>

        {/* Right Side: CTA Button */}
        <div className="hidden lg:flex lg:flex-1 lg:justify-end lg:items-center">
          <Link 
            to="/attend" 
            className={`text-xs font-bold tracking-widest uppercase px-7 py-3 rounded-xl transition-all duration-300 shadow-md hover:-translate-y-0.5 hover:shadow-lg ${
              useLightText 
                ? 'bg-white text-[#001639] hover:bg-[#F0F5FA]'
                : 'bg-[#001639] text-white hover:bg-[#194073]' 
            }`}
          >
            Register Now
          </Link>
        </div>

      </nav>
      
      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
            className="lg:hidden fixed inset-0 z-50 bg-[#001229] overflow-y-auto"
          >
            <div className="px-6 py-6 border-b border-white/10 flex items-center justify-between">
              <Link to="/" className="-m-1.5 p-1.5 flex items-center gap-1.5" onClick={() => setMobileMenuOpen(false)}>
                <span className="font-extrabold text-xl tracking-tight text-white">HTTP</span>
                <span className="font-semibold text-xl tracking-tight text-[#48A5CA]">CON</span>
              </Link>
              <button
                type="button"
                className="-m-2.5 rounded-md p-2.5 text-white/80 hover:text-white"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="sr-only">Close menu</span>
                <XMarkIcon className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
            
            <div className="px-6 py-8 flex flex-col gap-6">
              <div className="flex flex-col space-y-4">
                {navigation.map((item) => {
                  const isActive = location.pathname === item.href || (item.href !== '/' && location.pathname.startsWith(item.href));
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center justify-between py-3 text-lg font-bold border-b border-white/5 transition-colors ${
                        isActive ? 'text-[#48A5CA]' : 'text-white/80 hover:text-white'
                      }`}
                    >
                      {item.name}
                      {item.hasDropdown && <ChevronDownIcon className="w-5 h-5 opacity-50" />}
                    </Link>
                  );
                })}
              </div>
              <div className="pt-4">
                <Link
                  to="/attend"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full bg-[#48A5CA] hover:bg-[#35AFFE] text-white text-center font-extrabold tracking-widest uppercase py-4 rounded-xl shadow-lg transition-colors"
                >
                  Register Now
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
