"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

const COLORS = [
  "#f59e0b",
  "#10b981",
  "#6366f1",
  "#ef4444",
  "#ec4899",
  "#14b8a6",
  "#8b5cf6",
  "#f97316",
  "#06b6d4",
  "#84cc16",
  "#e11d48",
  "#7c3aed",
  "#0891b2",
  "#d97706",
  "#059669",
];

interface DataItem {
  [key: string]: string | number;
}

interface Props {
  data: DataItem[];
  title: string;
  dataKey: string;
  labelKey: string;
  color?: string;
  useMultiColor?: boolean;
}

export default function CategoryBarChart({
  data,
  title,
  dataKey,
  labelKey,
  color = "#6366f1",
  useMultiColor = false,
}: Props) {
  return (
    <div className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
      <h3 className="mb-4 text-sm font-semibold text-stone-600">{title}</h3>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart
          data={data}
          margin={{ top: 5, right: 10, left: -10, bottom: 0 }}
          layout="vertical"
        >
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="#e7e5e4"
            horizontal={false}
          />
          <XAxis
            type="number"
            allowDecimals={false}
            tick={{ fontSize: 11, fill: "#78716c" }}
          />
          <YAxis
            dataKey={labelKey}
            type="category"
            width={100}
            tick={{ fontSize: 11, fill: "#78716c" }}
          />
          <Tooltip
            contentStyle={{
              borderRadius: "0.5rem",
              border: "1px solid #e7e5e4",
              fontSize: "0.8rem",
            }}
          />
          <Bar dataKey={dataKey} radius={[0, 4, 4, 0]}>
            {useMultiColor
              ? data.map((_, i) => (
                  <Cell key={`cell-${i}`} fill={COLORS[i % COLORS.length]} />
                ))
              : data.map((_, i) => <Cell key={`cell-${i}`} fill={color} />)}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
