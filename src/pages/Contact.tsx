import { motion } from "motion/react";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function Contact() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="pt-32"
    >
      <section className="px-8 md:px-16 max-w-screen-2xl mx-auto mb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-24">
          <div>
            <span className="font-label text-xs uppercase tracking-[0.3em] text-on-surface-variant mb-6 block">
              Get in Touch
            </span>
            <h1 className="font-headline text-6xl md:text-8xl italic text-primary leading-[0.9] mb-8">
              Let's Create <br />
              Something.
            </h1>
            <p className="font-body text-lg text-on-surface-variant leading-relaxed max-w-md mb-12">
              Whether you have a specific vision for a custom resin piece or want to inquire about wholesale candles, we'd love to hear from you.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-surface-container rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail className="text-primary" size={20} />
                </div>
                <div>
                  <h4 className="font-headline text-xl italic text-primary mb-1">Email Us</h4>
                  <p className="font-body text-on-surface-variant">hello@mountaingirlstudio.com</p>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-surface-container rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="text-primary" size={20} />
                </div>
                <div>
                  <h4 className="font-headline text-xl italic text-primary mb-1">Call Us</h4>
                  <p className="font-body text-on-surface-variant">+1 (555) 123-4567</p>
                </div>
              </div>
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-surface-container rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-primary" size={20} />
                </div>
                <div>
                  <h4 className="font-headline text-xl italic text-primary mb-1">Studio Location</h4>
                  <p className="font-body text-on-surface-variant">Seaside Heights, Coastal Road, CA</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-surface-container-low p-10 md:p-16 rounded-3xl editorial-shadow">
            <form className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="font-label text-xs uppercase tracking-widest text-on-surface-variant">Full Name</label>
                  <input
                    type="text"
                    className="w-full bg-transparent border-b border-outline-variant py-3 focus:outline-none focus:border-primary transition-colors font-body"
                    placeholder="Jane Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label className="font-label text-xs uppercase tracking-widest text-on-surface-variant">Email Address</label>
                  <input
                    type="email"
                    className="w-full bg-transparent border-b border-outline-variant py-3 focus:outline-none focus:border-primary transition-colors font-body"
                    placeholder="jane@example.com"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="font-label text-xs uppercase tracking-widest text-on-surface-variant">Subject</label>
                <select className="w-full bg-transparent border-b border-outline-variant py-3 focus:outline-none focus:border-primary transition-colors font-body appearance-none">
                  <option>Custom Resin Commission</option>
                  <option>Wholesale Inquiry</option>
                  <option>Workshop Information</option>
                  <option>General Question</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="font-label text-xs uppercase tracking-widest text-on-surface-variant">Message</label>
                <textarea
                  rows={4}
                  className="w-full bg-transparent border-b border-outline-variant py-3 focus:outline-none focus:border-primary transition-colors font-body resize-none"
                  placeholder="Tell us about your vision..."
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full py-5 bg-primary text-white rounded-full font-label text-sm uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-primary-container transition-colors cursor-pointer"
              >
                Send Message
                <Send size={16} />
              </button>
            </form>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
