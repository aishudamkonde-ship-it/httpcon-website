import { motion } from 'framer-motion';

const board = [
  { name: 'Dr. Sarah Chen', role: 'Chairperson', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80' },
  { name: 'Marcus Rodriguez', role: 'Security Advisor', image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80' },
  { name: 'Elena Rustov', role: 'Technical Director', image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80' },
];

export default function Board() {
  return (
    <div className="pt-32 pb-20 sm:pt-40 sm:pb-24 max-w-7xl mx-auto px-6 lg:px-8 text-center">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto mb-16">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl">Advisory Board</h1>
        <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
          Guided by industry veterans committed to advancing web protocols and architecture.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {board.map((member, i) => (
          <motion.div 
            key={member.name} 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: i * 0.1 }}
            className="flex flex-col items-center"
          >
            <div className="relative mb-6">
              <div className="absolute inset-0 rounded-full bg-primary-500 blur-md opacity-20"></div>
              <img src={member.image} alt={member.name} className="w-40 h-40 rounded-full object-cover border-4 border-white dark:border-dark-surface shadow-xl relative z-10" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">{member.name}</h3>
            <p className="text-primary-600 dark:text-primary-400 mt-1">{member.role}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
