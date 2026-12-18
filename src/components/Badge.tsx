import { useEffect, useRef } from 'react'
import { profile } from '../data/profile'

interface P {
  x: number
  y: number
  px: number
  py: number
}

/**
 * 穿绳工牌：一根挂绳两端自上方出画，呈 V 形，
 * 工牌像晾衣服一样挂在 V 底挂扣上，绕挂点做单摆。
 * 固定时间步长（60Hz accumulator），不同刷新率下运动一致。
 */
export default function Badge() {
  const hostRef = useRef<HTMLDivElement>(null)
  const ropeRef = useRef<SVGPathElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<SVGCircleElement>(null)

  useEffect(() => {
    const host = hostRef.current
    const card = cardRef.current
    const rope = ropeRef.current
    const ring = ringRef.current
    if (!host || !card || !rope || !ring) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const N = 24
    const K = 12 // V 底挂点
    const DT = 1 / 60

    let pts: P[] = []
    let A = { x: 0, y: 0 }
    let B = { x: 0, y: 0 }
    let segLen = 20
    let W = 0
    let H = 0
    let scale = 1
    let ready = false
    let theta = 0.38
    let omega = 0
    let raf = 0
    let disposed = false
    let acc = 0
    let last = performance.now()
    const drag = { active: false, moved: 0, x: 0, y: 0 }

    const build = () => {
      W = host.clientWidth
      H = host.clientHeight
      if (W < 50 || H < 200) {
        ready = false
        return
      }
      ready = true
      const cx = W * 0.5
      A = { x: cx - W * 0.17, y: -H * 0.38 }
      B = { x: cx + W * 0.17, y: -H * 0.38 }
      scale = Math.min(1, H / 640, W / 560)
      // 静止时 V 底位于 0.27H 处
      const half = Math.hypot(H * 0.65, W * 0.17)
      segLen = half / (N / 2)
      const drop = reduced ? 0 : 190
      const V = { x: cx, y: A.y + H * 0.65 - drop }
      pts = []
      for (let i = 0; i <= N; i++) {
        const t = i / N
        const from = t <= 0.5 ? A : V
        const to = t <= 0.5 ? V : B
        const tt = t <= 0.5 ? t * 2 : (t - 0.5) * 2
        const x = from.x + (to.x - from.x) * tt
        const y = from.y + (to.y - from.y) * tt
        pts.push({ x, y, px: x, py: y })
      }
      theta = reduced ? 0 : 0.38
      omega = 0
      acc = 0
      last = performance.now()
    }

    const step = (dt: number) => {
      for (let i = 1; i < N; i++) {
        const p = pts[i]
        const g = (i === K ? 1400 * 2.6 : 1400) * dt * dt
        const vx = (p.x - p.px) * 0.982
        const vy = (p.y - p.py) * 0.982
        p.px = p.x
        p.py = p.y
        p.x += vx
        p.y += vy + g
      }
      for (let k = 0; k < 8; k++) {
        pts[0].x = A.x
        pts[0].y = A.y
        pts[N].x = B.x
        pts[N].y = B.y
        if (drag.active) {
          // 拖拽中挂点被强制拉到指针处，绳子被拉扯变形
          pts[K].x = drag.x
          pts[K].y = drag.y
        }
        for (let i = 0; i < N; i++) {
          const a = pts[i]
          const b = pts[i + 1]
          const dx = b.x - a.x
          const dy = b.y - a.y
          const dist = Math.hypot(dx, dy) || 0.0001
          const diff = (dist - segLen) / dist
          const ox = dx * diff * 0.5
          const oy = dy * diff * 0.5
          if (i === 0) {
            b.x -= ox * 2
            b.y -= oy * 2
          } else if (i === N - 1) {
            a.x += ox * 2
            a.y += oy * 2
          } else {
            a.x += ox
            a.y += oy
            b.x -= ox
            b.y -= oy
          }
        }
      }
      // 工牌绕挂点单摆；拖拽时随挂点速度倾斜，松手后惯性摆动
      if (drag.active) {
        const kvx = pts[K].x - pts[K].px
        const target = Math.max(-1, Math.min(1, -kvx * 0.045))
        theta += (target - theta) * 0.22
        omega = 0
      } else {
        omega += -9.0 * Math.sin(theta) * dt
        omega *= Math.exp(-0.55 * dt)
        theta += omega * dt
      }
    }

    const render = () => {
      if (!ready) return
      let path = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`
      for (let i = 1; i < N; i++) {
        const xc = (pts[i].x + pts[i + 1].x) / 2
        const yc = (pts[i].y + pts[i + 1].y) / 2
        path += ` Q ${pts[i].x.toFixed(1)} ${pts[i].y.toFixed(1)} ${xc.toFixed(1)} ${yc.toFixed(1)}`
      }
      path += ` L ${pts[N].x.toFixed(1)} ${pts[N].y.toFixed(1)}`
      rope.setAttribute('d', path)
      const P = pts[K]
      ring.setAttribute('cx', String(P.x))
      ring.setAttribute('cy', String(P.y))
      card.style.transform = `translate(${P.x}px, ${P.y}px) rotate(${theta}rad) scale(${scale}) translate(-50%, 0)`
    }

    const loop = (now: number) => {
      if (disposed) return
      if (!ready) build()
      const frame = Math.min((now - last) / 1000, 0.1)
      last = now
      if (ready && !reduced) {
        acc += frame
        while (acc >= DT) {
          step(DT)
          acc -= DT
        }
      }
      render()
      raf = requestAnimationFrame(loop)
    }

    build()
    raf = requestAnimationFrame(loop)

    const ro = new ResizeObserver(() => {
      build()
      render()
    })
    ro.observe(host)

    const local = (e: PointerEvent) => {
      const r = host.getBoundingClientRect()
      return { x: e.clientX - r.left, y: e.clientY - r.top }
    }
    const flick = (dir: number) => {
      omega += dir * 2.6
      for (let i = K - 2; i <= K + 2; i++) {
        pts[i].px -= dir * 4
      }
    }
    const onDown = (e: PointerEvent) => {
      const p = local(e)
      drag.active = true
      drag.moved = 0
      drag.x = p.x
      drag.y = p.y
      try {
        card.setPointerCapture(e.pointerId)
      } catch {
        /* 合成事件忽略 */
      }
    }
    const onMove = (e: PointerEvent) => {
      if (!drag.active || !ready) return
      const p = local(e)
      drag.moved += Math.hypot(p.x - drag.x, p.y - drag.y)
      drag.x = p.x
      drag.y = p.y
    }
    const onUp = (e: PointerEvent) => {
      if (!drag.active) return
      if (drag.moved < 8 && ready) {
        const r = card.getBoundingClientRect()
        flick(e.clientX < r.left + r.width / 2 ? 1 : -1)
      } else if (ready) {
        // 松手：挂点保留拖拽惯性，绳子回弹，工牌随惯性摆动
        const kvx = pts[K].x - pts[K].px
        omega = Math.max(-4, Math.min(4, kvx * 0.05))
      }
      drag.active = false
      if (card.hasPointerCapture(e.pointerId)) card.releasePointerCapture(e.pointerId)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        flick(1)
      }
    }
    card.addEventListener('pointerdown', onDown)
    card.addEventListener('pointermove', onMove)
    card.addEventListener('pointerup', onUp)
    card.addEventListener('pointercancel', onUp)
    card.addEventListener('keydown', onKey)

    return () => {
      disposed = true
      cancelAnimationFrame(raf)
      ro.disconnect()
      card.removeEventListener('pointerdown', onDown)
      card.removeEventListener('pointermove', onMove)
      card.removeEventListener('pointerup', onUp)
      card.removeEventListener('pointercancel', onUp)
      card.removeEventListener('keydown', onKey)
    }
  }, [])

  return (
    <div ref={hostRef} className="absolute inset-0">
      <svg className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
        <path ref={ropeRef} fill="none" stroke="#221f19" strokeWidth={5} strokeLinecap="round" />
        <circle ref={ringRef} r={7} fill="none" stroke="#8f8f89" strokeWidth={3} />
      </svg>

      <div
        ref={cardRef}
        role="button"
        tabIndex={0}
        aria-label="杨嘉贤的工牌，点击或拖拽可以摆动"
        className="badge-card absolute left-0 top-0 p-6 pt-9"
      >
        <span className="badge-sheen" />
        <span className="absolute left-4 top-3 h-2.5 w-2.5 rounded-full border border-black/20 bg-[#f6f4ee] shadow-[inset_0_1px_2px_rgba(29,27,22,0.15)]" aria-hidden="true" />
        <span className="absolute right-4 top-3 h-2.5 w-2.5 rounded-full border border-black/20 bg-[#f6f4ee] shadow-[inset_0_1px_2px_rgba(29,27,22,0.15)]" aria-hidden="true" />
        <div className="flex items-baseline justify-between">
          <span className="mono-label text-[11px] font-semibold">YJX</span>
          <span className="mono-label text-[9px] text-ink-soft">Portfolio · 2026</span>
        </div>

        <div className="mt-5 leading-none">
          <div className="display text-[46px] font-semibold tracking-tight">杨嘉贤</div>
          <div className="display mt-1 text-[26px] italic text-blue">Jiaxian Yang</div>
        </div>

        <div className="mt-5 border-t border-black/10 pt-3 text-[11px] leading-relaxed">
          <div className="mono-label text-[8px] text-ink-soft">Currently</div>
          <div className="mt-0.5">华东师范大学 · 数字媒体艺术</div>
          <div className="text-ink-soft">2028 届本科 · GPA 专业第一</div>
          <div className="mono-label mt-2.5 text-[8px] text-ink-soft">Previously</div>
          <div className="mt-0.5">第七大道 · 辉夜工作室 · 分镜实习</div>
        </div>

        <div className="mt-4 flex items-end justify-between gap-3">
          <div className="mono-label text-[9px] leading-relaxed">
            AI Product
            <br />
            Interaction
          </div>
          <div className="text-right">
            <div
              className="h-6 w-28"
              style={{
                background:
                  'repeating-linear-gradient(90deg, #1d1b16 0 2px, transparent 2px 4px, #1d1b16 4px 5px, transparent 5px 9px, #1d1b16 9px 12px, transparent 12px 14px)',
              }}
              aria-hidden="true"
            />
            <div className="mono-label mt-1 text-[8px] text-ink-soft">YJX-2026-0028</div>
          </div>
        </div>

        <div className="mono-label mt-4 border-t border-black/10 pt-2 text-center text-[8px] text-ink-soft">
          flick me · 弹我一下 / 拖一拖
        </div>
        <span className="sr-only">{profile.phone}</span>
      </div>
    </div>
  )
}
