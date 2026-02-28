"use client";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const COLORS = ["#f59e0b", "#10b981", "#ef4444", "#6366f1", "#ec4899"];

interface Props {
  data: { name: string; value: number }[];
  title: string;
}

export default function StatusPieChart({ data, title }: Props) {
  if (!data.length) return null;

  return (
    <div className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
      <h3 className="mb-4 text-sm font-semibold text-stone-600">{title}</h3>
      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={95}
            paddingAngle={4}
            dataKey="value"
            label={({ name, percent }) =>
              `${name} ${((percent ?? 0) * 100).toFixed(0)}%`
            }
          >
            {data.map((_, i) => (
              <Cell
                key={`cell-${i}`}
                fill={COLORS[i % COLORS.length]}
                stroke="none"
              />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              borderRadius: "0.5rem",
              border: "1px solid #e7e5e4",
              fontSize: "0.8rem",
            }}
          />
          <Legend iconType="circle" wrapperStyle={{ fontSize: "0.8rem" }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
