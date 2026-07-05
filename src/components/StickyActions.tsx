import { Phone, MessageCircle } from 'lucide-react';

export default function StickyActions() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
      <a
        href="https://wa.me/27123456789"
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-lg shadow-green-500/20 transition-transform hover:scale-110 active:scale-95"
        aria-label="WhatsApp Us"
      >
        <MessageCircle className="h-7 w-7" />
      </a>
      <a
        href="tel:+27123456789"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-brand text-white shadow-lg shadow-brand/20 transition-transform hover:scale-110 active:scale-95"
        aria-label="Call Now"
      >
        <Phone className="h-7 w-7" />
      </a>
    </div>
  );
}
