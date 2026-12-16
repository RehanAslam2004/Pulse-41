"use client";

import React from "react";
import { motion } from "framer-motion";

interface FounderSpotlightProps {
  name: string;
  role: string;
  bio: string[];
  disclaimer: string;
  imageSrc: string;
  imageAlt: string;
  overlayText: {
    part1: string;
    part2: string;
  };
}

export function FounderSpotlight({
  name,
  role,
  bio,
  disclaimer,
  imageSrc,
  imageAlt,
  overlayText,
}: FounderSpotlightProps) {
  return (
    <section
      id="leadership"
      className="scroll-mt-20 relative w-full overflow-hidden bg-[#F8FAFC] border-y border-[#CBD5E1] py-20 md:py-28 px-4 sm:px-8"
    >
      <div className="max-w-7xl mx-auto flex flex-col justify-between gap-12">
        {/* Top Eyebrow Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#CBD5E1] pb-5">
          <div className="font-mono text-xs font-bold tracking-[0.2em] uppercase text-[#3B82F6]">
            FOUNDER &amp; LEADERSHIP
          </div>
          <div className="text-xs font-mono uppercase tracking-[0.14em] text-slate-500">
            {name} · {role}
          </div>
        </div>

        {/* 3-Column Editorial Spotlight */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center py-4">
          {/* Left Column: Founder Bio & Disclaimer */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-4 order-2 lg:order-1 space-y-4"
          >
            <div className="space-y-3.5 text-sm sm:text-[15px] leading-relaxed text-slate-600">
              {bio.map((paragraph, idx) => (
                <p key={idx} className="m-0">
                  {paragraph}
                </p>
              ))}
            </div>
            <p className="pt-4 border-t border-[#CBD5E1] text-xs text-slate-500 leading-relaxed m-0">
              {disclaimer}
            </p>
          </motion.div>

          {/* Center Column: Clean Intelligence Circle + Authentic Executive Portrait */}
          <div className="lg:col-span-4 order-1 lg:order-2 relative flex items-center justify-center py-4">
            <motion.div
              initial={{ scale: 0.88, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              aria-hidden="true"
              className="absolute w-[270px] h-[270px] sm:w-[330px] sm:h-[330px] rounded-full bg-[#93C5FD]/35 border border-[#93C5FD]/60"
            />
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
              className="relative z-10 w-[240px] sm:w-[290px] aspect-[4/5] rounded-2xl overflow-hidden border-2 border-white shadow-2xl shadow-[#1E293B]/15 bg-[#1E293B]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imageSrc}
                alt={imageAlt}
                className="w-full h-full object-cover object-top"
              />
            </motion.div>
          </div>

          {/* Right Column: Bold Editorial Display Name */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="lg:col-span-4 order-3 text-center lg:text-left lg:pl-4"
          >
            <div className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#3B82F6] mb-3">
              {role} · PULSE41
            </div>
            <h2 className="text-5xl sm:text-6xl xl:text-7xl font-extrabold tracking-[-0.04em] leading-[0.95] text-[#1E293B] m-0">
              {overlayText.part1}
              <br />
              <span className="text-[#3B82F6]">{overlayText.part2}</span>
            </h2>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default FounderSpotlight;
