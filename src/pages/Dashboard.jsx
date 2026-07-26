import StatCard from '../components/dashboard/StatCard';
import { CrimeTrendChart, HotspotTrendChart } from '../components/dashboard/TrendChart';
import { CrimeTypeDonut, CrimeTypeBar } from '../components/dashboard/CrimeTypeChart';
import AlertBanner from '../components/dashboard/AlertBanner';
import { kpiData, districtData, crimeByType } from '../data/mockData';
import {
  FileText, AlertTriangle, Users, CheckCircle,
  TrendingUp, Eye, Activity, Zap, MapPin
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, CartesianGrid } from 'recharts';

const StatCards = [
  {
    title: 'Total FIRs (2025)',
    value: kpiData.totalFIRs,
    change: kpiData.firsTrend,
    changeLabel: 'vs last month',
    icon: FileText,
    color: '#ef4444',
    trend: 'up',
  },
  {
    title: 'Active Hotspots',
    value: kpiData.hotspots,
    change: +8.3,
    changeLabel: 'vs last week',
    icon: AlertTriangle,
    color: '#f97316',
    trend: 'up',
  },
  {
    title: 'Solve Rate',
    value: kpiData.solvedRate,
    unit: '%',
    change: +2.1,
    changeLabel: 'vs last quarter',
    icon: CheckCircle,
    color: '#0d9488',
    trend: 'down',
  },
  {
    title: 'Repeat Offenders',
    value: kpiData.repeatOffenders,
    change: +4.9,
    changeLabel: 'newly flagged',
    icon: Users,
    color: '#7c3aed',
    trend: 'up',
  },
  {
    title: 'Anomalies Detected',
    value: kpiData.anomaliesDetected,
    change: -12.5,
    changeLabel: 'vs last week',
    icon: Eye,
    color: '#0891b2',
    trend: 'down',
  },
  {
    title: 'Active Cases',
    value: kpiData.activeCases,
    change: -3.4,
    changeLabel: 'under investigation',
    icon: Activity,
    color: '#d97706',
    trend: 'down',
  },
];

const districtColors = ['#ef4444','#f97316','#eab308','#22c55e','#14b8a6','#0891b2','#8b5cf6','#ec4899','#6366f1','#84cc16','#06b6d4','#a855f7'];

const DistrictTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-card p-3 text-xs">
      <p className="text-white font-semibold mb-1">{label}</p>
      <p className="text-slate-400">Incidents: <span className="text-white font-bold">{payload[0]?.value?.toLocaleString()}</span></p>
      <p className="text-slate-400">Risk Score: <span className="text-orange-400 font-bold">{payload[1]?.value}</span></p>
    </div>
  );
};

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* KPI Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
        {StatCards.map((card, i) => (
          <StatCard key={i} {...card} />
        ))}
      </div>

      {/* Alert Ticker */}
      <div className="glass-card px-4 py-2.5 flex items-center gap-3 overflow-hidden"
        style={{ background: 'linear-gradient(90deg, rgba(220,38,38,0.08), transparent)' }}>
        <div className="flex items-center gap-1.5 flex-shrink-0 border-r border-red-500/20 pr-3">
          <Zap size={12} className="text-red-400 animate-pulse" />
          <span className="text-xs text-red-400 font-bold uppercase tracking-wider">LIVE</span>
        </div>
        <div className="overflow-hidden flex-1">
          <div className="alert-ticker whitespace-nowrap text-xs text-slate-300">
            🔴 Whitefield Bengaluru: Cybercrime +287% above baseline &nbsp;•&nbsp;
            🟠 KR Market: Theft spike +145% in 48h &nbsp;•&nbsp;
            🔴 Hubballi Old Town: Robbery +112% overnight &nbsp;•&nbsp;
            🟡 Kalaburagi: Drug offenses +78% (7-day) &nbsp;•&nbsp;
            🟡 Mysuru Ring Road: Assault pattern detected 3rd consecutive weekend
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* Crime Trend — spans 2 */}
        <div className="xl:col-span-2 glass-card p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="section-title">FIR Trend — Jul 2024 to Jul 2025</p>
              <p className="section-subtitle">Total filings vs solved cases per month</p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-red-500 inline-block rounded" /> Total FIRs</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-0.5 bg-teal-500 inline-block rounded" /> Solved</span>
            </div>
          </div>
          <CrimeTrendChart />
        </div>

        {/* Alert Banner */}
        <div className="xl:col-span-1">
          <AlertBanner />
        </div>
      </div>

      {/* Second Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Crime by Type - Bar */}
        <div className="xl:col-span-1 glass-card p-5">
          <p className="section-title mb-1">Crime by Category</p>
          <p className="section-subtitle mb-4">Top 8 incident types</p>
          <CrimeTypeBar />
        </div>

        {/* District Breakdown */}
        <div className="xl:col-span-2 glass-card p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="section-title">District Incident Count</p>
              <p className="section-subtitle">Incidents and risk scores by district</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={districtData} margin={{ top: 5, right: 5, left: -15, bottom: 30 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" tick={{ fontSize: 9 }} angle={-35} textAnchor="end" interval={0} />
              <YAxis tick={{ fontSize: 10 }} />
              <Tooltip content={<DistrictTooltip />} />
              <Bar dataKey="incidents" name="Incidents" radius={[4, 4, 0, 0]}>
                {districtData.map((_, i) => (
                  <Cell key={i} fill={districtColors[i % districtColors.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Crime Type Breakdown Table */}
      <div className="glass-card p-5">
        <p className="section-title mb-1">Crime Type Intelligence Summary</p>
        <p className="section-subtitle mb-4">Year-over-year comparison with trend analysis</p>
        <table className="data-table">
          <thead>
            <tr>
              <th>Category</th>
              <th>Total Incidents</th>
              <th>YoY Change</th>
              <th>% of Total</th>
              <th>Trend</th>
            </tr>
          </thead>
          <tbody>
            {crimeByType.map((crime, i) => {
              const total = crimeByType.reduce((s, c) => s + c.value, 0);
              const pct = ((crime.value / total) * 100).toFixed(1);
              return (
                <tr key={i}>
                  <td>
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: crime.color }} />
                      <span className="font-medium text-white">{crime.name}</span>
                    </div>
                  </td>
                  <td className="font-mono font-medium text-white">{crime.value.toLocaleString()}</td>
                  <td>
                    <span className={crime.yoy > 0 ? 'text-red-400' : 'text-emerald-400'}>
                      {crime.yoy > 0 ? '↑' : '↓'} {Math.abs(crime.yoy)}%
                    </span>
                  </td>
                  <td>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 rounded-full bg-white/5 max-w-24">
                        <div className="h-full rounded-full" style={{ width: `${pct}%`, background: crime.color }} />
                      </div>
                      <span className="text-slate-400 text-xs">{pct}%</span>
                    </div>
                  </td>
                  <td>
                    {crime.yoy > 10 ? (
                      <span className="badge-critical">Rising Fast</span>
                    ) : crime.yoy > 0 ? (
                      <span className="badge-high">Rising</span>
                    ) : crime.yoy > -5 ? (
                      <span className="badge-medium">Stable</span>
                    ) : (
                      <span className="badge-low">Declining</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
