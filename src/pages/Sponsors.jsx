import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const sponsors = [
  { name: 'Vercel', type: 'Platinum' },
  { name: 'Cloudflare', type: 'Platinum' },
  { name: 'Stripe', type: 'Gold' },
  { name: 'AWS', type: 'Gold' },
  { name: 'GitHub', type: 'Gold' },
  { name: 'Figma', type: 'Silver' },
  { name: 'Supabase', type: 'Silver' },
  { name: 'Linear', type: 'Silver' },
];

export default function Sponsors() {
  return (
    <div className="pt-32 pb-20 sm:pt-40 sm:pb-24 max-w-7xl mx-auto px-6 lg:px-8 text-center">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto mb-16">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl">Our Sponsors</h1>
        <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
          HTTPCON is made possible by the generous support of our industry partners.
        </p>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {sponsors.map((s, i) => (
          <motion.div 
            key={s.name} 
            initial={{ opacity: 0, scale: 0.9 }} 
            animate={{ opacity: 1, scale: 1 }} 
            transition={{ delay: i * 0.1 }}
            className="glass-card flex items-center justify-center h-32 p-6 grayscale hover:grayscale-0 transition-all duration-300"
          >
            <div>
              <span className="block font-bold text-xl text-gray-900 dark:text-white">{s.name}</span>
              <span className="block text-xs text-primary-500 font-semibold uppercase tracking-wider mt-1">{s.type}</span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-20">
        <Link to="/contact" className="btn-secondary">Become a Sponsor</Link>
      </div>
    </div>
  );
}
