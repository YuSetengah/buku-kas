export const INCOME_CATEGORIES = [
  { id: 'gaji', label: 'Gaji', color: '#2f8f4e' },
  { id: 'bonus', label: 'Bonus', color: '#5fa876' },
  { id: 'investasi', label: 'Investasi', color: '#8fbf9e' },
  { id: 'hadiah', label: 'Hadiah', color: '#3f6b4d' },
  { id: 'lainnya-masuk', label: 'Lainnya', color: '#9a9a9a' },
]

export const EXPENSE_CATEGORIES = [
  { id: 'makanan', label: 'Makanan', color: '#ff2e2e' },
  { id: 'transportasi', label: 'Transportasi', color: '#5a5a5a' },
  { id: 'tagihan', label: 'Tagihan', color: '#1a1a1a' },
  { id: 'belanja', label: 'Belanja', color: '#ff8f8f' },
  { id: 'hiburan', label: 'Hiburan', color: '#8f8f8f' },
  { id: 'kesehatan', label: 'Kesehatan', color: '#d31f1f' },
  { id: 'pendidikan', label: 'Pendidikan', color: '#c9c9c9' },
  { id: 'lainnya-keluar', label: 'Lainnya', color: '#3a3a3a' },
]

export const ALL_CATEGORIES = [...INCOME_CATEGORIES, ...EXPENSE_CATEGORIES]

export function categoriesFor(type) {
  return type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES
}

export function categoryLabel(id) {
  return ALL_CATEGORIES.find((c) => c.id === id)?.label ?? id
}

export function categoryColor(id) {
  return ALL_CATEGORIES.find((c) => c.id === id)?.color ?? '#8f8f8f'
}
