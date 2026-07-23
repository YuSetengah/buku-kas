import { Trash2 } from 'lucide-react'
import { categoryLabel } from '../lib/categories'
import { formatDateShort, formatRupiah } from '../lib/format'

export default function TransactionList({ rows, onDelete, openingBalance }) {
  if (rows.length === 0) {
    return (
      <div className="panel panel-dashed px-5 py-10 text-center">
        <p className="font-display text-base font-medium uppercase tracking-wide text-paper-dim">
          Belum ada catatan bulan ini.
        </p>
        <p className="mt-1 text-sm text-paper-dim">
          Tambahkan transaksi pertama lewat form di samping.
        </p>
      </div>
    )
  }

  return (
    <div className="panel overflow-hidden bg-surface">
      <div className="grid grid-cols-[4.5rem_1fr_auto_auto_2rem] gap-3 hairline-b bg-surface-2 px-4 py-2.5 font-display text-[11px] font-medium uppercase tracking-widest text-paper-dim">
        <span>Tanggal</span>
        <span>Keterangan</span>
        <span className="text-right">Jumlah</span>
        <span className="hidden text-right sm:block">Saldo</span>
        <span />
      </div>

      <div className="divide-y divide-line bg-surface">
        <div className="grid grid-cols-[4.5rem_1fr_auto_auto_2rem] gap-3 px-4 py-2 font-mono text-xs text-paper-dim">
          <span />
          <span className="italic">Saldo awal bulan</span>
          <span />
          <span className="hidden text-right sm:block">{formatRupiah(openingBalance)}</span>
          <span />
        </div>
        {rows.map((row) => (
          <div
            key={row.id}
            className="group grid grid-cols-[4.5rem_1fr_auto_auto_2rem] items-center gap-3 px-4 py-2.5 text-sm"
          >
            <span className="font-mono text-xs text-paper-dim">{formatDateShort(row.date)}</span>
            <span className="min-w-0">
              <span className="block truncate text-paper">{row.note || categoryLabel(row.category)}</span>
              <span className="block truncate text-xs text-paper-dim">{categoryLabel(row.category)}</span>
            </span>
            <span
              className={`whitespace-nowrap text-right font-mono ${
                row.type === 'income' ? 'text-income' : 'text-expense'
              }`}
            >
              {row.type === 'income' ? '+' : '-'}
              {formatRupiah(row.amount)}
            </span>
            <span className="hidden whitespace-nowrap text-right font-mono text-paper-dim sm:block">
              {formatRupiah(row.runningBalance)}
            </span>
            <button
              onClick={() => onDelete(row.id)}
              className="justify-self-end text-paper-dim opacity-0 transition hover:text-expense group-hover:opacity-100"
              aria-label="Hapus transaksi"
            >
              <Trash2 size={14} />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
