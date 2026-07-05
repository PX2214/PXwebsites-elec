import { motion } from 'motion/react';
import { ArrowRight, MessageCircle, Phone } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] flex items-center pt-20 overflow-hidden">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1621905252507-b35492cc74b4?q=80&w=2669&auto=format&fit=crop"
          alt="Professional electrician at work"
          className="h-full w-full object-cover object-center opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-zinc-950/40" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-8">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-flex items-center rounded-full bg-brand/10 border border-brand/20 px-4 py-1.5 text-sm font-medium text-brand-light mb-6">
              South Africa's Trusted Electricians
            </span>
            <h1 className="text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl mb-8 leading-[1.1]">
              Safe. Reliable. <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-brand-hover">
                Professional
              </span>{' '}
              <br className="hidden sm:block" />
              Electrical Solutions.
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <p className="text-lg text-zinc-300 max-w-2xl mb-10 leading-relaxed sm:text-xl">
              Residential and commercial electrical services delivered with quality
              workmanship and dependable service across South Africa. Powering
              homes. Energising businesses.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href="tel:+27123456789"
              className="group flex items-center justify-center gap-2 rounded-full bg-brand px-8 py-4 text-base font-semibold text-white transition-all hover:bg-brand-hover hover:shadow-lg hover:shadow-brand/25 active:scale-95"
            >
              <Phone className="h-5 w-5" />
              <span>Call Now</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="https://wa.me/27123456789"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-full bg-white/10 border border-white/10 px-8 py-4 text-base font-semibold text-white transition-all hover:bg-white/20 active:scale-95 backdrop-blur-sm"
            >
              <MessageCircle className="h-5 w-5" />
              <span>WhatsApp Us</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
