import { motion } from "motion/react";
import { ArrowForward, Favorite } from "@/components/Icons";

export default function ResinArt() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="pt-32"
    >
      {/* Hero Section */}
      <section className="px-8 md:px-16 max-w-screen-2xl mx-auto mb-24">
        <div className="relative grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
          <div className="md:col-span-7 lg:col-span-6 z-10">
            <span className="font-label text-xs uppercase tracking-[0.2em] text-on-surface-variant mb-4 block">
              Handcrafted in the Himalayas
            </span>
            <h1 className="font-headline text-6xl md:text-8xl leading-[0.95] text-primary italic mb-8">
              The Art of <br />
              Preservation
            </h1>
            <p className="font-body text-lg text-on-surface-variant max-w-md mb-10 leading-relaxed">
              Suspending moments in time through high-clarity resin. From wedding bouquets to cherished memories, we transform
              ephemeral beauty into everlasting heirloom art.
            </p>
            <button className="inline-flex items-center gap-3 px-8 py-5 bg-gradient-to-r from-primary to-primary-container text-white rounded-full font-label text-sm uppercase tracking-widest hover:scale-105 transition-transform duration-500 cursor-pointer">
              Start a Custom Order
              <ArrowForward className="text-lg rotate-[-45deg]" />
            </button>
          </div>
          <div className="md:col-span-5 lg:col-span-6 relative h-[600px] md:h-[800px] w-full overflow-hidden rounded-xl resin-glow">
            <img
              className="absolute inset-0 w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDOWg4g2wymT38SvKP8hqs5Fw_CX1fUArEO5PbRZ8n9FVFJTfCJ42lgyMzIhqTPcfLPQbSh7XW6X_-zkq6Dzxk66vgmHmOeIT-f4qOI_8SwxgMtJE2cqGuD3r9KIvwBnsJlpfKRSIyMtok9nSoW244epQz59pO4ExgTy18QZBzdTjNmYYGcHPzB_ZQxMg6rTDThDwYyjM4D6U5q2WNtKcm0Q_rTFjYnGftTr2Vpz3jJQ3hTrPcJgZ4Pq246iUI3Y0Ln-ZfC6w8y6g"
              alt="Resin Art Hero"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent opacity-40"></div>
          </div>
        </div>
      </section>

      {/* Bento Grid: Services */}
      <section className="px-8 md:px-16 max-w-screen-2xl mx-auto mb-32">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="md:col-span-2 md:row-span-2 group relative overflow-hidden rounded-xl bg-surface-container-high h-[600px]">
            <img
              className="absolute inset-0 w-full h-full object-cover grayscale-[20%] group-hover:scale-110 transition-transform duration-1000 resin-glow"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCNyoGzfIwgpabtmu_fONl1EZv3MXpVS0G8hQ5LZQ_-5-nqrsfPPs76SkoSGCNYbjJ5pDB6kY4AqnwPWTh1aWRUwSN_Qz3aLXm2a2nUYKpyRuT_diUB4lIWsEvHmw_K843svT4NxOwa9R0GXpFjlz9pu7A170Fo8xQky2J5hfvXOMnEED_ktAE0ApBFH4f98GDPVFCBeuZwQ-UKpr3ekMANC4lpXLoFBDcPzPPOCk8gGB1-S-Je-LAvcN2oBqR3OZ50mVrhZzFWJA"
              alt="Wedding Preservation"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-10 text-white">
              <h3 className="font-headline text-4xl italic mb-3">Wedding Flower Preservation</h3>
              <p className="font-body text-sm opacity-80 max-w-xs mb-6">Capture the essence of your walk down the aisle forever.</p>
              <span className="font-label text-xs uppercase tracking-widest border-b border-white/30 pb-1">Explore Commissions</span>
            </div>
          </div>
          <div className="md:col-span-2 group relative overflow-hidden rounded-xl bg-surface-container-low h-[288px]">
            <div className="flex h-full">
              <div className="w-1/2 p-8 flex flex-col justify-end">
                <h3 className="font-headline text-2xl italic text-primary mb-2">Marriage Photo Frames</h3>
                <p className="font-body text-sm text-on-surface-variant leading-snug">Bordered by botanicals and golden flakes.</p>
              </div>
              <div className="w-1/2 overflow-hidden">
                <img
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 resin-glow"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBXsNZI8AzJxMDtMTj_cLyKIzSX9A6nJ0GzNWIvwuRpuhg2xh0Uhv0R0R1_cEBgYjdlknGiG8KJEVZOlg_JLa3SqWcJHbBb6er5NDamJvg9Ulg7V0NG_vAVXBsD80IPlQkqmguaZ0NtoWGPbA5B3uRb0qAeLQmBkmKwpw9T8ixYPQURcyecnuH91Z-bhU9Aj9KXnUhJo6jAOf70KoQu9QEeDajEG6l7GLROY-lBABcMUxpOiLKHwpsj3Vo5vgt6G2Gx_RLXGR73hQ"
                  alt="Photo Frames"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
          <div className="md:col-span-1 group relative overflow-hidden rounded-xl bg-surface-container h-[288px]">
            <img
              className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-700 resin-glow"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQ4Jcxuvm1qUy9dKofiJ8QD3Sp5d1HoVtIHMHMPO4omf2WE07sH1FMP0UPU9vwf266EenI4EBSqjjbDQhvZr5WJCHfAJFo4nNvTZtlRGkE_a7Lz82nKPVVKF5w3Ds6639DaN2Ley89vEutHYIgU8Spz3y0frsO-smdOndzJyEPCWFROpBe9neqe4lZ1nkVwsXy_UbGknQ8vMyzXZfyvdbGOGtn12sA_CNyGRtSxnfU3kc-YpTZd6hjxPXcdOATJHIFPB4PByQzCw"
              alt="Memorial Pieces"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 p-8 flex flex-col justify-between">
              <Favorite className="text-primary" size={24} />
              <h3 className="font-headline text-xl italic text-primary leading-tight">Memorial Pieces</h3>
            </div>
          </div>
          <div className="md:col-span-1 group relative overflow-hidden rounded-xl bg-primary h-[288px]">
            <div className="absolute inset-0 flex items-center justify-center p-8">
              <p className="font-headline italic text-lg text-center text-white">"The beauty is in the clarity of the soul."</p>
            </div>
          </div>
        </div>
      </section>

      {/* Texture Scroll */}
      <section className="mb-32 overflow-hidden">
        <div className="px-8 md:px-16 mb-12">
          <h2 className="font-headline text-4xl italic text-primary">Micro-Botanicals & Textures</h2>
        </div>
        <div className="flex overflow-x-auto gap-8 px-8 md:px-16 pb-12 no-scrollbar snap-x">
          {[
            "https://lh3.googleusercontent.com/aida-public/AB6AXuCn4rsK0uKkFRyw7N8ocoTur4PAEvl2jcspGiNFKrc9smY1bc97O6BdBWJ-R0dxNdBxA_AxrrMi8duP6_wcYHwEuB3yoCOGnV_KRG8bC88E9aI1cwPC3rJzIW9UPFoF8OmcX5oQVBEgCdC-SJ-JRjlrc8pxlaaPfKYJHrNrUIz7LV4j70czY0iq6Y7DEtNT8s0FXewkIWqXl8KwU4D74Zs7lOLjeF5qQOQiMUKe-Q0XCy3Ob8DRlHr0xBcdF8SLgU2P57xIofarug",
            "https://lh3.googleusercontent.com/aida-public/AB6AXuBzMLNt3iXZFyB7wQE9ZlIb-hg3YCnKnHa7viMK4jKfcAwrqi1NCUX6JV_o2s0zrdsyXVpPrNjZWn4Ab_eNdYZrWHS3tz0wpuASeEwFuiUcKBQzUJi54BZZafjCQSX25_GJsns6wWLzGCXgggoaNEpkI7FrSLApH8NnOPP6zMeAjVd2jGvDlV53JK2qoJiz_fNI1O4w4DkVF_t3OUEnCLYcqeqrlOe2uH5d3bVHilhtcR_ACbdjF0QsIgVkdY8ycd9SvcBQI7RvIg",
            "https://lh3.googleusercontent.com/aida-public/AB6AXuDQ6qzJqYO1-GN7lFS2OAuqW_nmMmEJUYyo07mp8YNh7S6yD3ftXyAEvqLAkTNbDu4_smfuKqCydd8hKVhFYHRbUsAsoCIYVce6Z9hoRZc0GL_F4hNFPjU9wCJCqrlMIjXEj255YQanYRiZZ9np6iWInxzXJp9CH4CxB0UDxcVwZsOD4dS0Q15O0gzvaUaBlGyJOPZOKKv3Pu5TvYnuRET6nMhIP9-cF3TIIehoqNAreODUmfvwSWHa0mrSiVqSpvfxhyT6k2_aTw",
          ].map((src, i) => (
            <div
              key={i}
              className="flex-none w-[300px] md:w-[450px] aspect-[4/5] bg-surface-container-low rounded-xl overflow-hidden snap-start editorial-shadow"
            >
              <img className="w-full h-full object-cover resin-glow" src={src} alt={`Texture ${i}`} referrerPolicy="no-referrer" />
            </div>
          ))}
        </div>
      </section>

      {/* Process Section */}
      <section className="bg-surface-container-low py-24 px-8 md:px-16">
        <div className="max-w-screen-2xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div className="relative w-full aspect-square max-w-lg mx-auto overflow-hidden rounded-full editorial-shadow">
            <img
              className="w-full h-full object-cover resin-glow"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBkoi3spw4IkV6g6sQ4e-dO9n7kA0yQ2uAB-tEFYuUBwWDmuz5QvWn5vNtSfXeIE2C4rXzutMUTw8lcFjvbRxO645ZHblsGlNf9pUNjO5eZAe5g-jWfCvjb4Fz_y-7jfhXE6rnMwtCOsPjsfWOM_xqewDmT-XuPbUchuUdyCyBIhsNwJt3H4aB4PFcBiRMS7ZJXoqiFQ5XvGkeasDaFegk4wtp-UALmRiMWgEx8yrOG1zgyDHrNiNaUDDHtu2yeJxwaZFoAgwhA2g"
              alt="Artisan Process"
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <h2 className="font-headline text-5xl italic text-primary mb-8">The Process of Waiting</h2>
            <ul className="space-y-12">
              {[
                {
                  num: "01",
                  title: "Preservation",
                  desc: "Your flowers undergo a delicate 3-week drying process using specialized silica to maintain their vibrant architectural form.",
                },
                {
                  num: "02",
                  title: "The Pour",
                  desc: "We utilize museum-grade UV resistant resin, poured in thin layers over several days to prevent overheating and ensure bubble-less clarity.",
                },
                {
                  num: "03",
                  title: "Hand Finishing",
                  desc: "Each piece is meticulously sanded and polished by hand to achieve a glass-like finish that invites the touch.",
                },
              ].map((step) => (
                <li key={step.num} className="flex gap-6">
                  <span className="font-headline italic text-3xl text-surface-tint opacity-40">{step.num}</span>
                  <div>
                    <h4 className="font-headline text-2xl mb-2 italic">{step.title}</h4>
                    <p className="font-body text-on-surface-variant leading-relaxed">{step.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-8 md:px-16 py-32 text-center max-w-3xl mx-auto">
        <h2 className="font-headline text-5xl italic text-primary mb-8 leading-tight">
          Preserve your story <br />
          in liquid glass.
        </h2>
        <p className="font-body text-lg text-on-surface-variant mb-12">
          Current custom order wait time: 8-12 weeks. Every piece is unique, hand-poured, and deeply personal.
        </p>
        <button className="px-10 py-5 bg-primary text-white rounded-full font-label text-sm uppercase tracking-widest hover:bg-primary-container transition-colors duration-500 cursor-pointer">
          Book Your Date
        </button>
      </section>
    </motion.div>
  );
}
