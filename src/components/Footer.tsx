import { Facebook, Instagram, Mail, MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-white/5 pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="lg:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand text-white">
                <span className="text-xl font-bold">V</span>
              </div>
              <div>
                <span className="block text-xl font-bold tracking-tight text-white">VOLTEX</span>
                <span className="block text-[10px] font-medium tracking-widest text-zinc-400 uppercase">Electrical</span>
              </div>
            </a>
            <p className="text-sm text-zinc-400 leading-relaxed mb-6 max-w-xs">
              Safe. Reliable. Professional Electrical Solutions. Powering homes and energising businesses across South Africa.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-zinc-400 hover:text-white transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-zinc-400 hover:text-white transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="https://wa.me/27123456789" className="text-zinc-400 hover:text-white transition-colors">
                <MessageCircle className="h-5 w-5" />
              </a>
              <a href="mailto:hello@voltexelectrical.co.za" className="text-zinc-400 hover:text-white transition-colors">
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Services</h4>
            <ul className="space-y-4">
              <li><a href="#services" className="text-sm text-zinc-400 hover:text-brand transition-colors">Electrical Installations</a></li>
              <li><a href="#services" className="text-sm text-zinc-400 hover:text-brand transition-colors">Fault Finding</a></li>
              <li><a href="#services" className="text-sm text-zinc-400 hover:text-brand transition-colors">DB Board Upgrades</a></li>
              <li><a href="#services" className="text-sm text-zinc-400 hover:text-brand transition-colors">Solar Backup Prep</a></li>
              <li><a href="#services" className="text-sm text-zinc-400 hover:text-brand transition-colors">Commercial Services</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Company</h4>
            <ul className="space-y-4">
              <li><a href="#process" className="text-sm text-zinc-400 hover:text-brand transition-colors">Our Process</a></li>
              <li><a href="#projects" className="text-sm text-zinc-400 hover:text-brand transition-colors">Recent Projects</a></li>
              <li><a href="#reviews" className="text-sm text-zinc-400 hover:text-brand transition-colors">Reviews</a></li>
              <li><a href="#faq" className="text-sm text-zinc-400 hover:text-brand transition-colors">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="text-sm text-zinc-400">123 Innovation Way<br />Sandton, Johannesburg<br />2196</li>
              <li><a href="tel:+27123456789" className="text-sm text-zinc-400 hover:text-brand transition-colors">012 345 6789</a></li>
              <li><a href="mailto:hello@voltexelectrical.co.za" className="text-sm text-zinc-400 hover:text-brand transition-colors">hello@voltexelectrical.co.za</a></li>
            </ul>
          </div>

        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/5 text-sm text-zinc-500">
          <p>© {new Date().getFullYear()} Voltex Electrical. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Created by PX 2.0</p>
        </div>
      </div>
    </footer>
  );
}
