"use client";

import { heroSlides } from "@/data/content";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const slide = heroSlides[current];

  return (
    <section id="home" className="relative h-[85vh] min-h-[600px] overflow-hidden">
      {heroSlides.map((s, i) => (
        <div
          key={s.highlight}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            i === current ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={s.image}
            alt={s.highlight}
            fill
            className="object-cover"
            priority={i === 0}
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0d3b66]/95 via-[#0d3b66]/80 to-[#0d3b66]/40" />
        </div>
      ))}

      <div className="relative z-10 h-full max-w-screen-xl mx-auto px-4 flex flex-col justify-center">
        <p className="text-blue-300 text-sm font-semibold tracking-widest mb-2">
          {String(current + 1).padStart(2, "0")}
        </p>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-4">
          {slide.title}
          <br />
          <span className="text-[#dd3333]">{slide.highlight}</span>
        </h1>
        <p className="text-white/90 text-lg md:text-xl max-w-xl mb-8 leading-relaxed">
          {slide.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-8">
          {slide.tags.map((tag, i) => (
            <span
              key={tag}
              className={`text-xs font-semibold px-3 py-1.5 rounded ${
                i === 0
                  ? "bg-[#dd3333] text-white"
                  : "bg-white/10 text-white/80 border border-white/20"
              }`}
            >
              {String(i + 1).padStart(2, "0")} {tag}
            </span>
          ))}
        </div>

        <div className="flex gap-2">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setCurrent(i)}
              className={`h-1 rounded-full transition-all ${
                i === current ? "w-10 bg-[#dd3333]" : "w-6 bg-white/40 hover:bg-white/60"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={() => setCurrent((p) => (p - 1 + heroSlides.length) % heroSlides.length)}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center backdrop-blur-sm border border-white/20 text-2xl"
        aria-label="Previous slide"
      >
        ‹
      </button>
      <button
        type="button"
        onClick={() => setCurrent((p) => (p + 1) % heroSlides.length)}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center backdrop-blur-sm border border-white/20 text-2xl"
        aria-label="Next slide"
      >
        ›
      </button>
    </section>
  );
}
