import { MessageSquare, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-surface-container-highest pt-32 pb-10 border-t border-primary/5">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-20 mb-24">
          <div className="flex flex-col space-y-8">
            <span className="font-headline text-4xl italic text-primary">The Mountain Girl Studio.</span>
            <p className="text-on-surface-variant leading-relaxed">
              A sanctuary of slow craft, where the ocean's fluid grace meets the stillness of candlelight.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4">
            <h5 className="font-label text-xs tracking-widest uppercase text-primary font-bold mb-4">Connect</h5>
            <a
              href="#"
              className="flex items-center justify-between p-4 bg-surface-bright rounded-xl editorial-shadow hover:scale-[1.01] transition-transform"
            >
              <span className="font-body text-primary font-semibold">WhatsApp Business</span>
              <MessageSquare size={20} className="text-primary" />
            </a>
            <a
              href="#"
              className="flex items-center justify-between p-4 bg-surface-bright rounded-xl editorial-shadow hover:scale-[1.01] transition-transform"
            >
              <span className="font-body text-primary font-semibold">+1 (555) STUDIO</span>
              <Phone size={20} className="text-primary" />
            </a>
          </div>

          <div className="flex flex-col space-y-4">
            <h5 className="font-label text-xs tracking-widest uppercase text-primary font-bold mb-4">Studio Visit</h5>
            <p className="text-on-surface-variant text-sm">
              Available for private consultations by appointment at our seaside studio.
            </p>
            <div className="flex gap-4">
              <a className="opacity-70 hover:opacity-100 hover:underline transition-all font-body text-sm" href="#">
                Privacy Policy
              </a>
              <a className="opacity-70 hover:opacity-100 hover:underline transition-all font-body text-sm" href="#">
                Shipping & Returns
              </a>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-primary/5 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="font-body text-sm tracking-normal leading-relaxed text-on-surface-variant opacity-70">
            © 2024 The Mountain Girl Studio. Handcrafted with Intention.
          </p>
          <div className="flex space-x-12">
            <a className="opacity-70 hover:opacity-100 transition-all underline underline-offset-4 text-sm font-body" href="#">
              Wholesale
            </a>
            <a className="opacity-70 hover:opacity-100 transition-all underline underline-offset-4 text-sm font-body" href="#">
              Gallery Tour
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
