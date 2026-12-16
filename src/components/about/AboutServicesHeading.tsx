"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * Scroll-driven animated heading bridging About & Services Timeline.
 * Mirrors the landing page AnimatedTransitionText motion and hand-drawn blue ring.
 */
export function AboutServicesHeading() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 92%", "center center"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 26,
    restDelta: 0.001,
  });

  const xLine1 = useTransform(smoothProgress, [0, 1], ["10%", "0%"]);
  const xLine2 = useTransform(smoothProgress, [0, 1], ["16%", "0%"]);
  const opacityAll = useTransform(smoothProgress, [0, 0.35, 1], [0.25, 0.85, 1]);

  return (
    <section
      ref={sectionRef}
      aria-label="Our Services"
      className="relative overflow-hidden bg-[#F8FAFC] py-16 sm:py-24 lg:py-28 border-b border-[#CBD5E1]"
    >
      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 text-center">
        <motion.h2
          style={{ opacity: opacityAll }}
          className="mx-auto max-w-[1100px] font-extrabold text-[#1E293B] leading-[1.08] tracking-[-0.035em] text-[clamp(32px,5.6vw,80px)] m-0"
        >
          <motion.span style={{ x: xLine1 }} className="relative block will-change-transform">
            Our core
          </motion.span>

          <motion.span style={{ x: xLine2 }} className="block will-change-transform">
            business{" "}
            <span className="relative inline-block px-[0.12em] text-[#3B82F6]">
              services
              <svg
                aria-hidden="true"
                viewBox="0 0 400 120"
                preserveAspectRatio="none"
                className="pointer-events-none absolute -inset-x-[0.14em] -inset-y-[0.12em] h-[calc(100%+0.24em)] w-[calc(100%+0.28em)] overflow-visible"
              >
                <motion.path
                  d="M30 70 C 20 25, 160 8, 260 14 C 360 20, 395 50, 380 80 C 362 112, 180 116, 80 104 C 20 96, 8 70, 40 50"
                  fill="none"
                  stroke="#3B82F6"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 1.0, ease: EASE_OUT, delay: 0.2 }}
                />
              </svg>
            </span>
          </motion.span>
        </motion.h2>
      </div>
    </section>
  );
}

export default AboutServicesHeading;
