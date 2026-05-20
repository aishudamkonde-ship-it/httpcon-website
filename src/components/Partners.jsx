import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const partners = [
  { id: 1, name: "CapitalOne", logo: "https://upload.wikimedia.org/wikipedia/commons/9/98/Capital_One_logo.svg" },
  { id: 2, name: "HuggingFace", logo: "https://upload.wikimedia.org/wikipedia/commons/0/05/Hugging_Face_emoji.svg" },
  { id: 3, name: "Microsoft", logo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg" },
  { id: 4, name: "Meta", logo: "https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Inc._logo.svg" },
  { id: 5, name: "Google Cloud", logo: "https://upload.wikimedia.org/wikipedia/commons/5/51/Google_Cloud_logo.svg" },
];

export default function Partners() {
  return (
    <section className="py-24 lg:py-32 bg-gradient-to-r from-[#00142D] to-[#012B54] overflow-hidden relative">
      
      <div className="mx-auto max-w-[90rem] px-6 lg:px-8 relative z-10 flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
        
        {/* Left Side: Content Area */}
        <div className="lg:w-1/3 flex flex-col items-start text-left z-20 shrink-0">
          <motion.h3 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-white font-bold text-xs tracking-[0.3em] uppercase mb-6"
          >
            Partners
          </motion.h3>
          
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-[1.1] mb-6 uppercase tracking-tight"
          >
            POWERING THE<br />FUTURE
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/80 text-lg leading-relaxed font-normal mb-10 max-w-sm"
          >
            Join forces with the best to secure the digital frontier.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Link 
              to="/sponsors"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-[#002A6A] font-bold text-xs tracking-[0.2em] uppercase rounded-xl shadow-[0_10px_30px_rgba(255,255,255,0.15)] hover:shadow-[0_15px_40px_rgba(255,255,255,0.25)] hover:-translate-y-1 transition-all duration-300"
            >
              Become a Partner
            </Link>
          </motion.div>
        </div>

        {/* Right Side: Carousel Area */}
        <div className="lg:w-2/3 w-full relative">
          
          {/* Edge fades for smooth scroll disappearance */}
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#001B3A] to-transparent z-10 pointer-events-none hidden lg:block"></div>
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#012B54] to-transparent z-10 pointer-events-none hidden lg:block"></div>

          <div className="overflow-hidden flex">
            {/* 
              We use a CSS animation to scroll the logos infinitely. 
              The container is duplicated to create a seamless loop.
            */}
            <motion.div 
              animate={{ x: ["0%", "-50%"] }}
              transition={{ repeat: Infinity, ease: "linear", duration: 30 }}
              className="flex gap-6 items-center flex-nowrap"
              style={{ width: "max-content" }}
            >
              {/* Render two sets for infinite loop */}
              {[...partners, ...partners, ...partners].map((partner, idx) => (
                <div 
                  key={idx}
                  className="w-[150px] h-[150px] sm:w-[180px] sm:h-[180px] shrink-0 bg-white rounded-3xl shadow-[0_15px_35px_rgba(0,0,0,0.2)] flex items-center justify-center p-6 group hover:-translate-y-2 transition-transform duration-300 cursor-pointer"
                >
                  <img 
                    src={partner.logo} 
                    alt={partner.name} 
                    className="max-w-full max-h-full object-contain filter grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
                  />
                </div>
              ))}
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
