import { motion } from 'framer-motion';
import { ShieldCheckIcon, CpuChipIcon, GlobeAltIcon, CommandLineIcon } from '@heroicons/react/24/outline';

const features = [
  {
    name: 'Advanced Security Protocols',
    description: 'Deep dive into the latest TLS standards, zero-trust architectures, and cryptographic advancements securing the modern web.',
    icon: ShieldCheckIcon,
  },
  {
    name: 'High-Performance Edge',
    description: 'Learn how to leverage edge computing, WebAssembly, and decentralized networks to deliver sub-millisecond response times.',
    icon: CpuChipIcon,
  },
  {
    name: 'Global Scale Architecture',
    description: 'Strategies for building resilient, distributed systems capable of handling millions of concurrent connections seamlessly.',
    icon: GlobeAltIcon,
  },
  {
    name: 'Developer Experience',
    description: 'Modern tooling, streamlined CI/CD pipelines, and the evolution of frameworks that empower engineering teams.',
    icon: CommandLineIcon,
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 sm:py-32 bg-white dark:bg-[#001639] transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-20">
          <h2 className="text-sm font-bold tracking-widest uppercase leading-7 text-[#0E6489] dark:text-[#48A5CA]">Core Tracks</h2>
          <p className="mt-2 text-4xl font-extrabold tracking-tight text-[#001639] dark:text-white sm:text-5xl">
            Everything you need to build the future
          </p>
          <p className="mt-6 text-lg leading-relaxed text-gray-600 dark:text-gray-300 font-medium">
            Four specialized tracks curated for senior engineers, covering the most critical aspects of modern web development and infrastructure.
          </p>
        </div>
        
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 items-stretch">
            {features.map((feature, index) => (
              <motion.div
                key={feature.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative group bg-gradient-to-br from-[#0E6489] to-[#001639] p-8 rounded-[1.5rem] shadow-[0_8px_30px_rgba(0,22,57,0.12)] hover:shadow-[0_20px_40px_rgba(14,100,137,0.25)] hover:-translate-y-2 transition-all duration-300 flex flex-col h-full border border-transparent hover:border-[#48A5CA]/30 overflow-hidden"
              >
                {/* Subtle cyber background pattern inside the card */}
                <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:10px_10px] pointer-events-none"></div>

                <div className="relative z-10">
                  <div className="mb-8 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-[#48A5CA] group-hover:bg-[#48A5CA] group-hover:text-white transition-colors duration-300 backdrop-blur-sm border border-white/5">
                    <feature.icon className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4 tracking-wide group-hover:text-[#48A5CA] transition-colors duration-300">
                    {feature.name}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-white/80 font-medium">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
