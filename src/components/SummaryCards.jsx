import { ArrowDownCircle, ArrowUpCircle, Scale } from 'lucide-react'
import { formatRupiah } from '../lib/format'

function Card({ label, amount, icon: Icon, tone }) {
  const toneText = {
    income: 'text-income',
    expense: 'text-expense',
    balance: 'text-paper',
  }
  const t = toneText[tone]
  return (
    <div className="panel bg-surface px-5 py-4">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 font-display text-xs font-medium uppercase tracking-widest text-paper-dim">
          <Icon size={14} className={t} />
          {label}
        </span>
        {tone === 'expense' && <span className="dot" />}
      </div>
      <div className={`mt-3 font-mono text-2xl font-medium ${t}`}>
        {formatRupiah(amount)}
      </div>
    </div>
  )
}

export default function SummaryCards({ income, expense }) {
  const balance = income - expense
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      <Card label="Pemasukan" amount={income} icon={ArrowUpCircle} tone="income" />
      <Card label="Pengeluaran" amount={expense} icon={ArrowDownCircle} tone="expense" />
      <Card label="Saldo bersih" amount={balance} icon={Scale} tone="balance" />
    </div>
  )
}
