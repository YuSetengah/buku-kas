import { makeId } from './storage'

// Generates a few months of plausible sample transactions so the charts
// have something to show on a first visit. Purely optional — the user can
// clear it and start fresh.
export function seedTransactions() {
  const now = new Date()
  const rows = []

  const push = (monthsAgo, day, type, category, amount, note) => {
    const d = new Date(now.getFullYear(), now.getMonth() - monthsAgo, day)
    rows.push({
      id: makeId(),
      date: d.toISOString().slice(0, 10),
      type,
      category,
      amount,
      note,
    })
  }

  for (let m = 2; m >= 0; m--) {
    push(m, 1, 'income', 'gaji', 6500000, 'Gaji bulanan')
    push(m, 5, 'expense', 'tagihan', 850000, 'Listrik & internet')
    push(m, 8, 'expense', 'makanan', 1200000, 'Belanja dapur')
    push(m, 12, 'expense', 'transportasi', 400000, 'Bensin & parkir')
    push(m, 18, 'expense', 'hiburan', 300000, 'Nonton & jajan')
    push(m, 22, 'expense', 'belanja', 550000, 'Kebutuhan bulanan')
  }
  push(1, 15, 'income', 'bonus', 1500000, 'Bonus proyek')
  push(0, 20, 'expense', 'kesehatan', 250000, 'Vitamin & cek rutin')

  return rows
}
