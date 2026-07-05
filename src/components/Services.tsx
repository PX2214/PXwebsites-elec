import { motion } from 'motion/react';
import {
  Plug,
  Search,
  Zap,
  Lightbulb,
  Sun,
  Shield,
  BatteryCharging,
  Building2,
  ArrowRight
} from 'lucide-react';

const services = [
  {
    title: 'Electrical Installations',
    description: 'Complete wiring for new builds, renovations, and extensions.',
    icon: Plug,
  },
  {
    title: 'Fault Finding',
    description: 'Expert diagnostics to locate and repair electrical issues quickly.',
    icon: Search,
  },
  {
    title: 'DB Board Upgrades',
    description: 'Modern, safe distribution boards compliant with current regulations.',
    icon: Zap,
  },
  {
    title: 'Lighting Installation',
    description: 'Interior, exterior, and architectural lighting solutions.',
    icon: Lightbulb,
  },
  {
    title: 'Solar Backup Prep',
    description: 'Inverter and battery system integration and reticulation.',
    icon: Sun,
  },
  {
    title: 'Security Lighting',
    description: 'Motion sensors and floodlights for enhanced property security.',
    icon: Shield,
  },
  {
    title: 'Generator Connections',
    description: 'Safe changeover switches and permanent generator integration.',
    icon: BatteryCharging,
  },
  {
    title: 'Commercial Services',
    description: '3-phase power, office fit-outs, and ongoing maintenance.',
    icon: Building2,
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 lg:py-32 bg-zinc-950 relative">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-16 max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Our Services
          </h2>
          <p className="mt-4 text-lg text-zinc-400">
            Comprehensive electrical solutions tailored to the highest standards of safety and quality.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group flex flex-col justify-between rounded-3xl border border-white/5 bg-zinc-900/50 p-8 transition-all hover:bg-zinc-800/50 hover:border-white/10"
              >
                <div>
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand/10 text-brand">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mb-3 text-xl font-semibold text-white">
                    {service.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-zinc-400">
                    {service.description}
                  </p>
                </div>
                <a
                  href="tel:+27123456789"
                  className="mt-8 flex items-center gap-2 text-sm font-medium text-brand transition-colors group-hover:text-brand-hover"
                >
                  Request a Quote
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
