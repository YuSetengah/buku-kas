import { useState } from 'react'
import { Plus } from 'lucide-react'
import { categoriesFor } from '../lib/categories'
import { todayIso } from '../lib/format'

const inputClasses =
  'w-full rounded-xl border border-line bg-ink px-3 py-2 text-sm text-paper placeholder:text-paper-dim/60 focus:outline-none focus:border-paper-dim'

export default function TransactionForm({ onAdd, defaultDate }) {
  const [type, setType] = useState('expense')
  const [date, setDate] = useState(defaultDate ?? todayIso())
  const [category, setCategory] = useState(categoriesFor('expense')[0].id)
  const [amount, setAmount] = useState('')
  const [note, setNote] = useState('')
  const [error, setError] = useState('')

  function handleTypeChange(nextType) {
    setType(nextType)
    setCategory(categoriesFor(nextType)[0].id)
  }

  function handleSubmit(e) {
    e.preventDefault()
    const numericAmount = Number(amount)
    if (!date) {
      setError('Pilih tanggal transaksi.')
      return
    }
    if (!numericAmount || numericAmount <= 0) {
      setError('Masukkan jumlah yang lebih besar dari 0.')
      return
    }
    onAdd({ type, date, category, amount: numericAmount, note: note.trim() })
    setAmount('')
    setNote('')
    setError('')
  }

  return (
    <form onSubmit={handleSubmit} className="panel bg-surface p-5">
      <h2 className="flex items-center gap-2 font-display text-base font-medium uppercase tracking-wide text-paper">
        <span className="dot" />
        Catat transaksi
      </h2>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => handleTypeChange('income')}
          className={`pill py-2 text-sm font-medium uppercase tracking-wide ${
            type === 'income'
              ? 'pill-active-income'
              : 'bg-ink text-paper-dim hover:text-paper'
          }`}
        >
          Pemasukan
        </button>
        <button
          type="button"
          onClick={() => handleTypeChange('expense')}
          className={`pill py-2 text-sm font-medium uppercase tracking-wide ${
            type === 'expense'
              ? 'pill-active-expense'
              : 'bg-ink text-paper-dim hover:text-paper'
          }`}
        >
          Pengeluaran
        </button>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <label className="block font-display text-[11px] uppercase tracking-widest text-paper-dim">
          Tanggal
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className={`${inputClasses} mt-1`}
          />
        </label>
        <label className="block font-display text-[11px] uppercase tracking-widest text-paper-dim">
          Kategori
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className={`${inputClasses} mt-1`}
          >
            {categoriesFor(type).map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="mt-3 block font-display text-[11px] uppercase tracking-widest text-paper-dim">
        Jumlah (Rp)
        <input
          type="number"
          inputMode="numeric"
          min="0"
          placeholder="0"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className={`${inputClasses} mt-1 font-mono`}
        />
      </label>

      <label className="mt-3 block font-display text-[11px] uppercase tracking-widest text-paper-dim">
        Catatan (opsional)
        <input
          type="text"
          placeholder="mis. belanja bulanan"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className={`${inputClasses} mt-1`}
        />
      </label>

      {error && <p className="mt-2 text-xs text-expense">{error}</p>}

      <button
        type="submit"
        className="pill mt-4 flex w-full items-center justify-center gap-2 bg-paper py-2.5 text-sm font-medium uppercase tracking-wide text-ink"
      >
        <Plus size={16} strokeWidth={2.5} />
        Tambah transaksi
      </button>
    </form>
  )
}
