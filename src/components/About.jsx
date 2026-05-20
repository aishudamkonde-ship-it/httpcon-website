import { motion } from 'framer-motion';
import { CheckCircleIcon } from '@heroicons/react/20/solid';
import { Link } from 'react-router-dom';

const benefits = [
  'Network with top industry leaders',
  'Exclusive access to technical workshops',
  'Real-world case studies and architectures',
  'Post-conference access to all recordings',
];

export default function About() {
  return (
    <section id="about" className="py-24 sm:py-32 overflow-hidden bg-white dark:bg-dark-bg">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-16 gap-y-16 sm:gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-2 lg:items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:pr-8 lg:pt-4"
          >
            <div className="lg:max-w-lg">
              <h2 className="text-base font-semibold leading-7 text-primary-600 dark:text-primary-400">About the Conference</h2>
              <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
                Where the web comes together
              </p>
              <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
                HTTPCON is an exclusive 3-day technical summit gathering the sharpest minds in web infrastructure, performance, and security. We bypass the marketing fluff to deliver hardcore technical sessions, architecture tear-downs, and hands-on masterclasses.
              </p>
              <dl className="mt-10 max-w-xl space-y-4 text-base leading-7 text-gray-600 dark:text-gray-300 lg:max-w-none">
                {benefits.map((benefit) => (
                  <div key={benefit} className="relative pl-9">
                    <dt className="inline font-semibold text-gray-900 dark:text-white">
                      <CheckCircleIcon className="absolute left-1 top-1 h-5 w-5 text-primary-600 dark:text-primary-400" aria-hidden="true" />
                    </dt>
                    <dd className="inline">{benefit}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-10">
                <Link to="/program" className="text-sm font-semibold leading-6 text-primary-600 dark:text-primary-400 hover:text-primary-500 flex items-center gap-2">
                  View the full schedule <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </motion.div>

          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl ring-1 ring-gray-900/10 dark:ring-white/10">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary-600/20 to-transparent mix-blend-multiply z-10"></div>
              <img
                src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
                alt="Conference hall"
                className="w-full h-[500px] object-cover"
              />
            </div>
            
            {/* Floating stat card */}
            <div className="absolute -bottom-6 -left-6 bg-white dark:bg-dark-surface p-6 rounded-2xl shadow-xl border border-gray-100 dark:border-dark-border z-20 hidden md:block">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400 font-bold text-xl">
                  50+
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Expert Speakers</p>
                  <p className="text-lg font-bold text-gray-900 dark:text-white">From Top Tech</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
