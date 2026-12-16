"use client"

import * as React from "react"
import { Download, ArrowDown } from "lucide-react"

export type HelixProject = {
  /** Editorial image, ~3:2 aspect ratio. */
  src: string
  /** Caption under the card in the closing grid. */
  title: string
  /** Optional subtitle/tag shown in the closing grid. */
  subtitle?: string
  /** Optional destination link for the closing grid card. */
  href?: string
}

export interface HelixRibbonHeroProps {
  /** Stage height. Must be a definite length. */
  height?: string
  /** Screen heights of scroll the story takes. */
  screens?: number
  /** First line of the headline. */
  greeting?: string
  /** Second line, set under the first. */
  name?: string
  portrait?: string
  portraitAlt?: string
  /** Optional custom visual node (e.g. official brand logo) rendered in the portrait slot. */
  portraitNode?: React.ReactNode
  /** Up to twelve ride the ribbon; the first six fill the closing grid. */
  projects?: HelixProject[]
  /** Small label beside the headline. */
  count?: string
  bio?: string
  scrollHint?: string
  /** Direct 1-click PDF download button in the hero bar. */
  downloadCta?: { label: string; href: string; filename?: string }
  /** Field colour. */
  background?: string
  /** Type colour. */
  foreground?: string
  /** Accent colour. */
  accent?: string
  autoPlay?: boolean
  /** Google Fonts stylesheet, or null to bring your own Anton and Inter Tight. */
  fontHref?: string | null
  className?: string
}

const FONT_HREF =
  "https://fonts.googleapis.com/css2?family=Anton&family=Inter+Tight:wght@500;600;700&display=swap"

export const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v)
export const seg = (p: number, a: number, b: number) => clamp01((p - a) / (b - a))
export const easeInOut = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
export const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)
export const easeSine = (t: number) => 0.5 - 0.5 * Math.cos(Math.PI * t)

export const PHASE = {
  bio: [0, 0.08],
  split: [0.08, 0.36],
  helix: [0.02, 0.62],
  grid: [0.53, 0.65],
  gridStagger: 0.025,
  gridScroll: [0.8, 1],
}

export const HELIX = { perTurn: 7, slices: 4, pitch: 1.34, tiltZ: -17, tiltX: -9 }

export function headline(p: number) {
  const t = easeInOut(seg(p, PHASE.split[0], PHASE.split[1]))
  return { l1: t, l2: -t, gone: t >= 1 }
}

export function helix(p: number) {
  const t = seg(p, PHASE.helix[0], PHASE.helix[1])
  return {
    rise: easeSine(t) * 0.35 + t * 0.65,
    spin: -0.85 * Math.PI + t * 2.1 * Math.PI,
    t,
  }
}

export function gridCard(p: number, i: number) {
  const a = PHASE.grid[0] + i * PHASE.gridStagger
  return easeOut(seg(p, a, a + (PHASE.grid[1] - PHASE.grid[0])))
}

export function gridScroll(p: number) {
  return easeInOut(seg(p, PHASE.gridScroll[0], PHASE.gridScroll[1]))
}

export const AUTO = { play: 10000, hold: 2400, rewind: 3400, rest: 1600 }
export function autoProgress(ms: number) {
  const cycle = AUTO.play + AUTO.hold + AUTO.rewind + AUTO.rest
  const m = ((ms % cycle) + cycle) % cycle
  if (m < AUTO.play) return easeSine(m / AUTO.play)
  if (m < AUTO.play + AUTO.hold) return 1
  if (m < AUTO.play + AUTO.hold + AUTO.rewind)
    return 1 - easeSine((m - AUTO.play - AUTO.hold) / AUTO.rewind)
  return 0
}

const CSS = [
  ".hrh-root{position:relative;width:100%;isolation:isolate}",
  ".hrh-root img{max-width:none;display:block}",
  ".hrh-stage{position:sticky;top:0;overflow:hidden;color:var(--hrh-fg);background:var(--hrh-bg);--hrh-g:clamp(18px,2.8vw,40px);font-family:'Inter Tight',var(--font-inter,ui-sans-serif,system-ui,sans-serif)}",
  ".hrh-view{position:absolute;inset:0;perspective-origin:50% 52%}",
  ".hrh-scene{position:absolute;left:50%;top:52%;width:0;height:0;transform-style:preserve-3d}",
  ".hrh-screw,.hrh-group{position:absolute;left:0;top:0;width:0;height:0;transform-style:preserve-3d}",
  ".hrh-slice{position:absolute;left:0;top:0;transform-origin:0 0;background-repeat:no-repeat;backface-visibility:hidden}",
  ".hrh-line{position:absolute;left:0;top:0;width:max-content;white-space:nowrap;font-family:Anton,Impact,'Arial Narrow',var(--font-inter,sans-serif);font-weight:400;line-height:1;letter-spacing:-0.005em;text-transform:uppercase}",
  ".hrh-ch{display:inline-block}",
  ".hrh-port{position:absolute;left:0;top:0;overflow:hidden;background:#0F172A;border:1.5px solid rgba(147,197,253,0.35);border-radius:10px;display:flex;align-items:center;justify-content:center}",
  ".hrh-root:not([data-ready=true]) .hrh-view,.hrh-root:not([data-ready=true]) .hrh-count,.hrh-root:not([data-ready=true]) .hrh-fade{visibility:hidden}",
  ".hrh-root[data-ready=true] .hrh-ch{animation:hrh-rise .7s cubic-bezier(.2,.75,.2,1) both}",
  ".hrh-root[data-ready=true] .hrh-port{animation:hrh-port .8s cubic-bezier(.2,.75,.2,1) .32s both}",
  ".hrh-port img{width:100%;height:100%;object-fit:cover;object-position:center top}",
  ".hrh-root[data-ready=true] .hrh-fade{animation:hrh-fade .7s ease-out .5s both}",
  ".hrh-foot{position:absolute;left:0;right:0;bottom:0;z-index:6;display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:20px;padding:var(--hrh-g)}",
  ".hrh-foot-left{display:flex;flex-direction:column;gap:14px;max-width:34em}",
  ".hrh-bio{margin:0;font-size:clamp(14px,1.25vw,17px);font-weight:500;line-height:1.45;color:rgba(248,250,252,0.86)}",
  ".hrh-actions{display:flex;flex-wrap:wrap;align-items:center;gap:12px}",
  ".hrh-pdf-btn{display:inline-flex;align-items:center;gap:8px;padding:11px 18px;border-radius:8px;background:var(--hrh-accent);color:#FFFFFF;font-size:13px;font-weight:700;letter-spacing:0.01em;text-decoration:none;transition:background-color .2s,transform .15s}",
  ".hrh-pdf-btn:hover{background:#2563EB;transform:translateY(-1px)}",
  ".hrh-hint{display:inline-flex;align-items:center;gap:8px;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;line-height:1;white-space:nowrap;color:#93C5FD}",
  ".hrh-count{position:absolute;left:0;top:0;z-index:3;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;line-height:1;white-space:nowrap;color:#93C5FD}",
  ".hrh-grid{position:absolute;inset:0;z-index:5;pointer-events:none}",
  ".hrh-card{position:absolute;left:0;top:0;opacity:0}",
  ".hrh-card a{display:block;color:inherit;text-decoration:none;pointer-events:auto}",
  ".hrh-card-img{position:relative;overflow:hidden;background:#0F172A;border-radius:10px;border:1px solid rgba(203,213,225,0.22)}",
  ".hrh-card-img img{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;transition:transform .35s ease}",
  ".hrh-card a:hover .hrh-card-img img{transform:scale(1.03)}",
  ".hrh-cap{display:flex;justify-content:space-between;align-items:center;padding-top:10px;font-size:11.5px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;line-height:1.2;color:#F8FAFC}",
  ".hrh-cap span:last-child{color:#93C5FD;font-family:ui-monospace,SFMono-Regular,Menlo,monospace}",
  "@keyframes hrh-rise{from{transform:translateY(60%);filter:blur(12px);opacity:0}60%{opacity:1}to{transform:none;filter:blur(0);opacity:1}}",
  "@keyframes hrh-port{from{clip-path:inset(0 0 100% 0);filter:blur(8px)}to{clip-path:inset(0 0 0 0);filter:blur(0)}}",
  "@keyframes hrh-fade{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}",
  "@media (max-width:719px){.hrh-hint{display:none}.hrh-bio{font-size:13.5px;line-height:1.4}}",
].join("\n")

const px = (v: number) => v.toFixed(2) + "px"

export default function HelixRibbonHero({
  height = "100svh",
  screens = 3.5,
  greeting = "Welcome to",
  name = "Pulse41",
  portrait = "/images/founder/kashif-hussain-keynote.jpg",
  portraitAlt = "Pulse41 official brand mark",
  portraitNode,
  projects = [],
  count = "( US & INTERNATIONAL )",
  bio = "US-focused technology, AI, and business solutions company combining software engineering, applied AI, digital marketing, and operational delivery.",
  scrollHint = "Scroll to explore",
  downloadCta = {
    label: "Download Company Profile (PDF)",
    href: "/api/company-profile-pdf",
    filename: "Pulse41-Company-Profile.pdf",
  },
  background = "#1E293B",
  foreground = "#F8FAFC",
  accent = "#3B82F6",
  autoPlay = false,
  fontHref = FONT_HREF,
  className,
}: HelixRibbonHeroProps) {
  const rootRef = React.useRef<HTMLElement | null>(null)
  const stageRef = React.useRef<HTMLDivElement | null>(null)
  const viewRef = React.useRef<HTMLDivElement | null>(null)
  const groupRef = React.useRef<HTMLDivElement | null>(null)
  const screwRef = React.useRef<HTMLDivElement | null>(null)
  const l1Ref = React.useRef<HTMLDivElement | null>(null)
  const l2Ref = React.useRef<HTMLDivElement | null>(null)
  const portRef = React.useRef<HTMLDivElement | null>(null)
  const countRef = React.useRef<HTMLDivElement | null>(null)
  const footRef = React.useRef<HTMLDivElement | null>(null)
  const gridRef = React.useRef<HTMLDivElement | null>(null)

  // Repeat projects up to 12 for a full, continuous 3D helix ribbon; first 6 land in the closing grid.
  const ribbon = React.useMemo(() => {
    if (!projects.length) return []
    const filled: HelixProject[] = []
    while (filled.length < 12) {
      filled.push(...projects)
    }
    return filled.slice(0, 12).reverse()
  }, [projects])

  const tiles = React.useMemo(() => projects.slice(0, 6), [projects])
  const [ready, setReady] = React.useState(false)

  React.useEffect(() => {
    let live = true
    const go = () => live && setReady(true)
    const fonts = typeof document !== "undefined" ? document.fonts : undefined
    const t = window.setTimeout(go, 1800)
    if (fonts) {
      Promise.all([fonts.load("400 100px Anton"), fonts.load("700 13px 'Inter Tight'")])
        .catch(() => undefined)
        .then(go)
    } else go()
    return () => {
      live = false
      window.clearTimeout(t)
    }
  }, [])

  React.useEffect(() => {
    const root = rootRef.current
    const stage = stageRef.current
    const view = viewRef.current
    const group = groupRef.current
    const screw = screwRef.current
    const l1 = l1Ref.current
    const l2 = l2Ref.current
    const port = portRef.current
    const countEl = countRef.current
    const foot = footRef.current
    const grid = gridRef.current
    if (
      !ready ||
      !root ||
      !stage ||
      !view ||
      !group ||
      !screw ||
      !l1 ||
      !l2 ||
      !port ||
      !countEl ||
      !foot ||
      !grid
    )
      return

    const slices = Array.from(screw.children) as HTMLDivElement[]
    const cards = Array.from(grid.children) as HTMLDivElement[]
    const n = ribbon.length
    const S = HELIX.slices

    const L = {
      W: 0,
      H: 0,
      R: 0,
      cw: 0,
      ch: 0,
      pitch: 0,
      dTheta: 0,
      persp: 0,
      zHead: 0,
      l1x: 0,
      l2x: 0,
      cols: 3,
      slot: [] as { x: number; y: number }[],
      tw: 0,
      th: 0,
      gridH: 0,
      top: 0,
      g: 0,
    }

    const layout = () => {
      const W = stage.clientWidth
      const H = stage.clientHeight
      if (!W || !H) return
      L.W = W
      L.H = H
      const mobile = W < 720
      const g = parseFloat(getComputedStyle(foot).paddingLeft) || 24
      L.g = g

      // Helix geometry
      const U = Math.max(Math.min(W, H * 1.55), H * 0.6)
      L.cw = U * 0.39
      L.ch = L.cw / 1.5
      L.dTheta = (Math.PI * 2) / HELIX.perTurn
      L.R = L.cw / L.dTheta
      L.pitch = L.ch * HELIX.pitch
      L.persp = U * 1.05
      view.style.perspective = px(L.persp)
      const sw = 2 * L.R * Math.sin(L.dTheta / S / 2)
      const dy = (L.pitch * (L.dTheta / S)) / (Math.PI * 2)
      const skew = (Math.atan2(dy, sw) * 180) / Math.PI

      for (let k = 0; k < slices.length; k++) {
        const back = k % 2
        const i = Math.floor(k / (2 * S))
        const j = Math.floor(k / 2) % S
        const a = i * L.dTheta + (j + 0.5) * (L.dTheta / S)
        const y = -(L.pitch * a) / (Math.PI * 2)
        const el = slices[k]
        el.style.width = px(sw + 2)
        el.style.height = px(L.ch)
        el.style.backgroundSize = px(sw * S) + " " + px(L.ch)
        el.style.backgroundPosition = px(1 - (back ? S - 1 - j : j) * sw) + " 0px"
        el.style.transform =
          "rotateY(" +
          ((a * 180) / Math.PI).toFixed(3) +
          "deg) translate3d(" +
          px(-sw / 2 - 1) +
          "," +
          px(y - L.ch / 2 + dy / 2) +
          "," +
          px(L.R) +
          ") skewY(" +
          (-skew).toFixed(3) +
          "deg)" +
          (back ? " translateX(" + px(sw + 2) + ") rotateY(180deg)" : "")
      }

      // Headline + portrait sizing using deterministic canvas text measurement (immune to 3D/reflow loops)
      L.zHead = -L.R * 0.45
      const s = L.persp / (L.persp - L.zHead)
      const measureCanvas = document.createElement("canvas")
      const mCtx = measureCanvas.getContext("2d")
      const computedFamily = getComputedStyle(l1).fontFamily || "Anton, Impact, sans-serif"
      let w1 = greeting.length * 46
      let w2 = name.length * 48
      let o2 = 0.55
      if (mCtx) {
        mCtx.font = `400 100px ${computedFamily}`
        w1 = Math.max(120, mCtx.measureText(greeting.toUpperCase()).width)
        w2 = Math.max(120, mCtx.measureText(name.toUpperCase()).width)
        const leadW = mCtx.measureText((greeting.split(" ")[0] + " ").toUpperCase()).width
        o2 = Math.min(leadW / 100, 1.45)
      }
      const cap = 0.86
      const base = 0.925
      const pw = portraitNode ? cap * 1.65 : cap * 0.92
      const gap = 0.14
      const lg = cap * 0.12
      const bw = Math.max(w1 / 100 + gap + pw, o2 + w2 / 100)
      const bh = cap * 2 + lg
      const f = Math.min((mobile ? 0.86 : 0.74) * (W / bw), (mobile ? 0.28 : 0.38) * (H / bh))
      const capH = cap * f
      const left = -(bw * f) / 2
      const topY = H * (mobile ? -0.1 : -0.07) - (bh * f) / 2
      const place = (el: HTMLElement, x: number, capTop: number) => {
        el.style.fontSize = px(f / s)
        el.dataset.x = String(x / s)
        el.dataset.y = String((capTop - base * f + capH) / s)
      }
      place(l1, left, topY)
      place(l2, left + o2 * f, topY + capH + lg * f)
      L.l1x = left
      L.l2x = left + o2 * f
      port.style.width = px((pw * f) / s)
      port.style.height = px(capH / s)
      port.dataset.x = String((left + (w1 / 100 + gap) * f) / s)
      port.dataset.y = String(topY / s)

      const ch = countEl.offsetHeight
      const baseline2 = topY + capH * 2 + lg * f
      if (mobile) {
        countEl.style.left = px(W / 2 + left)
        countEl.style.top = px(H * 0.52 + baseline2 + 18)
      } else {
        countEl.style.left = px(W / 2 + left)
        countEl.style.top = px(H * 0.52 + baseline2 - ch)
      }

      // Closing 6-card grid (with 72px fixed site navbar clearance)
      const cols = mobile ? 2 : 3
      const gx = mobile ? 12 : Math.round(g * 0.85)
      const gy = mobile ? 18 : Math.round(g * 1.0)
      const navH = 80
      L.cols = cols
      L.tw = (W - 2 * g - (cols - 1) * gx) / cols
      L.th = L.tw / 1.5
      const capRow = 24
      const rows = Math.ceil(tiles.length / cols)
      L.gridH = rows * (L.th + capRow) + (rows - 1) * gy
      L.top = navH + (mobile ? 12 : g * 0.4)
      L.slot = tiles.map((_, i) => ({
        x: g + (i % cols) * (L.tw + gx),
        y: Math.floor(i / cols) * (L.th + capRow + gy),
      }))
      cards.forEach((c) => {
        const img = c.querySelector(".hrh-card-img") as HTMLElement | null
        if (img) {
          img.style.width = px(L.tw)
          img.style.height = px(L.th)
        }
        c.style.width = px(L.tw)
      })
      draw(true)
    }

    let cur = 0
    let goal = 0
    const shade = new Float32Array(slices.length).fill(-1)

    const draw = (force?: boolean) => {
      const p = cur
      const { W, H } = L
      if (!W) return

      const hd = headline(p)
      const shift = W * 0.95
      const z = L.zHead
      const s = L.persp / (L.persp - z)
      const setHead = (el: HTMLElement, dx: number) => {
        const x = Number(el.dataset.x) + dx / s
        const y = Number(el.dataset.y)
        el.style.transform = "translate3d(" + px(x) + "," + px(y) + "," + px(z) + ")"
        el.style.opacity = hd.gone ? "0" : "1"
      }
      setHead(l1, hd.l1 * shift)
      setHead(port, hd.l1 * shift)
      setHead(l2, hd.l2 * shift)

      const bioT = seg(p, PHASE.bio[0], PHASE.bio[1])
      foot.style.opacity = String(1 - bioT)
      foot.style.transform = "translateY(" + px(bioT * 36) + ")"
      foot.style.pointerEvents = bioT > 0.5 ? "none" : "auto"

      const cT = seg(p, PHASE.split[0], PHASE.split[0] + 0.08)
      countEl.style.opacity = String(1 - cT)
      countEl.style.transform = "translateX(" + px(-cT * 30) + ")"

      // 3D Helix Ribbon
      const hx = helix(p)
      if (!n || hx.t <= 0 || hx.t >= 1) {
        group.style.visibility = "hidden"
      } else {
        group.style.visibility = "visible"
        const span = (L.pitch * ((n - 1) * L.dTheta)) / (Math.PI * 2)
        const reach = H / 2 + span / 2 + L.ch * 1.6
        const rise = reach - hx.rise * 2 * reach
        const phi = hx.spin
        const screwY = -(L.pitch * phi) / (Math.PI * 2)
        const centre = -(span / 2) + screwY
        group.style.transform =
          "translate3d(" +
          px(-W * 0.04) +
          "," +
          px(rise - centre) +
          "," +
          px(-L.R) +
          ") rotateZ(" +
          HELIX.tiltZ +
          "deg) rotateX(" +
          HELIX.tiltX +
          "deg)"
        screw.style.transform =
          "rotateY(" + ((phi * 180) / Math.PI).toFixed(3) + "deg) translateY(" + px(screwY) + ")"
        for (let k = 0; k < slices.length; k++) {
          const i = Math.floor(k / (2 * S))
          const j = Math.floor(k / 2) % S
          const a = i * L.dTheta + (j + 0.5) * (L.dTheta / S) + phi
          const c = k % 2 ? -Math.cos(a) : Math.cos(a)
          if (c < -0.05) continue
          const b = 0.68 + 0.32 * Math.max(0, c)
          if (force || Math.abs(b - shade[k]) > 0.015) {
            shade[k] = b
            slices[k].style.filter = "brightness(" + b.toFixed(3) + ")"
          }
        }
      }

      // Closing 6-card grid
      const scrollY = gridScroll(p)
      const avail = H - L.top - L.g
      const landY = H * 0.36
      const endY = L.gridH <= avail ? L.top + (avail - L.gridH) / 2 : H - L.g - L.gridH
      const baseY = landY + (endY - landY) * scrollY

      for (let i = 0; i < cards.length; i++) {
        const el = cards[i]
        const slot = L.slot[i]
        const t = gridCard(p, i)
        if (t <= 0) {
          el.style.opacity = "0"
          el.style.pointerEvents = "none"
          continue
        }
        const img = el.querySelector(".hrh-card-img") as HTMLElement | null
        const cap = el.querySelector(".hrh-cap") as HTMLElement | null
        const k = 1 - t
        const grow = 1 + 0.36 * k
        const w = L.tw * grow
        const h = L.th * grow
        const row = Math.floor(i / L.cols)
        const col = i % L.cols
        const sx = slot.x - (w - L.tw) / 2
        const sy = baseY + slot.y
        let fromX = sx
        let fromY = sy
        if (row > 0) fromY = H + h * 0.1
        else if (col === 0) fromX = -w * 1.05
        else if (col === L.cols - 1) fromX = W + w * 0.05
        else fromY = -h * 1.05
        const x = sx + (fromX - sx) * k
        const y = sy + (fromY - sy) * k
        if (img) {
          img.style.width = px(w)
          img.style.height = px(h)
          img.style.filter = k > 0.01 ? "blur(" + (k * 6).toFixed(2) + "px)" : ""
        }
        el.style.width = px(w)
        el.style.opacity = String(Math.min(1, t * 3))
        el.style.pointerEvents = t > 0.85 ? "auto" : "none"
        el.style.transform =
          "translate(" +
          px(x) +
          "," +
          px(y) +
          ") perspective(" +
          px(L.persp) +
          ") rotateX(" +
          (k * 14).toFixed(2) +
          "deg)"
        if (cap) cap.style.opacity = String(seg(t, 0.8, 1))
      }
    }

    const target = () => {
      const r = root.getBoundingClientRect()
      const run = r.height - stage.offsetHeight
      return run > 0 ? clamp01(-r.top / run) : 0
    }

    let auto = autoPlay && target() < 0.002
    let autoT0 = -1
    const INTRO = 1400
    const stop = () => {
      if (!auto) return
      auto = false
      goal = target()
    }

    let raf = 0
    let last = performance.now()
    const start = last
    const tick = (now: number) => {
      const dt = Math.min(64, now - last)
      last = now
      if (auto) {
        if (now - start > INTRO) {
          if (autoT0 < 0) autoT0 = now
          goal = autoProgress(now - autoT0)
        } else goal = 0
      } else goal = target()
      const k = 1 - Math.exp(-dt / (auto ? 40 : 105))
      cur += (goal - cur) * k
      if (Math.abs(goal - cur) < 0.00005) cur = goal
      draw()
      raf = visible ? requestAnimationFrame(tick) : 0
    }

    let visible = true
    const io = new IntersectionObserver((es) => {
      visible = es[es.length - 1].isIntersecting
      if (visible && !raf) {
        last = performance.now()
        raf = requestAnimationFrame(tick)
      }
    })
    io.observe(root)

    const onUser = () => stop()
    const onScroll = () => {
      if (auto && Math.abs(target() - 0) > 0.002) stop()
    }
    window.addEventListener("wheel", onUser, { passive: true })
    window.addEventListener("touchstart", onUser, { passive: true })
    window.addEventListener("keydown", onUser)
    window.addEventListener("scroll", onScroll, { passive: true })
    const ro = new ResizeObserver(() => layout())
    ro.observe(stage)

    layout()
    cur = auto ? 0 : target()
    draw(true)
    root.setAttribute("data-ready", "true")
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener("wheel", onUser)
      window.removeEventListener("touchstart", onUser)
      window.removeEventListener("keydown", onUser)
      window.removeEventListener("scroll", onScroll)
    }
  }, [ready, autoPlay, greeting, name, ribbon.length, tiles.length])

  const letters = (text: string, delay0: number) =>
    Array.from(text).map((c, i) => (
      <span key={i} className="hrh-ch" style={{ animationDelay: delay0 + i * 0.04 + "s" }}>
        {c === " " ? <span style={{ display: "inline-block", width: "0.14em" }} /> : c}
      </span>
    ))

  const firstWord = greeting.split(" ")[0]
  const restWords = greeting.slice(firstWord.length)

  return (
    <section
      ref={rootRef}
      className={"hrh-root" + (className ? " " + className : "")}
      style={{
        height: "calc(" + height + " * " + (screens + 1) + ")",
        ["--hrh-bg" as string]: background,
        ["--hrh-fg" as string]: foreground,
        ["--hrh-accent" as string]: accent,
      }}
      aria-label={greeting + " " + name}
    >
      {fontHref && <link rel="stylesheet" href={fontHref} />}
      <style>{CSS}</style>
      <div ref={stageRef} className="hrh-stage" style={{ height, width: "100%" }}>
        <div ref={viewRef} className="hrh-view">
          <div className="hrh-scene">
            <h1 ref={l1Ref} className="hrh-line" style={{ margin: 0 }} aria-label={greeting + " " + name}>
              <span data-lead="" style={{ display: "inline-block" }}>
                {letters(firstWord + " ", 0.06)}
              </span>
              {letters(restWords.trimStart(), 0.06 + (firstWord.length + 1) * 0.04)}
            </h1>
            <div ref={portRef} className="hrh-port">
              {portraitNode ? (
                portraitNode
              ) : (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={portrait}
                  alt={portraitAlt}
                  width={480}
                  height={600}
                  style={{ maxWidth: "none" }}
                  draggable={false}
                />
              )}
            </div>
            <div ref={l2Ref} className="hrh-line" aria-hidden="true">
              {letters(name, 0.28)}
            </div>
            <div ref={groupRef} className="hrh-group" aria-hidden="true" style={{ visibility: "hidden" }}>
              <div ref={screwRef} className="hrh-screw">
                {ribbon.flatMap((pr, i) =>
                  Array.from({ length: HELIX.slices * 2 }, (_, j) => (
                    <div
                      key={i + "-" + j}
                      className="hrh-slice"
                      style={{ backgroundImage: "url(" + JSON.stringify(pr.src) + ")" }}
                    />
                  )),
                )}
              </div>
            </div>
          </div>
        </div>

        <div ref={countRef} className="hrh-count">
          <span className="hrh-fade" style={{ display: "block" }}>
            {count}
          </span>
        </div>

        <div ref={gridRef} className="hrh-grid">
          {tiles.map((pr, i) => {
            const cardInner = (
              <>
                <div className="hrh-card-img">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={pr.src}
                    alt={pr.title}
                    width={720}
                    height={480}
                    style={{ maxWidth: "none" }}
                    loading="lazy"
                    draggable={false}
                  />
                </div>
                <div className="hrh-cap" style={{ opacity: 0 }}>
                  <span>{pr.title}</span>
                  <span>0{i + 1}</span>
                </div>
              </>
            )
            return (
              <div key={pr.title + i} className="hrh-card">
                {pr.href ? <a href={pr.href}>{cardInner}</a> : cardInner}
              </div>
            )
          })}
        </div>

        <div ref={footRef} className="hrh-foot">
          <div className="hrh-foot-left hrh-fade">
            <p className="hrh-bio">{bio}</p>
            {downloadCta && (
              <div className="hrh-actions">
                <a
                  href={downloadCta.href}
                  download={downloadCta.filename ?? "Pulse41-Company-Profile.pdf"}
                  className="hrh-pdf-btn"
                >
                  <Download className="w-4 h-4" />
                  <span>{downloadCta.label}</span>
                </a>
              </div>
            )}
          </div>
          <span className="hrh-hint hrh-fade">
            <span>{scrollHint}</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </section>
  )
}
