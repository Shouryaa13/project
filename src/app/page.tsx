import CompanyHero from "@/components/CompanyHero";
import HeroCarousel from "@/components/HeroCarousel";
import ProductCatalog from "@/components/ProductCatalog";
import {
  featureCards,
  images,
  newsItems,
} from "@/data/content";
import Image from "next/image";
import Link from "next/link";

const stats = [
  { value: "58+", label: "Years of Excellence" },
  { value: "40+", label: "No. of Countries we serve" },
  { value: "250K+", label: "Products Delivered" },
];

export default function Home() {
  return (
    <>
      <HeroCarousel />

      <section className="bg-gray-50 py-12 -mt-8 relative z-10">
        <div className="max-w-screen-xl mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {featureCards.map((card) => (
              <div
                key={card.title}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow group"
              >
                <div className="relative h-36 overflow-hidden">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, 20vw"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-[#0d3b66] text-sm mb-2 leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-gray-600 text-xs leading-relaxed">{card.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CompanyHero />

      <ProductCatalog />


      <section className="py-20 bg-[#0d3b66] text-white">
        <div className="max-w-screen-xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-2">FOLLOW OUR</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-[#dd3333] mb-12">GLOBAL FOOTPRINT</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="border border-white/20 rounded-xl p-8">
                <p className="text-5xl md:text-6xl font-bold text-[#dd3333] mb-2">{stat.value}</p>
                <p className="text-white/90 text-lg">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-screen-xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-[#0d3b66] mb-10">FEW OF OUR CUSTOMERS</h2>
          <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-6 items-center">
            {images.customers.slice(0, 12).map((src, i) => (
              <div
                key={src}
                className="relative h-16 grayscale hover:grayscale-0 opacity-70 hover:opacity-100 transition-all"
              >
                <Image src={src} alt={`Customer ${i + 1}`} fill className="object-contain" sizes="120px" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="news" className="py-20 bg-gray-50">
        <div className="max-w-screen-xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-[#0d3b66] text-center mb-12">NEWS &amp; EVENTS</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {newsItems.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="relative h-48">
                  <Image
                    src={item.image}
                    alt={item.type}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="px-6 py-3 bg-[#0d3b66]">
                  <span className="text-[#dd3333] font-bold text-sm tracking-wider">{item.type}</span>
                </div>
                <div className="p-6">
                  <p className="text-gray-700 leading-relaxed">{item.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-16 bg-[#0d3b66]">
        <div className="max-w-screen-xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Inquire About Products</h2>
          <p className="text-white/80 mb-8 max-w-xl mx-auto">
            Let us help you find the perfect solution to your needs.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-[#dd3333] hover:bg-[#c42b2b] text-white font-bold px-10 py-3 rounded-lg transition-colors text-lg"
          >
            Request A Quote
          </Link>
        </div>
      </section>
    </>
  );
}
