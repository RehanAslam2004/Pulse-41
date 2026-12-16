"use client";

import type React from "react";
import { useState, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

export interface EditorialSlide {
  category: string;
  statement: string;
  title: string;
  subtitle: string;
}

interface AboutEditorialShowcaseProps {
  slides: EditorialSlide[];
  railLabel?: string;
  tickerItems?: string[];
}

export function AboutEditorialShowcase({
  slides,
  railLabel = "About Pulse41",
  tickerItems = [
    "Software Development",
    "AI & Automation",
    "Digital Marketing",
    "Call Center Operations",
    "Business Development",
    "International Trade",
  ],
}: AboutEditorialShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 200 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  const numberX = useTransform(x, [-200, 200], [-18, 18]);
  const numberY = useTransform(y, [-200, 200], [-10, 10]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (rect) {
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      mouseX.set(e.clientX - centerX);
      mouseY.set(e.clientY - centerY);
    }
  };

  const count = slides.length;
  const safeIndex = count > 0 ? activeIndex % count : 0;

  const goNext = () => setActiveIndex((prev) => (prev + 1) % count);
  const goPrev = () => setActiveIndex((prev) => (prev - 1 + count) % count);

  useEffect(() => {
    if (paused || count <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, 5000);
    return () => clearInterval(timer);
  }, [paused, count]);

  if (!count) return null;
  const current = slides[safeIndex];

  return (
    <section
      aria-label="About Pulse41, Vision, Mission, and Core Strengths"
      className="relative flex items-center justify-center py-24 sm:py-32 lg:py-36 bg-white border-b border-[#CBD5E1] overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        ref={containerRef}
        className="relative w-full max-w-6xl mx-auto px-4 sm:px-8"
        onMouseMove={handleMouseMove}
      >
        {/* Oversized index number bleeding off left edge */}
        <motion.div
          aria-hidden="true"
          className="hidden md:block absolute -left-6 top-1/2 -translate-y-1/2 text-[18rem] lg:text-[24rem] font-bold text-[#1E293B]/[0.04] select-none pointer-events-none leading-none tracking-tighter"
          style={{ x: numberX, y: numberY }}
        >
          <AnimatePresence mode="wait">
            <motion.span
              key={safeIndex}
              initial={{ opacity: 0, scale: 0.85, filter: "blur(8px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 1.08, filter: "blur(8px)" }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="block"
            >
              {String(safeIndex + 1).padStart(2, "0")}
            </motion.span>
          </AnimatePresence>
        </motion.div>

        {/* Main asymmetric layout */}
        <div className="relative flex flex-col md:flex-row">
          {/* Left vertical rail */}
          <div className="hidden md:flex flex-col items-center justify-center pr-12 lg:pr-16 border-r border-[#CBD5E1]">
            <span
              className="text-xs font-mono text-slate-500 tracking-[0.2em] uppercase"
              style={{ writingMode: "vertical-rl", textOrientation: "mixed" }}
            >
              {railLabel}
            </span>

            <div className="relative h-32 w-px bg-[#CBD5E1] mt-8">
              <motion.div
                className="absolute top-0 left-0 w-full bg-[#3B82F6] origin-top"
                animate={{
                  height: `${((safeIndex + 1) / count) * 100}%`,
                }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </div>

          {/* Center editorial content */}
          <div className="flex-1 md:pl-12 lg:pl-16 py-4 sm:py-8">
            {/* Animated plain-text section label (no pill badge) + 5s progress bar */}
            <div className="mb-7">
              <div className="flex items-center justify-between gap-4 mb-3">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={safeIndex}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="font-mono text-xs font-bold tracking-[0.2em] uppercase text-[#3B82F6]"
                  >
                    {current.category}
                  </motion.div>
                </AnimatePresence>
                <span className="font-mono text-xs text-slate-400">
                  {String(safeIndex + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
                </span>
              </div>
              <div className="h-[2px] w-full bg-[#CBD5E1]/50 overflow-hidden rounded-full">
                <motion.div
                  key={`${safeIndex}-${paused ? "paused" : "run"}`}
                  className="h-full bg-[#3B82F6] origin-left"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: paused ? 0 : 1 }}
                  transition={paused ? { duration: 0.2 } : { duration: 5, ease: "linear" }}
                />
              </div>
            </div>

            {/* Statement with crisp word reveal */}
            <div className="relative mb-10 sm:mb-12 min-h-[150px] sm:min-h-[170px]">
              <AnimatePresence mode="wait">
                <motion.blockquote
                  key={safeIndex}
                  className="text-2xl sm:text-3xl lg:text-[40px] font-light text-[#1E293B] leading-[1.24] tracking-tight m-0"
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                >
                  {current.statement.split(" ").map((word, i) => (
                    <motion.span
                      key={`${safeIndex}-${i}`}
                      className="inline-block mr-[0.28em]"
                      variants={{
                        hidden: { opacity: 0, y: 14 },
                        visible: {
                          opacity: 1,
                          y: 0,
                          transition: {
                            duration: 0.38,
                            delay: Math.min(i * 0.028, 0.55),
                            ease: [0.22, 1, 0.36, 1],
                          },
                        },
                        exit: {
                          opacity: 0,
                          y: -8,
                          transition: { duration: 0.16 },
                        },
                      }}
                    >
                      {word}
                    </motion.span>
                  ))}
                </motion.blockquote>
              </AnimatePresence>
            </div>

            {/* Footer row: Title / Subtitle + Prev / Next */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={safeIndex}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.35, delay: 0.1 }}
                  className="flex items-center gap-4"
                >
                  <motion.div
                    className="w-8 h-0.5 bg-[#3B82F6] shrink-0"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.5, delay: 0.15 }}
                    style={{ originX: 0 }}
                  />
                  <div>
                    <p className="text-base font-bold text-[#1E293B] m-0">
                      {current.title}
                    </p>
                    <p className="text-sm text-slate-500 m-0 mt-0.5">
                      {current.subtitle}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Circular Prev / Next Controls */}
              <div className="flex items-center gap-3">
                <motion.button
                  type="button"
                  aria-label="Previous item"
                  onClick={goPrev}
                  whileTap={{ scale: 0.94 }}
                  className="w-11 h-11 rounded-full border border-[#CBD5E1] bg-white hover:border-[#3B82F6] hover:text-[#3B82F6] text-[#1E293B] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M10 12L6 8L10 4"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </motion.button>

                <motion.button
                  type="button"
                  aria-label="Next item"
                  onClick={goNext}
                  whileTap={{ scale: 0.94 }}
                  className="w-11 h-11 rounded-full border border-[#CBD5E1] bg-white hover:border-[#3B82F6] hover:text-[#3B82F6] text-[#1E293B] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M6 4L10 8L6 12"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </motion.button>
              </div>
            </div>

            {/* Direct topic selector dots/tabs for quick navigation */}
            <div className="flex flex-wrap items-center gap-2 mt-8 pt-6 border-t border-[#CBD5E1]/60">
              {slides.map((slide, idx) => (
                <button
                  key={slide.title}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`text-xs font-medium px-2.5 py-1 rounded-md transition-colors cursor-pointer border-0 ${
                    idx === safeIndex
                      ? "bg-[#1E293B] text-white"
                      : "bg-transparent text-slate-500 hover:text-[#1E293B] hover:bg-[#F8FAFC]"
                  }`}
                >
                  {slide.category}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Subtle repeating bottom ticker */}
        <div
          aria-hidden="true"
          className="mt-12 overflow-hidden opacity-[0.06] pointer-events-none select-none"
        >
          <motion.div
            className="flex whitespace-nowrap text-5xl sm:text-6xl font-bold tracking-tight text-[#1E293B]"
            animate={{ x: [0, -1000] }}
            transition={{ duration: 24, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
          >
            {[...Array(6)].map((_, i) => (
              <span key={i} className="mx-6">
                {tickerItems.join("  •  ")}  •
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default AboutEditorialShowcase;
