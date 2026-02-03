import { useState, useRef, useEffect } from 'react'

interface TooltipProps {
  children: React.ReactNode
  content: React.ReactNode
  side?: 'top' | 'bottom' | 'left' | 'right'
}

export function Tooltip({ children, content, side = 'top' }: TooltipProps) {
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!visible) return
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setVisible(false)
    }
    document.addEventListener('click', close)
    return () => document.removeEventListener('click', close)
  }, [visible])

  const positionClass = {
    top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
    bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
    left: 'right-full top-1/2 -translate-y-1/2 mr-2',
    right: 'left-full top-1/2 -translate-y-1/2 ml-2',
  }[side]

  return (
    <div
      ref={ref}
      className="relative inline-flex"
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      onClick={(e) => {
        e.stopPropagation()
        setVisible((v) => !v)
      }}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          setVisible((v) => !v)
        }
      }}
    >
      {children}
      {visible && (
        <div
          className={`absolute z-50 px-3 py-2 text-xs sm:text-sm rounded-lg shadow-lg max-w-[min(16rem,85vw)] sm:max-w-xs whitespace-normal bg-slate-800 dark:bg-slate-200 text-white dark:text-slate-900 ${positionClass}`}
          role="tooltip"
        >
          {content}
        </div>
      )}
    </div>
  )
}
