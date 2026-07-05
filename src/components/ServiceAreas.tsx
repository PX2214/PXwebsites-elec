import { motion } from 'motion/react';
import { MapPin } from 'lucide-react';

const areas = [
  'Sandton',
  'Rosebank',
  'Bryanston',
  'Fourways',
  'Midrand',
  'Centurion',
  'Pretoria East',
  'Bedfordview',
  'Randburg',
  'Roodepoort',
];

export default function ServiceAreas() {
  return (
    <section className="py-24 bg-zinc-900/30 border-y border-white/5">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="max-w-xl md:w-1/2">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Service Areas
            </h2>
            <p className="mt-4 text-lg text-zinc-400 mb-8">
              We provide professional electrical services across major hubs in Gauteng. If your area isn't listed, contact us to check availability.
            </p>
            <div className="flex items-center gap-3 text-white">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10">
                <MapPin className="h-6 w-6 text-brand" />
              </div>
              <div>
                <div className="font-semibold">Based in Johannesburg</div>
                <div className="text-sm text-zinc-400">Servicing surrounding areas</div>
              </div>
            </div>
          </div>

          <div className="md:w-1/2 w-full">
            <div className="grid grid-cols-2 gap-4">
              {areas.map((area, index) => (
                <motion.div
                  key={area}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="flex items-center gap-3 rounded-2xl bg-zinc-900 p-4 border border-white/5"
                >
                  <div className="h-2 w-2 rounded-full bg-brand" />
                  <span className="text-zinc-300 font-medium">{area}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
