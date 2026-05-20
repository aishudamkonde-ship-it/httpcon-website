import { motion } from 'framer-motion';

export default function Archive() {
  return (
    <div className="pt-32 pb-20 sm:pt-40 sm:pb-24 max-w-7xl mx-auto px-6 lg:px-8 text-center">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto mb-16">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl">Archive</h1>
        <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
          Rewatch sessions, download slides, and explore past conferences.
        </p>
      </motion.div>

      <div className="max-w-4xl mx-auto space-y-6">
        {[2025, 2024, 2023].map((year, i) => (
          <motion.div 
            key={year}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-6 flex flex-col sm:flex-row items-center justify-between group hover:border-primary-500/50 transition-colors"
          >
            <div className="flex items-center gap-6">
              <div className="text-4xl font-black text-gray-200 dark:text-gray-800 group-hover:text-primary-100 dark:group-hover:text-primary-900 transition-colors">
                {year}
              </div>
              <div className="text-left">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">HTTPCON {year}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">42 Sessions • 1,200 Attendees</p>
              </div>
            </div>
            <div className="mt-4 sm:mt-0 flex gap-4">
              <button className="btn-secondary text-sm px-4 py-2">View Talks</button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
