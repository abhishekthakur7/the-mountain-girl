import { motion } from "motion/react";
import { ArrowForward, ChatBubble, AutoAwesome, Favorite } from "@/components/Icons";

export default function Home({ onPageChange }: { onPageChange: (page: string) => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            className="w-full h-full object-cover sepia-glow scale-105"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCWfSzZKq7jCM7jiSBl30OwsklwK82RkDKe1QHvWIVEGNeRf7EVkkW8-3wXLKTQC5GbuRwLMdzQERz7LZir0gopKglOjWgobjKQdiSGVVUc7Hxjh_YVKtFxY_5S5rnVPhYk7tPmEAhnGH42cHdWoZtFiIn2EIfMIc67YxBF65sgkX0qB2ykWP8H-5Qmx8POwr7dXMhu-MP0o360_zLvz_KzdvTuNGtPa6Tbh19w5fPjFUYzT1d1YcZHWqK4bKXBWLlIet6alkRalw"
            alt="Art Studio"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-surface/80 via-surface/40 to-transparent"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-8 w-full">
          <div className="max-w-2xl">
            <span className="inline-block font-label text-xs tracking-[0.3em] uppercase text-on-surface-variant mb-6">
              Handcrafted in Coastal Serenity
            </span>
            <h1 className="font-headline text-6xl md:text-8xl text-primary leading-[1.1] mb-8 italic">
              Preserving Your Moments in Resin. <br />
              <span className="not-italic">Lighting Your Space with Soul.</span>
            </h1>
            <p className="font-body text-xl text-on-surface-variant leading-relaxed mb-12 max-w-lg">
              Bespoke resin artistry and hand-poured candles, custom-crafted for your home and your most cherished memories.
            </p>
            <div className="flex flex-col sm:flex-row gap-6">
              <button className="liquid-gradient text-white px-10 py-5 rounded-full font-label text-sm tracking-widest uppercase text-center editorial-shadow hover:scale-[1.02] transition-transform cursor-pointer">
                Start a Custom Order
              </button>
              <button
                onClick={() => onPageChange("resin-art")}
                className="bg-surface-container-highest text-on-secondary-container px-10 py-5 rounded-full font-label text-sm tracking-widest uppercase text-center hover:bg-surface-container-high transition-colors cursor-pointer"
              >
                Explore Works
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Dual Expertise Section */}
      <section className="py-32 px-8 bg-surface">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-px bg-outline-variant/10">
          {/* Resin Art */}
          <div className="bg-surface py-20 pr-0 md:pr-16 flex flex-col justify-center">
            <div className="aspect-[4/5] overflow-hidden rounded-xl mb-12">
              <img
                className="w-full h-full object-cover sepia-glow hover:scale-105 transition-transform duration-1000"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDp8TiKVWHclr19S7-bsb1950DGzfPIlAYWmjXA0Pup6_l_-e91bmmKrzRV82qICHuIfMlvxiiFYt9Hh574txl-0YzDvkxaySv3abFlxFwHOXM3uQQRMWP0vfv_upmNU6IoqLZk2sqnLpGc2FhSUBkP6Q4p6eQ5EJQUYla3amUmsTeY-cAQEN3HjJyAOnqlSW7YVfIYtvbkyGA-0Gy-Cr4V6YVjYlPy_QWmCQBekLE-8JnmKpmOWaf2K7i3N-wOzWRVdjfo-huKGg"
                alt="Resin Art"
                referrerPolicy="no-referrer"
              />
            </div>
            <h2 className="font-headline text-4xl text-primary italic mb-6">Resin Art: The Preservationist</h2>
            <p className="text-on-surface-variant leading-relaxed mb-8">
              We encapsulate the fleeting beauty of nature and memory. From bridal bouquets to shoreline-inspired tables, each piece is a crystal-clear sanctuary for what matters most.
            </p>
            <button
              onClick={() => onPageChange("resin-art")}
              className="inline-flex items-center font-label text-sm tracking-widest uppercase text-primary border-b border-primary/20 pb-1 w-fit hover:border-primary transition-all cursor-pointer"
            >
              View Portfolio <ArrowForward className="ml-2 text-base" />
            </button>
          </div>
          {/* Wax Candles */}
          <div className="bg-surface py-20 pl-0 md:pl-16 flex flex-col justify-center border-t md:border-t-0 md:border-l border-outline-variant/20">
            <div className="aspect-[4/5] overflow-hidden rounded-xl mb-12">
              <img
                className="w-full h-full object-cover sepia-glow hover:scale-105 transition-transform duration-1000"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCgLSayjsbi5f6nprrZlWwHG4-L8YfLmokf9OFliN3h6mQFP9lnniGVTtu8pQVEQmN7YZEQt7NNQDFZ0_Dadxu_nKo5fwFvk6TtPMfBJs-XtehYuTRkQH80WjnozckbSGcC3QvbqnQGNYJCywuVWeYGlqY_4tThQ_DQqmDYAVGJdkvCAmtGp-UwW7H9yrvxJbm7P4u89nej9oDGaLapcf5-jFz8_JNe_uVZtJEhjT2a7ucc5QT3szWBr_z9WO7lcskMcBZa7wMzXw"
                alt="Wax Candles"
                referrerPolicy="no-referrer"
              />
            </div>
            <h2 className="font-headline text-4xl text-primary italic mb-6">Artisanal Wax: The Sculptural Light</h2>
            <p className="text-on-surface-variant leading-relaxed mb-8">
              Hand-poured in small batches using sustainable waxes. Our sculptural candles are designed to be objects of art before they are lit, and vessels of calm when they are.
            </p>
            <button
              onClick={() => onPageChange("bespoke-candles")}
              className="inline-flex items-center font-label text-sm tracking-widest uppercase text-primary border-b border-primary/20 pb-1 w-fit hover:border-primary transition-all cursor-pointer"
            >
              Browse Collection <ArrowForward className="ml-2 text-base" />
            </button>
          </div>
        </div>
      </section>

      {/* Custom Journey Timeline */}
      <section className="py-32 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-24">
            <span className="font-label text-xs tracking-[0.3em] uppercase text-on-surface-variant mb-4 block">How We Create</span>
            <h2 className="font-headline text-5xl text-primary italic">The Artisanal Path</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 relative">
            <div className="hidden md:block absolute top-10 left-0 w-full h-px bg-primary/10 -z-0"></div>
            <div className="relative z-10 text-center px-4">
              <div className="w-20 h-20 bg-surface-bright rounded-full editorial-shadow flex items-center justify-center mx-auto mb-8 border border-surface-container-high">
                <ChatBubble className="text-primary text-3xl" />
              </div>
              <h3 className="font-headline text-2xl text-primary mb-4">Consult</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">
                We begin with a personal dialogue to understand your vision, palette, and the story you wish to tell.
              </p>
            </div>
            <div className="relative z-10 text-center px-4">
              <div className="w-20 h-20 bg-surface-bright rounded-full editorial-shadow flex items-center justify-center mx-auto mb-8 border border-surface-container-high">
                <AutoAwesome className="text-primary text-3xl" />
              </div>
              <h3 className="font-headline text-2xl text-primary mb-4">Craft</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">
                A slow, meticulous process of pouring, setting, and polishing. We treat every gram of material with reverence.
              </p>
            </div>
            <div className="relative z-10 text-center px-4">
              <div className="w-20 h-20 bg-surface-bright rounded-full editorial-shadow flex items-center justify-center mx-auto mb-8 border border-surface-container-high">
                <Favorite className="text-primary text-3xl" />
              </div>
              <h3 className="font-headline text-2xl text-primary mb-4">Cherish</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">
                Your bespoke piece arrives, ready to anchor your space and serve as a tactile reminder of beauty.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Gallery */}
      <section className="py-32 bg-surface">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 h-auto md:h-[800px]">
            <div className="md:col-span-8 relative overflow-hidden rounded-2xl editorial-shadow group">
              <img
                className="w-full h-full object-cover sepia-glow transition-transform duration-700 group-hover:scale-105"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDp6mpCFElHnj7Q9IT7eZvf95gre4qiiZgq-Gl3YT23SYZXI590-u99o290V8I82gq0BJG-uOsbK3rUUKajaURleGWALXJaWwmjzPzQPBUYxb3LHh1VFxSPm8qUJ1mMTtfcmgdQTVlGB1EZvkyy9I8ZheQEy97JOpDhHVSDwvMwBh-0nflr9QjN1QQrTfJQQeSUb7UA6kWpIbrwT_HRAFIUKovlQEntNyN3I5MVZuN-faQircRUXEkWdgJneKZhcV3q6SmqkTQsPQ"
                alt="Tides Table"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-0 left-0 p-10 bg-gradient-to-t from-primary/60 to-transparent w-full">
                <h4 className="text-white font-headline text-3xl italic">The Tides Table</h4>
              </div>
            </div>
            <div className="md:col-span-4 relative overflow-hidden rounded-2xl editorial-shadow group">
              <img
                className="w-full h-full object-cover sepia-glow transition-transform duration-700 group-hover:scale-105"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAt3m9B8CVzjbx-1HOhPpIqzM0OmGAA5WUNWWlaCpurtNEz0tIL56R-rXOLdaxW023PS8EmJl26Qday0S0Pm57IfccDJXZcImVmrMdncwg-eks1q3Jmz779iUVyv4MS5d0FBvSkPcUHWvuOs10Pa_mQDFDm0S8UgRrUD8J2648BFpB5Qf2rHJdnu2x980b5FY5I8e6p46JnXLc71DpfCPpEkOdmUdg6Cd85SUWRNaGNncupFu33ZdiUs70d_pNZkR707YV0nYb9UQ"
                alt="Sculptural Earth Set"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-0 left-0 p-10 bg-gradient-to-t from-primary/60 to-transparent w-full">
                <h4 className="text-white font-headline text-2xl italic">Sculptural Earth Set</h4>
              </div>
            </div>
            <div className="md:col-span-4 relative overflow-hidden rounded-2xl editorial-shadow group">
              <img
                className="w-full h-full object-cover sepia-glow transition-transform duration-700 group-hover:scale-105"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQes-pOEynHWatwuYzj_LS1Qt8oc8aR0fQKjdPBQMSxlyhdyEF8firyOBTbu8V9bP5dRUp9Viw8Srq8w_X4h_RZzHTTFvm77b5IdeQUN2cVYDQQvC3xvenkSVMbokmy6M47WrW6mu3-l2fayGBrRusy3BIMzkXxDIurCsD-ZcQfkkxRU7EF084AvSQ4vKbRVE660-rdgsT4IHGl7DzE2eUjcvTAA8yEDfuszx2M0kpx-DDZf4o0Q24HwtbfTGtGVdBnkv6zr98yw"
                alt="Horizon Pour"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-0 left-0 p-10 bg-gradient-to-t from-primary/60 to-transparent w-full">
                <h4 className="text-white font-headline text-2xl italic">Horizon Pour</h4>
              </div>
            </div>
            <div className="md:col-span-8 relative overflow-hidden rounded-2xl editorial-shadow group">
              <img
                className="w-full h-full object-cover sepia-glow transition-transform duration-700 group-hover:scale-105"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuByiZEm-Z_p86HzRE52grlzy5AFy9e7P2S5d2JBWiJZlKJO9QUi83Jlu4vm72SUPh-EOgYzx6cuEfrN6wQWzql-MLaii_hB8thqNCHr08WZbe88RDvYKW7-p9LerQZsjCQlTBbFwAL1fjupXGd3Z-utCnYCNGtwBEIBvw3nhFyljZ4lw_cbw0erBXw5TXOvYVf7H6a9U3SAoeC--UX9j25Hx4tQPsPwwlWSDppgrqKojmnLjNS5WekG5WsTtL0RMf-OdfACSlKJPg"
                alt="Evening Reflection"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-0 left-0 p-10 bg-gradient-to-t from-primary/60 to-transparent w-full">
                <h4 className="text-white font-headline text-3xl italic">Evening Reflection</h4>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Sanctuary */}
      <section className="py-24 bg-surface-container">
        <div className="max-w-7xl mx-auto px-8 text-center">
          <h2 className="font-headline text-4xl text-primary italic mb-12">Social Sanctuary</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="aspect-square bg-surface-bright rounded-xl overflow-hidden editorial-shadow group cursor-pointer">
              <img
                className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAIN-M1NkLIFs-5Xb1BAieNBpQiIsPD8ZKHVQYt7A03OWb4iRPVUglNVH5Msyn2ljf9xpPZnVaj_XJygiqpxjsjHxk01s4_7NjVlmh-FsR7kWZOTh1g8LsPgREtcKoFbH6KoNw3MOqYaPZhg0LxnmN5bDbKqJKAjZiggMRHQ55cPcKm1g9Daa_PERdgmNB7JxGEsTDWzrgmkJRPQ3K6j6_BNEae9gRwesLDgue0FRfzj0CsVGkfnKfx5mA2XM9mjH_L7KAx0VXaZA"
                alt="Social 1"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="aspect-square bg-surface-bright rounded-xl overflow-hidden editorial-shadow group cursor-pointer">
              <img
                className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDjccaSjmfkYAj7uQ4HsBxD-0ExA5-lSkQ20eBMYAvdlX52hSvh8wkBkRUX-aJ3qmbpZJeaG-WT7NgYI-txJWjkd7GFP7fuGWy-NWiY3m-tn78MpFNZmHAIczepyE6xHqAGxGe3C6teUYG3R9BZo9ZcES9wATwSkEddzMc6LkjL-0_CEzfy-tl-hk47i8Dk47RxYcctAT_xTxyYhNKY02Vc0HI3NQDWFMCkTZFcZD0yDL3YqZlhL0mzSqd1RslKcZLT5VGf4m3poA"
                alt="Social 2"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="aspect-square bg-surface-bright rounded-xl overflow-hidden editorial-shadow group cursor-pointer">
              <img
                className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuC0xElm_MxsjxgmtIKYGHAYm2ApExJlAEgDKVfvF48cN1c8xJCirY7R5DZiJ_MFQCK6kPmWekOwYJSO_HSaIvPcDF21ngpaupba6rMj_paCx0R6Tx4ou0izn0F5c2JkSb9DtixOXjPm0W9iRRkMCabOV3wHx7kPy2Xva96sXTpXRf4UAbLBQXrRGRTiKrbyV1H6fm2u8WBogCslKBFN5c0q5cE6IRr4PJ9kUHTAy6RYYyRP9O1dDyRvq-wq-cQV2L1VYKTjqsuUng"
                alt="Social 3"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
          <a className="mt-12 inline-block font-label text-xs tracking-[0.3em] uppercase text-primary border-b border-primary/20 pb-1" href="#">
            @TheArtisanalTide
          </a>
        </div>
      </section>
    </motion.div>
  );
}
