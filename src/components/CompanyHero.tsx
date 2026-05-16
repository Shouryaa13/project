"use client";

import { images } from "@/data/content";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

const CDN = "https://comptechcompressor.com/wp-content/uploads";

const products = [
  {
    name: "Reciprocating Compressor",
    image: "https://www.comptechequipments.com/images/reciprocating-compressor.jpg",
    fallback: `${CDN}/2026/03/Comptech-piston-air-home-2026.png`,
    tagline: "High-pressure piston driven compression for heavy industrial use",
    specs: ["Up to 350 bar", "Oil-lubricated", "Single & multi-stage"],
  },
  {
    name: "Screw Compressor",
    image: "https://www.comptechequipments.com/images/screw-compressor.jpg",
    fallback: images.aboutBanner,
    tagline: "Continuous duty, energy-efficient rotary screw technology",
    specs: ["7–13 bar", "Variable speed", "Low noise"],
  },
  {
    name: "Portable Compressor",
    image: "https://www.comptechequipments.com/images/portable-compressor.jpg",
    fallback: `${CDN}/2020/08/VNVNV.png`,
    tagline: "Compact and mobile — compressed air wherever you need it",
    specs: ["Diesel/Electric", "Lightweight", "Site-ready"],
  },
];

const stats = [
  { value: "250+", label: "PRODUCTS" },
  { value: "58+", label: "YEARS" },
  { value: "40K", label: "SQ.M PLANT" },
];

export default function CompanyHero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [opacity, setOpacity] = useState(1);
  const [imgSrc, setImgSrc] = useState(products[0].image);
  const [showPlaceholder, setShowPlaceholder] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const product = products[activeIndex];

  const advance = useCallback(() => {
    setOpacity(0);
    setTimeout(() => {
      setActiveIndex((prev) => {
        const next = (prev + 1) % products.length;
        setImgSrc(products[next].image);
        setShowPlaceholder(false);
        return next;
      });
      setOpacity(1);
    }, 300);
  }, []);

  const goTo = useCallback((index: number) => {
    setOpacity(0);
    setTimeout(() => {
      setActiveIndex(index);
      setImgSrc(products[index].image);
      setShowPlaceholder(false);
      setOpacity(1);
    }, 300);
  }, []);

  const startInterval = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(advance, 3000);
  }, [advance]);

  useEffect(() => {
    startInterval();
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [startInterval]);

  const handleDotClick = (index: number) => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    goTo(index);
    startInterval();
  };

  const handleImageError = () => {
    const fallback = products[activeIndex].fallback;
    if (imgSrc !== fallback) {
      setImgSrc(fallback);
    } else {
      setShowPlaceholder(true);
    }
  };

  return (
    <section
      id="about"
      className="min-h-screen grid grid-cols-1 md:grid-cols-2 font-[family-name:var(--font-inter)]"
    >
      <div className="bg-[#042C53] flex flex-col justify-between px-8 py-12 md:px-[50px] md:py-[60px] min-h-[50vh] md:min-h-screen">
        <div>
          <p className="text-[11px] uppercase tracking-[4px] text-[#85B7EB] mb-6">
            EST. 1966
          </p>
          <h2 className="text-[28px] md:text-[38px] font-semibold text-[#E6F1FB] leading-[1.25] mb-5">
            Compressed Air for Everyone, Everywhere.
          </h2>
          <p className="text-sm text-[#85B7EB] leading-[1.7] max-w-md mb-8">
            ISO 9001:2008 certified. 250+ products. Trusted across industries for 58+ years.
          </p>
          <Link
            href="/products"
            className="inline-block bg-[#185FA5] text-[#E6F1FB] px-6 py-3 rounded-lg text-sm cursor-pointer transition-colors duration-300 hover:bg-[#0C447C] no-underline"
          >
            Explore Products →
          </Link>
        </div>

        <div className="flex items-stretch mt-12 md:mt-0">
          {stats.map((stat, i) => (
            <div key={stat.label} className="flex items-center flex-1 min-w-0">
              {i > 0 && (
                <div className="w-px self-center h-10 bg-[#185FA5] shrink-0" aria-hidden />
              )}
              <div className={`flex flex-col ${i > 0 ? "pl-6 md:pl-8" : ""} flex-1`}>
                <span className="text-[22px] text-[#E6F1FB] font-semibold leading-none">
                  {stat.value}
                </span>
                <span className="text-[10px] tracking-[1.5px] text-[#85B7EB] uppercase mt-1">
                  {stat.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-[#F0F4F8] flex flex-col items-center justify-center px-6 py-12 md:py-0 min-h-[50vh] md:min-h-screen">
        <div
          className="bg-white rounded-2xl p-8 max-w-[380px] w-full border border-[#E2E8F0] shadow-sm transition-opacity duration-300 ease-in-out"
          style={{ opacity }}
        >
          <div className="relative h-[180px] w-full">
            {showPlaceholder ? (
              <div className="h-[180px] w-full bg-[#E6F1FB] rounded-lg flex items-center justify-center">
                <span className="text-[#185FA5] text-sm font-semibold text-center px-4">
                  {product.name}
                </span>
              </div>
            ) : (
              <Image
                key={`${activeIndex}-${imgSrc}`}
                src={imgSrc}
                alt={product.name}
                fill
                className="object-contain"
                sizes="380px"
                onError={handleImageError}
                unoptimized
              />
            )}
          </div>

          <h3 className="text-[17px] font-semibold text-[#042C53] mt-4 text-center">
            {product.name}
          </h3>
          <p className="text-[13px] text-[#64748B] text-center leading-[1.6] mt-1">
            {product.tagline}
          </p>

          <div className="flex flex-wrap justify-center gap-2 mt-3">
            {product.specs.map((spec) => (
              <span
                key={spec}
                className="bg-[#E6F1FB] text-[#0C447C] text-[11px] px-3 py-1 rounded-full"
              >
                {spec}
              </span>
            ))}
          </div>

          <div className="flex justify-center items-center gap-2 mt-6">
            {products.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => handleDotClick(i)}
                aria-label={`Show ${products[i].name}`}
                className="h-2 rounded transition-all duration-300 ease-in-out border-none cursor-pointer p-0"
                style={{
                  width: i === activeIndex ? 20 : 8,
                  backgroundColor: i === activeIndex ? "#185FA5" : "#CBD5E1",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

