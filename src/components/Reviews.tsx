import { motion } from 'motion/react';
import { Star } from 'lucide-react';

const reviews = [
  {
    name: 'Sarah Jenkins',
    project: 'Residential Wiring',
    text: 'Absolutely phenomenal service. The team was punctual, extremely professional, and left the workspace spotless. Highly recommended for any home electrical needs.',
  },
  {
    name: 'David Van Der Merwe',
    project: 'Commercial Office Fit-out',
    text: 'Voltex handled our entire office electrical installation. Their attention to detail and adherence to safety standards gave us complete peace of mind.',
  },
  {
    name: 'Michael Nkosi',
    project: 'Solar Backup Installation',
    text: 'Seamless transition to solar backup. The team explained the system clearly and the installation is neat and efficient. Load shedding is no longer an issue.',
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 lg:py-32 bg-zinc-950 relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-brand/10 rounded-full blur-3xl" />
      
      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Customer Reviews
          </h2>
          <p className="mt-4 text-lg text-zinc-400">
            Don't just take our word for it. Here's what our clients have to say about our service.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col rounded-3xl bg-zinc-900/50 p-8 border border-white/5 relative"
            >
              <div className="flex gap-1 mb-6 text-yellow-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-current" />
                ))}
              </div>
              <blockquote className="flex-1 text-zinc-300 leading-relaxed mb-8">
                "{review.text}"
              </blockquote>
              <div className="mt-auto">
                <div className="font-semibold text-white">{review.name}</div>
                <div className="text-sm text-brand">{review.project}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
