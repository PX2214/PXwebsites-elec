import { motion } from 'motion/react';

const projects = [
  {
    title: 'Luxury Home Automation',
    category: 'Residential',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2670&auto=format&fit=crop',
    description: 'Complete smart home wiring and lighting control system for a modern villa.',
  },
  {
    title: 'Commercial Office Fit-out',
    category: 'Commercial',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2669&auto=format&fit=crop',
    description: '3-phase power distribution and energy-efficient lighting for a tech hub.',
  },
  {
    title: 'Solar Backup Integration',
    category: 'Renewable',
    image: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?q=80&w=2672&auto=format&fit=crop',
    description: 'Seamless integration of a 10kW inverter and lithium battery bank.',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 lg:py-32 bg-zinc-900/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Recent Projects
            </h2>
            <p className="mt-4 text-lg text-zinc-400">
              A showcase of our premium electrical installations across residential and commercial sectors.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-3xl bg-zinc-900 border border-white/5"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent opacity-80" />
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="mb-3">
                  <span className="inline-block rounded-full bg-brand/20 backdrop-blur-md border border-brand/30 px-3 py-1 text-xs font-medium text-white">
                    {project.category}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">
                  {project.title}
                </h3>
                <p className="text-zinc-300 text-sm opacity-0 transform translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                  {project.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
