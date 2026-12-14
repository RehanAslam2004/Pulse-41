"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useCallback, useRef } from "react";
import type { ReactNode } from "react";
import Link from "next/link";

export type ShowcaseItem = {
  quote: string;
  name: string;
  designation: string;
  src?: string;
  preview?: ReactNode;
  link?: string;
};

export type ProjectShowcaseProps = {
  testimonials: ShowcaseItem[];
  autoplay?: boolean;
  desktopVersionBottomThreshold?: number;
  imageAspectRatio?: number;
  isRTL?: boolean;
  onItemClick?: (link: string) => void;
  buttonInscriptions?: {
    previousButton: string;
    nextButton: string;
    openWebAppButton: string;
  };
};

const TILT_ANGLES = [-5, 4, -3.5, 5, -4, 3.5];

export const ProjectShowcase = ({
  testimonials,
  autoplay = false,
  desktopVersionBottomThreshold = 900,
  imageAspectRatio = 1.42,
  isRTL = false,
  onItemClick,
  buttonInscriptions = {
    previousButton: "Previous",
    nextButton: "Next",
    openWebAppButton: "View Project",
  },
}: ProjectShowcaseProps) => {
  const [active, setActive] = useState(0);
  const [isMobileView, setIsMobileView] = useState(false);
  const [componentWidth, setComponentWidth] = useState(1200);
  const componentRef = useRef<HTMLDivElement>(null);

  const count = testimonials.length;
  const safeActive = count > 0 ? active % count : 0;

  const handleNext = useCallback(() => {
    if (!count) return;
    setActive((prev) => (prev + 1) % count);
  }, [count]);

  const handlePrev = useCallback(() => {
    if (!count) return;
    setActive((prev) => (prev - 1 + count) % count);
  }, [count]);

  const isActive = (index: number) => index === safeActive;

  useEffect(() => {
    if (autoplay && count > 1) {
      const interval = setInterval(handleNext, 6000);
      return () => clearInterval(interval);
    }
  }, [autoplay, count, handleNext]);

  const handleResize = useCallback(() => {
    if (componentRef.current) {
      const w = componentRef.current.offsetWidth;
      setComponentWidth(w);
      setIsMobileView(w < desktopVersionBottomThreshold);
    }
  }, [desktopVersionBottomThreshold]);

  useEffect(() => {
    const el = componentRef.current;
    if (!el) return;
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(el);
    handleResize();
    return () => resizeObserver.disconnect();
  }, [handleResize]);

  const tiltFor = (index: number) => TILT_ANGLES[index % TILT_ANGLES.length];

  const calculateGap = (width: number) => {
    if (width < desktopVersionBottomThreshold) return 36;
    const minWidth = 960;
    const maxWidth = 1400;
    const minGap = 56;
    const maxGap = 88;
    if (width <= minWidth) return minGap;
    if (width >= maxWidth) return maxGap;
    return minGap + (maxGap - minGap) * ((width - minWidth) / (maxWidth - minWidth));
  };

  if (!count) return null;

  const currentItem = testimonials[safeActive];

  return (
    <div
      ref={componentRef}
      className="w-full mx-auto antialiased font-sans"
      style={{ direction: isRTL ? "rtl" : "ltr" }}
    >
      <div
        className="relative items-center"
        style={{
          display: "grid",
          gridTemplateColumns: isMobileView ? "1fr" : "1.08fr 1fr",
          gap: `${calculateGap(componentWidth)}px`,
        }}
      >
        {/* Left Column: Stacked Card Frames */}
        <div className="w-full px-1 sm:px-3">
          <div
            className="relative"
            style={{ paddingTop: `${(1 / imageAspectRatio) * 100}%` }}
          >
            <AnimatePresence initial={false}>
              {testimonials.map((item, index) => (
                <motion.div
                  key={`${item.name}-${index}`}
                  initial={{
                    opacity: 0,
                    scale: 0.92,
                    z: -100,
                    rotate: tiltFor(index),
                  }}
                  animate={{
                    opacity: isActive(index) ? 1 : 0.58,
                    scale: isActive(index) ? 1 : 0.94,
                    z: isActive(index) ? 0 : -100,
                    rotate: isActive(index) ? 0 : tiltFor(index),
                    zIndex: isActive(index) ? 40 : count + 2 - index,
                    y: isActive(index) ? [0, -20, 0] : 0,
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0.9,
                    z: 100,
                    rotate: tiltFor(index),
                  }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => {
                    if (!isActive(index)) setActive(index);
                  }}
                  className="absolute inset-0 origin-bottom cursor-pointer"
                >
                  <FrameContainer
                    src={item.src}
                    preview={item.preview}
                    alt={item.name}
                    active={isActive(index)}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Minimal Slide Dots */}
          <div className="flex items-center justify-center gap-2 mt-7">
            {testimonials.map((item, idx) => (
              <button
                key={item.name}
                type="button"
                aria-label={`Select project ${idx + 1}: ${item.name}`}
                onClick={() => setActive(idx)}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  idx === safeActive
                    ? "w-6 bg-[#3B82F6]"
                    : "w-1.5 bg-[#CBD5E1] hover:bg-[#93C5FD]"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Right Column: Minimal Editorial Copy & Clean Controls */}
        <div className="flex flex-col justify-between min-h-[260px] sm:min-h-[300px] py-2 w-full max-w-lg">
          <motion.div
            key={safeActive}
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -12, opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
          >
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#1E293B] leading-snug m-0">
              {currentItem.name}
            </h3>

            <p className="text-sm text-[#3B82F6] font-medium mt-1 mb-5">
              {currentItem.designation}
            </p>

            <motion.p className="text-[15px] text-slate-700 leading-relaxed m-0">
              {currentItem.quote.split(" ").map((word, index) => (
                <motion.span
                  key={`${safeActive}-${index}`}
                  initial={{ filter: "blur(6px)", opacity: 0, y: 3 }}
                  animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.18,
                    ease: "easeOut",
                    delay: 0.012 * index,
                  }}
                  className="inline-block"
                >
                  {word}&nbsp;
                </motion.span>
              ))}
            </motion.p>
          </motion.div>

          {/* Clean Clean-Intelligence Controls Row */}
          <div className="flex items-center gap-6 pt-8 mt-6 border-t border-[#CBD5E1]/70">
            <button
              type="button"
              onClick={handlePrev}
              className="text-sm font-semibold text-[#1E293B] hover:text-[#3B82F6] transition-colors cursor-pointer bg-transparent border-0 p-0"
            >
              {buttonInscriptions.previousButton}
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="text-sm font-semibold text-[#1E293B] hover:text-[#3B82F6] transition-colors cursor-pointer bg-transparent border-0 p-0"
            >
              {buttonInscriptions.nextButton}
            </button>

            {currentItem.link && (
              <Link
                href={currentItem.link}
                onClick={() => onItemClick && currentItem.link && onItemClick(currentItem.link)}
                className="ml-auto text-sm font-semibold text-[#3B82F6] hover:text-[#1E293B] transition-colors no-underline"
              >
                {buttonInscriptions.openWebAppButton}
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

type FrameContainerProps = {
  src?: string;
  preview?: ReactNode;
  alt: string;
  active: boolean;
};

const FrameContainer = ({ src, preview, alt, active }: FrameContainerProps) => {
  return (
    <div
      className={`relative h-full w-full rounded-[20px] overflow-hidden border transition-shadow duration-300 bg-white ${
        active
          ? "border-[#93C5FD] shadow-2xl shadow-[#1E293B]/12"
          : "border-[#CBD5E1] shadow-lg shadow-[#1E293B]/6"
      }`}
    >
      {preview ? (
        preview
      ) : src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          draggable={false}
          className="h-full w-full object-cover object-center select-none"
        />
      ) : null}
    </div>
  );
};

export default ProjectShowcase;
