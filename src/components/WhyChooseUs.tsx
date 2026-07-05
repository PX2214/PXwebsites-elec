import { motion } from 'motion/react';
import { Award, Clock, ShieldCheck, ThumbsUp, DollarSign, PenTool } from 'lucide-react';

const reasons = [
  {
    title: 'Qualified Electricians',
    description: 'Fully licensed and certified professionals you can trust.',
    icon: Award,
  },
  {
    title: 'Fast Response Times',
    description: 'Prompt service to minimise your downtime and inconvenience.',
    icon: Clock,
  },
  {
    title: 'Safety First',
    description: 'Strict adherence to SANS 10142-1 wiring regulations.',
    icon: ShieldCheck,
  },
  {
    title: 'Reliable Service',
    description: 'We show up on time, every time, and complete the job properly.',
    icon: ThumbsUp,
  },
  {
    title: 'Transparent Pricing',
    description: 'Clear, upfront quotes with no hidden costs or surprises.',
    icon: DollarSign,
  },
  {
    title: 'Quality Workmanship',
    description: 'Premium materials and meticulous attention to detail.',
    icon: PenTool,
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 lg:py-32 bg-zinc-900/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Why Choose Us
          </h2>
          <p className="mt-4 text-lg text-zinc-400">
            We are committed to delivering excellence in every project, big or small.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-12 gap-x-8">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex gap-5"
              >
                <div className="flex-shrink-0 mt-1">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand/10 text-brand">
                    <Icon className="h-6 w-6" />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {reason.title}
                  </h3>
                  <p className="text-zinc-400 leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
