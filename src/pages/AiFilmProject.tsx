import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, Play } from 'lucide-react'
import { films } from '../data/films'
import './AiFilmProject.css'

export default function AiFilmProject() {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const reelRef = useRef<HTMLDivElement>(null)
  const playerRef = useRef<HTMLVideoElement>(null)
  const lockRef = useRef(false)
  const accumulatedRef = useRef(0)
  const touchXRef = useRef<number | null>(null)
  const film = films[index]

  const go = useCallback((next: number) => {
    if (next < 0 || next >= films.length || lockRef.current) return
    setDirection(next > index ? 1 : -1)
    setIndex(next)
    lockRef.current = true
    window.setTimeout(() => {
      lockRef.current = false
    }, 420)
  }, [index])

  useEffect(() => {
    const reel = reelRef.current
    if (!reel) return
    const onWheel = (event: WheelEvent) => {
      const delta = Math.abs(event.deltaY) >= Math.abs(event.deltaX) ? event.deltaY : event.deltaX
      const next = index + (delta > 0 ? 1 : -1)
      if (Math.abs(delta) < 2 || next < 0 || next >= films.length) return
      event.preventDefault()
      if (lockRef.current) return
      accumulatedRef.current += delta
      if (Math.abs(accumulatedRef.current) > 42) {
        go(next)
        accumulatedRef.current = 0
      }
    }
    reel.addEventListener('wheel', onWheel, { passive: false })
    return () => reel.removeEventListener('wheel', onWheel)
  }, [go, index])

  const playFilm = () => {
    playerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    void playerRef.current?.play().catch(() => undefined)
  }

  return (
    <div className="ai-film-page">
      <header className="ai-film-heading">
        <div>
          <p className="mono-label ai-film-kicker">02 / AI MOVING IMAGE</p>
          <h1 className="display">AI 影视</h1>
        </div>
        <p>
          三部关于抵达、自由与记忆的短片。<br />
          从星际航行到手账里的城市漫游。
        </p>
      </header>

      <section className="film-selection" aria-label="短片选择">
        <div className="film-selection-meta">
          <span className="mono-label">SELECT A FILM</span>
          <span className="mono-label">0{index + 1} / 0{films.length}</span>
        </div>

        <div
          ref={reelRef}
          className="film-reel"
          tabIndex={0}
          role="group"
          aria-label={`短片选片台，当前为${film.title}。使用左右方向键切换。`}
          onKeyDown={(event) => {
            if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
              event.preventDefault()
              go(index + 1)
            }
            if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
              event.preventDefault()
              go(index - 1)
            }
          }}
          onTouchStart={(event) => {
            touchXRef.current = event.touches[0].clientX
          }}
          onTouchEnd={(event) => {
            if (touchXRef.current === null) return
            const distance = touchXRef.current - event.changedTouches[0].clientX
            touchXRef.current = null
            if (Math.abs(distance) > 42) go(index + (distance > 0 ? 1 : -1))
          }}
        >
          <div className="film-reel-line" aria-hidden="true" />
          {films.map((item, itemIndex) => {
            const offset = itemIndex - index
            const active = itemIndex === index
            return (
              <button
                key={item.id}
                type="button"
                className={`film-card ${active ? 'is-active' : ''}`}
                style={{ '--film-offset': offset, zIndex: films.length - Math.abs(offset) } as CSSProperties}
                aria-label={active ? `播放${item.title}` : `选择${item.title}`}
                aria-current={active ? 'true' : undefined}
                tabIndex={active ? 0 : -1}
                onClick={() => (active ? playFilm() : go(itemIndex))}
              >
                {item.poster ? (
                  <img src={item.poster} alt={`${item.title}画面`} draggable={false} />
                ) : (
                  <video src={`${item.video}#t=0.1`} muted playsInline preload="metadata" controlsList="nodownload noplaybackrate" disableRemotePlayback onContextMenu={(event) => event.preventDefault()} aria-label={`${item.title}画面`} />
                )}
                <span className="film-card-shade" aria-hidden="true" />
                <span className="film-card-top mono-label">
                  <span>FILM 0{itemIndex + 1}</span>
                  <span>原片 {item.duration}</span>
                </span>
                <span className="film-card-caption">
                  <span className="mono-label">{item.titleEn}</span>
                  <strong className="display">{item.title}</strong>
                </span>
                {active && (
                  <span className="film-card-play" aria-hidden="true">
                    <Play size={18} fill="currentColor" />
                  </span>
                )}
              </button>
            )
          })}
        </div>

        <div className="film-reel-controls">
          <button type="button" onClick={() => go(index - 1)} disabled={index === 0} aria-label="上一部短片">
            <ArrowLeft size={19} />
          </button>
          <div className="film-reel-dots" role="tablist" aria-label="选择短片">
            {films.map((item, itemIndex) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={itemIndex === index}
                aria-label={`切换到${item.title}`}
                onClick={() => go(itemIndex)}
              >
                <span />
              </button>
            ))}
          </div>
          <button type="button" onClick={() => go(index + 1)} disabled={index === films.length - 1} aria-label="下一部短片">
            <ArrowRight size={19} />
          </button>
          <span className="mono-label film-wheel-hint">滚轮 / 方向键选片</span>
        </div>
        <p className="film-excerpt-note">本站所展示影片均为原短片的片段节选，仅用于作品展示，不提供下载入口。</p>
      </section>

      <section key={film.id} className={`film-information ${direction < 0 ? 'reverse' : ''}`} aria-live="polite">
        <div className="film-info-heading">
          <div>
            <span className="display film-info-number">0{index + 1}</span>
            <p className="mono-label">{film.titleEn}</p>
            <h2 className="display">{film.title}</h2>
          </div>
          <p className="display film-statement">“{film.statement}”</p>
        </div>

        <div className="film-info-grid">
          <div className="film-synopsis">
            <p className="mono-label film-section-label">SYNOPSIS / 短片介绍</p>
            <p>{film.synopsis}</p>
            <ul>
              {film.craft.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <dl className="film-facts">
            {[
              ['类型', film.genre],
              ['时长', film.duration],
              ['制作时间', film.year],
              ['生成模型', film.model],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="mono-label">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="film-player-wrap">
          <div className="film-player-top">
            <span className="mono-label">NOW SHOWING · {film.titleEn}</span>
            <button type="button" onClick={playFilm}>
              <Play size={15} fill="currentColor" /> 播放本片
            </button>
          </div>
          <video
            key={film.id}
            ref={playerRef}
            className="film-player"
            src={film.video}
            poster={film.poster}
            controls
            playsInline
            preload="metadata" controlsList="nodownload noplaybackrate" disableRemotePlayback onContextMenu={(event) => event.preventDefault()}
            aria-label={`播放${film.title}`}
          />
        </div>

        {film.gallery.length > 0 && (
          <div className="film-stills">
            <p className="mono-label film-section-label">SELECTED FRAMES / 画面节选</p>
            <div>
              {film.gallery.map((image) => (
                <figure key={image.src}>
                  <img src={image.src} alt={image.caption} loading="lazy" />
                  <figcaption>{image.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}

        {index < films.length - 1 && (
          <button type="button" className="film-next" onClick={() => go(index + 1)}>
            <span>
              <span className="mono-label">NEXT FILM</span>
              <strong className="display">{films[index + 1].title}</strong>
            </span>
            <ArrowDown size={25} />
          </button>
        )}
      </section>
    </div>
  )
}
