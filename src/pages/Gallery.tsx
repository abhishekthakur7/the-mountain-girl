import { motion } from "motion/react";
import { useState } from "react";
import { X } from "lucide-react";

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const galleryItems = [
    {
      id: 1,
      title: "Ocean Whisper",
      category: "Resin Art",
      src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDp6mpCFElHnj7Q9IT7eZvf95gre4qiiZgq-Gl3YT23SYZXI590-u99o290V8I82gq0BJG-uOsbK3rUUKajaURleGWALXJaWwmjzPzQPBUYxb3LHh1VFxSPm8qUJ1mMTtfcmgdQTVlGB1EZvkyy9I8ZheQEy97JOpDhHVSDwvMwBh-0nflr9QjN1QQrTfJQQeSUb7UA6kWpIbrwT_HRAFIUKovlQEntNyN3I5MVZuN-faQircRUXEkWdgJneKZhcV3q6SmqkTQsPQ",
    },
    {
      id: 2,
      title: "Earth Monolith",
      category: "Candles",
      src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAt3m9B8CVzjbx-1HOhPpIqzM0OmGAA5WUNWWlaCpurtNEz0tIL56R-rXOLdaxW023PS8EmJl26Qday0S0Pm57IfccDJXZcImVmrMdncwg-eks1q3Jmz779iUVyv4MS5d0FBvSkPcUHWvuOs10Pa_mQDFDm0S8UgRrUD8J2648BFpB5Qf2rHJdnu2x980b5FY5I8e6p46JnXLc71DpfCPpEkOdmUdg6Cd85SUWRNaGNncupFu33ZdiUs70d_pNZkR707YV0nYb9UQ",
    },
    {
      id: 3,
      title: "Floral Sanctuary",
      category: "Resin Art",
      src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCNyoGzfIwgpabtmu_fONl1EZv3MXpVS0G8hQ5LZQ_-5-nqrsfPPs76SkoSGCNYbjJ5pDB6kY4AqnwPWTh1aWRUwSN_Qz3aLXm2a2nUYKpyRuT_diUB4lIWsEvHmw_K843svT4NxOwa9R0GXpFjlz9pu7A170Fo8xQky2J5hfvXOMnEED_ktAE0ApBFH4f98GDPVFCBeuZwQ-UKpr3ekMANC4lpXLoFBDcPzPPOCk8gGB1-S-Je-LAvcN2oBqR3OZ50mVrhZzFWJA",
    },
    {
      id: 4,
      title: "Midnight Glow",
      category: "Candles",
      src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDjccaSjmfkYAj7uQ4HsBxD-0ExA5-lSkQ20eBMYAvdlX52hSvh8wkBkRUX-aJ3qmbpZJeaG-WT7NgYI-txJWjkd7GFP7fuGWy-NWiY3m-tn78MpFNZmHAIczepyE6xHqAGxGe3C6teUYG3R9BZo9ZcES9wATwSkEddzMc6LkjL-0_CEzfy-tl-hk47i8Dk47RxYcctAT_xTxyYhNKY02Vc0HI3NQDWFMCkTZFcZD0yDL3YqZlhL0mzSqd1RslKcZLT5VGf4m3poA",
    },
    {
      id: 5,
      title: "Golden Horizon",
      category: "Resin Art",
      src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDQes-pOEynHWatwuYzj_LS1Qt8oc8aR0fQKjdPBQMSxlyhdyEF8firyOBTbu8V9bP5dRUp9Viw8Srq8w_X4h_RZzHTTFvm77b5IdeQUN2cVYDQQvC3xvenkSVMbokmy6M47WrW6mu3-l2fayGBrRusy3BIMzkXxDIurCsD-ZcQfkkxRU7EF084AvSQ4vKbRVE660-rdgsT4IHGl7DzE2eUjcvTAA8yEDfuszx2M0kpx-DDZf4o0Q24HwtbfTGtGVdBnkv6zr98yw",
    },
    {
      id: 6,
      title: "Desert Ripple",
      category: "Candles",
      src: "https://lh3.googleusercontent.com/aida-public/AB6AXuC0xElm_MxsjxgmtIKYGHAYm2ApExJlAEgDKVfvF48cN1c8xJCirY7R5DZiJ_MFQCK6kPmWekOwYJSO_HSaIvPcDF21ngpaupba6rMj_paCx0R6Tx4ou0izn0F5c2JkSb9DtixOXjPm0W9iRRkMCabOV3wHx7kPy2Xva96sXTpXRf4UAbLBQXrRGRTiKrbyV1H6fm2u8WBogCslKBFN5c0q5cE6IRr4PJ9kUHTAy6RYYyRP9O1dDyRvq-wq-cQV2L1VYKTjqsuUng",
    },
  ];

  const [filter, setFilter] = useState("All");
  const filteredItems = filter === "All" ? galleryItems : galleryItems.filter((item) => item.category === filter);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="pt-32"
    >
      <section className="px-8 md:px-16 max-w-screen-2xl mx-auto mb-24">
        <div className="text-center mb-16">
          <span className="font-label text-xs uppercase tracking-[0.3em] text-on-surface-variant mb-6 block">
            The Collection
          </span>
          <h1 className="font-headline text-6xl md:text-8xl italic text-primary leading-[0.9] mb-8">
            Gallery of <br />
            Slow Craft.
          </h1>
          
          <div className="flex justify-center gap-8 mt-12">
            {["All", "Resin Art", "Candles"].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`font-label text-xs uppercase tracking-widest pb-1 border-b transition-all cursor-pointer ${
                  filter === cat ? "text-primary border-primary" : "text-on-surface-variant border-transparent hover:text-primary"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <motion.div
              layout
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="group cursor-pointer"
              onClick={() => setSelectedImage(item.src)}
            >
              <div className="aspect-[4/5] overflow-hidden rounded-2xl editorial-shadow mb-6">
                <img
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 sepia-glow"
                  src={item.src}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex justify-between items-end">
                <div>
                  <span className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant opacity-60">
                    {item.category}
                  </span>
                  <h4 className="font-headline text-2xl italic text-primary">{item.title}</h4>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Image Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/90 z-[100] flex items-center justify-center p-8 md:p-20"
          onClick={() => setSelectedImage(null)}
        >
          <button className="absolute top-10 right-10 text-white cursor-pointer">
            <X size={32} />
          </button>
          <img
            className="max-w-full max-h-full object-contain resin-glow"
            src={selectedImage}
            alt="Gallery Full"
            referrerPolicy="no-referrer"
          />
        </div>
      )}
    </motion.div>
  );
}
