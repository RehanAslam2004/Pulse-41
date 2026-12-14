"use client";

import { Fragment, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  MessageSquare,
  Bot,
  Check,
  UserRound,
  Mail,
  ShieldCheck,
  Database,
  Bell,
  GitBranch,
  LayoutGrid,
  Settings,
  Play,
  PhoneCall,
  Calendar,
} from "lucide-react";

const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export type Side = "left" | "right" | "top" | "bottom";

export type IconName =
  | "message-square"
  | "bot"
  | "check"
  | "user-round"
  | "mail"
  | "shield-check"
  | "database"
  | "bell"
  | "phone-call"
  | "calendar";

export type ChapterStep = { title: string; body: string };

export type DiagramNode = {
  icon: IconName;
  label: string;
  caption: string;
  /** Position inside the canvas, in percent. */
  x: number;
  y: number;
  /** Which chapter step lifts this node. */
  step: number;
  color: string;
};

export type DiagramEdge = { from: number; to: number; out?: Side; in?: Side };

export type WorkflowDiagram = {
  nodes: DiagramNode[];
  edges: DiagramEdge[];
  note: string;
  gradient?: [string, string, string];
};

export type FinishedSite = {
  src: string;
  alt: string;
  label: string;
  width: number;
  height: number;
};

type ChapterBase = {
  name: string;
  tag: string;
  title: string[];
  description: string;
  color: string;
  steps: ChapterStep[];
  /** Status chip text on the illustrative panel. */
  status: string;
  panelLabel?: string;
  footerLabel?: string;
};

export type WorkflowChapter = ChapterBase & {
  kind: "workflow";
  diagram: WorkflowDiagram;
};

export type BuildChapter = ChapterBase & {
  kind: "build";
  footer: string;
  finishedSite?: FinishedSite;
  /** Custom panel markup; .build-scene children transition in sequence. */
  panel?: ReactNode;
};

export type Chapter = WorkflowChapter | BuildChapter;

export type EmphasisText = { lines: string[]; emphasis?: string };

export type ScrollExperienceContent = {
  ariaLabel: string;
  skip: { label: string; target: string };
  intro: {
    eyebrow: string;
    title: EmphasisText;
    description: string[];
    cta: string;
    secondaryCta?: { label: string; href: string };
  };
  chapters: Chapter[];
  finale: {
    eyebrow: string;
    title: EmphasisText;
    cta: { label: string; href: string };
  };
  navLabel: string;
  footer: { disclaimer: string; scrollHint: string };
};

export type ScrollExperienceMotion = {
  /** Scroll distance per chapter, in viewport heights. Default 1.35. */
  viewportsPerChapter?: number;
  /** Cap on the scroll distance per chapter in px. Default 1350. */
  maxChapterScroll?: number;
  /** Scroll smoothing in seconds. Default 0.65. */
  scrub?: number;
};

const heroStyles = `
.af-experience{--af-default-background:#FFFFFF;--af-default-foreground:#0F172A;--af-default-muted:#475569;--af-default-card:#FFFFFF;--af-default-accent:#2563EB;--af-default-action:#0F172A;--af-default-action-ink:#FFFFFF;--af-default-border:#CBD5E1;--af-background:var(--color-background,var(--af-default-background));--af-foreground:var(--color-foreground,var(--af-default-foreground));--af-muted:color-mix(in srgb,var(--color-muted-foreground,var(--af-default-muted)) 80%,var(--af-foreground));--af-border:var(--color-border,var(--af-default-border));--af-panel:var(--workflow-panel-background,var(--color-card,var(--af-default-card)));--af-panel-ink:var(--workflow-panel-foreground,var(--color-card-foreground,var(--af-foreground)));--af-panel-muted:var(--workflow-panel-muted,color-mix(in srgb,var(--color-muted-foreground,var(--af-default-muted)) 80%,var(--af-panel-ink)));--af-canvas:var(--workflow-canvas-background,#F8FAFC);--af-depth:var(--workflow-shadow-color,#0F172A);--af-signal:var(--workflow-signal-color,var(--mint));--af-code-purple:var(--workflow-code-purple,#7C3AED);--af-code-blue:var(--workflow-code-blue,#2563EB);--af-code-gold:var(--workflow-code-gold,#D97706);color-scheme:light}
.af-experience .flow-panel{--af-border:var(--workflow-panel-border,var(--color-border,var(--af-default-border)))}
.af-experience .chapter-nav button{min-height:44px}
.af-experience .flow-copy li{opacity:1}
.af-experience .flow-copy .eyebrow{color:color-mix(in srgb,var(--mint) 78%,var(--af-foreground))}
.af-experience{width:100%;min-width:0;flex-shrink:0;font-family:var(--font-hero-body,var(--font-inter,'Inter',ui-sans-serif,system-ui,sans-serif));color:var(--af-foreground);background:var(--af-background);font-synthesis:none;--mint:var(--color-hero-accent,var(--color-primary,var(--af-default-accent)))}
.af-experience *{box-sizing:border-box}
.af-experience a{color:inherit;text-decoration:none}
.af-experience button{font:inherit;color:inherit;cursor:pointer;border:0}
.af-experience button,.af-experience a{-webkit-tap-highlight-color:transparent}
.af-experience button:focus-visible,.af-experience a:focus-visible{outline:2px solid var(--mint);outline-offset:6px}
.af-experience svg{width:20px;height:20px;stroke-width:1.6}
.af-experience .skip{position:fixed;top:-100px;left:20px;background:var(--af-foreground);color:var(--af-background);padding:12px 16px;border-radius:8px;font-size:13px;font-weight:600;z-index:120}
.af-experience .skip:focus{top:82px}
.af-experience .viewport{height:100svh;min-height:680px;position:relative;overflow:hidden}
.af-experience .ambient{position:absolute;inset:0;background:radial-gradient(ellipse at 77% 58%,color-mix(in srgb,var(--mint) 11%,transparent),transparent 55%),linear-gradient(135deg,color-mix(in srgb,var(--af-background) 96%,var(--mint)) 0%,var(--af-background) 62%);pointer-events:none}
.af-experience .intro{position:absolute;left:6%;top:23%;z-index:5;max-width:610px}
.af-experience .eyebrow{font-family:var(--font-hero-mono,ui-monospace,SFMono-Regular,Menlo,monospace);font-size:11px;font-weight:700;letter-spacing:2px;color:var(--af-muted);margin:0 0 22px;display:flex;align-items:center;gap:10px;text-transform:uppercase}
.af-experience .eyebrow>span{width:7px;height:7px;background:var(--mint);border-radius:50%}
.af-experience h1,.af-experience h2,.af-experience h3,.af-experience p{margin-top:0}
.af-experience h1{font:800 clamp(46px,5.4vw,82px)/1.04 var(--font-hero-display,var(--font-inter,'Inter',ui-sans-serif,system-ui,sans-serif));letter-spacing:-0.04em;margin-bottom:22px;color:#0F172A}
.af-experience h1 em{font-style:normal;color:var(--mint)}
.af-experience p{line-height:1.65}
.af-experience .intro-description{font-size:16px;color:var(--af-muted);margin-bottom:28px;max-width:520px}
.af-experience .intro-actions{display:flex;flex-wrap:wrap;align-items:center;gap:14px}
.af-experience .primary{display:inline-flex;align-items:center;gap:28px;padding:15px 24px;border-radius:10px;background:var(--color-hero-action,#0F172A);color:var(--color-hero-action-ink,#FFFFFF);font-size:13.5px;font-weight:700;transition:background-color .2s,transform .2s;box-shadow:0 10px 24px -8px rgba(15,23,42,0.28)}
.af-experience .primary:hover{background:var(--color-hero-action-hover,#2563EB)}
.af-experience .primary span{font-size:17px;line-height:1}
.af-experience .secondary-jump{display:inline-flex;align-items:center;gap:8px;padding:14px 20px;border-radius:10px;border:1px solid #CBD5E1;background:rgba(255,255,255,0.85);color:#0F172A;font-size:13px;font-weight:600;transition:border-color .2s,color .2s,background-color .2s}
.af-experience .secondary-jump:hover{border-color:#2563EB;color:#2563EB;background:#EFF6FF}
.af-experience .stage{position:absolute;left:70%;top:46%;width:800px;height:500px;transform:translate(-50%,-50%);perspective:1500px;z-index:3;pointer-events:none}
.af-experience .service-chapter:nth-child(1) .stage{z-index:5}
.af-experience .service-chapter:nth-child(2) .stage{z-index:4}
.af-experience .service-chapter:nth-child(3) .stage{z-index:3}
.af-experience .world{position:relative;width:100%;height:100%;transform-style:preserve-3d}
.af-experience .flow-panel{position:absolute;left:50%;top:50%;width:800px;height:470px;background:var(--af-panel);border:1px solid var(--af-border);border-radius:16px;transform-style:preserve-3d;box-shadow:0 2px rgba(148,163,184,0.25),0 9px 0 #0F172A,0 10px 0 var(--af-border),0 38px 72px rgba(15,23,42,0.22);--accent:var(--workflow-panel-accent,var(--color-primary,#2563EB));--mint:var(--accent);color:var(--af-panel-ink)}
.af-experience .panel-top{height:55px;border-bottom:1px solid var(--af-border);display:flex;align-items:center;padding:0 22px;gap:12px;background:linear-gradient(color-mix(in srgb,var(--af-panel) 92%,var(--mint)),var(--af-panel));border-radius:15px 15px 0 0}
.af-experience .panel-top strong{font-size:13px;font-weight:700;color:#0F172A}
.af-experience .panel-mark{color:var(--accent);display:flex}
.af-experience .panel-status{margin-left:auto;font-size:10px;font-weight:600;color:var(--af-panel-muted);background:#F8FAFC;padding:6px 10px;border:1px solid var(--af-border);border-radius:6px}
.af-experience .panel-status b{display:inline-block;width:6px;height:6px;background:var(--accent);border-radius:50%;margin-right:7px}
.af-experience .panel-menu{font-size:22px;margin-left:10px;color:#94A3B8}
.af-experience .panel-body{height:370px;display:flex;transform-style:preserve-3d}
.af-experience .rail{width:47px;flex-shrink:0;border-right:1px solid var(--af-border);padding:23px 14px;display:flex;flex-direction:column;gap:28px;color:var(--af-panel-muted);background:var(--af-panel)}
.af-experience .rail svg{width:17px;height:17px}
.af-experience .rail>svg:nth-child(2){color:var(--accent)}
.af-experience .rail span{flex:1}
.af-experience .panel-bottom{height:44px;display:flex;gap:16px;align-items:center;padding:0 18px;color:var(--af-panel-muted);font-size:10px;font-weight:600;border-top:1px solid var(--af-border)}
.af-experience .panel-bottom>span{display:flex;align-items:center;gap:6px}
.af-experience .panel-bottom svg{width:13px;height:13px;color:var(--accent)}
.af-experience .panel-bottom>span:nth-child(2){margin-left:auto}
.af-experience .run-mark{border:1px solid var(--af-border);border-radius:5px;padding:5px;display:flex;align-items:center}
.af-experience .canvas{position:relative;flex:1;background-color:var(--af-canvas);background-image:radial-gradient(rgba(148,163,184,0.42) 1px,transparent 1px);background-size:18px 18px;transform-style:preserve-3d}
.af-experience .canvas-caption{display:flex;align-items:center;gap:8px;padding:18px 24px;font-size:9.5px;font-weight:700;letter-spacing:1.3px;color:#334155;text-transform:uppercase}
.af-experience .canvas-caption svg{width:13px;height:13px;color:var(--accent)}
.af-experience .connections{position:absolute;inset:0;width:100%;height:100%;overflow:visible;fill:none;stroke:var(--accent);stroke-width:1.8}
.af-experience .connections .main-wire{stroke-width:2.4;stroke-linecap:round}
.af-experience .connections .signal{stroke:#0F172A;stroke-dasharray:6 140;stroke-width:2.8}
.af-experience .nodes{position:absolute;inset:0;transform-style:preserve-3d}
.af-experience .node{position:absolute;display:block;width:154px;height:92px;border:0;border-radius:10px;transform-style:preserve-3d}
.af-experience .node-face{position:absolute;inset:0;border:1.5px solid var(--node-color);border-radius:10px;display:flex;align-items:center;justify-content:center;flex-direction:column;background:linear-gradient(145deg,color-mix(in srgb,var(--node-color) 14%,#FFFFFF),#FFFFFF);box-shadow:0 5px 0 #0F172A,0 10px 22px rgba(15,23,42,0.08);transform-style:preserve-3d}
.af-experience .node-glow{position:absolute;inset:-1.5px;border-radius:inherit;box-shadow:0 18px 35px rgba(37,99,235,0.22),0 0 22px rgba(37,99,235,0.25);opacity:0;pointer-events:none}
.af-experience .node-icon{color:var(--node-color);margin-bottom:5px}
.af-experience .node-icon svg{width:22px;height:22px}
.af-experience .node strong{font-size:12px;font-weight:700;color:#0F172A}
.af-experience .node small{font-size:7.5px;font-weight:700;letter-spacing:1.3px;margin-top:4px;color:#64748B;text-transform:uppercase}
.af-experience .port{position:absolute;top:50%;width:7px;height:7px;background:var(--af-signal);border-radius:50%;box-shadow:0 0 8px rgba(37,99,235,0.45);z-index:2}
.af-experience .port.left{left:-4px}
.af-experience .port.right{right:-4px}
.af-experience .port.top{top:-4px;left:calc(50% - 3.5px)}
.af-experience .port.bottom{top:auto;bottom:-4px;left:50%;margin-left:-3.5px;transform:none}
.af-experience .port[hidden]{display:none}
.af-experience .diagram-note{position:absolute;bottom:10px;left:24px;margin:0;font-size:8.5px;font-weight:700;letter-spacing:1.2px;color:#64748B}
.af-experience .development-panel{overflow:hidden}
.af-experience .build-scenes{position:relative;height:370px;background:var(--af-canvas)}
.af-experience .build-scene{position:absolute;inset:0;padding:22px 28px;background:var(--af-canvas);overflow:hidden}
.af-experience .build-scene:not(:first-child){visibility:hidden}
.af-experience .build-label{display:flex;justify-content:space-between;font-family:var(--font-hero-mono,ui-monospace,monospace);font-size:10px;font-weight:700;letter-spacing:1.6px;color:var(--af-code-blue);margin-bottom:18px}
.af-experience .build-label span{color:var(--af-panel-muted);font-size:9.5px;font-weight:600;letter-spacing:.4px}
.af-experience .data-scene h3{font-size:21px;font-weight:800;margin:0 0 16px;letter-spacing:-.025em;color:#0F172A}
.af-experience .db-toolbar{padding:10px 14px;background:#EFF6FF;display:flex;justify-content:space-between;font-size:11.5px;font-weight:700;border:1px solid #BFDBFE;border-radius:8px 8px 0 0;color:#1E3A8A}
.af-experience .db-toolbar span{color:#3B82F6;font-size:10px;font-weight:600}
.af-experience .data-scene table{width:100%;border-collapse:collapse;text-align:left;font:11.5px ui-monospace,SFMono-Regular,Menlo,monospace;background:#FFFFFF}
.af-experience .data-scene th,.af-experience .data-scene td{padding:10px 14px;border:1px solid var(--af-border)}
.af-experience .data-scene th{color:#475569;background:#F8FAFC;font-weight:700}
.af-experience .data-scene th small{font-weight:500;color:#94A3B8;margin-left:6px}
.af-experience .data-scene td b{font-size:10px;color:#2563EB;background:#EFF6FF;padding:2px 8px;border-radius:999px;font-weight:700}
.af-experience .build-note{font-size:11.5px;color:var(--af-panel-muted);margin:14px 0 0}
.af-experience .code-scene{padding-top:18px;background:#0F172A;color:#F8FAFC}
.af-experience .code-scene .build-label{margin-bottom:14px;color:#60A5FA}
.af-experience .code-scene .build-label span{color:#94A3B8}
.af-experience .code-tab{font-size:12px;font-weight:600;padding-bottom:10px;border-bottom:1px solid rgba(148,163,184,0.22);color:#E2E8F0}
.af-experience .code-tab span{float:right;font-size:10px;color:#94A3B8}
.af-experience .code-scene pre{font:12.5px/1.6 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;margin:14px 0 0;color:#F1F5F9;overflow:hidden}
.af-experience .code-purple{color:#C084FC}
.af-experience .code-blue{color:#60A5FA}
.af-experience .code-mint{color:#38BDF8}
.af-experience .code-gold{color:#FBBF24}
.af-experience .frontend-scene{padding:0;background:#F8FAFC}
.af-experience .frontend-scene .build-label{height:38px;margin:0;padding:11px 20px;background:#FFFFFF;border-bottom:1px solid var(--af-border)}
.af-experience .chapter-copy,.af-experience .service-chapter{display:contents}
.af-experience .flow-copy{position:absolute;inset:18% auto auto 6%;width:30%}
.af-experience .flow-copy .eyebrow{font-size:10px;margin-bottom:14px}
.af-experience .flow-copy h2{font:800 clamp(28px,2.7vw,42px)/1.1 var(--font-hero-display,var(--font-inter,'Inter',sans-serif));letter-spacing:-0.03em;margin-bottom:14px;color:#0F172A}
.af-experience .flow-copy h2 span{font:inherit;letter-spacing:inherit}
.af-experience .flow-description{font-size:14px;color:var(--af-muted);max-width:370px;margin-bottom:14px}
.af-experience .flow-copy ol{list-style:none;padding:0;margin:14px 0 0}
.af-experience .flow-copy li{display:flex;gap:12px;padding:10px 0;border-top:1px solid var(--af-border);opacity:1}
.af-experience .flow-copy li>span{font-size:11px;font-weight:800;color:var(--accent);padding-top:2px}
.af-experience .flow-copy li h3{font-size:13px;font-weight:700;margin-bottom:2px;color:#0F172A}
.af-experience .flow-copy li p{font-size:12px;color:var(--af-muted);line-height:1.45;margin:0;max-width:320px}
.af-experience .chapter-nav{position:absolute;bottom:76px;left:6%;right:6%;display:flex;gap:32px;z-index:12}
.af-experience .chapter-nav button{background:none;text-align:left;border-top:1.5px solid var(--af-border);padding:14px 0 8px;position:relative;font-size:12.5px;font-weight:600;color:var(--af-muted);flex:1;transition:color .2s}
.af-experience .chapter-nav button i{position:absolute;left:0;top:-1.5px;height:2.5px;width:0;background:var(--mint);transition:width .35s}
.af-experience .chapter-nav button.active{color:#0F172A;font-weight:700}
.af-experience .chapter-nav button.active i{width:100%}
.af-experience .chapter-nav button:hover{color:#0F172A}
.af-experience .experience-footer{position:absolute;bottom:24px;left:6%;right:6%;display:flex;align-items:center;gap:24px;font-size:9px;font-weight:700;letter-spacing:1.1px;color:#64748B;z-index:12;text-transform:uppercase}
.af-experience .scroll-hint{color:#475569;margin-left:auto}
.af-experience .scroll-hint b{font-size:15px;margin-left:10px;color:#2563EB}
.af-experience .flow-finale{position:absolute;inset:0;z-index:10;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:88px 5% 60px;opacity:0;visibility:hidden;pointer-events:none}
.af-experience .flow-finale a{pointer-events:auto}
.af-experience .flow-finale:before{content:"";position:absolute;inset:0;z-index:-1;background:radial-gradient(ellipse 52% 44% at 50% 50%,rgba(255,255,255,0.94) 0%,rgba(255,255,255,0.72) 56%,transparent 100%);pointer-events:none}
.af-experience.simple .flow-finale:before{display:none}
.af-experience .flow-finale .eyebrow{justify-content:center;font-size:10px;margin-bottom:18px;color:#2563EB}
.af-experience .flow-finale h2{font:800 clamp(38px,5vw,74px)/1.05 var(--font-hero-display,var(--font-inter,'Inter',sans-serif));letter-spacing:-0.04em;margin:0 0 30px;color:#0F172A}
.af-experience .flow-finale h2 em{font-style:normal;color:var(--mint)}
.af-experience .flow-finale .primary{pointer-events:auto;gap:32px;padding:16px 26px}
@media(min-width:1600px){.af-experience .stage{width:900px}.af-experience .flow-panel{width:850px}.af-experience .intro{top:25%}}
@media(max-width:1100px){.af-experience h1{font-size:56px}.af-experience .stage{left:75%}.af-experience .intro{max-width:480px}.af-experience .flow-description{font-size:12.5px}}
@media(max-width:900px){.af-experience .intro h1{font-size:clamp(38px,7.5vw,64px)}.af-experience .flow-description{font-size:14px;max-width:520px}.af-experience .flow-copy ol{display:flex;gap:16px}.af-experience .flow-copy li{flex:1;display:block}.af-experience .flow-copy li>span{display:block;margin-bottom:6px}.af-experience .flow-copy li p{font-size:12px}}
@media(max-width:540px){.af-experience .intro-description{font-size:14px}.af-experience .flow-copy ol{display:block}.af-experience .flow-copy li{display:flex;gap:10px}.af-experience .flow-copy li p{max-width:none}}
.af-experience.simple .ambient{height:100%}
.af-experience.simple .intro{position:relative;left:auto;top:auto;padding:128px 6% 48px;max-width:none}
.af-experience.simple .chapter-copy{display:block;position:relative;left:auto;top:auto;width:auto;padding:0 6%;z-index:8}
.af-experience.simple .service-chapter{position:relative;display:block;padding:56px 0;border-top:1px solid var(--af-border);scroll-margin-top:96px}
.af-experience.simple .flow-copy{position:relative;left:auto;top:auto;width:100%;max-width:650px;margin-bottom:32px}
.af-experience.simple .intro,.af-experience.simple .flow-copy{opacity:1!important;visibility:visible!important;transform:none!important}
.af-experience.simple .flow-copy li{opacity:1!important}
.af-experience.simple .stage{display:block;position:relative;left:auto;top:auto;width:100%;height:auto;transform:none!important;perspective:none}
.af-experience.simple .world{height:auto;transform-style:flat}
.af-experience.simple .flow-panel{position:relative;left:auto;top:auto;width:800px;height:470px;transform:none;zoom:var(--panel-scale,1)}
.af-experience.simple .development-panel,.af-experience.simple .build-scenes{height:auto}
.af-experience.simple .build-scene{position:relative;visibility:visible!important;opacity:1!important;transform:none!important;min-height:360px;border-bottom:1px solid var(--af-border)}
.af-experience.simple .frontend-scene{min-height:0}
.af-experience.simple .chapter-nav,.af-experience.simple .scroll-hint{display:none}
.af-experience.simple .flow-finale{position:relative;inset:auto;opacity:1!important;visibility:visible!important;transform:none!important;padding:72px 6% 32px}
.af-experience.simple .flow-finale h2{font-size:clamp(34px,5.6vw,64px)}
@media(min-width:901px){.af-experience.simple .service-chapter{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.5fr);gap:40px;align-items:start}.af-experience.simple .stage{min-width:0}}
.af-experience.simple .viewport{height:auto;min-height:0;overflow:visible}
.af-experience.simple .experience-footer{position:relative;left:auto;right:auto;bottom:auto;margin:0 6%;padding:20px 0 28px}
@media(prefers-reduced-motion:reduce){.af-experience *,.af-experience *:before,.af-experience *:after{scroll-behavior:auto!important;transition:none!important}}
.af-experience:not(.simple) .viewport{overflow:clip}
.af-experience .scene{position:absolute;inset:0}
.af-experience.simple .scene{display:contents}
.af-experience[data-layout=phone]:not(.simple) .viewport,.af-experience[data-layout=short]:not(.simple) .viewport{height:100svh;min-height:360px}
.af-experience[data-layout=short]:not(.simple) .viewport{min-height:0}
.af-experience[data-layout=phone]:not(.simple) .intro,.af-experience[data-layout=phone]:not(.simple) .flow-copy{left:6%;top:88px;width:88%;max-width:none}
.af-experience[data-layout=phone]:not(.simple) .eyebrow{font-size:9px;letter-spacing:1.2px;margin-bottom:10px;gap:8px}
.af-experience[data-layout=phone]:not(.simple) .intro h1,.af-experience[data-layout=phone]:not(.simple) .flow-copy h2{font-size:clamp(30px,8vw,36px);line-height:1.06;letter-spacing:-0.035em;margin-bottom:10px}
.af-experience[data-layout=phone]:not(.simple) .intro-description,.af-experience[data-layout=phone]:not(.simple) .flow-description{font-size:13.5px;line-height:1.45;max-width:none;margin-bottom:14px}
.af-experience[data-layout=phone]:not(.simple) .primary{min-height:42px;padding:10px 16px;font-size:12px;gap:18px}
.af-experience[data-layout=phone]:not(.simple) .secondary-jump{min-height:42px;padding:10px 14px;font-size:12px}
.af-experience[data-layout=phone]:not(.simple) .flow-copy ol{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:8px}
.af-experience[data-layout=phone]:not(.simple) .flow-copy li{display:block;padding:6px 0}
.af-experience[data-layout=phone]:not(.simple) .flow-copy li>span{display:none}
.af-experience[data-layout=phone]:not(.simple) .flow-copy li h3{font-size:11px;line-height:1.25;margin:0}
.af-experience[data-layout=phone]:not(.simple) .flow-copy li p{display:none}
.af-experience[data-layout=phone]:not(.simple) .stage{left:50%;top:var(--stage-y,64%);width:800px;height:500px}
.af-experience[data-layout=phone]:not(.simple) .flow-panel,.af-experience[data-layout=short]:not(.simple) .flow-panel{width:800px;height:470px}
.af-experience[data-layout=phone]:not(.simple) .node strong{font-size:max(12px,calc(9px / var(--panel-fit,1)));line-height:1.05;text-align:center;padding:0 7px}
.af-experience[data-layout=phone]:not(.simple) .node-icon svg{width:max(22px,calc(10px / var(--panel-fit,1)));height:max(22px,calc(10px / var(--panel-fit,1)))}
.af-experience[data-layout=phone]:not(.simple) .node small,.af-experience[data-layout=phone]:not(.simple) .canvas-caption,.af-experience[data-layout=phone]:not(.simple) .diagram-note{display:none}
.af-experience[data-layout=phone]:not(.simple) .panel-bottom>span:nth-child(2){display:none}
.af-experience[data-layout=phone]:not(.simple) .panel-bottom .run-mark{margin-left:auto}
.af-experience[data-layout=phone]:not(.simple) .chapter-nav{left:6%;right:6%;bottom:14px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.af-experience[data-layout=phone]:not(.simple) .chapter-nav button{min-width:0;min-height:42px;padding:10px 0 6px;font-size:11px;white-space:normal;line-height:1.25}
.af-experience[data-layout=phone]:not(.simple) .experience-footer,.af-experience[data-layout=short]:not(.simple) .experience-footer{display:none}
.af-experience[data-layout=phone]:not(.simple) .flow-finale{padding:88px 6% 50px}
.af-experience[data-layout=phone]:not(.simple) .flow-finale h2{font-size:clamp(30px,8vw,38px);margin-bottom:22px}
.af-experience[data-layout=short]:not(.simple) .intro,.af-experience[data-layout=short]:not(.simple) .flow-copy{top:82px;left:5%;width:38%;max-width:none}
.af-experience[data-layout=short]:not(.simple) .stage{left:75%;top:var(--stage-y,50%);width:800px;height:500px}
@media(min-width:901px) and (max-width:1100px){.af-experience[data-layout=desktop]:not(.simple) .intro{width:44%;max-width:none}.af-experience[data-layout=desktop]:not(.simple) .intro h1{font-size:clamp(40px,4.4vw,50px)}.af-experience[data-layout=desktop]:not(.simple) .intro-description{font-size:14px}}
`;

const icons: Record<IconName, typeof MessageSquare> = {
  "message-square": MessageSquare,
  bot: Bot,
  check: Check,
  "user-round": UserRound,
  mail: Mail,
  "shield-check": ShieldCheck,
  database: Database,
  bell: Bell,
  "phone-call": PhoneCall,
  calendar: Calendar,
};

function WorkflowPanel({ chapter }: { chapter: WorkflowChapter }) {
  const canvas = useRef<HTMLDivElement>(null);
  const wire = useRef<SVGPathElement>(null);
  const signal = useRef<SVGPathElement>(null);
  const gradientId = `flow-gradient-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const { diagram } = chapter;
  const [g0, g1, g2] = diagram.gradient ?? [chapter.color, chapter.color, chapter.color];

  useIsomorphicLayoutEffect(() => {
    const root = canvas.current;
    if (!root) return;
    const update = () => {
      const nodes = [...root.querySelectorAll<HTMLElement>(".node")];
      const point = (i: number, side: string) => {
        const n = nodes[i];
        return {
          x:
            n.offsetLeft +
            (side === "right" ? n.offsetWidth : side === "left" ? 0 : n.offsetWidth / 2),
          y:
            n.offsetTop +
            (side === "bottom" ? n.offsetHeight : side === "top" ? 0 : n.offsetHeight / 2),
        };
      };
      const d = diagram.edges
        .filter(({ from, to }) => nodes[from] && nodes[to])
        .map(({ from, to, out = "right", in: input = "left" }) => {
          const a = point(from, out);
          const b = point(to, input);
          return out === "bottom"
            ? `M${a.x} ${a.y} C${a.x} ${(a.y + b.y) / 2},${b.x} ${(a.y + b.y) / 2},${b.x} ${b.y}`
            : `M${a.x} ${a.y} C${(a.x + b.x) / 2} ${a.y},${(a.x + b.x) / 2} ${b.y},${b.x} ${b.y}`;
        })
        .join(" ");
      wire.current?.setAttribute("d", d);
      signal.current?.setAttribute("d", d);
    };
    const observer = new ResizeObserver(update);
    observer.observe(root);
    update();
    return () => observer.disconnect();
  }, [diagram]);

  return (
    <>
      <div className="panel-top">
        <span className="panel-mark">
          <GitBranch />
        </span>
        <strong>{chapter.name}</strong>
        <span className="panel-status">
          <b />
          {chapter.panelLabel ?? chapter.status}
        </span>
        <span className="panel-menu">···</span>
      </div>
      <div className="panel-body">
        <aside className="rail">
          <LayoutGrid />
          <GitBranch />
          <MessageSquare />
          <span />
          <Settings />
        </aside>
        <div className="canvas" ref={canvas}>
          <div className="canvas-caption">
            <GitBranch />
            {chapter.tag}
          </div>
          <svg className="connections">
            <defs>
              <linearGradient id={gradientId}>
                <stop stopColor={g0} />
                <stop offset=".5" stopColor={g1} />
                <stop offset="1" stopColor={g2} />
              </linearGradient>
            </defs>
            <path className="main-wire" ref={wire} stroke={`url(#${gradientId})`} />
            <path className="signal" ref={signal} />
          </svg>
          <div className="nodes">
            {diagram.nodes.map((node, i) => {
              const Icon = icons[node.icon] ?? GitBranch;
              return (
                <div
                  className={`node node-${i}`}
                  data-step={node.step}
                  key={`${node.label}-${i}`}
                  style={
                    {
                      left: `${node.x}%`,
                      top: `${node.y}%`,
                      "--node-color": node.color,
                    } as CSSProperties
                  }
                >
                  <div className="node-face">
                    <span className="node-glow" />
                    <div className="node-icon">
                      <Icon />
                    </div>
                    <strong>{node.label}</strong>
                    <small>{node.caption}</small>
                  </div>
                  {(["left", "right", "top", "bottom"] as const).map((side) => (
                    <span
                      key={side}
                      className={`port ${side}`}
                      hidden={
                        !diagram.edges.some(
                          ({ from, to, out = "right", in: input = "left" }) =>
                            (from === i && out === side) || (to === i && input === side),
                        )
                      }
                    />
                  ))}
                </div>
              );
            })}
          </div>
          <p className="diagram-note">{diagram.note}</p>
        </div>
      </div>
      <div className="panel-bottom">
        <span>
          <ShieldCheck />
          {chapter.status}
        </span>
        <span>{chapter.footerLabel}</span>
        <span className="run-mark">
          <Play />
        </span>
      </div>
    </>
  );
}

function Pulse41DevelopmentPanel({ chapter }: { chapter: BuildChapter }) {
  return (
    <>
      <div className="panel-top">
        <span className="panel-mark">
          <Database />
        </span>
        <strong>{chapter.name}</strong>
        <span className="panel-status">
          <b />
          {chapter.status}
        </span>
        <span className="panel-menu">···</span>
      </div>
      <div className="build-scenes">
        {/* Scene 1: Schema */}
        <section className="build-scene data-scene">
          <div className="build-label">
            DATABASE ARCHITECTURE <span>PostgreSQL + Row-Level Security</span>
          </div>
          <h3>Structured data foundations built to scale.</h3>
          <div className="db-toolbar">
            <b>public.projects</b>
            <span>Typed schema · server-validated</span>
          </div>
          <table>
            <thead>
              <tr>
                <th>
                  id <small>uuid</small>
                </th>
                <th>
                  slug <small>text</small>
                </th>
                <th>
                  division <small>text</small>
                </th>
                <th>
                  status <small>text</small>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>prj_01</td>
                <td>/ai-receptionist</td>
                <td>ai-automation</td>
                <td>
                  <b>in_dev</b>
                </td>
              </tr>
              <tr>
                <td>prj_02</td>
                <td>/modern-website</td>
                <td>software-dev</td>
                <td>
                  <b>in_dev</b>
                </td>
              </tr>
              <tr>
                <td>prj_03</td>
                <td>/crm-automation</td>
                <td>ai-automation</td>
                <td>
                  <b>in_dev</b>
                </td>
              </tr>
            </tbody>
          </table>
          <p className="build-note">Clean relational modeling, API integrations, and audit-friendly workflows.</p>
        </section>

        {/* Scene 2: Application Code */}
        <section className="build-scene code-scene">
          <div className="build-label">
            APPLICATION LAYER <span>Next.js App Router · TypeScript</span>
          </div>
          <div className="code-tab">
            ServicePortal.tsx <span>Server &amp; Client Components</span>
          </div>
          <pre>
            <code>
              <span className="code-purple">type</span>
              {" PortalProps = {\n  organization: "}
              <span className="code-blue">string</span>
              {";\n  activeWorkflows: "}
              <span className="code-blue">number</span>
              {";\n};\n\n"}
              <span className="code-purple">export function</span>{" "}
              <span className="code-mint">ServicePortal</span>
              {"({ organization, activeWorkflows }: PortalProps) {\n  "}
              <span className="code-purple">return</span>
              {" (\n    <"}
              <span className="code-mint">section</span>
              {" className="}
              <span className="code-gold">{'"p41-portal"'}</span>
              {">\n      <"}
              <span className="code-mint">h1</span>
              {">{organization}</"}
              <span className="code-mint">h1</span>
              {">\n      <"}
              <span className="code-mint">span</span>
              {">{activeWorkflows} Connected Workflows</"}
              <span className="code-mint">span</span>
              {">\n    </"}
              <span className="code-mint">section</span>
              {">\n  );\n}"}
            </code>
          </pre>
        </section>

        {/* Scene 3: Finished Pulse41 Business Site Mock */}
        <section className="build-scene frontend-scene">
          <div className="build-label">
            FINISHED INTERFACE <span>Responsive Web &amp; Portal Delivery</span>
          </div>
          <div style={{ height: 332, padding: "18px 22px", display: "flex", flexDirection: "column", gap: 14, background: "#F8FAFC" }}>
            {/* Top Mini Header */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 16px", background: "#FFFFFF", borderRadius: 10, border: "1px solid #E2E8F0" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ width: 10, height: 10, borderRadius: 999, background: "#2563EB" }} />
                <strong style={{ fontSize: 12, color: "#0F172A", letterSpacing: "-0.02em" }}>PULSE41 CLIENT PORTAL</strong>
              </div>
              <div style={{ display: "flex", gap: 14, fontSize: 10, fontWeight: 600, color: "#64748B" }}>
                <span>Overview</span>
                <span>Bookings</span>
                <span>CRM Sync</span>
                <span style={{ color: "#2563EB", fontWeight: 700 }}>Live Ready</span>
              </div>
            </div>

            {/* Hero Banner */}
            <div style={{ flex: 1, borderRadius: 12, padding: "18px 22px", background: "linear-gradient(135deg, #0F172A 0%, #1E293B 60%, #1D4ED8 100%)", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
              <div>
                <div style={{ fontSize: 9.5, fontWeight: 700, letterSpacing: "0.14em", color: "#93C5FD", textTransform: "uppercase", marginBottom: 6 }}>
                  MODERN BUSINESS PLATFORM
                </div>
                <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: "-0.025em", lineHeight: 1.15, marginBottom: 8 }}>
                  Fast, SEO-Ready Web &amp; Client Portals
                </div>
                <div style={{ fontSize: 11.5, color: "#CBD5E1", maxWidth: 340 }}>
                  Mobile-first architecture connected directly to your CRM, scheduling, and analytics.
                </div>
              </div>
              <div style={{ padding: "10px 16px", borderRadius: 8, background: "#2563EB", fontSize: 11, fontWeight: 700, whiteSpace: "nowrap" }}>
                Book Consultation →
              </div>
            </div>

            {/* 3 Feature Tiles */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
              {[
                { k: "Core Web Vitals", v: "Fast SSR & Edge" },
                { k: "Lead Capture", v: "Direct CRM Webhooks" },
                { k: "Governance", v: "RBAC & SSL Controls" },
              ].map((tile) => (
                <div key={tile.k} style={{ padding: "10px 12px", borderRadius: 10, background: "#FFFFFF", border: "1px solid #E2E8F0" }}>
                  <div style={{ fontSize: 9.5, fontWeight: 700, color: "#2563EB", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                    {tile.k}
                  </div>
                  <div style={{ fontSize: 11.5, fontWeight: 700, color: "#0F172A", marginTop: 2 }}>
                    {tile.v}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
      <div className="panel-bottom">
        <span>
          <ShieldCheck />
          {chapter.footer}
        </span>
      </div>
    </>
  );
}

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const INTRO = 1;
const CHAPTER = 5;
const FINALE_OFFSET = 4.2;
const FINALE_HOLD = 0.8;

function RichLines({ text }: { text: EmphasisText }) {
  return (
    <>
      {text.lines.map((line, i) => {
        const at = text.emphasis ? line.indexOf(text.emphasis) : -1;
        return (
          <Fragment key={i}>
            {i > 0 && <br />}
            {at < 0 ? (
              line
            ) : (
              <>
                {line.slice(0, at)}
                <em>{text.emphasis}</em>
                {line.slice(at + text.emphasis!.length)}
              </>
            )}
          </Fragment>
        );
      })}
    </>
  );
}

export type DimensionalWorkflowHeroProps = {
  content: ScrollExperienceContent;
  accent?: string;
  className?: string;
  style?: CSSProperties;
  motion?: ScrollExperienceMotion;
};

export default function DimensionalWorkflowHero({
  content,
  motion,
  accent = "#2563EB",
  className = "",
  style,
}: DimensionalWorkflowHeroProps) {
  const instanceId = `dimensional-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const chapters = content.chapters;
  const count = chapters.length;
  const viewportsPerChapter = Number.isFinite(motion?.viewportsPerChapter)
    ? Math.max(0.5, motion!.viewportsPerChapter!)
    : 1.05;
  const maxChapterScroll = Number.isFinite(motion?.maxChapterScroll)
    ? Math.max(400, motion!.maxChapterScroll!)
    : 950;
  const scrub = Number.isFinite(motion?.scrub) ? Math.max(0, motion!.scrub!) : 0.55;
  const finaleAt = INTRO + (count - 1) * CHAPTER + FINALE_OFFSET;

  const root = useRef<HTMLDivElement>(null);
  const timeline = useRef<gsap.core.Timeline | null>(null);
  const position = useRef(-1);
  const restorePosition = useRef<number | null>(null);
  const [geometryRevision, setGeometryRevision] = useState(0);
  const stableProgress = useRef(0);
  const stableActive = useRef(false);
  const resizeProgress = useRef<number | null>(null);
  const rebuilding = useRef(false);

  const timeFor = (tl: gsap.core.Timeline, at: number) =>
    at < 0 ? 0 : at >= count ? finaleAt + 0.85 : tl.labels[`flow-${at}`];

  const scrollToPosition = (at: number, behavior: ScrollBehavior) => {
    const tl = timeline.current;
    const trigger = tl?.scrollTrigger;
    if (tl && trigger) {
      window.scrollTo({
        top: trigger.start + (timeFor(tl, at) / tl.duration()) * (trigger.end - trigger.start),
        behavior,
      });
      return;
    }
    const element = root.current;
    const target =
      at < 0
        ? element
        : at >= count
          ? element?.querySelector(".flow-finale")
          : element?.querySelector(`[data-chapter="${at}"]`);
    target?.scrollIntoView({ behavior: "instant", block: "start" });
  };

  useIsomorphicLayoutEffect(() => {
    if (!count || !root.current) return;
    const element = root.current;
    const ctx = gsap.context(() => {
      const viewport = element.querySelector<HTMLElement>(".viewport")!;
      const scene = element.querySelector<HTMLElement>(".scene")!;
      let panelFit = 0.85;
      let stageY = 0.47;
      let layout = "desktop";
      let fittedWidth = 0;
      let fittedHeight = 0;
      let fittedCopyBottom = 0;
      let fittedWindowWidth = 0;
      let fittedWindowHeight = 0;

      const copyBottom = () =>
        Math.max(
          ...Array.from(
            element.querySelectorAll<HTMLElement>(".intro,.flow-copy"),
            (copy) => copy.offsetTop + copy.offsetHeight,
          ),
        );

      const fitScene = () => {
        const width = element.clientWidth;
        const height = window.innerHeight;
        layout = height < 500 ? "short" : width <= 900 ? "phone" : "desktop";
        element.dataset.layout = layout;
        const sceneHeight = viewport.clientHeight;
        fittedWidth = width;
        fittedHeight = sceneHeight;
        fittedWindowWidth = window.innerWidth;
        fittedWindowHeight = window.innerHeight;
        fittedCopyBottom = copyBottom();
        if (layout === "phone") {
          const top = fittedCopyBottom + 28;
          const bottom = sceneHeight - 82;
          panelFit = Math.max(0.22, Math.min((width * 0.86) / 800, (bottom - top) / 470, 0.74));
          stageY =
            Math.min(sceneHeight - 82 - 235 * panelFit, Math.max(top + 235 * panelFit, sceneHeight * 0.63)) /
            sceneHeight;
        } else if (layout === "short") {
          panelFit = Math.min((width * 0.48) / 800, (sceneHeight - 110) / 470);
          stageY = 0.48;
        } else {
          panelFit = width < 1100 ? 0.64 : 0.84;
          stageY = 0.47;
        }
        element.style.setProperty("--panel-fit", String(panelFit));
        element.style.setProperty("--stage-y", `${stageY * 100}%`);
      };

      fitScene();
      const media = gsap.matchMedia();
      const sections = [...element.querySelectorAll<HTMLElement>(".service-chapter")];
      let scaleFrame = 0;
      const resize = new ResizeObserver(() => {
        cancelAnimationFrame(scaleFrame);
        scaleFrame = requestAnimationFrame(() => {
          sections.forEach((section) => {
            const width = section.querySelector<HTMLElement>(".stage")?.clientWidth ?? section.clientWidth;
            const scale = String(Math.min(1, width / 800));
            if (section.style.getPropertyValue("--panel-scale") !== scale) {
              section.style.setProperty("--panel-scale", scale);
            }
          });
        });
      });
      sections.forEach((section) => {
        const st = section.querySelector(".stage");
        if (st) resize.observe(st);
      });

      media.add("(min-width: 1px)", () => {
        element.classList.remove("simple");
        fitScene();

          const panels = [...element.querySelectorAll<HTMLElement>(".flow-panel")];
          const copies = [...element.querySelectorAll<HTMLElement>(".flow-copy")];
          const stages = [...element.querySelectorAll<HTMLElement>(".stage")];
          const nav = [...element.querySelectorAll<HTMLButtonElement>(".chapter-nav button")];
          const mid = (count - 1) / 2;
          const midIndex = Math.round(mid);

          const stageAt = (left: number, top: number) => ({
            x: (_: number, el: HTMLElement) => scene.clientWidth * left - el.offsetLeft,
            y: (_: number, el: HTMLElement) => scene.clientHeight * top - el.offsetTop,
          });

          gsap.set(stages, { xPercent: -50, yPercent: -50, x: 0, y: 0 });
          gsap.set(panels, {
            xPercent: -50,
            yPercent: -50,
            transformPerspective: 1500,
            transformOrigin: "50% 50%",
          });
          panels.forEach((p, i) =>
            gsap.set(p, {
              x:
                layout === "desktop"
                  ? 60 + (i - mid) * (scene.clientWidth < 1100 ? 120 : 220)
                  : (i - mid) * Math.min(40, scene.clientWidth * 0.08),
              y: layout === "desktop" ? 35 + (i === midIndex ? -10 : 35) : i === midIndex ? -6 : 10,
              z: -i * 100,
              rotationY: -32,
              rotationX: 12,
              rotationZ: -3,
              scale: layout === "desktop" ? (scene.clientWidth < 1100 ? 0.52 : 0.67) : panelFit * 0.8,
              autoAlpha: i === 0 ? 1 : 0.9,
              zIndex: count - i,
            }),
          );

          for (let pass = 0; pass < 3 && count > 1; pass++) {
            const overflow =
              panels[count - 1].getBoundingClientRect().right -
              viewport.getBoundingClientRect().right +
              (layout === "desktop" ? 40 : 12);
            if (overflow <= 1) break;
            panels.forEach((p, i) => gsap.set(p, { x: `-=${(overflow * i) / (count - 1)}` }));
          }
          gsap.set(copies, { autoAlpha: 0, y: 20 });
          gsap.set(".flow-finale", { autoAlpha: 0, y: 30 });
          chapters.forEach((chapter, i) => {
            if (chapter.kind !== "build") return;
            const scenes = panels[i].querySelectorAll<HTMLElement>(".build-scene");
            gsap.set(scenes, { autoAlpha: 0, x: 35 });
            if (scenes[0]) gsap.set(scenes[0], { autoAlpha: 1, x: 0 });
          });

          let ownedTrigger: ScrollTrigger | undefined;
          const tl = gsap.timeline({
            defaults: { ease: "power2.inOut" },
            onUpdate() {
              if (
                !rebuilding.current &&
                element.clientWidth === fittedWidth &&
                viewport.clientHeight === fittedHeight
              ) {
                stableProgress.current = this.progress();
                stableActive.current = !!ownedTrigger?.isActive;
              }
              const time = this.time();
              const active =
                time < INTRO - 0.3 || time >= finaleAt
                  ? -1
                  : Math.min(count - 1, Math.max(0, Math.floor((time - INTRO) / CHAPTER)));
              position.current = time >= finaleAt ? count : active;
              nav.forEach((button, i) => {
                button.classList.toggle("active", i === active);
                if (i === active) button.setAttribute("aria-current", "step");
                else button.removeAttribute("aria-current");
              });
              copies.forEach((copy, i) => copy.setAttribute("aria-hidden", String(i !== active)));
            },
            scrollTrigger: {
              trigger: element.querySelector(".experience-section"),
              start: "top top",
              end: () =>
                `+=${Math.min(viewport.clientHeight * viewportsPerChapter, maxChapterScroll) * count}`,
              pin: viewport,
              scrub,
              invalidateOnRefresh: true,
            },
          });
          timeline.current = tl;
          ownedTrigger = tl.scrollTrigger;

          tl.to(".intro", { autoAlpha: 0, y: -40, duration: 0.65 }, 0).to(
            stages,
            { ...stageAt(layout === "phone" ? 0.5 : layout === "short" ? 0.75 : 0.67, stageY), duration: 1 },
            0,
          );

          chapters.forEach((chapter, i) => {
            const t = INTRO + i * CHAPTER;
            tl.addLabel(`flow-${i}`, t + 0.6);
            panels.forEach((panel, j) =>
              tl.to(
                panel,
                {
                  x: j === i ? 0 : j < i ? -580 : 530,
                  y: j === i ? 0 : 40,
                  z: j === i ? 50 : -500,
                  rotationY: j === i ? -8 : j < i ? 35 : -35,
                  rotationX: j === i ? 5 : 12,
                  rotationZ: 0,
                  scale: () => (j === i ? panelFit : panelFit * 0.74),
                  autoAlpha: j === i ? 1 : 0,
                  zIndex: j === i ? 10 : 1,
                  duration: 1,
                },
                t - 0.7,
              ),
            );
            tl.to(copies[i], { autoAlpha: 1, y: 0, duration: 0.55 }, t);
            const items = copies[i].querySelectorAll("li");

            if (chapter.kind === "build") {
              const scenes = [...panels[i].querySelectorAll<HTMLElement>(".build-scene")];
              scenes.forEach((sc, j) => {
                const at = t + 0.35 + j * 1.08;
                if (j > 0)
                  tl.to(scenes[j - 1], { autoAlpha: 0, x: -35, duration: 0.35 }, at).to(
                    sc,
                    { autoAlpha: 1, x: 0, duration: 0.45 },
                    at + 0.1,
                  );
                if (items[j]) tl.to(items[j], { opacity: 1, duration: 0.3 }, at);
              });
            } else {
              const sig = panels[i].querySelector(".signal");
              if (sig) {
                tl.fromTo(
                  sig,
                  { strokeDashoffset: 0 },
                  { strokeDashoffset: -290, duration: 3.4, ease: "none", immediateRender: false },
                  t + 0.3,
                );
              }
              chapter.steps.forEach((_, j) => {
                const at = t + 0.4 + j * 0.9;
                const faces = panels[i].querySelectorAll(`.node[data-step="${j}"] .node-face`);
                const glows = panels[i].querySelectorAll(`.node[data-step="${j}"] .node-glow`);
                if (!faces.length) return;
                tl.to(faces, { z: 45, y: -8, scale: 1.04, duration: 0.28 }, at)
                  .to(glows, { opacity: 1, duration: 0.28 }, at)
                  .to(faces, { z: 0, y: 0, scale: 1, duration: 0.25 }, at + 0.45)
                  .to(glows, { opacity: 0, duration: 0.25 }, at + 0.45);
                if (items[j]) tl.to(items[j], { opacity: 1, duration: 0.25 }, at);
              });
            }
            tl.to(copies[i], { autoAlpha: 0, y: -20, duration: 0.4 }, t + 3.8);
          });

          tl.to(stages, { ...stageAt(0.5, 0.5), duration: 1.1 }, finaleAt).to(
            ".chapter-nav,.scroll-hint",
            { autoAlpha: 0, duration: 0.5 },
            finaleAt,
          );
          panels.forEach((p, i) =>
            tl.to(
              p,
              {
                x: () => (i - mid) * Math.min(320, scene.clientWidth * 0.25),
                y: i === midIndex ? 145 : -95,
                z: -200,
                scale: () => (layout === "desktop" ? 0.57 : panelFit * 0.8),
                rotationY: (i - mid) * -12,
                rotationX: 5,
                rotationZ: (i - mid) * 2,
                autoAlpha: 0.16,
                duration: 1.1,
              },
              finaleAt,
            ),
          );
          tl.to(".flow-finale", { autoAlpha: 1, y: 0, duration: 0.85 }, finaleAt + 0.55).to(
            {},
            { duration: FINALE_HOLD },
          );

          const trigger = tl.scrollTrigger!;
          let resumeProgress: number | null = null;
          const rememberProgress = () => {
            resumeProgress =
              !rebuilding.current &&
              element.clientWidth === fittedWidth &&
              viewport.clientHeight === fittedHeight &&
              stableActive.current
                ? stableProgress.current
                : null;
          };
          const restoreProgress = () => {
            if (resumeProgress === null) return;
            const progress = resumeProgress;
            resumeProgress = null;
            window.scrollTo({
              top: trigger.start + progress * (trigger.end - trigger.start),
              behavior: "instant",
            });
          };
          ScrollTrigger.addEventListener("refreshInit", rememberProgress);
          ScrollTrigger.addEventListener("refresh", restoreProgress);

          return () => {
            element.classList.add("simple");
            ScrollTrigger.removeEventListener("refreshInit", rememberProgress);
            ScrollTrigger.removeEventListener("refresh", restoreProgress);
            timeline.current = null;
            copies.forEach((c) => c.removeAttribute("aria-hidden"));
            nav.forEach((n) => {
              n.classList.remove("active");
              n.removeAttribute("aria-current");
            });
          };
        },
      );

      let mounted = true;
      let rebuildTimer: ReturnType<typeof setTimeout> | undefined;
      const scheduleRebuild = () => {
        if (!mounted || element.classList.contains("simple")) return;
        if (!rebuilding.current) resizeProgress.current = stableActive.current ? stableProgress.current : null;
        rebuilding.current = true;
        clearTimeout(rebuildTimer);
        rebuildTimer = setTimeout(() => {
          if (mounted) setGeometryRevision((revision) => revision + 1);
        }, 120);
      };
      const viewportResize = new ResizeObserver(() => {
        if (
          Math.abs(element.clientWidth - fittedWidth) > 1 ||
          Math.abs(viewport.clientHeight - fittedHeight) > 1
        ) {
          scheduleRebuild();
        }
      });
      viewportResize.observe(element);
      viewportResize.observe(viewport);

      const browserResize = () => {
        if (
          Math.abs(window.innerWidth - fittedWindowWidth) > 1 ||
          Math.abs(window.innerHeight - fittedWindowHeight) > 1
        ) {
          scheduleRebuild();
        }
      };
      window.addEventListener("resize", browserResize);
      window.addEventListener("orientationchange", scheduleRebuild);
      window.visualViewport?.addEventListener("resize", browserResize);

      let frame = 0;
      if (resizeProgress.current !== null) {
        const progress = resizeProgress.current;
        resizeProgress.current = null;
        restorePosition.current = null;
        frame = requestAnimationFrame(() => {
          if (!mounted) return;
          ScrollTrigger.refresh();
          const tl = timeline.current;
          const trigger = tl?.scrollTrigger;
          if (tl && trigger) {
            trigger.scroll(trigger.start + progress * (trigger.end - trigger.start));
            tl.progress(progress);
            stableProgress.current = progress;
            stableActive.current = trigger.isActive;
          }
          rebuilding.current = false;
        });
      } else if (restorePosition.current !== null) {
        const at = restorePosition.current;
        restorePosition.current = null;
        frame = requestAnimationFrame(() => {
          if (!mounted) return;
          ScrollTrigger.refresh();
          scrollToPosition(at, "instant");
          rebuilding.current = false;
        });
      } else {
        rebuilding.current = false;
      }

      document.fonts?.ready.then(() => {
        if (!mounted) return;
        if (Math.abs(copyBottom() - fittedCopyBottom) > 1) scheduleRebuild();
        else ScrollTrigger.refresh();
      });

      return () => {
        if (!rebuilding.current && timeline.current && restorePosition.current === null) {
          restorePosition.current = position.current;
        }
        mounted = false;
        clearTimeout(rebuildTimer);
        cancelAnimationFrame(frame);
        cancelAnimationFrame(scaleFrame);
        resize.disconnect();
        viewportResize.disconnect();
        window.removeEventListener("resize", browserResize);
        window.removeEventListener("orientationchange", scheduleRebuild);
        window.visualViewport?.removeEventListener("resize", browserResize);
        media.revert();
      };
    }, element);

    return () => ctx.revert();
  }, [content, viewportsPerChapter, maxChapterScroll, scrub, geometryRevision]);

  if (!count) return null;

  return (
    <div
      ref={root}
      className={`af-experience simple ${className}`}
      style={{ ...(accent ? { "--color-hero-accent": accent } : {}), ...style } as CSSProperties}
    >
      <style>{heroStyles}</style>
      <a
        className="skip"
        href={content.skip.target}
        onClick={(e) => {
          if (!content.skip.target.startsWith("#")) return;
          e.preventDefault();
          const target = document.getElementById(content.skip.target.slice(1));
          requestAnimationFrame(() => {
            target?.scrollIntoView({ behavior: "smooth" });
            target?.focus({ preventScroll: true });
          });
        }}
      >
        {content.skip.label}
      </a>

      <section className="experience-section" id={instanceId} aria-label={content.ariaLabel}>
        <div className="viewport">
          <div className="scene">
            <div className="ambient" />

            <div className="intro">
              <p className="eyebrow">
                <span />
                {content.intro.eyebrow}
              </p>
              <h1>
                <RichLines text={content.intro.title} />
              </h1>
              <p className="intro-description">
                {content.intro.description.map((line, i) => (
                  <Fragment key={i}>
                    {i > 0 && <br />}
                    {line}
                  </Fragment>
                ))}
              </p>
              <div className="intro-actions">
                <button type="button" className="primary" onClick={() => scrollToPosition(0, "smooth")}>
                  {content.intro.cta} <span aria-hidden="true">↓</span>
                </button>
                {content.intro.secondaryCta && (
                  <a
                    className="secondary-jump"
                    href={content.intro.secondaryCta.href}
                    onClick={(e) => {
                      const href = content.intro.secondaryCta?.href || "";
                      if (!href.startsWith("#")) return;
                      e.preventDefault();
                      document.getElementById(href.slice(1))?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    {content.intro.secondaryCta.label}
                  </a>
                )}
              </div>
            </div>

            <div className="chapter-copy">
              {chapters.map((chapter, i) => (
                <section
                  className="service-chapter"
                  id={`${instanceId}-flow-${i}`}
                  data-chapter={i}
                  key={chapter.name}
                  style={{ "--accent": chapter.color } as CSSProperties}
                >
                  <article className="flow-copy">
                    <p className="eyebrow">{chapter.tag}</p>
                    <h2>
                      {chapter.title.map((line, j) => (
                        <span key={line}>
                          {j > 0 && <br />}
                          {line}
                        </span>
                      ))}
                    </h2>
                    <p className="flow-description">{chapter.description}</p>
                    <ol>
                      {chapter.steps.map((step) => (
                        <li key={step.title}>
                          <span aria-hidden="true">•</span>
                          <div>
                            <h3>{step.title}</h3>
                            <p>{step.body}</p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </article>
                  <div className="stage" aria-hidden="true">
                    <div className="world">
                      <div
                        className={`flow-panel diagram-${i}${
                          chapter.kind === "build" ? " development-panel" : ""
                        }`}
                      >
                        {chapter.kind === "build" ? (
                          chapter.panel ?? <Pulse41DevelopmentPanel chapter={chapter} />
                        ) : (
                          <WorkflowPanel chapter={chapter} />
                        )}
                      </div>
                    </div>
                  </div>
                </section>
              ))}
            </div>

            <div className="flow-finale">
              <p className="eyebrow">{content.finale.eyebrow}</p>
              <h2>
                <RichLines text={content.finale.title} />
              </h2>
              <a
                className="primary"
                href={content.finale.cta.href}
                onClick={(e) => {
                  const href = content.finale.cta.href;
                  if (!href.startsWith("#")) return;
                  e.preventDefault();
                  document.getElementById(href.slice(1))?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                {content.finale.cta.label} <span aria-hidden="true">↓</span>
              </a>
            </div>

            <nav className="chapter-nav" aria-label={content.navLabel}>
              {chapters.map((chapter, i) => (
                <button
                  type="button"
                  aria-controls={`${instanceId}-flow-${i}`}
                  key={chapter.name}
                  onClick={() => scrollToPosition(i, "smooth")}
                >
                  {chapter.name}
                  <i />
                </button>
              ))}
            </nav>

            <div className="experience-footer">
              <span className="demo-label">{content.footer.disclaimer}</span>
              <span className="scroll-hint">
                {content.footer.scrollHint} <b aria-hidden="true">↓</b>
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
