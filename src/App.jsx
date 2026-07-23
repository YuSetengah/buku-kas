import { useEffect, useMemo, useState } from 'react'
import { Moon, Sparkles, Sun, Trash } from 'lucide-react'
import MonthTabs from './components/MonthTabs'
import SummaryCards from './components/SummaryCards'
import TransactionForm from './components/TransactionForm'
import TransactionList from './components/TransactionList'
import { TrendLineChart, IncomeExpenseBarChart, CategoryPieChart } from './components/Charts'
import { loadTransactions, saveTransactions, makeId } from './lib/storage'
import { seedTransactions } from './lib/seed'
import { categoryColor, categoryLabel } from './lib/categories'
import { monthName } from './lib/format'
import { loadTheme, saveTheme } from './lib/theme'

function monthKey(year, month) {
  return `${year}-${String(month + 1).padStart(2, '0')}`
}

export default function App() {
  const [transactions, setTransactions] = useState(() => loadTransactions())
  const [theme, setTheme] = useState(() => loadTheme())
  const now = new Date()
  const [viewYear, setViewYear] = useState(now.getFullYear())
  const [viewMonth, setViewMonth] = useState(now.getMonth())

  useEffect(() => {
    saveTransactions(transactions)
  }, [transactions])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    saveTheme(theme)
  }, [theme])

  function toggleTheme() {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  function handleAdd(entry) {
    setTransactions((prev) => [...prev, { id: makeId(), ...entry }])
  }

  function handleDelete(id) {
    setTransactions((prev) => prev.filter((t) => t.id !== id))
  }

  function handleSeed() {
    setTransactions((prev) => [...prev, ...seedTransactions()])
  }

  function handleClear() {
    if (confirm('Hapus semua data transaksi? Tindakan ini tidak bisa dibatalkan.')) {
      setTransactions([])
    }
  }

  const availableYears = useMemo(() => {
    const years = new Set(transactions.map((t) => new Date(t.date + 'T00:00:00').getFullYear()))
    years.add(now.getFullYear())
    return Array.from(years)
  }, [transactions, now])

  const currentMonthStart = `${monthKey(viewYear, viewMonth)}-01`

  const monthRows = useMemo(() => {
    return transactions
      .filter((t) => t.date.startsWith(monthKey(viewYear, viewMonth)))
      .sort((a, b) => a.date.localeCompare(b.date))
  }, [transactions, viewYear, viewMonth])

  const openingBalance = useMemo(() => {
    return transactions
      .filter((t) => t.date < currentMonthStart)
      .reduce((sum, t) => sum + (t.type === 'income' ? t.amount : -t.amount), 0)
  }, [transactions, currentMonthStart])

  const rowsWithBalance = useMemo(() => {
    let running = openingBalance
    return monthRows.map((row) => {
      running += row.type === 'income' ? row.amount : -row.amount
      return { ...row, runningBalance: running }
    })
  }, [monthRows, openingBalance])

  const monthIncome = monthRows
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0)
  const monthExpense = monthRows
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0)

  const yearlySeries = useMemo(() => {
    const startOfYear = `${viewYear}-01-01`
    const openingOfYear = transactions
      .filter((t) => t.date < startOfYear)
      .reduce((sum, t) => sum + (t.type === 'income' ? t.amount : -t.amount), 0)

    let running = openingOfYear
    return Array.from({ length: 12 }, (_, m) => {
      const key = monthKey(viewYear, m)
      const inMonth = transactions.filter((t) => t.date.startsWith(key))
      const income = inMonth.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0)
      const expense = inMonth.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0)
      running += income - expense
      return { month: m, income, expense, balance: running }
    })
  }, [transactions, viewYear])

  const categoryBreakdown = useMemo(() => {
    const totals = {}
    monthRows
      .filter((t) => t.type === 'expense')
      .forEach((t) => {
        totals[t.category] = (totals[t.category] || 0) + t.amount
      })
    return Object.entries(totals)
      .map(([id, value]) => ({ name: categoryLabel(id), value, color: categoryColor(id) }))
      .sort((a, b) => b.value - a.value)
  }, [monthRows])

  return (
    <div className="min-h-screen">
      <header className="relative hairline-b bg-surface">
        <div className="relative mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line">
              <span className="dot" />
            </span>
            <div>
              <h1 className="font-display text-xl font-medium uppercase leading-none tracking-wide text-paper">
                Buku Kas
              </h1>
              <p className="mt-1 text-[11px] uppercase tracking-widest text-paper-dim">
                Pemasukan <span className="text-gold">/</span> pengeluaran bulanan
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
              className="pill flex h-8 w-8 items-center justify-center bg-surface text-paper"
            >
              {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
            </button>
            {transactions.length === 0 && (
              <button
                onClick={handleSeed}
                className="pill flex items-center gap-1.5 bg-surface px-3.5 py-1.5 text-xs font-medium uppercase tracking-wide text-paper-dim hover:text-paper"
              >
                <Sparkles size={13} />
                Muat contoh data
              </button>
            )}
            {transactions.length > 0 && (
              <button
                onClick={handleClear}
                className="pill flex items-center gap-1.5 bg-surface px-3.5 py-1.5 text-xs font-medium uppercase tracking-wide text-paper-dim hover:text-gold"
              >
                <Trash size={13} />
                Hapus semua
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-6">
        <MonthTabs
          year={viewYear}
          month={viewMonth}
          onYearChange={setViewYear}
          onMonthChange={setViewMonth}
          availableYears={availableYears}
        />

        <div className="mt-5 flex items-center gap-2.5">
          <span className="dot" />
          <p className="font-display text-2xl font-medium uppercase leading-none tracking-wide text-paper">
            {monthName(viewMonth)} <span className="text-paper-dim">{viewYear}</span>
          </p>
        </div>

        <div className="mt-5">
          <SummaryCards income={monthIncome} expense={monthExpense} />
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <TransactionList rows={rowsWithBalance} onDelete={handleDelete} openingBalance={openingBalance} />
          <TransactionForm onAdd={handleAdd} defaultDate={undefined} />
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
          <TrendLineChart data={yearlySeries} theme={theme} />
          <IncomeExpenseBarChart data={yearlySeries} theme={theme} />
          <div className="lg:col-span-2">
            <CategoryPieChart data={categoryBreakdown} emptyLabel="Belum ada pengeluaran bulan ini" theme={theme} />
          </div>
        </div>

        <footer className="mt-10 hairline-t pt-5 pb-2 text-center text-xs uppercase tracking-widest text-paper-dim">
          Data tersimpan di browser kamu sendiri — tidak dikirim ke server manapun.
        </footer>
      </main>
    </div>
  )
}
