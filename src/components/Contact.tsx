import { Mail, MapPin, Phone, Clock } from 'lucide-react';

export default function Contact() {
  return (
    <section className="py-24 lg:py-32 bg-zinc-900/30 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl mb-4">
              Get in Touch
            </h2>
            <p className="text-lg text-zinc-400 mb-12">
              Ready to start your electrical project? Contact us today for a professional consultation and quote.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 text-brand flex-shrink-0">
                  <Phone className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-medium text-white mb-1">Phone & WhatsApp</h3>
                  <p className="text-zinc-400 mb-2">Mon-Fri from 8am to 5pm.</p>
                  <a href="tel:+27123456789" className="text-brand hover:text-brand-hover font-semibold text-lg transition-colors">
                    012 345 6789
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 text-brand flex-shrink-0">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-medium text-white mb-1">Email Us</h3>
                  <p className="text-zinc-400 mb-2">We aim to reply within 24 hours.</p>
                  <a href="mailto:hello@voltexelectrical.co.za" className="text-brand hover:text-brand-hover font-semibold transition-colors">
                    hello@voltexelectrical.co.za
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 text-brand flex-shrink-0">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-medium text-white mb-1">Office</h3>
                  <p className="text-zinc-400">
                    123 Innovation Way<br />
                    Sandton, Johannesburg<br />
                    2196
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 text-brand flex-shrink-0">
                  <Clock className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-medium text-white mb-1">Business Hours</h3>
                  <p className="text-zinc-400">
                    Monday - Friday: 08:00 - 17:00<br />
                    Saturday: 08:00 - 13:00<br />
                    Sunday: Closed (Emergency Only)
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-zinc-900 border border-white/5 p-8 lg:p-12">
            <h3 className="text-2xl font-bold text-white mb-8">Send a Message</h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-zinc-300">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    className="w-full rounded-xl bg-zinc-950 border border-white/10 px-4 py-3 text-white placeholder-zinc-500 focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-medium text-zinc-300">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    className="w-full rounded-xl bg-zinc-950 border border-white/10 px-4 py-3 text-white placeholder-zinc-500 focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand transition-colors"
                    placeholder="082 123 4567"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-zinc-300">Email Address</label>
                <input
                  type="email"
                  id="email"
                  className="w-full rounded-xl bg-zinc-950 border border-white/10 px-4 py-3 text-white placeholder-zinc-500 focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand transition-colors"
                  placeholder="john@example.com"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="service" className="text-sm font-medium text-zinc-300">Service Required</label>
                <select
                  id="service"
                  className="w-full rounded-xl bg-zinc-950 border border-white/10 px-4 py-3 text-white focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand transition-colors appearance-none"
                >
                  <option value="">Select a service...</option>
                  <option value="installation">Electrical Installation</option>
                  <option value="fault">Fault Finding</option>
                  <option value="solar">Solar / Backup Prep</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-zinc-300">Message</label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full rounded-xl bg-zinc-950 border border-white/10 px-4 py-3 text-white placeholder-zinc-500 focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand transition-colors resize-none"
                  placeholder="Tell us about your project..."
                />
              </div>

              <button
                type="button"
                className="w-full rounded-xl bg-brand py-4 text-center text-base font-semibold text-white transition-all hover:bg-brand-hover active:scale-[0.98]"
              >
                Send Message
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
