import { motion } from 'motion/react';
import { Phone, Users, FileText, CheckCircle2 } from 'lucide-react';

const steps = [
  {
    id: '01',
    title: 'Call or WhatsApp',
    description: 'Reach out to our team with your requirements.',
    icon: Phone,
  },
  {
    id: '02',
    title: 'Free Consultation',
    description: 'We assess your needs and provide expert advice.',
    icon: Users,
  },
  {
    id: '03',
    title: 'Receive Your Quote',
    description: 'A transparent, detailed, no-obligation quotation.',
    icon: FileText,
  },
  {
    id: '04',
    title: 'Professional Installation',
    description: 'Expert execution with full certification upon completion.',
    icon: CheckCircle2,
  },
];

export default function Process() {
  return (
    <section id="process" className="py-24 lg:py-32 bg-zinc-950">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Our Process
          </h2>
          <p className="mt-4 text-lg text-zinc-400">
            A seamless, hassle-free experience from your first contact to project completion.
          </p>
        </div>

        <div className="relative">
          {/* Connecting Line (Desktop only) */}
          <div className="absolute top-1/2 left-0 w-full h-px bg-white/10 -translate-y-1/2 hidden lg:block" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="flex flex-col items-center text-center group"
                >
                  <div className="mb-6 relative">
                    <div className="absolute inset-0 bg-brand blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500 rounded-full" />
                    <div className="relative flex h-20 w-20 items-center justify-center rounded-full border-4 border-zinc-950 bg-zinc-900 text-brand shadow-[0_0_0_1px_rgba(255,255,255,0.1)] group-hover:border-brand/30 transition-colors">
                      <Icon className="h-8 w-8" />
                    </div>
                  </div>
                  <div className="text-brand font-mono text-sm font-semibold mb-2">Step {step.id}</div>
                  <h3 className="text-xl font-semibold text-white mb-3">
                    {step.title}
                  </h3>
                  <p className="text-zinc-400">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
