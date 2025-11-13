"use client";

interface MetricProps {
  label: string;
  value: string | number;
  helper?: string;
}

export default function MetricCard({ label, value, helper }: MetricProps) {
  return (
    <div className="p-4 rounded-xl bg-slate-900/40 border border-white/10 shadow-lg">
      <p className="text-sm text-slate-300">{label}</p>
      <p className="text-2xl font-bold text-white mt-1">{value}</p>
      {helper && <p className="text-xs text-slate-400 mt-1">{helper}</p>}
    </div>
  );
}
