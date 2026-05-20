import { motion } from 'framer-motion';

export default function Contact() {
  return (
    <div className="pt-32 pb-20 sm:pt-40 sm:pb-24 max-w-7xl mx-auto px-6 lg:px-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-2xl mx-auto mb-16">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl">Contact Us</h1>
        <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
          Have a question about the conference, sponsorships, or ticketing? Reach out to our team.
        </p>
      </motion.div>

      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="max-w-xl mx-auto glass-card p-8 sm:p-10">
        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label htmlFor="name" className="block text-sm font-medium leading-6 text-gray-900 dark:text-white">Full Name</label>
            <div className="mt-2">
              <input type="text" name="name" id="name" className="block w-full rounded-md border-0 py-2.5 text-gray-900 dark:text-white dark:bg-gray-800 shadow-sm ring-1 ring-inset ring-gray-300 dark:ring-gray-700 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-primary-600 sm:text-sm sm:leading-6 px-3 transition-colors" placeholder="Jane Doe" required />
            </div>
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium leading-6 text-gray-900 dark:text-white">Email Address</label>
            <div className="mt-2">
              <input type="email" name="email" id="email" className="block w-full rounded-md border-0 py-2.5 text-gray-900 dark:text-white dark:bg-gray-800 shadow-sm ring-1 ring-inset ring-gray-300 dark:ring-gray-700 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-primary-600 sm:text-sm sm:leading-6 px-3 transition-colors" placeholder="jane@example.com" required />
            </div>
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium leading-6 text-gray-900 dark:text-white">Message</label>
            <div className="mt-2">
              <textarea id="message" name="message" rows={4} className="block w-full rounded-md border-0 py-2.5 text-gray-900 dark:text-white dark:bg-gray-800 shadow-sm ring-1 ring-inset ring-gray-300 dark:ring-gray-700 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-primary-600 sm:text-sm sm:leading-6 px-3 transition-colors" placeholder="How can we help?" required defaultValue={''} />
            </div>
          </div>

          <button type="submit" className="w-full btn-primary">Send Message</button>
        </form>
      </motion.div>
    </div>
  );
}
