"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";

export interface TimelineItem {
  title: string;
  description: string;
  date?: string;
  image: string;
  highlights?: string[];
  href?: string;
}

interface TimelineProps {
  items: TimelineItem[];
}

export default function Timeline({ items }: TimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 70%"],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={containerRef} className="relative py-8 md:py-12">
      {/* Vertical Center Spine (Desktop) / Left Spine (Mobile) */}
      <div
        aria-hidden="true"
        className="absolute top-0 bottom-0 left-5 md:left-1/2 md:-translate-x-1/2 w-px bg-[#CBD5E1]"
      />
      <motion.div
        aria-hidden="true"
        style={{ scaleY: lineScaleY, transformOrigin: "top" }}
        className="absolute top-0 bottom-0 left-5 md:left-1/2 md:-translate-x-1/2 w-[2px] bg-[#3B82F6]"
      />

      <div className="space-y-12 md:space-y-20">
        {items.map((item, idx) => {
          const isEven = idx % 2 === 0;
          return (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="relative grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-14 items-center pl-12 pr-5 md:px-10 lg:px-14"
            >
              {/* Node Dot */}
              <div
                aria-hidden="true"
                className="absolute left-5 md:left-1/2 top-2 md:top-1/2 -translate-x-1/2 md:-translate-y-1/2 z-10 w-3.5 h-3.5 rounded-full bg-white border-2 border-[#3B82F6] shadow-xs"
              />

              {/* Text Column */}
              <div
                className={
                  isEven
                    ? "md:order-1 md:text-right md:pr-4"
                    : "md:order-2 md:text-left md:pl-4"
                }
              >
                {item.date && (
                  <span className="inline-block font-mono text-xs font-bold tracking-[0.14em] uppercase text-[#3B82F6] mb-2">
                    ({item.date})
                  </span>
                )}
                <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-[#1E293B] mb-3 leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm md:text-[15px] text-slate-600 leading-relaxed mb-4">
                  {item.description}
                </p>

                {item.highlights && item.highlights.length > 0 && (
                  <ul
                    className={`flex flex-wrap gap-x-4 gap-y-1.5 text-xs font-medium text-[#1E293B] mb-4 list-none p-0 m-0 ${
                      isEven ? "md:justify-end" : "md:justify-start"
                    }`}
                  >
                    {item.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-1.5">
                        <span className="w-1 h-1 rounded-full bg-[#3B82F6]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {item.href && (
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#3B82F6] hover:text-[#1E293B] transition-colors no-underline"
                  >
                    <span>Explore Division</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                )}
              </div>

              {/* Editorial Image Column */}
              <div className={isEven ? "md:order-2 md:pl-4" : "md:order-1 md:pr-4"}>
                <div className="overflow-hidden rounded-2xl border border-[#CBD5E1] bg-[#F8FAFC] aspect-[16/10] shadow-sm">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={`${item.title} capability visual`}
                    loading="lazy"
                    className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
                  />
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
