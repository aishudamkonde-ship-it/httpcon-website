import { motion } from 'framer-motion';

export default function CFP() {
  return (
    <div className="pt-32 pb-20 sm:pt-40 sm:pb-24 max-w-7xl mx-auto px-6 lg:px-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl">Call For Papers</h1>
        <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
          We're looking for highly technical, zero-fluff talks from the leading engineers in web architecture, performance, and security.
        </p>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="max-w-2xl mx-auto glass-card p-8 sm:p-10">
        <div className="prose prose-blue dark:prose-invert max-w-none">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">What we're looking for</h3>
          <ul className="list-disc pl-5 space-y-2 text-gray-600 dark:text-gray-300 mb-8">
            <li>Deep technical insights into modern web protocols (HTTP/3, WebSockets, WebRTC).</li>
            <li>Case studies on scaling infrastructure to handle millions of connections.</li>
            <li>Zero-trust security implementations at the edge.</li>
            <li>Advances in WebAssembly, Edge Computing, and Serverless architectures.</li>
          </ul>

          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Submit your proposal</h3>
          <form className="space-y-6 mt-6" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block text-sm font-medium leading-6 text-gray-900 dark:text-white">Talk Title</label>
              <input type="text" className="mt-2 block w-full rounded-md border-0 py-2.5 px-3 text-gray-900 dark:text-white dark:bg-gray-800 ring-1 ring-inset ring-gray-300 dark:ring-gray-700 focus:ring-2 focus:ring-inset focus:ring-primary-600 sm:text-sm sm:leading-6" placeholder="The Future of Distributed Caching" />
            </div>
            <div>
              <label className="block text-sm font-medium leading-6 text-gray-900 dark:text-white">Abstract (Markdown supported)</label>
              <textarea rows={5} className="mt-2 block w-full rounded-md border-0 py-2.5 px-3 text-gray-900 dark:text-white dark:bg-gray-800 ring-1 ring-inset ring-gray-300 dark:ring-gray-700 focus:ring-2 focus:ring-inset focus:ring-primary-600 sm:text-sm sm:leading-6" placeholder="Provide a detailed abstract..." />
            </div>
            <button type="submit" className="w-full btn-primary">Submit Proposal</button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
