import { useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router'
import Badge from '../components/Badge'

export default function Cover() {
  const navigate = useNavigate()
  const lockRef = useRef(false)
  const touchY = useRef<number | null>(null)

  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (lockRef.current || e.deltaY < 40) return
      lockRef.current = true
      navigate('/about')
    }
    window.addEventListener('wheel', onWheel)
    return () => window.removeEventListener('wheel', onWheel)
  }, [navigate])

  return (
    <div
      className="page-enter grain relative flex min-h-[100dvh] flex-col overflow-hidden"
      onTouchStart={(e) => {
        touchY.current = e.touches[0].clientY
      }}
      onTouchEnd={(e) => {
        if (touchY.current === null) return
        const dy = touchY.current - e.changedTouches[0].clientY
        touchY.current = null
        if (dy > 60 && !lockRef.current) {
          lockRef.current = true
          navigate('/about')
        }
      }}
    >
      {/* 顶部两侧小字 */}
      <div className="relative z-20 flex items-start justify-between gap-6 px-5 pt-6 md:px-10 md:pt-8">
        <p className="max-w-[220px] text-[13px] leading-relaxed md:text-sm">
          我设计产品，
          <br />
          也设计产品背后的故事。
          <Link to="/about" className="u-link ml-1 text-ink-soft">
            [more]
          </Link>
        </p>
        <p className="max-w-[240px] text-right text-[13px] leading-relaxed md:text-sm">
          Currently 数字媒体艺术
          <br />
          <span className="text-ink-soft">@ 华东师范大学 · 2028 届 · 上海</span>
        </p>
      </div>

      {/* 物理工牌 */}
      <div className="relative z-10 min-h-[380px] flex-1">
        <Badge />
      </div>

      {/* 底部档案导航 + 超大名字 */}
      <div className="relative z-0 px-5 pb-4 md:px-10">
        <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
          <nav className="flex items-center gap-2.5" aria-label="主导航">
            <Link
              to="/work"
              className="mono-label bg-[#1d1b16] px-5 py-2.5 text-[11px] text-[#f6f4ee] transition-transform duration-200 hover:-translate-y-0.5"
            >
              Work →
            </Link>
            <Link
              to="/about"
              className="mono-label border border-black/25 px-5 py-2.5 text-[11px] transition-colors duration-200 hover:bg-black/5"
            >
              About →
            </Link>
          </nav>
          <Link
            to="/about"
            className="group flex items-center gap-3"
            aria-label="向下滚动进入简历页"
          >
            <span className="mono-label text-[11px] font-semibold tracking-[0.18em]">
              Scroll for profile
            </span>
            <span className="scroll-hint flex h-11 w-11 items-center justify-center rounded-full border border-black/40 transition-colors duration-200 group-hover:border-black/70 group-hover:bg-black/5">
              <svg
                width="17"
                height="21"
                viewBox="0 0 17 21"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                aria-hidden="true"
              >
                <path d="M8.5 1v17M2 11.5l6.5 6.5 6.5-6.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </Link>
        </div>

        <h1
          className="display select-none whitespace-nowrap text-center font-medium leading-[0.9] tracking-tight"
          style={{ fontSize: 'clamp(3.2rem, 12.2vw, 13rem)' }}
        >
          Jiaxian <span className="italic">Yang</span>
        </h1>

        <div className="mono-label mt-3 flex items-center justify-between gap-3 border-t border-black/15 pt-2.5 text-[9px] text-ink-soft md:text-[10px]">
          <span className="whitespace-nowrap">Design Archive · 设计档案</span>
          <span className="hidden sm:block">YJX-2026-0028</span>
          <span className="whitespace-nowrap">© 2026 Shanghai</span>
        </div>
      </div>
    </div>
  )
}
