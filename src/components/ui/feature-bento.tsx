"use client";

import React from "react";
import Link from "next/link";
import { MapPin, Globe2, ArrowUpRight, Layers } from "lucide-react";
import { company } from "@/content/company";

export interface FeatureBentoProps {
  className?: string;
}

export const FeatureBento: React.FC<FeatureBentoProps> = ({ className = "" }) => {
  return (
    <div className={`w-full ${className}`}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 auto-rows-auto md:auto-rows-[290px]">
        {/* ── CARD 1: HERO CARD (2x2) — Operating Model & Markets ── */}
        <div className="md:col-span-2 md:row-span-2 rounded-3xl p-7 sm:p-10 text-white flex flex-col justify-end relative overflow-hidden group shadow-xl border border-slate-800/40 bg-slate-950">
          {/* High-Tech Datacenter Photography Background */}
          <div
            className="absolute inset-0 bg-cover bg-center opacity-35 group-hover:scale-105 transition-transform duration-700 ease-out"
            style={{ backgroundImage: `url('/images/industries/datacenter-cloud.jpg')` }}
          />

          {/* Cinematic Gradient Overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-transparent to-transparent" />

          {/* Content */}
          <div className="relative z-10 space-y-4">
            <div className="text-xs font-semibold tracking-[0.16em] uppercase text-blue-300">
              Operating Model &amp; Global Reach
            </div>

            <h3 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-[1.05]">
              US Presence.
              <br />
              Pakistan Operations.
            </h3>

            <p className="max-w-xl text-slate-200 text-sm sm:text-base leading-relaxed">
              {company.coreMessage}
            </p>

            {/* Target Market & Sector Tags */}
            <div className="flex flex-wrap gap-2 pt-2">
              {[
                "US SMBs & Startups",
                "Professional Services",
                "Local & Multi-Location",
                "International B2B",
                "Export & Trade",
              ].map((segment) => (
                <span
                  key={segment}
                  className="text-xs font-medium px-3 py-1 rounded-lg bg-white/10 backdrop-blur-sm border border-white/15 text-white/90"
                >
                  {segment}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* ── CARD 2 (Top-Right): US Presence — Frisco, Texas ── */}
        <div className="bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-700 rounded-3xl p-7 sm:p-8 flex flex-col justify-between relative overflow-hidden group shadow-lg transition-all hover:shadow-xl">
          <div className="absolute -right-8 -top-8 size-32 bg-white/20 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-500 pointer-events-none" />
          <div className="relative z-10 flex flex-col justify-between h-full">
            <div className="flex items-center justify-between">
              <div className="size-12 text-white rounded-2xl bg-white/20 backdrop-blur-md border border-white/25 flex items-center justify-center shadow-sm">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-blue-100">
                US Presence
              </span>
            </div>
            <div className="mt-5">
              <h4 className="text-2xl sm:text-3xl font-black text-white tracking-tight mb-1.5">
                Frisco, Texas
              </h4>
              <p className="text-xs sm:text-sm text-blue-100 leading-relaxed">
                Direct US market alignment, client relationships, business development, and commercial accountability.
              </p>
              <p className="text-[11px] font-semibold text-blue-200/95 mt-2.5 pt-2.5 border-t border-white/15">
                {company.offices.us.singleLine}
              </p>
            </div>
          </div>
        </div>

        {/* ── CARD 3 (Middle-Right): Operational Base — Pakistan ── */}
        <div className="bg-white rounded-3xl p-7 sm:p-8 flex flex-col justify-between border border-slate-200/90 shadow-sm hover:shadow-md hover:border-blue-300 transition-all group">
          <div className="flex items-center justify-between">
            <div className="size-12 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center text-white shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
              <Globe2 className="w-5 h-5 text-white" />
            </div>
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-blue-600">
              Operational Base
            </span>
          </div>
          <div className="space-y-1.5 mt-5">
            <h4 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              Pakistan Delivery Teams
            </h4>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              Skilled software engineers, AI specialists, digital marketers, call center representatives, and sales operations supporting flexible delivery.
            </p>
            <p className="text-[11px] font-semibold text-slate-500 pt-2">
              Operations: Pakistan · US-aligned business hours
            </p>
          </div>
        </div>

        {/* ── CARD 4 (Bottom-Left): Founder & Leadership — Kashif Hussain ── */}
        <Link
          href="/about#leadership"
          className="bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 rounded-3xl p-7 sm:p-8 text-white flex flex-col justify-between transition-all cursor-pointer group hover:shadow-2xl border border-slate-800 relative overflow-hidden no-underline"
        >
          <div className="flex justify-between items-start gap-3">
            <div className="flex items-center gap-3">
              <div className="size-11 rounded-xl bg-blue-600/25 border border-blue-400/40 flex items-center justify-center text-sm font-extrabold text-blue-200 tracking-wider shrink-0">
                {company.founder.initials}
              </div>
              <div>
                <div className="text-base font-extrabold text-white leading-tight group-hover:text-blue-300 transition-colors">
                  {company.founder.name}
                </div>
                <div className="text-[11px] font-semibold text-blue-300">
                  {company.founder.role} · Pulse41
                </div>
              </div>
            </div>
            <div className="size-10 bg-white/10 border border-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white group-hover:bg-blue-600 group-hover:border-blue-500 transition-all duration-300 shrink-0">
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </div>

          <div className="mt-4 space-y-2">
            <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed line-clamp-3 m-0">
              {company.founder.bio[0]}
            </p>
            <p className="text-[10.5px] text-slate-400 leading-snug m-0">
              Founder background — prior experience, separate from company history.
            </p>
          </div>
        </Link>

        {/* ── CARD 5 (Bottom-Middle): 9 Integrated Business Divisions ── */}
        <Link
          href="/services"
          className="bg-slate-950 rounded-3xl p-7 sm:p-8 text-white flex flex-col justify-between relative overflow-hidden group border border-slate-800/80 shadow-lg hover:border-blue-500/50 transition-all no-underline"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/15 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
          <div className="relative z-10 flex items-center justify-between">
            <div className="size-11 rounded-xl bg-blue-600/15 border border-blue-500/30 flex items-center justify-center text-blue-400">
              <Layers className="w-5 h-5" />
            </div>
            <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-blue-400 transition-colors" />
          </div>
          <div className="relative z-10 mt-4">
            <span className="text-2xl sm:text-3xl font-black bg-gradient-to-r from-blue-200 via-blue-400 to-blue-500 bg-clip-text text-transparent tracking-tight">
              9 Divisions
            </span>
            <p className="text-xs uppercase tracking-widest text-slate-300 font-bold mt-1.5">
              One Accountable Partner
            </p>
            <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
              Software, AI, Marketing, Call Center, Business Development, Trade, Consulting, Cloud &amp; Analytics.
            </p>
          </div>
        </Link>

        {/* ── CARD 6 (Bottom-Right): Explore All 10 Industry Sectors ── */}
        <Link
          href="/industries"
          className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-3xl p-7 sm:p-8 text-white flex flex-col justify-between relative overflow-hidden group shadow-lg hover:shadow-xl transition-all no-underline"
        >
          <div className="absolute -bottom-10 -right-10 size-40 bg-white/15 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 flex justify-between items-start">
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-blue-100">
              Sector Directory
            </span>
            <div className="size-10 bg-white/15 border border-white/25 rounded-full flex items-center justify-center text-white group-hover:bg-white group-hover:text-blue-700 transition-all duration-300">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </div>
          <div className="relative z-10 mt-6">
            <span className="text-2xl sm:text-3xl font-black tracking-tight text-white block leading-tight">
              Explore All 10
              <br />
              Industry Sectors
            </span>
            <p className="text-xs text-blue-100/90 mt-2">
              Tailored solutions across SaaS, healthcare, retail, education, finance &amp; more →
            </p>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default FeatureBento;
