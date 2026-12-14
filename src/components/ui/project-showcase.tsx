"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useCallback, useRef } from "react";
import type { ReactNode } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { HalomotButton } from "@/components/ui/project-showcase-utils/halomot-button";

export type ShowcaseItem = {
  quote: string;
  name: string;
  designation: string;
  badge?: string;
  tags?: string[];
  src?: string;
  preview?: ReactNode;
  link?: string;
};

export type ProjectShowcaseProps = {
  testimonials: ShowcaseItem[];
  autoplay?: boolean;
  colors?: { name?: string; position?: string; testimony?: string };
  fontSizes?: { name?: string; position?: string; testimony?: string };
  spacing?: {
    top?: string;
    bottom?: string;
    lineHeight?: string;
    nameTop?: string;
    nameBottom?: string;
    positionTop?: string;
    positionBottom?: string;
    testimonyTop?: string;
    testimonyBottom?: string;
  };
  desktopVersionBottomThreshold?: number;
  mobile?: {
    fontSizes?: { name?: string; position?: string; testimony?: string };
    spacing?: {
      top?: string;
      bottom?: string;
      lineHeight?: string;
      nameTop?: string;
      nameBottom?: string;
      positionTop?: string;
      positionBottom?: string;
      testimonyTop?: string;
      testimonyBottom?: string;
    };
  };
  imageAspectRatio?: number;
  isRTL?: boolean;
  onItemClick?: (link: string) => void;
  outerRounding?: string;
  innerRounding?: string;
  outlineColor?: string;
  hoverOutlineColor?: string;
  buttonInscriptions?: {
    previousButton: string;
    nextButton: string;
    openWebAppButton: string;
  };
  halomotButtonGradient?: string;
  halomotButtonBackground?: string;
  halomotButtonTextColor?: string;
  halomotButtonOuterBorderRadius?: string;
  halomotButtonInnerBorderRadius?: string;
  halomotButtonHoverTextColor?: string;
};

const TILT_ANGLES = [-6, 5, -4, 6, -5, 4];

export const ProjectShowcase = ({
  testimonials,
  autoplay = false,
  colors = { name: "#0F172A", position: "#2563EB", testimony: "#475569" },
  fontSizes = { name: "clamp(1.5rem, 2.3vw, 2.15rem)", position: "0.875rem", testimony: "1.02rem" },
  spacing = {
    top: "4",
    bottom: "4",
    lineHeight: "1.6",
    nameTop: "0",
    nameBottom: "0.35em",
    positionTop: "0",
    positionBottom: "0.5em",
    testimonyTop: "1em",
    testimonyBottom: "1.25em",
  },
  desktopVersionBottomThreshold = 980,
  mobile = {},
  imageAspectRatio = 1.42,
  isRTL = false,
  onItemClick,
  outerRounding = "20px",
  innerRounding = "18.5px",
  outlineColor = "#CBD5E1",
  hoverOutlineColor = "#2563EB",
  buttonInscriptions = {
    previousButton: "Previous",
    nextButton: "Next",
    openWebAppButton: "View Project Details",
  },
  halomotButtonGradient = "linear-gradient(135deg, #2563EB 0%, #3B82F6 55%, #0EA5E9 100%)",
  halomotButtonBackground = "#FFFFFF",
  halomotButtonTextColor = "#0F172A",
  halomotButtonOuterBorderRadius = "11px",
  halomotButtonInnerBorderRadius = "9.5px",
  halomotButtonHoverTextColor = "#FFFFFF",
}: ProjectShowcaseProps) => {
  const [active, setActive] = useState(0);
  const [isMobileView, setIsMobileView] = useState(false);
  const [componentWidth, setComponentWidth] = useState(1200);
  const componentRef = useRef<HTMLDivElement>(null);

  const count = testimonials.length;
  const safeActive = count > 0 ? active % count : 0;

  const currentFontSizes =
    isMobileView && mobile.fontSizes ? mobile.fontSizes : fontSizes;
  const currentSpacing = {
    ...spacing,
    ...(isMobileView && mobile.spacing ? mobile.spacing : {}),
  };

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
      const interval = setInterval(handleNext, 5500);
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
    if (width < desktopVersionBottomThreshold) return 40;
    const minWidth = 1024;
    const maxWidth = 1456;
    const minGap = 56;
    const maxGap = 84;
    if (width <= minWidth) return minGap;
    if (width >= maxWidth) return maxGap;
    return minGap + (maxGap - minGap) * ((width - minWidth) / (maxWidth - minWidth));
  };

  if (!count) return null;

  const currentItem = testimonials[safeActive];

  return (
    <div
      ref={componentRef}
      className="w-full mx-auto antialiased font-sans py-4"
      style={{
        lineHeight: currentSpacing.lineHeight,
        backgroundColor: "transparent",
        direction: isRTL ? "rtl" : "ltr",
      }}
    >
      <div
        className="relative items-center"
        style={{
          display: "grid",
          gridTemplateColumns: isMobileView ? "1fr" : "1.08fr 1fr",
          gap: `${calculateGap(componentWidth)}px`,
        }}
      >
        {/* Left Column: 3D Stacked Card Frames */}
        <div className="w-full px-2 sm:px-4">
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
                    opacity: isActive(index) ? 1 : 0.62,
                    scale: isActive(index) ? 1 : 0.94,
                    z: isActive(index) ? 0 : -100,
                    rotate: isActive(index) ? 0 : tiltFor(index),
                    zIndex: isActive(index) ? 40 : count + 2 - index,
                    y: isActive(index) ? [0, -24, 0] : 0,
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0.9,
                    z: 100,
                    rotate: tiltFor(index),
                  }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => {
                    if (!isActive(index)) setActive(index);
                  }}
                  className="absolute inset-0 origin-bottom cursor-pointer"
                >
                  <FrameContainer
                    src={item.src}
                    preview={item.preview}
                    alt={item.name}
                    outerRounding={outerRounding}
                    innerRounding={innerRounding}
                    outlineColor={isActive(index) ? "#93C5FD" : outlineColor}
                    hoverOutlineColor={hoverOutlineColor}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Slide Dots */}
          <div className="flex items-center justify-center gap-2 mt-7">
            {testimonials.map((item, idx) => (
              <button
                key={item.name}
                type="button"
                aria-label={`Select project ${idx + 1}: ${item.name}`}
                onClick={() => setActive(idx)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === safeActive
                    ? "w-7 bg-[#2563EB]"
                    : "w-2 bg-slate-300 hover:bg-slate-400"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Right Column: Project Copy, Tags & Halomot Controls */}
        <div className="flex justify-between flex-col py-2 w-full">
          <motion.div
            key={safeActive}
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -16, opacity: 0 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
          >
            {/* Counter + Badge */}
            <div className="flex flex-wrap items-center gap-2.5 mb-4">
              <span className="font-mono text-xs font-bold text-slate-400 tracking-wider">
                {String(safeActive + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
              </span>
              {currentItem.badge && (
                <span className="px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-[11px] font-bold uppercase tracking-wider text-[#2563EB]">
                  {currentItem.badge}
                </span>
              )}
            </div>

            <h3
              className="font-extrabold tracking-tight leading-tight"
              style={{
                fontSize: currentFontSizes.name,
                color: colors.name,
                marginTop: currentSpacing.nameTop,
                marginBottom: currentSpacing.nameBottom,
              }}
            >
              {currentItem.name}
            </h3>

            <p
              className="font-bold uppercase tracking-wider"
              style={{
                fontSize: "0.75rem",
                color: colors.position,
                marginTop: currentSpacing.positionTop,
                marginBottom: currentSpacing.positionBottom,
              }}
            >
              {currentItem.designation}
            </p>

            <motion.p
              style={{
                fontSize: currentFontSizes.testimony,
                color: colors.testimony,
                marginTop: currentSpacing.testimonyTop,
                marginBottom: currentSpacing.testimonyBottom,
              }}
            >
              {currentItem.quote.split(" ").map((word, index) => (
                <motion.span
                  key={`${safeActive}-${index}`}
                  initial={{ filter: "blur(8px)", opacity: 0, y: 4 }}
                  animate={{
                    filter: "blur(0px)",
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: 0.2,
                    ease: "easeOut",
                    delay: 0.014 * index,
                  }}
                  className="inline-block"
                >
                  {word}&nbsp;
                </motion.span>
              ))}
            </motion.p>

            {/* Tech Stack Chips */}
            {currentItem.tags && currentItem.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-7">
                {currentItem.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-lg bg-white border border-slate-200 text-xs font-mono font-semibold text-slate-700 shadow-2xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </motion.div>

          {/* Controls Row */}
          <div className="flex flex-wrap sm:flex-nowrap gap-3 pt-2 w-full">
            <HalomotButton
              inscription={buttonInscriptions.previousButton}
              onClick={handlePrev}
              fixedWidth={isMobileView ? undefined : "134px"}
              fillWidth={isMobileView}
              gradient={halomotButtonGradient}
              backgroundColor={halomotButtonBackground}
              textColor={halomotButtonTextColor}
              hoverTextColor={halomotButtonHoverTextColor}
              innerBorderRadius={halomotButtonInnerBorderRadius}
              outerBorderRadius={halomotButtonOuterBorderRadius}
              icon={<ArrowLeft className="w-3.5 h-3.5 order-first" />}
            />
            <HalomotButton
              inscription={buttonInscriptions.nextButton}
              onClick={handleNext}
              fixedWidth={isMobileView ? undefined : "134px"}
              fillWidth={isMobileView}
              gradient={halomotButtonGradient}
              backgroundColor={halomotButtonBackground}
              textColor={halomotButtonTextColor}
              hoverTextColor={halomotButtonHoverTextColor}
              innerBorderRadius={halomotButtonInnerBorderRadius}
              outerBorderRadius={halomotButtonOuterBorderRadius}
              icon={<ArrowRight className="w-3.5 h-3.5" />}
            />
            <HalomotButton
              inscription={buttonInscriptions.openWebAppButton}
              onClick={() => onItemClick && currentItem.link && onItemClick(currentItem.link)}
              fillWidth
              gradient={halomotButtonGradient}
              backgroundColor="#0F172A"
              textColor="#FFFFFF"
              hoverTextColor="#FFFFFF"
              innerBorderRadius={halomotButtonInnerBorderRadius}
              outerBorderRadius={halomotButtonOuterBorderRadius}
              href={currentItem.link}
              icon={<ArrowUpRight className="w-4 h-4" />}
            />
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
  outerRounding: string;
  innerRounding: string;
  outlineColor: string;
  hoverOutlineColor: string;
};

const FrameContainer = ({
  src,
  preview,
  alt,
  outerRounding,
  innerRounding,
  outlineColor,
  hoverOutlineColor,
}: FrameContainerProps) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative h-full w-full shadow-2xl shadow-slate-900/12"
      style={{
        borderRadius: outerRounding,
        padding: "1.5px",
        backgroundColor: hovered ? hoverOutlineColor : outlineColor,
        transition: "background-color 0.25s ease",
      }}
    >
      <div
        className="relative h-full w-full overflow-hidden bg-white"
        style={{
          borderRadius: innerRounding,
        }}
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
    </div>
  );
};

export default ProjectShowcase;
