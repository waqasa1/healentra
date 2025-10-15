import React, { useState, useMemo } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const weeklyData = [
  { day: "Mon", video: 12000, text: 8000 },
  { day: "Tue", video: 15000, text: 10000 },
  { day: "Wed", video: 18000, text: 12000 },
  { day: "Thu", video: 17000, text: 13000 },
  { day: "Fri", video: 22000, text: 15000 },
  { day: "Sat", video: 25000, text: 18000 },
  { day: "Sun", video: 14000, text: 9000 },
];

const monthlyData = [
  { day: "Jan", video: 55000, text: 42000 },
  { day: "Feb", video: 60000, text: 47000 },
  { day: "Mar", video: 75000, text: 52000 },
  { day: "Apr", video: 80000, text: 65000 },
  { day: "May", video: 95000, text: 70000 },
  { day: "Jun", video: 87000, text: 64000 },
  { day: "Jul", video: 92000, text: 71000 },
  { day: "Aug", video: 99000, text: 76000 },
  { day: "Sep", video: 85000, text: 68000 },
  { day: "Oct", video: 93000, text: 72000 },
  { day: "Nov", video: 97000, text: 75000 },
  { day: "Dec", video: 101000, text: 78000 },
];

const yearlyData = [
  { day: "2020", video: 500000, text: 350000 },
  { day: "2021", video: 650000, text: 480000 },
  { day: "2022", video: 700000, text: 520000 },
  { day: "2023", video: 780000, text: 610000 },
  { day: "2024", video: 850000, text: 690000 },
  { day: "2025", video: 910000, text: 730000 },
];

export default function FilterableBarChart() {
  const [period, setPeriod] = useState("weekly");

  const chartData = useMemo(() => {
    if (period === "monthly") return monthlyData;
    if (period === "yearly") return yearlyData;
    return weeklyData;
  }, [period]);

  return (
    <div
      style={{
        backgroundColor: "#fff",
        borderRadius: "16px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h3 style={{ fontWeight: 600 }}>Total Revenue</h3>
        <div style={{ display: "flex", gap: "8px" }}>
          {["weekly", "monthly", "yearly"].map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              style={{
                padding: "6px 14px",
                borderRadius: "8px",
                border: "1px solid #ccc",
                background: period === p ? "#2CA8E0" : "#fff",
                color: period === p ? "#fff" : "#333",
                cursor: "pointer",
                fontSize: "13px",
                fontWeight: 500,
                transition: "all 0.2s",
              }}
            >
              {p.charAt(0).toUpperCase() + p.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <ResponsiveContainer width="100%" height={330}>
        <BarChart data={chartData} barGap={6} barSize={22}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis
            dataKey="day"
            tick={{ fontSize: 13, fontWeight: 500 }}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            tickFormatter={(value) => `${Math.round(value / 1000)}k`}
            tick={{ fontSize: 12, fontWeight: 500 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip formatter={(value) => `${value.toLocaleString()} PKR`} />
          <Legend
            wrapperStyle={{
              fontSize: 13,
              paddingTop: 10,
            }}
          />
          <Bar
            dataKey="video"
            fill="#2CA8E0"
            name="Video Consultation"
            radius={[6, 6, 0, 0]}
          />
          <Bar
            dataKey="text"
            fill="#4CAF50"
            name="Text Consultation"
            radius={[6, 6, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
