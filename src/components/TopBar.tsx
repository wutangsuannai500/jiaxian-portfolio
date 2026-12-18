import { Link } from 'react-router'

interface TopBarProps {
  left: string
  center?: string
  rightLabel: string
  rightTo: string
}

export default function TopBar({ left, center, rightLabel, rightTo }: TopBarProps) {
  return (
    <header className="relative z-20 flex items-center justify-between gap-4 border-b border-black/10 px-5 py-4 md:px-10">
      <Link to="/" className="mono-label u-link text-[11px] font-semibold">
        {left}
      </Link>
      {center && (
        <span className="mono-label hidden text-[10px] text-ink-soft md:block">{center}</span>
      )}
      <Link to={rightTo} className="mono-label u-link text-[11px]">
        {rightLabel} ↑
      </Link>
    </header>
  )
}
