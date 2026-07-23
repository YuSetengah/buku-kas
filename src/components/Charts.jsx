import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from 'recharts'
import { getColors } from '../lib/theme'
import { formatRupiah, formatRupiahShort, monthShort } from '../lib/format'

function ChartCard({ title, subtitle, children }) {
  return (
    <div className="panel relative overflow-hidden bg-surface p-5">
      <h3 className="flex items-center gap-2 font-display text-sm font-medium uppercase tracking-wide text-paper">
        <span className="dot" />
        {title}
      </h3>
      {subtitle && <p className="mt-0.5 text-xs text-paper-dim">{subtitle}</p>}
      <div className="mt-4 h-64">{children}</div>
    </div>
  )
}

function TooltipCard({ active, payload, label, formatter }) {
  if (!active || !payload?.length) return null
  return (
    <div className="panel-sm bg-surface-2 px-3 py-2 font-mono text-xs">
      {label !== undefined && <p className="mb-1 text-paper-dim">{label}</p>}
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color || p.fill }}>
          {p.name}: {formatter ? formatter(p.value) : p.value}
        </p>
      ))}
    </div>
  )
}

export function TrendLineChart({ data, theme = 'light' }) {
  const COLORS = getColors(theme)
  return (
    <ChartCard title="Tren saldo tahunan" subtitle="Saldo kumulatif per bulan">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid stroke={COLORS.line} strokeDasharray="3 3" vertical={false} />
          <XAxis
            dataKey="month"
            tickFormatter={monthShort}
            stroke={COLORS.paperDim}
            fontSize={11}
            tickLine={false}
            axisLine={{ stroke: COLORS.line }}
          />
          <YAxis
            stroke={COLORS.paperDim}
            fontSize={11}
            tickFormatter={formatRupiahShort}
            tickLine={false}
            axisLine={false}
            width={56}
          />
          <Tooltip content={<TooltipCard formatter={formatRupiah} />} />
          <Line
            type="monotone"
            dataKey="balance"
            name="Saldo"
            stroke={COLORS.gold}
            strokeWidth={2}
            dot={{ r: 3, fill: COLORS.gold, strokeWidth: 0 }}
            activeDot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}

export function IncomeExpenseBarChart({ data, theme = 'light' }) {
  const COLORS = getColors(theme)
  return (
    <ChartCard title="Pemasukan vs pengeluaran" subtitle="Perbandingan per bulan">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid stroke={COLORS.line} strokeDasharray="3 3" vertical={false} />
          <XAxis
            dataKey="month"
            tickFormatter={monthShort}
            stroke={COLORS.paperDim}
            fontSize={11}
            tickLine={false}
            axisLine={{ stroke: COLORS.line }}
          />
          <YAxis
            stroke={COLORS.paperDim}
            fontSize={11}
            tickFormatter={formatRupiahShort}
            tickLine={false}
            axisLine={false}
            width={56}
          />
          <Tooltip content={<TooltipCard formatter={formatRupiah} />} cursor={{ fill: COLORS.surface2 }} />
          <Legend wrapperStyle={{ fontSize: 11, color: COLORS.paperDim }} />
          <Bar dataKey="income" name="Pemasukan" fill={COLORS.income} radius={[4, 4, 0, 0]} />
          <Bar dataKey="expense" name="Pengeluaran" fill={COLORS.expense} radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}

export function CategoryPieChart({ data, emptyLabel, theme = 'light' }) {
  const hasData = data.length > 0
  const COLORS = getColors(theme)
  return (
    <ChartCard title="Rincian pengeluaran" subtitle="Berdasarkan kategori, bulan ini">
      {hasData ? (
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius={50}
              outerRadius={80}
              paddingAngle={3}
              stroke={COLORS.surface}
              strokeWidth={2}
            >
              {data.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<TooltipCard formatter={formatRupiah} />} />
            <Legend
              layout="vertical"
              align="right"
              verticalAlign="middle"
              iconType="circle"
              iconSize={8}
              wrapperStyle={{ fontSize: 11, color: COLORS.paperDim }}
            />
          </PieChart>
        </ResponsiveContainer>
      ) : (
        <div className="flex h-full items-center justify-center text-sm uppercase tracking-wide text-paper-dim">
          {emptyLabel}
        </div>
      )}
    </ChartCard>
  )
}
