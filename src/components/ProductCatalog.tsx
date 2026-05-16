"use client";

import "@/catalog.css";
import Link from "next/link";
import { useEffect, useState } from "react";

const CDN = "https://comptechcompressor.com/wp-content/uploads";

type FilterKey = "All" | "Oil-Free" | "High Pressure" | "Piston" | "Accessories";

type SpecRow = { key: string; value: string };

type FeaturedProduct = {
  id: string;
  number: string;
  tag: string;
  name: string;
  image: string;
  fallback: string;
  specs: SpecRow[];
  industries?: string;
  categories: FilterKey[];
};

type MiniProduct = {
  id: string;
  tag: string;
  name: string;
  image: string;
  fallback: string;
  specs: SpecRow[];
  categories: FilterKey[];
};

const mastheadStats = [
  { target: 48, label: "PRODUCTS", suffix: "" },
  { target: 32, label: "COUNTRIES", suffix: "" },
  { target: 26, label: "YEARS", suffix: "+" },
];

const filters: FilterKey[] = ["All", "Oil-Free", "High Pressure", "Piston", "Accessories"];

const featuredProducts: FeaturedProduct[] = [
  {
    id: "screw-ie4",
    number: "01",
    tag: "IE4 PM · VFD",
    name: "Screw Air Compressor with Premium Efficiency IE4 PM Motor & VFD",
    image: "https://www.comptech.co.in/wp-content/uploads/2023/06/CTSD-series.png",
    fallback: `${CDN}/2020/08/VNVNV.png`,
    categories: ["All"],
    specs: [
      { key: "Power", value: "7.5–355 HP / 5.5–250 kW" },
      { key: "Pressure", value: "3–13 bar" },
      { key: "Flow", value: "25–1800 cfm / 0.7–50.97 m³/min" },
    ],
    industries: "Textiles, Chemicals, Engineering, Plastics, PET Blowing",
  },
  {
    id: "air-booster",
    number: "02",
    tag: "HIGH PRESSURE · PET",
    name: "High Pressure Air Booster for PET Industry",
    image:
      "https://www.comptech.co.in/wp-content/uploads/2023/06/High-Pressure-Air-Booster.png",
    fallback: `${CDN}/2026/03/High-Pressure-Air-Booster-for-PET-Industry-home-2026.png`,
    categories: ["All", "High Pressure"],
    specs: [
      { key: "Power", value: "10–50 HP / 7.5–37 kW" },
      { key: "Pressure", value: "25–42 bar" },
      { key: "Flow", value: "75–400 cfm / 2.12–6.51 m³/min" },
    ],
    industries: "PET Blowing, Pharmaceuticals, High Pressure Testing",
  },
];

const miniProducts: MiniProduct[] = [
  {
    id: "piston",
    tag: "RECIPROCATING",
    name: "Piston Air Compressor",
    image: "https://www.comptech.co.in/wp-content/uploads/2023/06/Piston-Air-Compressor.png",
    fallback: `${CDN}/2026/03/Comptech-piston-air-home-2026.png`,
    categories: ["All", "Piston"],
    specs: [
      { key: "Power", value: "2–50 HP / 1.5–37 kW" },
      { key: "Pressure", value: "2.8–70 bar" },
      { key: "Flow", value: "5–140 cfm / 0.14–3.96 m³/min" },
    ],
  },
  {
    id: "oil-free",
    tag: "OIL-FREE · PET",
    name: "High Pressure Oil-Free Compressor",
    image:
      "https://www.comptech.co.in/wp-content/uploads/2023/06/High-Pressure-Oil-Free-Compressor.png",
    fallback: `${CDN}/2026/03/High-Pressure-Oil-Free-Compressor-for-PET-Industry-home-2026.png`,
    categories: ["All", "Oil-Free", "High Pressure"],
    specs: [
      { key: "Power", value: "30–950 HP / 22–710 kW" },
      { key: "Pressure", value: "25–42 bar" },
      { key: "Flow", value: "85–2565 cfm / 2.4–72.63 m³/min" },
    ],
  },
  {
    id: "accessories",
    tag: "ACCESSORIES",
    name: "Comptech Accessories",
    image: "https://www.comptech.co.in/wp-content/uploads/2023/06/Comptech-Accessories.png",
    fallback: `${CDN}/2026/03/Comptech-Accessories-home-2026-.png`,
    categories: ["All", "Accessories"],
    specs: [
      { key: "Air Driers", value: "All Types" },
      { key: "Line Filters", value: "Full Range" },
      { key: "Air Receivers", value: "Custom Size" },
    ],
  },
];

function useCountUp(target: number, duration = 1200) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const steps = Math.max(1, Math.floor(duration / 28));
    const increment = target / steps;
    let current = 0;
    let step = 0;

    const timer = setInterval(() => {
      step += 1;
      current = Math.min(target, Math.round(increment * step));
      setValue(current);
      if (step >= steps) {
        setValue(target);
        clearInterval(timer);
      }
    }, 28);

    return () => clearInterval(timer);
  }, [target, duration]);

  return value;
}

function ProductImage({
  src,
  fallback,
  alt,
  className = "",
}: {
  src: string;
  fallback: string;
  alt: string;
  className?: string;
}) {
  const [current, setCurrent] = useState(src);
  const [failed, setFailed] = useState(false);

  const onError = () => {
    if (current !== fallback) {
      setCurrent(fallback);
    } else {
      setFailed(true);
    }
  };

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-[#efefef] text-[#555555] text-xs text-center px-3 font-medium ${className}`}
      >
        {alt}
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={current}
      alt={alt}
      onError={onError}
      className={`catalog-product-img ${className}`}
    />
  );
}

function matchesFilter(categories: FilterKey[], active: FilterKey) {
  return active === "All" || categories.includes(active);
}

export default function ProductCatalog() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("All");
  const productsCount = useCountUp(48);
  const countriesCount = useCountUp(32);
  const yearsCount = useCountUp(26);

  const counterValues = [productsCount, countriesCount, yearsCount];

  const visibleFeatured = featuredProducts.filter((p) =>
    matchesFilter(p.categories, activeFilter),
  );
  const visibleMini = miniProducts.filter((p) => matchesFilter(p.categories, activeFilter));

  return (
    <section id="products" className="catalog-root w-full">
      {/* Masthead */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 pt-10 pb-8 border-b-[3px] border-[#111111]">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <div>
            <p className="text-[#c8102e] text-[11px] font-semibold tracking-[0.2em] uppercase mb-2">
              COMPTECH — PRODUCT RANGE
            </p>
            <h2 className="font-condensed font-extrabold uppercase text-[#111111] text-4xl sm:text-5xl lg:text-6xl leading-[0.95] tracking-tight">
              COMPRESSED
              <br />
              AIR SOLUTIONS
            </h2>
          </div>
          <div className="flex items-center gap-0">
            {mastheadStats.map((stat, i) => (
              <div key={stat.label} className="flex items-center">
                {i > 0 && <div className="w-px h-12 bg-[#e0e0e0] mx-6 sm:mx-8 shrink-0" />}
                <div className="text-center min-w-[64px]">
                  <p className="font-condensed font-black text-4xl sm:text-5xl text-[#111111] leading-none tabular-nums">
                    {counterValues[i]}
                    {stat.suffix}
                  </p>
                  <p className="text-[10px] tracking-[0.15em] text-[#999999] uppercase mt-1 font-medium">
                    {stat.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 py-10 space-y-10">
        {/* Featured strip */}
        {visibleFeatured.length > 0 && (
          <div
            className={`grid gap-5 ${
              visibleFeatured.length === 2
                ? "grid-cols-1 lg:grid-cols-[1.15fr_1fr]"
                : "grid-cols-1"
            }`}
          >
            {visibleFeatured.map((product) => (
              <article
                key={product.id}
                className="catalog-featured relative grid grid-cols-1 md:grid-cols-2 min-h-[280px] overflow-hidden"
              >
                <div className="flex items-center justify-center p-6 md:p-8 min-h-[200px]">
                  <ProductImage
                    src={product.image}
                    fallback={product.fallback}
                    alt={product.name}
                    className="max-h-[220px] w-full"
                  />
                </div>
                <div className="relative flex flex-col justify-center p-6 md:p-8 border-t md:border-t-0 md:border-l border-[#e0e0e0] md:pl-5">
                  <span className="inline-block self-start text-[10px] font-semibold tracking-wide uppercase text-[#c8102e] bg-white border border-[#e0e0e0] px-2.5 py-1 rounded-full mb-3">
                    {product.tag}
                  </span>
                  <h3 className="font-condensed font-extrabold uppercase text-lg sm:text-xl text-[#111111] leading-tight line-clamp-3 mb-3">
                    {product.name}
                  </h3>
                  <div className="catalog-red-bar mb-4" />
                  <div className="space-y-1 text-[12px] text-[#555555] mb-2">
                    {product.specs.map((s) => (
                      <p key={s.key}>
                        <span className="font-semibold text-[#111111]">{s.key}:</span> {s.value}
                      </p>
                    ))}
                    {product.industries && (
                      <p>
                        <span className="font-semibold text-[#111111]">Industries:</span>{" "}
                        {product.industries}
                      </p>
                    )}
                  </div>
                  <Link
                    href="/contact"
                    className="catalog-learn-more text-[#c8102e] text-[11px] font-semibold tracking-[0.16em] uppercase mt-2 w-fit no-underline"
                  >
                    LEARN MORE <span aria-hidden>→</span>
                  </Link>
                  <span
                    className="absolute bottom-2 right-4 font-condensed font-black text-[72px] leading-none text-[#ececec] pointer-events-none select-none"
                    aria-hidden
                  >
                    {product.number}
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Filter bar */}
        <div className="bg-black flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 px-5 py-4">
          <p className="font-condensed font-bold text-white text-lg uppercase tracking-wide">
            Explore Full Range
          </p>
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-1.5 text-sm font-medium text-white border border-white/40 rounded-full transition-colors duration-200 cursor-pointer ${
                  activeFilter === filter ? "bg-white/20" : "bg-transparent hover:bg-white/20"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Lower grid */}
        {visibleMini.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {visibleMini.map((product) => (
              <article key={product.id} className="catalog-mini flex flex-col">
                <div className="catalog-mini-img-wrap h-[140px] bg-[#efefef] flex items-center justify-center p-4 overflow-hidden">
                  <ProductImage
                    src={product.image}
                    fallback={product.fallback}
                    alt={product.name}
                    className="max-h-[120px] w-full"
                  />
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <span className="text-[10px] font-semibold tracking-wide uppercase text-[#c8102e] mb-2">
                    {product.tag}
                  </span>
                  <h3 className="font-condensed font-extrabold uppercase text-base text-[#111111] leading-snug mb-2">
                    {product.name}
                  </h3>
                  <div className="catalog-red-bar mb-4" />
                  <table className="w-full text-[12px] mb-4 flex-1">
                    <tbody>
                      {product.specs.map((s) => (
                        <tr key={s.key} className="border-b border-[#eeeeee]">
                          <td className="py-2 text-[#999999] font-medium w-[40%]">{s.key}</td>
                          <td className="py-2 text-[#555555] text-right">{s.value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <Link
                    href="/contact"
                    className="catalog-learn-more text-[#c8102e] text-[11px] font-semibold tracking-[0.16em] uppercase w-fit no-underline"
                  >
                    LEARN MORE <span aria-hidden>→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}

        {visibleFeatured.length === 0 && visibleMini.length === 0 && (
          <p className="text-center text-[#999999] py-16 text-sm">
            No products in this category. Try another filter.
          </p>
        )}
      </div>

      {/* Footer rule */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 pb-12">
        <div className="flex items-center gap-4">
          <span className="font-condensed font-extrabold text-[#111111] text-sm uppercase shrink-0">
            Comptech
          </span>
          <div className="flex-1 h-px bg-[#eeeeee]" />
          <span className="text-[11px] text-[#999999] shrink-0">
            Shaping a Better Future · Est. 1998
          </span>
        </div>
      </div>
    </section>
  );
}


