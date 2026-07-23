import { ChevronLeft, ChevronRight } from 'lucide-react'
import { monthShort } from '../lib/format'

export default function MonthTabs({ year, month, onYearChange, onMonthChange, availableYears }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-1.5 font-mono text-sm text-paper-dim">
        <button
          onClick={() => onYearChange(year - 1)}
          className="pill flex h-7 w-7 items-center justify-center bg-surface text-paper-dim hover:text-paper"
          aria-label="Tahun sebelumnya"
        >
          <ChevronLeft size={15} />
        </button>
        <span className="w-14 text-center font-display text-base font-medium text-paper">{year}</span>
        <button
          onClick={() => onYearChange(year + 1)}
          className="pill flex h-7 w-7 items-center justify-center bg-surface text-paper-dim hover:text-paper"
          aria-label="Tahun berikutnya"
        >
          <ChevronRight size={15} />
        </button>
        {availableYears.length > 0 && (
          <span className="ml-1 hidden text-xs text-paper-dim/70 sm:inline">
            data sejak {Math.min(...availableYears)}
          </span>
        )}
      </div>

      <div className="grid grid-cols-6 gap-1.5 sm:flex sm:gap-1.5">
        {Array.from({ length: 12 }, (_, i) => i).map((m) => (
          <button
            key={m}
            onClick={() => onMonthChange(m)}
            className={`pill px-2.5 py-1.5 font-display text-xs uppercase tracking-wide ${
              m === month
                ? 'pill-active'
                : 'bg-surface text-paper-dim hover:text-paper'
            }`}
          >
            {monthShort(m)}
          </button>
        ))}
      </div>
    </div>
  )
}
