import { motion } from 'motion/react';
import { Phone, MessageCircle, AlertTriangle } from 'lucide-react';

export default function Emergency() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-brand/10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand/20 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="relative mx-auto max-w-4xl px-6 lg:px-8 text-center z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-red-500/20 text-red-500 mb-8">
            <AlertTriangle className="h-8 w-8" />
          </div>
          
          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl mb-6">
            Need an Electrician Today?
          </h2>
          
          <p className="text-xl text-zinc-300 mb-10 max-w-2xl mx-auto">
            We're ready to help with urgent electrical problems. Power outages, tripping boards, or dangerous faults—we respond fast.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="tel:+27123456789"
              className="flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-lg font-bold text-zinc-950 transition-all hover:bg-zinc-200 hover:scale-105 active:scale-95 shadow-xl shadow-white/10"
            >
              <Phone className="h-5 w-5" />
              <span>Call Now</span>
            </a>
            <a
              href="https://wa.me/27123456789"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-full bg-green-500 px-8 py-4 text-lg font-bold text-white transition-all hover:bg-green-600 hover:scale-105 active:scale-95 shadow-xl shadow-green-500/20"
            >
              <MessageCircle className="h-5 w-5" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
