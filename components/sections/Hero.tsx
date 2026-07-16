"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { useCountUp } from "@/hooks/useCountUp";

const heroImages = [
  {
    url: "/images/hero/anuradhapura.png",
    title: "අනුරාධපුර පුදබිම",
  },
  {
    url: "/images/hero/adams-peak.png",
    title: "ශ්‍රී පාදස්ථාන කඳු මුදුන",
  },
  {
    url: "/images/hero/sigiriya.png",
    title: "ඓතිහාසික සීගිරිය",
  },
  {
    url: "/images/hero/kandy-temple.png",
    title: "සෙංකඩගල දළදා මාළිගාව",
  },
  {
    url: "/images/hero/ella-train.png",
    title: "කඳුකර දුම්රිය මඟ සහ සොබාදහම",
  },
];

interface StatCounterProps {
  end: number;
  label: string;
  suffix?: string;
}

const StatCounter: React.FC<StatCounterProps> = ({ end, label, suffix = "" }) => {
  const [startCount, setStartCount] = useState(false);
  const count = useCountUp(end, 2000, startCount);

  return (
    <motion.div
      onViewportEnter={() => setTimeout(() => setStartCount(true), 0)}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center justify-center bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 md:p-6 text-center text-white"
    >
      <span className="text-3xl md:text-5xl font-black text-secondary tracking-tight mb-2">
        {count}
        {suffix}
      </span>
      <span className="text-sm md:text-base font-semibold text-white/90">
        {label}
      </span>
    </motion.div>
  );
};

export const Hero: React.FC = () => {
  const [currentIdx, setCurrentIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % heroImages.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setCurrentIdx((prev) => (prev - 1 + heroImages.length) % heroImages.length);
  };

  const handleNext = () => {
    setCurrentIdx((prev) => (prev + 1) % heroImages.length);
  };

  return (
    <section id="home" className="relative w-full h-screen overflow-hidden flex items-center justify-center">
      {/* Slider Images */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={currentIdx}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <Image
              src={heroImages[currentIdx].url}
              alt={heroImages[currentIdx].title}
              fill
              priority={currentIdx === 0}
              className="object-cover"
              sizes="100vw"
            />
            {/* Background Overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-black/40 to-black/25"></div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Manual Slider Controls */}
      <button
        onClick={handlePrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 text-white/60 hover:text-secondary p-2 bg-black/20 hover:bg-black/40 rounded-full transition-colors hidden md:block cursor-pointer"
        aria-label="පෙර රූපය"
      >
        <ChevronLeft className="w-8 h-8" />
      </button>
      <button
        onClick={handleNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 text-white/60 hover:text-secondary p-2 bg-black/20 hover:bg-black/40 rounded-full transition-colors hidden md:block cursor-pointer"
        aria-label="මීළඟ රූපය"
      >
        <ChevronRight className="w-8 h-8" />
      </button>

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center justify-center h-full pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-4xl"
        >
          {/* Tagline */}
          <span className="inline-block text-xs md:text-sm font-bold text-secondary uppercase tracking-widest bg-secondary/15 backdrop-blur-md px-4 py-1.5 rounded-full border border-secondary/35 mb-6">
            ශ්‍රී ලංකාවේ ප්‍රමුඛතම සංචාරක සේවාව
          </span>

          {/* Heading */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-white leading-[1.25] sm:leading-[1.15] md:leading-[1.15] tracking-tight text-shadow">
            ඔබේ සිහින සංචාරය <br />
            <span className="text-secondary text-gold-glow">අදම ආරම්භ කරන්න</span>
          </h1>

          {/* Subheading */}
          <p className="mt-6 text-base sm:text-xl md:text-2xl text-gray-200/90 leading-relaxed max-w-2xl mx-auto">
            ශ්‍රී ලංකාවේ විශ්වාසනීය සංචාරක සේවාව සමඟ ආරක්ෂිත සහ මතකයෙන් නොමැකෙන සංචාරයක්.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a href="#contact" className="w-full sm:w-auto">
              <Button
                variant="primary"
                size="lg"
                className="w-full sm:w-auto font-bold border border-primary hover:border-secondary transition-all"
              >
                දැන් වෙන්කරවා ගන්න
                <ArrowRight className="w-5 h-5 ml-2 inline animate-pulse" />
              </Button>
            </a>
            <a href="#packages" className="w-full sm:w-auto">
              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto font-bold border-2"
              >
                පැකේජ බලන්න
              </Button>
            </a>
          </div>
        </motion.div>

        {/* Statistics Grid */}
        <div className="absolute bottom-10 left-0 w-full px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto grid grid-cols-3 gap-3 md:gap-6">
            <StatCounter end={1000} label="සතුටු පාරිභෝගිකයන්" suffix="+" />
            <StatCounter end={250} label="සාර්ථක සංචාර" suffix="+" />
            <StatCounter end={100} label="විශ්වාසනීය සේවාව" suffix="%" />
          </div>
        </div>
      </div>

      {/* Indicator dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {heroImages.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIdx(idx)}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
              currentIdx === idx ? "bg-secondary w-6" : "bg-white/40 hover:bg-white/60"
            }`}
            aria-label={`ස්ලයිඩ් ${idx + 1}`}
          ></button>
        ))}
      </div>
    </section>
  );
};
export default Hero;
