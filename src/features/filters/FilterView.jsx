import React, { useState, useMemo, useEffect, useCallback } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from "recharts";
import { format, parseISO, startOfDay, endOfDay } from "date-fns";

import { useStore } from "../../store/useStore.js";
import { AnimatedStatCard } from "../../components/ui/AnimatedStatCard.jsx";
import { ClayWrapper } from "../../components/ui/ClayWrapper.jsx";
import { formatCurrency } from "../../lib/utils.js";

export const FilterView = () => {
  // global transactions
  const transactions = useStore((s) => s.transactions || []);

  // Local state for filters
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [type, setType] = useState("expense");
  const [category, setCategory] = useState("all");
  const [live, setLive] = useState(true);
  const [applied, setApplied] = useState({
    startDate: "",
    endDate: "",
    type: "expense",
    category: "all",
  });

  // Apply filters
  const applyFilters = useCallback(() => {
    setApplied({
      startDate,
      endDate,
      type,
      category,
    });
  }, [startDate, endDate, type, category]);

  // Auto-apply when live
  useEffect(() => {
    if (live) applyFilters();
  }, [startDate, endDate, type, category, live, applyFilters]);

  // Category list
  const categories = useMemo(() => {
    const setCat = new Set();
    transactions.forEach((t) => {
      if (t.category) setCat.add(t.category);
    });
    return ["all", ...Array.from(setCat)];
  }, [transactions]);

  // Safe parse date
  const parseDateOrNull = (d) => {
    if (!d) return null;
    try {
      return typeof d === "string" && d.length ? parseISO(d) : null;
    } catch {
      return null;
    }
  };

  // Filtered data
  const filtered = useMemo(() => {
    const s = parseDateOrNull(applied.startDate);
    const e = parseDateOrNull(applied.endDate);
    const start = s ? startOfDay(s) : null;
    const end = e ? endOfDay(e) : null;

    return transactions
      .filter((t) => {
        const tType = (t.type || "").toLowerCase();
        const tCat = t.category || "";
        const tDate = t.date ? parseDateOrNull(t.date) : null;

        if (applied.type && tType !== applied.type) return false;
        if (applied.category && applied.category !== "all" && tCat !== applied.category)
          return false;
        if (start && (!tDate || tDate < start)) return false;
        if (end && (!tDate || tDate > end)) return false;
        return true;
      })
      .sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [transactions, applied]);

  // Totals
  const totals = useMemo(() => {
    const totalAmount = filtered.reduce((acc, t) => acc + (Number(t.amount) || 0), 0);
    const totalIncome = filtered
      .filter((t) => (t.type || "").toLowerCase() === "income")
      .reduce((a, t) => a + (Number(t.amount) || 0), 0);
    const totalExpense = filtered
      .filter((t) => (t.type || "").toLowerCase() === "expense")
      .reduce((a, t) => a + (Number(t.amount) || 0), 0);
    return { totalAmount, totalIncome, totalExpense };
  }, [filtered]);

  // ✅ Chart data grouped by month + category
  const chartData = useMemo(() => {
    if (!filtered || filtered.length === 0) return { data: [], months: [] };

    const monthlyTotals = {};
    filtered.forEach((tx) => {
      const month = new Date(tx.date).toLocaleString("default", {
        month: "short",
        year: "numeric",
      });
      if (!monthlyTotals[month]) monthlyTotals[month] = {};
      if (!monthlyTotals[month][tx.category]) monthlyTotals[month][tx.category] = 0;
      monthlyTotals[month][tx.category] += Math.abs(Number(tx.amount) || 0);
    });

    const months = Object.keys(monthlyTotals);
    const categories = Array.from(new Set(filtered.map((tx) => tx.category)));

    const data = categories.map((cat) => {
      const entry = { category: cat };
      months.forEach((m) => {
        entry[m] = monthlyTotals[m][cat] || 0;
      });
      return entry;
    });

    return { data, months };
  }, [filtered]);

  const fmt = (v) =>
    typeof formatCurrency === "function"
      ? formatCurrency(v)
      : `₹${Number(v || 0).toFixed(2)}`;

  return (
    <div className="p-6 space-y-6">
      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          <label className="text-sm text-gray-400 block mb-1">Start date</label>
          <input
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            type="date"
            className="w-full p-2 rounded bg-gray-50 dark:bg-gray-800 border"
          />
        </div>

        <div>
          <label className="text-sm text-gray-400 block mb-1">End date</label>
          <input
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            type="date"
            className="w-full p-2 rounded bg-gray-50 dark:bg-gray-800 border"
          />
        </div>

        <div>
          <label className="text-sm text-gray-400 block mb-1">Type</label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full p-2 rounded bg-gray-50 dark:bg-gray-800 border"
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
        </div>

        <div>
          <label className="text-sm text-gray-400 block mb-1">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full p-2 rounded bg-gray-50 dark:bg-gray-800 border"
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c === "all" ? "All" : c}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Live toggle */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <label className="inline-flex items-center gap-2">
            <input
              type="checkbox"
              checked={live}
              onChange={(e) => setLive(e.target.checked)}
              className="h-4 w-4"
            />
            <span className="text-sm text-gray-300">Live update</span>
          </label>
          <button
            onClick={applyFilters}
            className="px-4 py-2 rounded-md bg-blue-600 text-white shadow-sm hover:bg-blue-700"
          >
            Apply Filters
          </button>
        </div>
        <div className="text-sm text-gray-400">
          Results: <strong className="text-gray-100">{filtered.length}</strong>
        </div>
      </div>

      {/* Totals */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <AnimatedStatCard label="Total (filtered)" value={totals.totalAmount} />
        <AnimatedStatCard
          label="Total Income"
          value={totals.totalIncome}
          color="text-green-600"
        />
        <AnimatedStatCard
          label="Total Expense"
          value={totals.totalExpense}
          color="text-red-600"
        />
      </div>

      {/* Chart + Transactions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <ClayWrapper title="By Category (Monthly)">
          {chartData.data.length === 0 ? (
            <div className="py-8 text-center text-gray-400">
              No data to chart
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={chartData.data}
                margin={{ top: 20, right: 20, left: 0, bottom: 40 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="category"
                  tick={{ fontSize: 12 }}
                  angle={-25}
                  textAnchor="end"
                  interval={0}
                  height={80}
                />
                <YAxis />
                <Tooltip formatter={(val) => fmt(val)} />
                <Legend />
                {chartData.months.map((m, idx) => (
                  <Bar
                    key={m}
                    dataKey={m}
                    name={m}
                    fill={`hsl(${(idx * 80) % 360}, 70%, 60%)`}
                  />
                ))}
              </BarChart>
            </ResponsiveContainer>
          )}
        </ClayWrapper>

        {/* Transactions table */}
        <div className="lg:col-span-2">
          <ClayWrapper title="Transactions">
            <div className="overflow-auto max-h-[50vh]">
              <table className="min-w-full text-left">
                <thead className="sticky top-0 bg-gray-900/80 z-10">
                  <tr className="text-sm text-gray-300">
                    <th className="p-2">Date</th>
                    <th className="p-2">Category</th>
                    <th className="p-2">Notes</th>
                    <th className="p-2 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((t) => (
                    <tr key={t.id || t._id} className="border-t border-gray-800">
                      <td className="p-2 text-sm">
                        {t.date ? format(parseISO(t.date), "yyyy-MM-dd") : "-"}
                      </td>
                      <td className="p-2 text-sm">{t.category}</td>
                      <td className="p-2 text-sm">{t.notes || "-"}</td>
                      <td
                        className={`p-2 text-sm text-right ${
                          t.type === "income"
                            ? "text-green-400"
                            : "text-red-400"
                        }`}
                      >
                        {fmt(t.amount)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filtered.length === 0 && (
                <div className="p-4 text-gray-400">
                  No transactions found for these filters.
                </div>
              )}
            </div>
          </ClayWrapper>
        </div>
      </div>
    </div>
  );
};
