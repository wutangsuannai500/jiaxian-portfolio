import ProductionGraph from './ProductionGraph'
import AiFilmProject from './AiFilmProject'
import EcnuArchiveProject from './EcnuArchiveProject'
import { Link, useParams } from 'react-router'
import { projects } from '../data/projects'
import TopBar from '../components/TopBar'

export default function Project() {
  const { slug } = useParams()
  const index = projects.findIndex((p) => p.slug === slug)
  const p = projects[index]

  if (!p) {
    return (
      <div className="flex min-h-[100dvh] flex-col">
        <TopBar left="YJX — Design Archive" rightLabel="Back to index" rightTo="/work" />
        <div className="flex flex-1 flex-col items-center justify-center gap-4">
          <p className="display text-4xl">档案不存在</p>
          <Link to="/work" className="mono-label u-link text-[11px]">
            返回作品目录 ↑
          </Link>
        </div>
      </div>
    )
  }

  const next = projects[(index + 1) % projects.length]

  return (
    <div key={p.slug} className="page-enter grain relative min-h-[100dvh]">
      <TopBar
        left="YJX / Work Index"
        center={`Project ${p.no} / 0${projects.length}`}
        rightLabel="Back to index"
        rightTo="/work"
      />

      <article className={p.slug === 'productiongraph' ? 'pg-article' : p.slug === 'ai-films' ? 'pb-20' : p.slug === 'ecnu-books' ? 'ecnu-article' : 'mx-auto max-w-6xl px-5 pb-20 pt-10 md:px-10 md:pt-16'}>
        {p.slug === 'productiongraph' ? <ProductionGraph project={p} /> : p.slug === 'ai-films' ? <AiFilmProject /> : p.slug === 'ecnu-books' ? <EcnuArchiveProject project={p} /> : <>
        {/* 头部 */}
        <header className="grid gap-8 border-b border-black/15 pb-10 md:grid-cols-[1.5fr_1fr]">
          <div className="rise">
            <div className="flex items-baseline gap-4">
              <span className="display text-[56px] leading-none text-ink-soft md:text-[72px]">{p.no}</span>
              <span className="mono-label text-[10px] text-ink-soft">{p.titleEn}</span>
            </div>
            <h1 className="display mt-4 text-[40px] leading-tight md:text-[64px]">{p.title}</h1>
            <p className="mt-2 text-base md:text-lg">{p.category}</p>
            <p className="mt-5 max-w-[52ch] text-[15px] leading-relaxed text-ink-soft md:text-base">
              {p.summary}
            </p>
          </div>
          <dl className="rise space-y-3 text-sm md:pt-4" style={{ animationDelay: '80ms' }}>
            {[
              ['时间', p.date],
              ['角色', p.role],
              ['状态', p.status],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 border-b border-black/10 pb-2.5">
                <dt className="mono-label pt-0.5 text-[9px] text-ink-soft">{k}</dt>
                <dd className="text-right">{v}</dd>
              </div>
            ))}
            <div className="flex flex-wrap justify-end gap-1.5 pt-1">
              {p.tools.map((t) => (
                <span key={t} className="mono-label border border-black/20 px-2 py-1 text-[8px] text-ink-soft">
                  {t}
                </span>
              ))}
            </div>
          </dl>
        </header>

        {/* 概述 */}
        <section className="mt-12 max-w-[68ch] space-y-4 text-[15px] leading-[1.85] md:text-base">
          {p.intro.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </section>

        {/* 关键事实 */}
        <section className="mt-12 grid grid-cols-2 gap-px overflow-hidden border border-black/15 bg-black/15 md:grid-cols-4">
          {p.facts.map((f) => (
            <div key={f.label} className="bg-paper p-4 md:p-5">
              <div className="mono-label text-[9px] text-ink-soft">{f.label}</div>
              <div className="mt-2 text-sm leading-snug md:text-[15px]">{f.value}</div>
            </div>
          ))}
        </section>

        {/* 图集 */}
        <section className="mt-14 space-y-10">
          {p.gallery.map((g) => (
            <figure key={g.src}>
              <div className="overflow-hidden rounded-xl border border-black/10 bg-[#efece4] shadow-[0_24px_60px_-28px_rgba(29,27,22,0.4)]">
                <img src={g.src} alt={g.caption} className="w-full object-contain" loading="lazy" />
              </div>
              <figcaption className="mono-label mt-3 text-[10px] text-ink-soft">{g.caption}</figcaption>
            </figure>
          ))}
        </section>

        {/* 分节内容 */}
        <section className="mt-16 space-y-12">
          {p.sections.map((s, i) => (
            <div key={s.heading} className="grid gap-4 border-t border-black/15 pt-6 md:grid-cols-[240px_1fr] md:gap-10">
              <h2 className="display text-2xl md:text-[28px]">
                <span className="mono-label mr-3 align-middle text-[10px] text-ink-soft">
                  {String(i + 1).padStart(2, '0')}
                </span>
                {s.heading}
              </h2>
              <div className="max-w-[68ch] space-y-4 text-[15px] leading-[1.85] md:text-base">
                {s.body?.map((para, j) => (
                  <p key={j}>{para}</p>
                ))}
                {s.bullets && (
                  <ul className="space-y-2.5">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex gap-3">
                        <span className="mt-[0.7em] h-[5px] w-[5px] shrink-0 bg-blue" aria-hidden="true" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </section>

        {p.note && (
          <p className="mono-label mt-12 border border-black/15 bg-white/40 p-4 text-[10px] leading-relaxed text-ink-soft">
            Note · {p.note}
          </p>
        )}

        </>}

        {/* 底部导航 */}
        <nav className="mt-20 flex items-center justify-between gap-4 border-t border-black/15 pt-6">
          <Link to="/work" className="mono-label u-link text-[11px]">
            ← Back to index
          </Link>
          <Link to={`/project/${next.slug}`} className="group text-right">
            <div className="mono-label text-[9px] text-ink-soft">Next project</div>
            <div className="display mt-1 text-2xl transition-colors duration-200 group-hover:text-blue md:text-3xl">
              {next.title} →
            </div>
          </Link>
        </nav>
      </article>

      <footer className="mono-label flex items-center justify-between border-t border-black/10 px-5 py-4 text-[9px] text-ink-soft md:px-10 md:text-[10px]">
        <span>YJX · Portfolio 2026</span>
        <span>Design Archive · 设计档案</span>
      </footer>
    </div>
  )
}

