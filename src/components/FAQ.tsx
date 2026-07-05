import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'Do you offer emergency call-outs?',
    answer: 'Yes, we provide emergency electrical services. Our team is ready to respond to urgent faults, power outages, and dangerous situations to ensure your property is safe and powered.',
  },
  {
    question: 'Are your electricians qualified?',
    answer: 'Absolutely. All our electricians are fully licensed, certified, and experienced professionals who strictly adhere to SANS 10142-1 wiring regulations.',
  },
  {
    question: 'Which areas do you service?',
    answer: 'We primarily service the greater Johannesburg and Pretoria areas, including Sandton, Rosebank, Midrand, Centurion, and surrounding suburbs.',
  },
  {
    question: 'Do you provide free quotations?',
    answer: 'Yes, we offer free, no-obligation quotations for most installations and upgrades. We believe in transparent pricing with no hidden costs.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 lg:py-32 bg-zinc-950">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-lg text-zinc-400">
            Common questions about our services and process.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="rounded-2xl border border-white/5 bg-zinc-900/50 overflow-hidden"
              >
                <button
                  className="flex w-full items-center justify-between p-6 text-left"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                >
                  <span className="text-lg font-medium text-white pr-8">{faq.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 text-zinc-400 transition-transform duration-300 flex-shrink-0 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 text-zinc-400 leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
