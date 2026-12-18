import { Link } from 'react-router'
import { profile } from '../data/profile'
import { projects } from '../data/projects'
import TopBar from '../components/TopBar'

export default function About() {
  return (
    <div className="page-enter grain relative min-h-[100dvh]">
      <TopBar
        left="YJX — Design Archive"
        center="Profile Record · 2026"
        rightLabel="Back to cover"
        rightTo="/"
      />

      <div className="mx-auto max-w-6xl px-5 pb-20 pt-8 md:px-10 md:pt-12">
        {/* ============ 档案夹 ============ */}
        <div className="kraft grain relative rounded-xl p-5 shadow-[0_30px_70px_-30px_rgba(29,27,22,0.55)] md:p-8">
          <div className="grid gap-8 md:grid-cols-[0.8fr_auto_1.35fr] md:gap-0">
            {/* 左页：设计方法 + 回形针照片卡 */}
            <section className="md:pr-8">
              <h1 className="display text-4xl font-semibold tracking-wide text-[#2e2415]">設計方法</h1>
              <div className="mono-label mt-1 text-[9px] text-[#4a3b24]">Design Method</div>
              <ul className="mt-6">
                {profile.methods.map((m) => (
                  <li key={m.title} className="border-b border-[#4a3b24]/25 py-3.5">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-[15px] font-medium text-[#2e2415]">{m.title}</span>
                      <span className="mono-label text-[8px] text-[#4a3b24]">{m.en}</span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#4a3b24]">{m.text}</p>
                  </li>
                ))}
              </ul>

              {/* 回形针照片卡 */}
              <div className="relative mt-10 w-44 -rotate-[5deg] self-start">
                <div className="paper-clip absolute -top-7 left-5 z-10 rotate-12" aria-hidden="true" />
                <div className="bg-[#fbfaf5] p-3 pb-4 shadow-[0_10px_24px_-8px_rgba(29,27,22,0.45)]">
                  <div className="flex aspect-[4/5] items-center justify-center bg-[#221f19]">
                    <span className="display text-[84px] font-semibold text-[#f6f4ee]">杨</span>
                  </div>
                  <div className="mono-label mt-3 text-[8px] text-ink-soft">YJX · Profile Record</div>
                  <div className="mt-1 text-[11px]">{profile.tagline}</div>
                </div>
              </div>

              <div className="mono-label mt-10 hidden text-[9px] text-[#4a3b24] md:block">
                ECNU /
                <br />
                Digital Media Art
              </div>
            </section>

            {/* 活页环 */}
            <div className="hidden flex-col items-center justify-around py-6 md:flex" aria-hidden="true">
              <div className="binder-ring" />
              <div className="binder-ring" />
              <div className="binder-ring" />
            </div>

            {/* 右页：Profile record 白卡 */}
            <section className="relative rounded-md bg-[#fbfaf6] p-6 shadow-[0_6px_20px_-6px_rgba(29,27,22,0.3)] md:ml-4 md:p-8">
              <div className="mono-label text-[9px] text-ink-soft">Profile Record · 档案</div>
              <h2 className="display mt-3 text-5xl font-semibold">{profile.name}</h2>
              <p className="mt-2 text-sm text-ink-soft">
                {profile.role} · {profile.tagline}
              </p>
              <p className="mt-5 text-[15px] leading-[1.85]">{profile.intro}</p>

              <dl className="mt-6 space-y-2.5 text-sm">
                {[
                  ['Name', `${profile.name} / ${profile.nameEn}`],
                  ['Phone', profile.phone],
                  ['Email', profile.email],
                  ['Base', '上海 · Shanghai'],
                ].map(([k, v]) => (
                  <div key={k} className="flex items-baseline justify-between gap-4 border-b border-black/10 pb-2">
                    <dt className="mono-label text-[9px] text-ink-soft">{k}</dt>
                    <dd className="text-right text-[13px] md:text-sm">{v}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-5 grid gap-4 text-[13px] leading-relaxed sm:grid-cols-2">
                <div>
                  <div className="mono-label text-[8px] text-ink-soft">Currently</div>
                  {profile.currently.map((c) => (
                    <p key={c} className="mt-1">
                      {c}
                    </p>
                  ))}
                </div>
                <div>
                  <div className="mono-label text-[8px] text-ink-soft">Previously</div>
                  {profile.previously.map((c) => (
                    <p key={c} className="mt-1">
                      {c}
                    </p>
                  ))}
                </div>
              </div>

              {/* 玻璃技能条 */}
              <div className="mt-7 rounded-lg border border-white/60 bg-white/45 p-5 shadow-[0_10px_30px_-12px_rgba(29,27,22,0.35)] backdrop-blur-md">
                <div className="display text-xl font-semibold tracking-wide">(SKILLS)</div>
                <div className="mt-3 space-y-2.5">
                  {profile.skills.map((s) => (
                    <div key={s.group} className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[13px]">
                      <span className="mono-label w-24 shrink-0 text-[8px] text-ink-soft">{s.group}</span>
                      <span>{s.items.join(' · ')}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        </div>

        {/* ============ 简历正文 ============ */}
        <div className="mt-16 space-y-14">
          {/* 教育 */}
          <section className="grid gap-5 border-t border-black/15 pt-6 md:grid-cols-[240px_1fr] md:gap-10">
            <h2 className="display text-2xl md:text-3xl">
              <span className="mono-label mr-3 align-middle text-[10px] text-ink-soft">01 / Education</span>
              <br />
              教育背景
            </h2>
            <div>
              {profile.education.map((e) => (
                <div key={e.school}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-lg font-medium">
                      {e.school} <span className="ml-2 text-sm text-ink-soft">{e.major}</span>
                    </h3>
                    <span className="mono-label text-[10px] text-ink-soft">{e.period}</span>
                  </div>
                  <p className="mt-3 max-w-[68ch] text-[15px] leading-relaxed">{e.detail}</p>
                  <p className="mt-2 max-w-[68ch] text-[15px] leading-relaxed text-ink-soft">{e.honor}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 实习 */}
          <section className="grid gap-5 border-t border-black/15 pt-6 md:grid-cols-[240px_1fr] md:gap-10">
            <h2 className="display text-2xl md:text-3xl">
              <span className="mono-label mr-3 align-middle text-[10px] text-ink-soft">02 / Experience</span>
              <br />
              实习经历
            </h2>
            <div>
              {profile.internships.map((job) => (
                <div key={job.company}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-lg font-medium">
                      {job.company} <span className="ml-2 text-sm text-ink-soft">{job.role}</span>
                    </h3>
                    <span className="mono-label text-[10px] text-ink-soft">{job.period}</span>
                  </div>
                  <ul className="mt-4 space-y-4">
                    {job.points.map((pt) => (
                      <li key={pt.title} className="max-w-[68ch]">
                        <span className="font-medium">{pt.title} · </span>
                        <span className="text-[15px] leading-[1.85]">{pt.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* 代表项目 */}
          <section className="grid gap-5 border-t border-black/15 pt-6 md:grid-cols-[240px_1fr] md:gap-10">
            <h2 className="display text-2xl md:text-3xl">
              <span className="mono-label mr-3 align-middle text-[10px] text-ink-soft">03 / Projects</span>
              <br />
              代表项目
            </h2>
            <div className="space-y-5">
              {projects.map((p) => (
                <Link
                  key={p.slug}
                  to={`/project/${p.slug}`}
                  className="group flex flex-wrap items-baseline justify-between gap-2 border-b border-black/10 pb-4"
                >
                  <div>
                    <span className="mono-label mr-3 text-[10px] text-ink-soft">{p.no}</span>
                    <span className="text-lg font-medium transition-colors duration-200 group-hover:text-blue">
                      {p.title}
                    </span>
                    <span className="ml-3 text-sm text-ink-soft">{p.category}</span>
                  </div>
                  <span className="mono-label text-[10px] text-ink-soft transition-colors group-hover:text-blue">
                    {p.date} ↗
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {/* 荣誉与校园 */}
          <section className="grid gap-5 border-t border-black/15 pt-6 md:grid-cols-[240px_1fr] md:gap-10">
            <h2 className="display text-2xl md:text-3xl">
              <span className="mono-label mr-3 align-middle text-[10px] text-ink-soft">04 / Campus</span>
              <br />
              荣誉与校园
            </h2>
            <ul className="max-w-[68ch] space-y-3 text-[15px] leading-[1.85]">
              <li>专业 GPA 排名第一；2024–2025 学年学业优秀二等奖学金。</li>
              <li>{profile.campus}</li>
            </ul>
          </section>
        </div>

        {/* 联系 */}
        <section className="mt-16 flex flex-wrap items-center justify-between gap-5 border-t border-black/15 pt-8">
          <div>
            <div className="display text-3xl md:text-4xl">让我们聊聊。</div>
            <p className="mt-2 text-sm text-ink-soft">
              {profile.phone} · {profile.email}
            </p>
          </div>
          <a
            href={`mailto:${profile.email}`}
            className="mono-label bg-[#1d1b16] px-6 py-3 text-[11px] text-[#f6f4ee] transition-transform duration-200 hover:-translate-y-0.5"
          >
            Get in touch ↗
          </a>
        </section>

        {/* 进入目录 */}
        <Link to="/work" className="group mt-14 block border-t border-black/15 pb-2 pt-8">
          <div className="mono-label text-[9px] text-ink-soft">Next · Work Index</div>
          <div className="mt-2 flex items-baseline justify-between gap-4">
            <span className="display text-4xl transition-colors duration-200 group-hover:text-blue md:text-5xl">
              进入作品目录 →
            </span>
            <span className="mono-label text-[10px] text-ink-soft">02 Projects</span>
          </div>
        </Link>
      </div>

      <footer className="mono-label flex items-center justify-between border-t border-black/10 px-5 py-4 text-[9px] text-ink-soft md:px-10 md:text-[10px]">
        <span>YJX · Portfolio 2026</span>
        <span>Profile Record · 设计档案</span>
      </footer>
    </div>
  )
}
