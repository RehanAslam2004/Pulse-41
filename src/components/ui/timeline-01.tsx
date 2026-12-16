"use client";

import React from "react";
import Link from "next/link";
import Timeline, { type TimelineItem } from "@/components/ui/timeline-01-utils/timeline";
import { ArrowRight } from "lucide-react";

interface TimelineBlock01Props {
  items: TimelineItem[];
  footerLink?: { label: string; href: string };
}

export function TimelineBlock01({
  items,
  footerLink = { label: "View All 9 Service Divisions", href: "/services" },
}: TimelineBlock01Props) {
  return (
    <section className="bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12">
        <div className="border-x border-[#CBD5E1]">
          <Timeline items={items} />
        </div>

        <div className="border-x border-t border-[#CBD5E1] px-6 py-7 md:px-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#F8FAFC]">
          <p className="text-sm text-slate-600 m-0">
            Also offering Technology Consulting, Cloud &amp; Cybersecurity, and Data &amp; Analytics.
          </p>
          <Link
            href={footerLink.href}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#3B82F6] hover:text-[#1E293B] transition-colors no-underline shrink-0"
          >
            <span>{footerLink.label}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default TimelineBlock01;
