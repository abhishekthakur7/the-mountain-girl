import { motion } from "motion/react";
import { ArrowForward } from "@/components/Icons";

export default function BespokeCandles() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="pt-32"
    >
      {/* Hero Section */}
      <section className="px-8 md:px-16 max-w-screen-2xl mx-auto mb-32">
        <div className="relative h-[70vh] w-full overflow-hidden rounded-2xl editorial-shadow">
          <img
            className="absolute inset-0 w-full h-full object-cover sepia-glow"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCgLSayjsbi5f6nprrZlWwHG4-L8YfLmokf9OFliN3h6mQFP9lnniGVTtu8pQVEQmN7YZEQt7NNQDFZ0_Dadxu_nKo5fwFvk6TtPMfBJs-XtehYuTRkQH80WjnozckbSGcC3QvbqnQGNYJCywuVWeYGlqY_4tThQ_DQqmDYAVGJdkvCAmtGp-UwW7H9yrvxJbm7P4u89nej9oDGaLapcf5-jFz8_JNe_uVZtJEhjT2a7ucc5QT3szWBr_z9WO7lcskMcBZa7wMzXw"
            alt="Bespoke Candles Hero"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent"></div>
          <div className="absolute bottom-0 left-0 p-12 md:p-20 text-white max-w-3xl">
            <span className="font-label text-xs uppercase tracking-[0.3em] mb-6 block opacity-80">The Sculptural Light</span>
            <h1 className="font-headline text-6xl md:text-8xl italic leading-[0.9] mb-8">
              Bespoke <br />
              Artisanal Wax
            </h1>
            <p className="font-body text-lg opacity-90 leading-relaxed">
              Hand-poured in small batches using sustainable soy and beeswax. Our sculptural candles are designed to be objects of
              art before they are lit, and vessels of calm when they are.
            </p>
          </div>
        </div>
      </section>

      {/* Artisanal Pouring Section */}
      <section className="px-8 md:px-16 max-w-screen-2xl mx-auto mb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
          <div>
            <span className="font-label text-xs uppercase tracking-[0.2em] text-on-surface-variant mb-4 block">The Craft</span>
            <h2 className="font-headline text-5xl italic text-primary mb-8">Slow-Poured Intention</h2>
            <p className="font-body text-lg text-on-surface-variant leading-relaxed mb-8">
              Unlike mass-produced candles, our process respects the cooling time of natural waxes. This results in a superior
              finish, longer burn time, and a more delicate scent throw that fills a room without overwhelming it.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h4 className="font-headline text-2xl italic text-primary mb-2">Sustainable Waxes</h4>
                <p className="font-body text-sm text-on-surface-variant">Pure soy and ethically sourced beeswax blends.</p>
              </div>
              <div>
                <h4 className="font-headline text-2xl italic text-primary mb-2">Botanical Scents</h4>
                <p className="font-body text-sm text-on-surface-variant">Essential oils inspired by the mountain air.</p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div className="aspect-[3/4] rounded-xl overflow-hidden editorial-shadow mt-12">
              <img
                className="w-full h-full object-cover sepia-glow"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAt3m9B8CVzjbx-1HOhPpIqzM0OmGAA5WUNWWlaCpurtNEz0tIL56R-rXOLdaxW023PS8EmJl26Qday0S0Pm57IfccDJXZcImVmrMdncwg-eks1q3Jmz779iUVyv4MS5d0FBvSkPcUHWvuOs10Pa_mQDFDm0S8UgRrUD8J2648BFpB5Qf2rHJdnu2x980b5FY5I8e6p46JnXLc71DpfCPpEkOdmUdg6Cd85SUWRNaGNncupFu33ZdiUs70d_pNZkR707YV0nYb9UQ"
                alt="Candle Detail 1"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="aspect-[3/4] rounded-xl overflow-hidden editorial-shadow">
              <img
                className="w-full h-full object-cover sepia-glow"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAIN-M1NkLIFs-5Xb1BAieNBpQiIsPD8ZKHVQYt7A03OWb4iRPVUglNVH5Msyn2ljf9xpPZnVaj_XJygiqpxjsjHxk01s4_7NjVlmh-FsR7kWZOTh1g8LsPgREtcKoFbH6KoNw3MOqYaPZhg0LxnmN5bDbKqJKAjZiggMRHQ55cPcKm1g9Daa_PERdgmNB7JxGEsTDWzrgmkJRPQ3K6j6_BNEae9gRwesLDgue0FRfzj0CsVGkfnKfx5mA2XM9mjH_L7KAx0VXaZA"
                alt="Candle Detail 2"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Sculptural Forms Gallery */}
      <section className="bg-surface-container-low py-32 px-8 md:px-16">
        <div className="max-w-screen-2xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-xl">
              <h2 className="font-headline text-5xl italic text-primary mb-6">Sculptural Forms</h2>
              <p className="font-body text-on-surface-variant">
                Our signature collection features architectural shapes that play with light and shadow even when unlit.
              </p>
            </div>
            <button className="font-label text-xs uppercase tracking-widest border-b border-primary/20 pb-1 hover:border-primary transition-all cursor-pointer">
              View All Forms
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                title: "The Monolith",
                price: "$48",
                src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDjccaSjmfkYAj7uQ4HsBxD-0ExA5-lSkQ20eBMYAvdlX52hSvh8wkBkRUX-aJ3qmbpZJeaG-WT7NgYI-txJWjkd7GFP7fuGWy-NWiY3m-tn78MpFNZmHAIczepyE6xHqAGxGe3C6teUYG3R9BZo9ZcES9wATwSkEddzMc6LkjL-0_CEzfy-tl-hk47i8Dk47RxYcctAT_xTxyYhNKY02Vc0HI3NQDWFMCkTZFcZD0yDL3YqZlhL0mzSqd1RslKcZLT5VGf4m3poA",
              },
              {
                title: "Coastal Ripple",
                price: "$42",
                src: "https://lh3.googleusercontent.com/aida-public/AB6AXuC0xElm_MxsjxgmtIKYGHAYm2ApExJlAEgDKVfvF48cN1c8xJCirY7R5DZiJ_MFQCK6kPmWekOwYJSO_HSaIvPcDF21ngpaupba6rMj_paCx0R6Tx4ou0izn0F5c2JkSb9DtixOXjPm0W9iRRkMCabOV3wHx7kPy2Xva96sXTpXRf4UAbLBQXrRGRTiKrbyV1H6fm2u8WBogCslKBFN5c0q5cE6IRr4PJ9kUHTAy6RYYyRP9O1dDyRvq-wq-cQV2L1VYKTjqsuUng",
              },
              {
                title: "The Peak",
                price: "$55",
                src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCWfSzZKq7jCM7jiSBl30OwsklwK82RkDKe1QHvWIVEGNeRf7EVkkW8-3wXLKTQC5GbuRwLMdzQERz7LZir0gopKglOjWgobjKQdiSGVVUc7Hxjh_YVKtFxY_5S5rnVPhYk7tPmEAhnGH42cHdWoZtFiIn2EIfMIc67YxBF65sgkX0qB2ykWP8H-5Qmx8POwr7dXMhu-MP0o360_zLvz_KzdvTuNGtPa6Tbh19w5fPjFUYzT1d1YcZHWqK4bKXBWLlIet6alkRalw",
              },
            ].map((item, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="aspect-[4/5] overflow-hidden rounded-xl mb-6 editorial-shadow">
                  <img
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 sepia-glow"
                    src={item.src}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex justify-between items-center">
                  <h4 className="font-headline text-2xl italic text-primary">{item.title}</h4>
                  <span className="font-body text-on-surface-variant">{item.price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Commission Callout */}
      <section className="px-8 md:px-16 py-32">
        <div className="max-w-5xl mx-auto bg-primary rounded-3xl p-12 md:p-24 text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <img
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuByiZEm-Z_p86HzRE52grlzy5AFy9e7P2S5d2JBWiJZlKJO9QUi83Jlu4vm72SUPh-EOgYzx6cuEfrN6wQWzql-MLaii_hB8thqNCHr08WZbe88RDvYKW7-p9LerQZsjCQlTBbFwAL1fjupXGd3Z-utCnYCNGtwBEIBvw3nhFyljZ4lw_cbw0erBXw5TXOvYVf7H6a9U3SAoeC--UX9j25Hx4tQPsPwwlWSDppgrqKojmnLjNS5WekG5WsTtL0RMf-OdfACSlKJPg"
              alt="Texture"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="relative z-10">
            <h2 className="font-headline text-5xl md:text-6xl italic text-white mb-8">Custom Candle Curation</h2>
            <p className="font-body text-lg text-white/80 max-w-2xl mx-auto mb-12">
              Planning an event or looking for a signature studio scent? We offer custom pouring for weddings, boutiques, and
              private collections.
            </p>
            <button className="px-12 py-6 bg-surface text-primary rounded-full font-label text-sm uppercase tracking-widest hover:scale-105 transition-transform duration-500 cursor-pointer">
              Inquire for Custom Pouring
            </button>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
