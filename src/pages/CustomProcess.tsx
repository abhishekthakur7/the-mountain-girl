import { motion } from "motion/react";
import { ArrowForward, ChatBubble, AutoAwesome, Favorite, ChevronLeftIcon, ChevronRightIcon } from "@/components/Icons";

export default function CustomProcess() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="pt-32"
    >
      {/* Editorial Split Hero */}
      <section className="px-8 md:px-16 max-w-screen-2xl mx-auto mb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1">
            <span className="font-label text-xs uppercase tracking-[0.3em] text-on-surface-variant mb-6 block">
              The Journey of Creation
            </span>
            <h1 className="font-headline text-6xl md:text-8xl italic text-primary leading-[0.9] mb-8">
              Crafted <br />
              with Intention.
            </h1>
            <p className="font-body text-xl text-on-surface-variant leading-relaxed max-w-lg mb-10">
              Every piece we create is a collaborative journey between your vision and our artisanal craft. We believe in the
              beauty of the slow process.
            </p>
            <div className="flex gap-12 items-center">
              <div className="text-center">
                <span className="block font-headline text-4xl text-primary italic mb-1">12+</span>
                <span className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant">Weeks Craft Time</span>
              </div>
              <div className="w-px h-12 bg-outline-variant"></div>
              <div className="text-center">
                <span className="block font-headline text-4xl text-primary italic mb-1">100%</span>
                <span className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant">Hand-Finished</span>
              </div>
            </div>
          </div>
          <div className="order-1 md:order-2 relative aspect-[4/5] overflow-hidden rounded-2xl editorial-shadow">
            <img
              className="w-full h-full object-cover sepia-glow"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCWngGZC3waiDUdR4CioaYLL9HV3XDL9aZAjjy2r8XjMiHXtIxQeLZ7VzR2Spvhu6z2W2EV38QTKKx0SRActW9flh5wcdjtSSIVS48-oeMnoF5NlyYdVvgR8kpU2iJx1ouQx505qH1XhwjLFDwe4GNGq1VnKQSr_WYSVqsgoaiKvxsJW_ehTxULvmgMtLhX2txNYKQ-0NcHugYrRMmL9Ubg8AN_RS9UDJKH2Us3tgikNhMxiCUgMnapYh-sWbzyooywD2DDCByfBA"
              alt="Process Hero"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Bento Grid Process Steps */}
      <section className="bg-surface-container-low py-32 px-8 md:px-16">
        <div className="max-w-screen-2xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="font-headline text-5xl italic text-primary mb-6">The Three Pillars</h2>
            <p className="font-body text-on-surface-variant max-w-xl mx-auto">
              Our bespoke process is designed to be transparent, personal, and deeply rewarding.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-surface p-12 rounded-2xl editorial-shadow border border-surface-container-high relative overflow-hidden group">
              <div className="relative z-10">
                <div className="w-16 h-16 bg-surface-container rounded-full flex items-center justify-center mb-8">
                  <ChatBubble className="text-primary text-2xl" />
                </div>
                <h3 className="font-headline text-3xl italic text-primary mb-4">01. Consult</h3>
                <p className="font-body text-on-surface-variant leading-relaxed mb-8">
                  We begin with a personal dialogue to understand your vision, palette, and the story you wish to tell.
                </p>
                <ul className="space-y-3 font-body text-sm text-on-surface-variant opacity-70">
                  <li>• Moodboard Creation</li>
                  <li>• Material Selection</li>
                  <li>• Timeline Planning</li>
                </ul>
              </div>
              <div className="absolute -bottom-10 -right-10 opacity-5 group-hover:scale-110 transition-transform duration-700">
                <ChatBubble size={200} className="text-primary" />
              </div>
            </div>

            <div className="bg-primary p-12 rounded-2xl editorial-shadow relative overflow-hidden group">
              <div className="relative z-10">
                <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mb-8">
                  <AutoAwesome className="text-white text-2xl" />
                </div>
                <h3 className="font-headline text-3xl italic text-white mb-4">02. Craft</h3>
                <p className="font-body text-white/80 leading-relaxed mb-8">
                  A slow, meticulous process of pouring, setting, and polishing. We treat every gram of material with reverence.
                </p>
                <ul className="space-y-3 font-body text-sm text-white/60">
                  <li>• Multi-layer Pouring</li>
                  <li>• Hand Sanding</li>
                  <li>• Precision Polishing</li>
                </ul>
              </div>
              <div className="absolute -bottom-10 -right-10 opacity-10 group-hover:scale-110 transition-transform duration-700">
                <AutoAwesome size={200} className="text-white" />
              </div>
            </div>

            <div className="bg-surface p-12 rounded-2xl editorial-shadow border border-surface-container-high relative overflow-hidden group">
              <div className="relative z-10">
                <div className="w-16 h-16 bg-surface-container rounded-full flex items-center justify-center mb-8">
                  <Favorite className="text-primary text-2xl" />
                </div>
                <h3 className="font-headline text-3xl italic text-primary mb-4">03. Cherish</h3>
                <p className="font-body text-on-surface-variant leading-relaxed mb-8">
                  Your bespoke piece arrives, ready to anchor your space and serve as a tactile reminder of beauty.
                </p>
                <ul className="space-y-3 font-body text-sm text-on-surface-variant opacity-70">
                  <li>• Bespoke Packaging</li>
                  <li>• Care Instructions</li>
                  <li>• Lifetime Support</li>
                </ul>
              </div>
              <div className="absolute -bottom-10 -right-10 opacity-5 group-hover:scale-110 transition-transform duration-700">
                <Favorite size={200} className="text-primary" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Materials & Textures Carousel */}
      <section className="py-32 px-8 md:px-16 max-w-screen-2xl mx-auto overflow-hidden">
        <div className="flex justify-between items-end mb-16">
          <div className="max-w-xl">
            <h2 className="font-headline text-5xl italic text-primary mb-6">The Material Palette</h2>
            <p className="font-body text-on-surface-variant">
              We source only the highest quality, sustainable materials for our studio.
            </p>
          </div>
          <div className="flex gap-4">
            <button className="w-12 h-12 rounded-full border border-outline-variant flex items-center justify-center hover:bg-surface-container transition-colors cursor-pointer">
              <ChevronLeftIcon />
            </button>
            <button className="w-12 h-12 rounded-full border border-outline-variant flex items-center justify-center hover:bg-surface-container transition-colors cursor-pointer">
              <ChevronRightIcon />
            </button>
          </div>
        </div>

        <div className="flex gap-8 no-scrollbar overflow-x-auto pb-8">
          {[
            {
              title: "Museum Grade Resin",
              src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCn4rsK0uKkFRyw7N8ocoTur4PAEvl2jcspGiNFKrc9smY1bc97O6BdBWJ-R0dxNdBxA_AxrrMi8duP6_wcYHwEuB3yoCOGnV_KRG8bC88E9aI1cwPC3rJzIW9UPFoF8OmcX5oQVBEgCdC-SJ-JRjlrc8pxlaaPfKYJHrNrUIz7LV4j70czY0iq6Y7DEtNT8s0FXewkIWqXl8KwU4D74Zs7lOLjeF5qQOQiMUKe-Q0XCy3Ob8DRlHr0xBcdF8SLgU2P57xIofarug",
            },
            {
              title: "Ethical Beeswax",
              src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBzMLNt3iXZFyB7wQE9ZlIb-hg3YCnKnHa7viMK4jKfcAwrqi1NCUX6JV_o2s0zrdsyXVpPrNjZWn4Ab_eNdYZrWHS3tz0wpuASeEwFuiUcKBQzUJi54BZZafjCQSX25_GJsns6wWLzGCXgggoaNEpkI7FrSLApH8NnOPP6zMeAjVd2jGvDlV53JK2qoJiz_fNI1O4w4DkVF_t3OUEnCLYcqeqrlOe2uH5d3bVHilhtcR_ACbdjF0QsIgVkdY8ycd9SvcBQI7RvIg",
            },
            {
              title: "Dried Botanicals",
              src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDQ6qzJqYO1-GN7lFS2OAuqW_nmMmEJUYyo07mp8YNh7S6yD3ftXyAEvqLAkTNbDu4_smfuKqCydd8hKVhFYHRbUsAsoCIYVce6Z9hoRZc0GL_F4hNFPjU9wCJCqrlMIjXEj255YQanYRiZZ9np6iWInxzXJp9CH4CxB0UDxcVwZsOD4dS0Q15O0gzvaUaBlGyJOPZOKKv3Pu5TvYnuRET6nMhIP9-cF3TIIehoqNAreODUmfvwSWHa0mrSiVqSpvfxhyT6k2_aTw",
            },
            {
              title: "Gold Leaf Accents",
              src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCWngGZC3waiDUdR4CioaYLL9HV3XDL9aZAjjy2r8XjMiHXtIxQeLZ7VzR2Spvhu6z2W2EV38QTKKx0SRActW9flh5wcdjtSSIVS48-oeMnoF5NlyYdVvgR8kpU2iJx1ouQx505qH1XhwjLFDwe4GNGq1VnKQSr_WYSVqsgoaiKvxsJW_ehTxULvmgMtLhX2txNYKQ-0NcHugYrRMmL9Ubg8AN_RS9UDJKH2Us3tgikNhMxiCUgMnapYh-sWbzyooywD2DDCByfBA",
            },
          ].map((item, i) => (
            <div key={i} className="flex-none w-[350px] group cursor-pointer">
              <div className="aspect-square overflow-hidden rounded-2xl mb-6 editorial-shadow">
                <img
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 sepia-glow"
                  src={item.src}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                />
              </div>
              <h4 className="font-headline text-2xl italic text-primary">{item.title}</h4>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-8 md:px-16 py-32 text-center max-w-4xl mx-auto">
        <h2 className="font-headline text-5xl md:text-7xl italic text-primary mb-8 leading-tight">
          Ready to begin your <br />
          custom journey?
        </h2>
        <p className="font-body text-lg text-on-surface-variant mb-12 max-w-2xl mx-auto">
          We accept a limited number of custom commissions each month to ensure every piece receives the time and reverence it
          deserves.
        </p>
        <button className="px-12 py-6 bg-primary text-white rounded-full font-label text-sm uppercase tracking-widest hover:scale-105 transition-transform duration-500 cursor-pointer">
          Start Your Consultation
        </button>
      </section>
    </motion.div>
  );
}
