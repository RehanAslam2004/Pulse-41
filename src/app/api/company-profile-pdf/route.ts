import { NextResponse } from "next/server";
import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFPage } from "pdf-lib";
import fs from "fs/promises";
import path from "path";
import { company } from "@/content/company";
import { services } from "@/content/services";

export const runtime = "nodejs";

/* ── Clean Intelligence Brand Palette ───────────────────────────────── */
const NAVY = rgb(30 / 255, 41 / 255, 59 / 255); // #1E293B
const NAVY_DEEP = rgb(15 / 255, 23 / 255, 42 / 255); // #0F172A
const BLUE = rgb(59 / 255, 130 / 255, 246 / 255); // #3B82F6
const SKY = rgb(147 / 255, 197 / 255, 253 / 255); // #93C5FD
const SLATE = rgb(203 / 255, 213 / 255, 225 / 255); // #CBD5E1
const SLATE_LIGHT = rgb(226 / 255, 232 / 255, 240 / 255); // #E2E8F0
const ICE = rgb(248 / 255, 250 / 255, 252 / 255); // #F8FAFC
const BODY = rgb(71 / 255, 85 / 255, 105 / 255); // #475569
const MUTED = rgb(100 / 255, 116 / 255, 139 / 255); // #64748B
const WHITE = rgb(1, 1, 1);

const PAGE_W = 612; // US Letter 8.5"
const PAGE_H = 792; // US Letter 11"
const M = 50; // Generous editorial margin
const CW = PAGE_W - M * 2; // 512pt content width

function clean(input: string): string {
  return input
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, " - ")
    .replace(/\u00B7/g, " | ")
    .replace(/\u2022/g, "-")
    .replace(/\u2192/g, "->")
    .replace(/[^\x20-\x7E]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function wrap(text: string, font: PDFFont, size: number, maxWidth: number): string[] {
  const words = clean(text).split(" ");
  const lines: string[] = [];
  let cur = "";
  for (const w of words) {
    const next = cur ? `${cur} ${w}` : w;
    if (font.widthOfTextAtSize(next, size) <= maxWidth) {
      cur = next;
    } else {
      if (cur) lines.push(cur);
      cur = w;
    }
  }
  if (cur) lines.push(cur);
  return lines;
}

function drawTextBlock(
  page: PDFPage,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  font: PDFFont,
  size: number,
  color = BODY,
  lineHeight = size * 1.45,
  maxLines?: number
): number {
  const all = wrap(text, font, size, maxWidth);
  const lines = maxLines ? all.slice(0, maxLines) : all;
  let cursor = y;
  for (const line of lines) {
    page.drawText(line, { x, y: cursor, size, font, color });
    cursor -= lineHeight;
  }
  return cursor;
}

/** Crisp geometric Pulse41 vector mark (PULS + 3 signal bars + 41). */
function drawPulseWordmark(
  page: PDFPage,
  x: number,
  y: number,
  scale: number,
  bold: PDFFont,
  darkBg: boolean
) {
  const primary = darkBg ? WHITE : NAVY;
  const accent = darkBg ? SKY : BLUE;
  const fontSize = 14 * scale;

  page.drawText("PULS", { x, y, size: fontSize, font: bold, color: primary });
  const pulsW = bold.widthOfTextAtSize("PULS", fontSize);

  // Three horizontal signal bars representing the stylized "E"
  const bx = x + pulsW + 3 * scale;
  const bw = 11 * scale;
  const bh = 2 * scale;
  page.drawRectangle({ x: bx, y: y + 8.5 * scale, width: bw, height: bh, color: primary });
  page.drawRectangle({ x: bx, y: y + 4.4 * scale, width: bw, height: bh, color: accent });
  page.drawRectangle({ x: bx, y: y + 0.3 * scale, width: bw, height: bh, color: primary });

  page.drawText("41", {
    x: bx + bw + 4 * scale,
    y,
    size: fontSize,
    font: bold,
    color: darkBg ? BLUE : BLUE,
  });
}

function drawPageChrome(
  page: PDFPage,
  pageNum: number,
  totalPages: number,
  chapterLabel: string,
  bold: PDFFont,
  regular: PDFFont
) {
  // Subtle top hairline bar
  page.drawRectangle({ x: 0, y: PAGE_H - 4, width: PAGE_W, height: 4, color: BLUE });
  drawPulseWordmark(page, M, PAGE_H - 32, 0.78, bold, false);

  const label = clean(chapterLabel).toUpperCase();
  const lw = bold.widthOfTextAtSize(label, 7.5);
  page.drawText(label, {
    x: PAGE_W - M - lw,
    y: PAGE_H - 30,
    size: 7.5,
    font: bold,
    color: MUTED,
  });
  page.drawLine({
    start: { x: M, y: PAGE_H - 44 },
    end: { x: PAGE_W - M, y: PAGE_H - 44 },
    thickness: 0.75,
    color: SLATE_LIGHT,
  });

  // Footer
  page.drawLine({
    start: { x: M, y: 44 },
    end: { x: PAGE_W - M, y: 44 },
    thickness: 0.75,
    color: SLATE_LIGHT,
  });
  page.drawText("PULSE41 COMPANY PROFILE   |   https://pulse41.com   |   contact@pulse41.com", {
    x: M,
    y: 28,
    size: 7.5,
    font: regular,
    color: MUTED,
  });
  const pg = `0${pageNum} / 0${totalPages}`;
  const pw = bold.widthOfTextAtSize(pg, 8);
  page.drawText(pg, { x: PAGE_W - M - pw, y: 28, size: 8, font: bold, color: NAVY });
}

function drawSectionHeader(
  page: PDFPage,
  eyebrow: string,
  title: string,
  y: number,
  bold: PDFFont
): number {
  page.drawText(clean(eyebrow).toUpperCase(), {
    x: M,
    y,
    size: 8,
    font: bold,
    color: BLUE,
  });
  page.drawText(clean(title), {
    x: M,
    y: y - 22,
    size: 19,
    font: bold,
    color: NAVY,
  });
  page.drawRectangle({ x: M, y: y - 31, width: 36, height: 2.5, color: BLUE });
  return y - 50;
}

export async function GET() {
  try {
    const pdfDoc = await PDFDocument.create();
    pdfDoc.setTitle("Pulse41 — Company Profile & Capabilities Portfolio");
    pdfDoc.setAuthor("Pulse41");
    pdfDoc.setSubject("Technology. AI. Business Growth.");
    pdfDoc.setCreator("Pulse41");

    const regular = await pdfDoc.embedFont(StandardFonts.Helvetica);
    const bold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
    const italic = await pdfDoc.embedFont(StandardFonts.HelveticaOblique);
    const totalPages = 6;

    /* ═══════════════════════════════════════════════════════════════════
       PAGE 1: FULL-BLEED EXECUTIVE ARCHITECTURAL COVER
       ═══════════════════════════════════════════════════════════════════ */
    const p1 = pdfDoc.addPage([PAGE_W, PAGE_H]);

    // Full-bleed Deep Slate Navy canvas
    p1.drawRectangle({ x: 0, y: 0, width: PAGE_W, height: PAGE_H, color: NAVY });

    // Left vertical royal-blue architectural spine
    p1.drawRectangle({ x: 0, y: 0, width: 8, height: PAGE_H, color: BLUE });

    // Subtle geometric architectural right-edge accent grid (restrained Swiss style)
    for (let i = 0; i < 6; i++) {
      const gx = PAGE_W - 140 + i * 24;
      p1.drawLine({
        start: { x: gx, y: 180 },
        end: { x: gx, y: PAGE_H },
        thickness: 0.5,
        color: rgb(51 / 255, 65 / 255, 85 / 255),
      });
    }
    for (let j = 0; j < 8; j++) {
      const gy = PAGE_H - 120 - j * 64;
      p1.drawLine({
        start: { x: PAGE_W - 160, y: gy },
        end: { x: PAGE_W, y: gy },
        thickness: 0.5,
        color: rgb(51 / 255, 65 / 255, 85 / 255),
      });
    }
    p1.drawRectangle({ x: PAGE_W - 140, y: PAGE_H - 184, width: 140, height: 2, color: BLUE });

    // Top Wordmark + Edition Tag
    drawPulseWordmark(p1, M + 6, PAGE_H - 74, 1.45, bold, true);
    p1.drawText("US & INTERNATIONAL EDITION", {
      x: M + 6,
      y: PAGE_H - 98,
      size: 8.5,
      font: bold,
      color: SKY,
    });

    // Main Cover Headline (Generous negative space)
    p1.drawText("COMPANY PROFILE", {
      x: M + 6,
      y: 525,
      size: 10.5,
      font: bold,
      color: SKY,
    });
    p1.drawRectangle({ x: M + 6, y: 513, width: 48, height: 2.5, color: BLUE });

    p1.drawText("Technology. AI.", {
      x: M + 6,
      y: 454,
      size: 42,
      font: bold,
      color: WHITE,
    });
    p1.drawText("Business Growth.", {
      x: M + 6,
      y: 404,
      size: 42,
      font: bold,
      color: BLUE,
    });

    drawTextBlock(
      p1,
      company.coreMessage,
      M + 6,
      354,
      400,
      regular,
      12,
      SLATE,
      19
    );

    // Subtle capabilities pill line
    p1.drawText(
      "SOFTWARE ENGINEERING   |   APPLIED AI   |   DIGITAL MARKETING   |   OPERATIONS",
      {
        x: M + 6,
        y: 266,
        size: 8,
        font: bold,
        color: SKY,
      }
    );

    // Bottom Dark Metadata Strip
    p1.drawRectangle({ x: 8, y: 0, width: PAGE_W - 8, height: 168, color: NAVY_DEEP });
    p1.drawRectangle({ x: 8, y: 168, width: PAGE_W - 8, height: 1.5, color: BLUE });

    const coverCols: [string, string, string][] = [
      ["US OFFICE", "5 Cowboys Way, Ste 300", "Frisco, TX 75034, USA"],
      ["OPERATIONAL BASE", "Pakistan Delivery Teams", "US-Aligned Business Hours"],
      ["CONTACT & WEB", "contact@pulse41.com", "https://pulse41.com"],
    ];
    const colSpan = (CW - 12) / 3;
    coverCols.forEach(([label, l1, l2], idx) => {
      const cx = M + 6 + idx * colSpan;
      p1.drawText(label, { x: cx, y: 132, size: 7.5, font: bold, color: SKY });
      p1.drawText(l1, { x: cx, y: 112, size: 9.5, font: bold, color: WHITE });
      p1.drawText(l2, { x: cx, y: 97, size: 8.8, font: regular, color: SLATE });
    });

    p1.drawText(
      "All client engagements are scoped in writing through an approved proposal and signed Statement of Work (SOW).",
      { x: M + 6, y: 34, size: 7.5, font: regular, color: MUTED }
    );

    /* ═══════════════════════════════════════════════════════════════════
       PAGE 2: ABOUT PULSE41, VISION, MISSION & CORE STRENGTHS
       ═══════════════════════════════════════════════════════════════════ */
    const p2 = pdfDoc.addPage([PAGE_W, PAGE_H]);
    drawPageChrome(p2, 2, totalPages, "Company Overview & Vision", bold, regular);

    let y = drawSectionHeader(p2, "WHO WE ARE", "A US-Focused Technology & Growth Partner", PAGE_H - 74, bold);

    // Asymmetric 2-column intro: Left pull-quote accent, Right narrative
    const leftW = 152;
    const rightX = M + leftW + 24;
    const rightW = CW - leftW - 24;

    p2.drawRectangle({ x: M, y: y - 134, width: leftW, height: 142, color: ICE });
    p2.drawRectangle({ x: M, y: y - 134, width: 3, height: 142, color: BLUE });
    drawTextBlock(
      p2,
      company.differentiator,
      M + 14,
      y - 14,
      leftW - 24,
      bold,
      9.6,
      NAVY,
      14.5
    );

    let ry = y;
    for (const para of company.aboutParagraphs) {
      ry = drawTextBlock(p2, para, rightX, ry, rightW, regular, 9.4, BODY, 14);
      ry -= 8;
    }

    // Vision & Mission Side-by-Side Cards
    y = Math.min(ry, y - 150) - 16;
    const vmW = (CW - 16) / 2;
    const vmH = 122;

    // Vision (Deep Slate Navy)
    p2.drawRectangle({ x: M, y: y - vmH, width: vmW, height: vmH, color: NAVY });
    p2.drawRectangle({ x: M, y: y - 3, width: vmW, height: 3, color: BLUE });
    p2.drawText("OUR VISION", { x: M + 18, y: y - 24, size: 8, font: bold, color: SKY });
    drawTextBlock(p2, company.vision, M + 18, y - 42, vmW - 36, regular, 9.1, WHITE, 13.8);

    // Mission (Crisp Ice White)
    p2.drawRectangle({
      x: M + vmW + 16,
      y: y - vmH,
      width: vmW,
      height: vmH,
      color: ICE,
      borderColor: SLATE,
      borderWidth: 0.8,
    });
    p2.drawRectangle({ x: M + vmW + 16, y: y - 3, width: vmW, height: 3, color: BLUE });
    p2.drawText("OUR MISSION", { x: M + vmW + 34, y: y - 24, size: 8, font: bold, color: BLUE });
    drawTextBlock(p2, company.mission, M + vmW + 34, y - 42, vmW - 36, regular, 9.1, NAVY, 13.8);

    // 5 Core Strengths in clean 2-column executive layout
    y -= vmH + 34;
    y = drawSectionHeader(p2, "CORE STRENGTHS", "Five Pillars Behind Every Engagement", y, bold);

    const sColW = (CW - 20) / 2;
    let syLeft = y;
    let syRight = y;
    company.coreStrengths.forEach((s, idx) => {
      const isLeft = idx % 2 === 0;
      const sx = isLeft ? M : M + sColW + 20;
      let sy = isLeft ? syLeft : syRight;

      p2.drawText(`0${idx + 1}`, { x: sx, y: sy, size: 10, font: bold, color: BLUE });
      p2.drawText(clean(s.title), { x: sx + 22, y: sy, size: 10.5, font: bold, color: NAVY });
      sy = drawTextBlock(p2, s.desc, sx + 22, sy - 14, sColW - 22, regular, 8.8, BODY, 12.8);
      sy -= 14;

      if (isLeft) syLeft = sy;
      else syRight = sy;
    });

    /* ═══════════════════════════════════════════════════════════════════
       PAGE 3: BUSINESS DIVISIONS 01 - 04 (SPACIOUS 2x2 ARCHITECTURAL GRID)
       ═══════════════════════════════════════════════════════════════════ */
    const p3 = pdfDoc.addPage([PAGE_W, PAGE_H]);
    drawPageChrome(p3, 3, totalPages, "Services & Divisions (01 - 04)", bold, regular);
    y = drawSectionHeader(
      p3,
      "SERVICE PORTFOLIO — PART 1",
      "Core Technology, AI, Marketing & Operations",
      PAGE_H - 74,
      bold
    );

    const gW = (CW - 18) / 2;
    const gH = 268;
    services.slice(0, 4).forEach((svc, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const cx = M + col * (gW + 18);
      const cy = y - row * (gH + 18);

      p3.drawRectangle({
        x: cx,
        y: cy - gH,
        width: gW,
        height: gH,
        color: ICE,
        borderColor: SLATE,
        borderWidth: 0.8,
      });
      p3.drawRectangle({ x: cx, y: cy - 3, width: gW, height: 3, color: BLUE });

      p3.drawText(svc.num, { x: cx + 18, y: cy - 28, size: 16, font: bold, color: BLUE });
      let ty = drawTextBlock(p3, svc.title, cx + 18, cy - 48, gW - 36, bold, 11.5, NAVY, 15);
      ty = drawTextBlock(p3, svc.tagline, cx + 18, ty - 6, gW - 36, regular, 8.8, BODY, 12.8);

      p3.drawLine({
        start: { x: cx + 18, y: ty - 6 },
        end: { x: cx + gW - 18, y: ty - 6 },
        thickness: 0.6,
        color: SLATE,
      });

      let by = ty - 20;
      for (const cap of svc.coreCapabilities.slice(0, 5)) {
        p3.drawRectangle({ x: cx + 18, y: by + 2.5, width: 3.5, height: 3.5, color: BLUE });
        by = drawTextBlock(p3, cap, cx + 28, by, gW - 46, regular, 8.4, NAVY, 11.8, 2);
        by -= 4;
      }
    });

    /* ═══════════════════════════════════════════════════════════════════
       PAGE 4: DIVISIONS 05 - 09 & ENGAGEMENT MODELS
       ═══════════════════════════════════════════════════════════════════ */
    const p4 = pdfDoc.addPage([PAGE_W, PAGE_H]);
    drawPageChrome(p4, 4, totalPages, "Divisions (05 - 09) & Engagement Models", bold, regular);
    y = drawSectionHeader(
      p4,
      "SERVICE PORTFOLIO — PART 2",
      "Sales, International Trade, Cloud & Analytics",
      PAGE_H - 74,
      bold
    );

    const gH2 = 178;
    services.slice(4, 8).forEach((svc, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const cx = M + col * (gW + 18);
      const cy = y - row * (gH2 + 14);

      p4.drawRectangle({
        x: cx,
        y: cy - gH2,
        width: gW,
        height: gH2,
        color: ICE,
        borderColor: SLATE,
        borderWidth: 0.8,
      });
      p4.drawRectangle({ x: cx, y: cy - 2.5, width: gW, height: 2.5, color: BLUE });

      p4.drawText(`${svc.num}  |`, { x: cx + 16, y: cy - 24, size: 10, font: bold, color: BLUE });
      let ty = drawTextBlock(p4, svc.title, cx + 44, cy - 24, gW - 60, bold, 10.2, NAVY, 13.5, 2);
      ty = drawTextBlock(p4, svc.tagline, cx + 16, ty - 6, gW - 32, regular, 8.4, BODY, 12);

      let by = ty - 8;
      for (const cap of svc.coreCapabilities.slice(0, 3)) {
        p4.drawRectangle({ x: cx + 16, y: by + 2.5, width: 3, height: 3, color: BLUE });
        by = drawTextBlock(p4, cap, cx + 25, by, gW - 41, regular, 8.2, NAVY, 11.4, 2);
        by -= 3;
      }
    });

    // Division 09 full-width band
    const d9 = services[8];
    const d9Y = y - 2 * (gH2 + 14);
    const d9H = 74;
    if (d9) {
      p4.drawRectangle({
        x: M,
        y: d9Y - d9H,
        width: CW,
        height: d9H,
        color: NAVY,
      });
      p4.drawRectangle({ x: M, y: d9Y - d9H, width: 3.5, height: d9H, color: BLUE });
      p4.drawText(`${d9.num}  |  ${clean(d9.title)}`, {
        x: M + 18,
        y: d9Y - 22,
        size: 10.5,
        font: bold,
        color: WHITE,
      });
      drawTextBlock(p4, d9.description, M + 18, d9Y - 38, CW - 36, regular, 8.6, SLATE, 12.2, 2);
    }

    // 5 Engagement Models Structured Strip
    const emY = d9Y - d9H - 26;
    p4.drawText("FLEXIBLE ENGAGEMENT MODELS", {
      x: M,
      y: emY,
      size: 8.5,
      font: bold,
      color: BLUE,
    });
    let emCursor = emY - 18;
    for (const model of company.engagementModels) {
      p4.drawRectangle({ x: M, y: emCursor + 2, width: 4, height: 4, color: BLUE });
      p4.drawText(clean(model.name), {
        x: M + 12,
        y: emCursor,
        size: 9.2,
        font: bold,
        color: NAVY,
      });
      emCursor = drawTextBlock(
        p4,
        model.desc,
        M + 158,
        emCursor,
        CW - 158,
        regular,
        8.6,
        BODY,
        12,
        2
      );
      emCursor -= 6;
    }

    /* ═══════════════════════════════════════════════════════════════════
       PAGE 5: FOUNDER & LEADERSHIP + WHY CHOOSE PULSE41 & TARGET MARKETS
       ═══════════════════════════════════════════════════════════════════ */
    const p5 = pdfDoc.addPage([PAGE_W, PAGE_H]);
    drawPageChrome(p5, 5, totalPages, "Founder, Strengths & Target Markets", bold, regular);
    y = drawSectionHeader(p5, "LEADERSHIP", "Founder & Leadership", PAGE_H - 74, bold);

    // Founder Portrait with architectural SKY offset accent box
    let photoOffset = 0;
    try {
      const portraitPath = path.join(
        process.cwd(),
        "public",
        "images",
        "founder",
        "kashif-hussain-portrait.jpg"
      );
      const jpgBytes = await fs.readFile(portraitPath);
      const jpgImage = await pdfDoc.embedJpg(jpgBytes);
      const w = 152;
      const h = Math.min((jpgImage.height / jpgImage.width) * w, 190);

      // Offset sky-blue architectural frame
      p5.drawRectangle({
        x: M + 8,
        y: y - h - 2,
        width: w,
        height: h,
        color: SKY,
      });
      p5.drawImage(jpgImage, { x: M, y: y - h + 6, width: w, height: h });
      p5.drawRectangle({
        x: M,
        y: y - h + 6,
        width: w,
        height: h,
        borderColor: WHITE,
        borderWidth: 2,
      });
      photoOffset = w + 26;
    } catch {
      photoOffset = 0;
    }

    const bx = M + photoOffset;
    const bw = CW - photoOffset;
    p5.drawText(clean(company.founder.name), { x: bx, y: y, size: 15, font: bold, color: NAVY });
    p5.drawText("FOUNDER  |  PULSE41", { x: bx, y: y - 16, size: 8, font: bold, color: BLUE });

    let by = y - 34;
    for (const para of company.founder.bio) {
      by = drawTextBlock(p5, para, bx, by, bw, regular, 9, BODY, 13.4);
      by -= 7;
    }
    by = drawTextBlock(p5, company.founder.disclaimer, bx, by - 2, bw, italic, 7.8, MUTED, 11.2);

    // Why Choose Pulse41 (2-column executive checklist)
    y = Math.min(by, y - 208) - 24;
    p5.drawLine({ start: { x: M, y: y + 12 }, end: { x: PAGE_W - M, y: y + 12 }, thickness: 0.75, color: SLATE });
    y = drawSectionHeader(p5, "WHY CHOOSE PULSE41", "Built for Long-Term Business Partnerships", y - 8, bold);

    const wColW = (CW - 20) / 2;
    let wyL = y;
    let wyR = y;
    company.whyChoose.slice(0, 8).forEach((point, idx) => {
      const isLeft = idx % 2 === 0;
      const wx = isLeft ? M : M + wColW + 20;
      let wy = isLeft ? wyL : wyR;
      p5.drawRectangle({ x: wx, y: wy + 2.5, width: 4, height: 4, color: BLUE });
      wy = drawTextBlock(p5, point, wx + 12, wy, wColW - 12, regular, 8.8, NAVY, 12.6);
      wy -= 7;
      if (isLeft) wyL = wy;
      else wyR = wy;
    });

    // Target Markets Band
    y = Math.min(wyL, wyR) - 14;
    const tmH = 148;
    const tmW = (CW - 16) / 2;

    p5.drawRectangle({
      x: M,
      y: y - tmH,
      width: tmW,
      height: tmH,
      color: ICE,
      borderColor: SLATE,
      borderWidth: 0.8,
    });
    p5.drawRectangle({ x: M, y: y - 2.5, width: tmW, height: 2.5, color: BLUE });
    p5.drawText(clean(company.targetMarkets.primary.title).toUpperCase(), {
      x: M + 16,
      y: y - 22,
      size: 8,
      font: bold,
      color: BLUE,
    });
    let my1 = y - 38;
    for (const seg of company.targetMarkets.primary.segments) {
      my1 = drawTextBlock(p5, `- ${seg}`, M + 16, my1, tmW - 32, regular, 8.4, NAVY, 12);
      my1 -= 3;
    }

    p5.drawRectangle({
      x: M + tmW + 16,
      y: y - tmH,
      width: tmW,
      height: tmH,
      color: ICE,
      borderColor: SLATE,
      borderWidth: 0.8,
    });
    p5.drawRectangle({ x: M + tmW + 16, y: y - 2.5, width: tmW, height: 2.5, color: BLUE });
    p5.drawText(clean(company.targetMarkets.additional.title).toUpperCase(), {
      x: M + tmW + 32,
      y: y - 22,
      size: 8,
      font: bold,
      color: BLUE,
    });
    let my2 = y - 38;
    for (const seg of company.targetMarkets.additional.segments) {
      my2 = drawTextBlock(p5, `- ${seg}`, M + tmW + 32, my2, tmW - 32, regular, 8.4, NAVY, 12.2);
      my2 -= 5;
    }

    /* ═══════════════════════════════════════════════════════════════════
       PAGE 6: DELIVERY STANDARDS, GOVERNANCE & CONTACT BACK COVER
       ═══════════════════════════════════════════════════════════════════ */
    const p6 = pdfDoc.addPage([PAGE_W, PAGE_H]);
    drawPageChrome(p6, 6, totalPages, "Delivery Standards & Contact", bold, regular);
    y = drawSectionHeader(
      p6,
      "OPERATIONAL GOVERNANCE",
      "US & International Delivery Standards",
      PAGE_H - 74,
      bold
    );

    // 2-Column Delivery Standards Grid
    const dColW = (CW - 20) / 2;
    let dyL = y;
    let dyR = y;
    company.marketDeliveryStandards.slice(0, 6).forEach((std, idx) => {
      const isLeft = idx % 2 === 0;
      const dx = isLeft ? M : M + dColW + 20;
      let dy = isLeft ? dyL : dyR;

      p6.drawRectangle({ x: dx, y: dy + 2, width: 5, height: 5, color: BLUE });
      p6.drawText(clean(std.requirement), {
        x: dx + 12,
        y: dy,
        size: 9.8,
        font: bold,
        color: NAVY,
      });
      dy = drawTextBlock(p6, std.response, dx + 12, dy - 14, dColW - 12, regular, 8.6, BODY, 12.6);
      dy -= 16;

      if (isLeft) dyL = dy;
      else dyR = dy;
    });

    // Commercial & Delivery Boundaries Callout
    y = Math.min(dyL, dyR) - 10;
    const bBoxH = 166;
    p6.drawRectangle({
      x: M,
      y: y - bBoxH,
      width: CW,
      height: bBoxH,
      color: ICE,
      borderColor: SLATE,
      borderWidth: 0.8,
    });
    p6.drawRectangle({ x: M, y: y - bBoxH, width: 3.5, height: bBoxH, color: BLUE });
    p6.drawText("COMMERCIAL & DELIVERY BOUNDARIES", {
      x: M + 18,
      y: y - 22,
      size: 8.5,
      font: bold,
      color: BLUE,
    });
    let bCursor = y - 40;
    for (const boundary of company.legalBoundaries) {
      bCursor = drawTextBlock(p6, `- ${boundary}`, M + 18, bCursor, CW - 36, regular, 8.3, BODY, 12);
      bCursor -= 6;
    }

    // Back-Cover Executive Contact Panel
    const cH = 132;
    const cY = 198;
    p6.drawRectangle({ x: M, y: cY - cH, width: CW, height: cH, color: NAVY });
    p6.drawRectangle({ x: M, y: cY - 3, width: CW, height: 3, color: BLUE });

    drawPulseWordmark(p6, M + 22, cY - 34, 1.0, bold, true);
    p6.drawText("READY TO START A PROJECT OR DEDICATED TEAM?", {
      x: M + 22,
      y: cY - 56,
      size: 11,
      font: bold,
      color: WHITE,
    });
    p6.drawText(
      `US Office: ${clean(company.offices.us.singleLine)}   |   Operations: Pakistan`,
      { x: M + 22, y: cY - 78, size: 9, font: regular, color: SLATE }
    );
    p6.drawText(`Website: ${company.website}   |   Email: ${company.email}`, {
      x: M + 22,
      y: cY - 96,
      size: 9.2,
      font: bold,
      color: SKY,
    });
    p6.drawText("Technology. AI. Business Growth.", {
      x: M + 22,
      y: cY - 116,
      size: 8,
      font: bold,
      color: BLUE,
    });

    const pdfBytes = await pdfDoc.save();
    return new NextResponse(Buffer.from(pdfBytes), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'attachment; filename="Pulse41-Company-Profile.pdf"',
        "Cache-Control": "public, max-age=3600",
      },
    });
  } catch (err) {
    console.error("[company-profile-pdf] generation error:", err);
    return NextResponse.json(
      { error: "Unable to generate Pulse41 Company Profile PDF at this time." },
      { status: 500 }
    );
  }
}
