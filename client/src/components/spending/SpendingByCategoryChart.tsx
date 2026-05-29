import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell,
} from 'recharts';
import { CategorySpend } from '../../types';
import { toNum, formatCurrency } from '../../utils/format';

interface Props {
  data: CategorySpend[];
}

export function SpendingByCategoryChart({ data }: Props) {
  const chartData = data.map((d) => ({
    ...d,
    total: toNum(d.total_spent),
  }));

  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart data={chartData} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
        <XAxis
          dataKey="category_name"
          tick={{ fontSize: 12, fill: '#6b7280' }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          tickFormatter={(v) => `$${v}`}
          tick={{ fontSize: 12, fill: '#6b7280' }}
          axisLine={false}
          tickLine={false}
          width={56}
        />
        <Tooltip
          formatter={(value: number) => [formatCurrency(value), 'Spent']}
          contentStyle={{ borderRadius: '6px', fontSize: '13px' }}
        />
        <Bar dataKey="total" radius={[4, 4, 0, 0]}>
          {chartData.map((entry) => (
            <Cell key={entry.category_id} fill={entry.category_color} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
