"use client";

import React, { useState, useEffect } from "react";

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // slider ar data
  const slides = [
    {
      title: "Next-Gen Tech Gadgets",
      subtitle: "Up to 40% Off on Premium Wireless Audio",
      bgGradient: "from-slate-900 via-indigo-950 to-slate-900",
      tag: "Limited Offer",
    },
    {
      title: "Smart Living, Redefined",
      subtitle: "Explore the Best Wearables & Smart Home Ecosystems",
      bgGradient: "from-slate-900 via-purple-950 to-slate-900",
      tag: "New Arrivals",
    },
    {
      title: "Level Up Your Setup",
      subtitle: "Exclusive Deals on Mechanical Keyboards & Pro Mice",
      bgGradient: "from-slate-900 via-blue-950 to-slate-900",
      tag: "Gamers Choice",
    },
  ];

  // slide auto-play
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const scrollToNextSection = () => {
    const nextSection = document.getElementById("next-section");
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative w-full h-[65vh] min-h-112.5 max-h-162.5 overflow-hidden bg-slate-950 text-white flex items-center justify-center">
      {/* Background */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 bg-linear-to-br ${slide.bgGradient} transition-opacity duration-1000 ease-in-out flex items-center justify-center px-4 ${
            index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          {/* Content Area with simple animation */}
          <div className="max-w-4xl text-center space-y-4 md:space-y-6 transform transition-all duration-700">
            <span className="inline-block px-3 py-1 text-xs font-semibold tracking-wider text-blue-400 uppercase bg-blue-500/10 border border-blue-500/20 rounded-full animate-pulse">
              {slide.tag}
            </span>

            <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold tracking-tight bg-linear-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
              {slide.title}
            </h1>

            <p className="text-sm md:text-lg text-slate-400 max-w-2xl mx-auto">
              {slide.subtitle}
            </p>

            {/*Button */}
            <div className="pt-2">
              <button className="px-6 py-3 text-sm md:text-base font-medium bg-blue-600 hover:bg-blue-500 active:scale-95 rounded-xl transition-all shadow-lg shadow-blue-600/30 hover:shadow-blue-600/50">
                View Collection
              </button>
            </div>
          </div>
        </div>
      ))}

      {/* Slider Indicators korar jonno Dots */}
      <div className="absolute bottom-12 z-20 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === currentSlide ? "w-8 bg-blue-500" : "w-2 bg-slate-600"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Clear Visual Flow to Next Section (Animated Down Arrow) */}
      <div className="absolute bottom-3 z-20 w-full flex justify-center">
        <button
          onClick={scrollToNextSection}
          className="flex flex-col items-center gap-1 text-xs text-slate-500 hover:text-blue-400 transition-colors cursor-pointer"
        >
          <span className="hidden sm:inline tracking-widest uppercase text-[10px]">
            Scroll Down
          </span>
          <svg
            className="w-5 h-5 animate-bounce"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </button>
      </div>
    </section>
  );
}
