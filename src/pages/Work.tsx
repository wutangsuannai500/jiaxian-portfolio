import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { projects } from '../data/projects'
import TopBar from '../components/TopBar'

export default function Work() {
  const [index, setIndex] = useState(0)
  const [dir, setDir] = useState(1)
  const lockRef = useRef(false)
  const accRef = useRef(0)
  const rootRef = useRef<HTMLDivElement>(null)
  const touchY = useRef<number | null>(null)

  const go = useCallback(
    (next: number, direction: number) => {
      if (lockRef.current) return
      if (next < 0 || next >= projects.length) return
      lockRef.current = true
      setDir(direction)
      setIndex(next)
      window.setTimeout(() => {
        lockRef.current = false
      }, 750)
    },
    [],
  )

  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    const onWheel = (e: WheelEvent) => {
      e.preventDefault()
      if (lockRef.current) return
      accRef.current += e.deltaY
      if (Math.abs(accRef.current) > 50) {
        const d = accRef.current > 0 ? 1 : -1
        accRef.current = 0
        go(index + d, d)
      }
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [index, go])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === 'ArrowRight') {
        e.preventDefault()
        go(index + 1, 1)
      }
      if (e.key === 'ArrowUp' || e.key === 'PageUp' || e.key === 'ArrowLeft') {
        e.preventDefault()
        go(index - 1, -1)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index, go])

  const p = projects[index]

  return (
    <div
      ref={rootRef}
      className="page-enter grain relative flex h-[100dvh] flex-col overflow-hidden"
      onTouchStart={(e) => {
        touchY.current = e.touches[0].clientY
      }}
      onTouchEnd={(e) => {
        if (touchY.current === null) return
        const dy = touchY.current - e.changedTouches[0].clientY
        touchY.current = null
        if (Math.abs(dy) > 48) go(index + (dy > 0 ? 1 : -1), dy > 0 ? 1 : -1)
      }}
    >
      <TopBar
        left="YJX — Design Archive"
        center={`Work Index · 0${projects.length} Projects`}
        rightLabel="Back to cover"
        rightTo="/"
      />

      <div className="relative grid flex-1 grid-cols-1 items-center gap-4 px-5 py-4 md:grid-cols-[1fr_minmax(0,2.2fr)_1fr] md:gap-8 md:px-10">
        {/* 左侧：编号 / 日期 / 类别 */}
        <aside key={`l-${index}`} className={`info-swap ${dir < 0 ? 'reverse' : ''} order-2 md:order-1`}>
          <div className="display text-[64px] leading-none md:text-[110px]">{p.no}</div>
          <div className="mono-label mt-3 text-[10px] text-ink-soft">{p.date}</div>
          <div className="mt-1 text-sm">{p.category}</div>
          <div className="mt-4 hidden flex-wrap gap-1.5 md:flex">
            {p.tools.map((t) => (
              <span key={t} className="mono-label border border-black/20 px-2 py-1 text-[8px] text-ink-soft">
                {t}
              </span>
            ))}
          </div>
        </aside>

        {/* 中央：玻璃磨砂预览舞台 */}
        <div className="relative order-1 md:order-2" style={{ perspective: '1400px' }}>
          <div className="absolute -inset-3 rounded-[28px] border border-white/70 bg-white/35 shadow-[0_30px_80px_-30px_rgba(29,27,22,0.35)] backdrop-blur-xl" aria-hidden="true" />
          <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl md:aspect-[16/10]">
            {projects.map((proj, i) => (
              <div
                key={proj.slug}
                className={`stage-slide ${i === index ? 'is-active' : i < index ? 'is-before' : 'is-after'}`}
                aria-hidden={i !== index}
              >
                <Link
                  to={`/project/${proj.slug}`}
                  tabIndex={i === index ? 0 : -1}
                  className="group relative block h-full w-full overflow-hidden rounded-2xl border border-black/10 bg-[#efece4] shadow-[0_18px_50px_-20px_rgba(29,27,22,0.4)]"
                  aria-label={`查看${proj.title}项目详情`}
                >
                  <img
                    src={proj.preview}
                    alt={`${proj.title} 预览`}
                    className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-[1.025]"
                    draggable={false}
                  />
                  <span className="mono-label absolute bottom-3 right-3 bg-[#1d1b16]/85 px-3 py-1.5 text-[9px] text-[#f6f4ee] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    View project ↗
                  </span>
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* 右侧：项目名 / 简介 / 入口 */}
        <aside key={`r-${index}`} className={`info-swap ${dir < 0 ? 'reverse' : ''} order-3`}>
          <div className="mono-label text-[9px] text-ink-soft">{p.titleEn}</div>
          <h2 className="display mt-2 text-[30px] leading-tight md:text-[38px]">{p.title}</h2>
          <p className="mt-3 max-w-[300px] text-sm leading-relaxed text-ink-soft">{p.summary}</p>
          <Link
            to={`/project/${p.slug}`}
            className="mono-label u-link mt-5 inline-block text-[11px] font-semibold"
          >
            View project ↗
          </Link>
          {p.experience && (
            <a href={p.experience} target="_blank" rel="noopener noreferrer"
              className="ml-4 inline-block bg-[#1d1b16] px-3 py-2 text-xs font-semibold text-[#d4fa63] hover:underline">
              在线体验 ↗
            </a>
          )}
        </aside>
      </div>

      {/* 底部：进度与滚动提示 */}
      <div className="relative z-10 flex items-center justify-between gap-6 border-t border-black/10 px-5 py-4 md:px-10">
        <span className="mono-label text-[10px]">
          0{index + 1} <span className="text-ink-soft">/ 0{projects.length}</span>
        </span>
        <div className="flex flex-1 items-center gap-2" role="tablist" aria-label="项目切换">
          {projects.map((proj, i) => (
            <button
              key={proj.slug}
              role="tab"
              aria-selected={i === index}
              aria-label={`切换到${proj.title}`}
              onClick={() => go(i, i > index ? 1 : -1)}
              className="group flex h-6 flex-1 items-center"
            >
              <span
                className={`h-[2px] w-full transition-colors duration-300 ${
                  i === index ? 'bg-[#1d1b16]' : 'bg-black/15 group-hover:bg-black/35'
                }`}
              />
            </button>
          ))}
        </div>
        <span className="mono-label scroll-hint text-[10px] text-ink-soft">Scroll ↓</span>
      </div>
    </div>
  )
}
