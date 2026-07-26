import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { crimeByType } from '../../data/mockData';

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="glass-card p-3 text-xs">
      <p className="text-white font-semibold">{d.name}</p>
      <p className="text-slate-400 mt-1">Incidents: <span className="text-white">{d.value.toLocaleString()}</span></p>
      <p className={`mt-0.5 ${d.yoy > 0 ? 'text-red-400' : 'text-emerald-400'}`}>
        YoY: {d.yoy > 0 ? '+' : ''}{d.yoy}%
      </p>
    </div>
  );
};

export function CrimeTypeDonut() {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <PieChart>
        <Pie
          data={crimeByType.slice(0, 6)}
          cx="50%"
          cy="50%"
          innerRadius={55}
          outerRadius={80}
          paddingAngle={3}
          dataKey="value"
        >
          {crimeByType.slice(0, 6).map((entry, index) => (
            <Cell key={index} fill={entry.color} strokeWidth={0} />
          ))}
        </Pie>
        <Tooltip content={<CustomTooltip />} />
      </PieChart>
    </ResponsiveContainer>
  );
}

export function CrimeTypeBar() {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <BarChart data={crimeByType.slice(0, 8)} layout="vertical" margin={{ top: 0, right: 10, left: 20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" horizontal={false} />
        <XAxis type="number" tick={{ fontSize: 9 }} />
        <YAxis type="category" dataKey="name" tick={{ fontSize: 10 }} width={90} />
        <Tooltip content={<CustomTooltip />} />
        <Bar dataKey="value" radius={[0, 4, 4, 0]}>
          {crimeByType.slice(0, 8).map((entry, index) => (
            <Cell key={index} fill={entry.color} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
