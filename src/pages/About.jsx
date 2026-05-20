import AboutComponent from '../components/About';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <div className="pt-24 pb-20">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-3xl mx-auto px-6 lg:px-8 mt-16 mb-4">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl">About Us</h1>
      </motion.div>
      <AboutComponent />
    </div>
  );
}
