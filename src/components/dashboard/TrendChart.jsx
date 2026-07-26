import {
  AreaChart, Area, LineChart, Line, BarChart, Bar,
  XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend
} from 'recharts';
import { monthlyTrends } from '../../data/mockData';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-card p-3 text-xs">
      <p className="text-slate-300 font-medium mb-1.5">{label}</p>
      {payload.map((entry, i) => (
        <div key={i} className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full" style={{ background: entry.color }} />
          <span className="text-slate-400">{entry.name}:</span>
          <span className="text-white font-semibold">{entry.value?.toLocaleString()}</span>
        </div>
      ))}
    </div>
  );
};

export function CrimeTrendChart() {
  const data = monthlyTrends.slice(-12);
  return (
    <ResponsiveContainer width="100%" height={200}>
      <AreaChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
        <defs>
          <linearGradient id="totalGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#BF820F" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#BF820F" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="solvedGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#118C8C" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#118C8C" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" tick={{ fontSize: 10 }} interval={1} />
        <YAxis tick={{ fontSize: 10 }} />
        <Tooltip content={<CustomTooltip />} />
        <Area type="monotone" dataKey="total" name="Total FIRs" stroke="#BF820F" strokeWidth={2} fill="url(#totalGrad)" />
        <Area type="monotone" dataKey="solved" name="Solved" stroke="#118C8C" strokeWidth={2} fill="url(#solvedGrad)" />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function HotspotTrendChart() {
  const data = monthlyTrends.slice(-12);
  return (
    <ResponsiveContainer width="100%" height={160}>
      <BarChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" tick={{ fontSize: 9 }} interval={2} />
        <YAxis tick={{ fontSize: 10 }} />
        <Tooltip content={<CustomTooltip />} />
        <Bar dataKey="hotspots" name="Hotspots" fill="#0E6973" radius={[3, 3, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
