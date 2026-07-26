import { anomalies, riskZones, districtData } from '../data/mockData';
import { Brain, AlertTriangle, TrendingUp, Activity, Zap, Info } from 'lucide-react';
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  ResponsiveContainer, ScatterChart, Scatter, XAxis, YAxis,
  ZAxis, Tooltip, CartesianGrid, Cell
} from 'recharts';

const severityConfig = {
  critical: { class: 'badge-critical', border: 'border-red-500/30 bg-red-500/5', icon: '🔴' },
  high: { class: 'badge-high', border: 'border-orange-500/30 bg-orange-500/5', icon: '🟠' },
  medium: { class: 'badge-medium', border: 'border-amber-500/30 bg-amber-500/5', icon: '🟡' },
};

const typeColors = {
  Spike: '#ef4444',
  'Pattern Break': '#8b5cf6',
  Cluster: '#f97316',
  Correlation: '#0891b2',
  Recurrence: '#eab308',
};

const radarData = [
  { subject: 'Theft', A: 88, fullMark: 100 },
  { subject: 'Cybercrime', A: 95, fullMark: 100 },
  { subject: 'Assault', A: 72, fullMark: 100 },
  { subject: 'Robbery', A: 79, fullMark: 100 },
  { subject: 'Fraud', A: 83, fullMark: 100 },
  { subject: 'Drug', A: 65, fullMark: 100 },
  { subject: 'Burglary', A: 58, fullMark: 100 },
];

const scatterData = districtData.map(d => ({
  x: d.incidents,
  y: d.riskScore,
  z: d.hotspots * 5,
  name: d.name,
}));

const ScatterTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="glass-card p-3 text-xs">
      <p className="font-semibold text-white mb-1">{d.name}</p>
      <p className="text-slate-400">Incidents: <span className="text-white">{d.x.toLocaleString()}</span></p>
      <p className="text-slate-400">Risk Score: <span className="text-red-400 font-bold">{d.y}</span></p>
      <p className="text-slate-400">Hotspots: <span className="text-orange-400">{d.z / 5}</span></p>
    </div>
  );
};

export default function Predictive() {
  return (
    <div className="space-y-6">
      {/* Header Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Anomalies Flagged', value: '14', icon: AlertTriangle, color: '#ef4444', sub: 'Last 7 days' },
          { label: 'High Risk Zones', value: '5', icon: Zap, color: '#f97316', sub: 'Requiring action' },
          { label: 'Model Accuracy', value: '87.3%', icon: Brain, color: '#8b5cf6', sub: 'XGBoost ensemble' },
          { label: 'Next Risk Window', value: '48h', icon: Activity, color: '#0d9488', sub: 'Bengaluru weekend' },
        ].map(({ label, value, icon: Icon, color, sub }) => (
          <div key={label} className="glass-card p-5 relative overflow-hidden">
            <div className="absolute -top-4 -right-4 w-20 h-20 rounded-full opacity-10" style={{ background: color, filter: 'blur(20px)' }} />
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs text-slate-400">{label}</p>
              <Icon size={16} style={{ color }} />
            </div>
            <p className="text-2xl font-bold text-white">{value}</p>
            <p className="text-[11px] text-slate-500 mt-1">{sub}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Anomaly Feed */}
        <div className="glass-card p-5">
          <p className="section-title mb-1 flex items-center gap-2">
            <AlertTriangle size={14} className="text-red-400" />
            Anomaly Detection Feed
          </p>
          <p className="section-subtitle mb-4">ML-flagged incidents deviating from baseline patterns</p>
          <div className="space-y-3">
            {anomalies.map(a => {
              const cfg = severityConfig[a.severity];
              return (
                <div key={a.id} className={`p-3.5 rounded-xl border ${cfg.border} transition-all hover:scale-[1.01]`}>
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 mt-0.5">
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold"
                        style={{ background: `${typeColors[a.type]}20`, color: typeColors[a.type], border: `1px solid ${typeColors[a.type]}30` }}
                      >
                        {a.type[0]}
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <span className={cfg.class}>{a.severity.toUpperCase()}</span>
                        <span className="text-xs font-semibold text-white">{a.type}</span>
                        <span className="text-xs text-slate-400">— {a.category}</span>
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed mb-2">{a.description}</p>
                      <div className="flex items-center gap-3">
                        <span className="text-[10px] text-slate-500">{a.location}</span>
                        <div className="flex items-center gap-1 ml-auto">
                          <span className="text-[10px] text-slate-500">Confidence:</span>
                          <span className="text-[10px] font-bold text-emerald-400">{a.confidence}%</span>
                        </div>
                      </div>
                      {/* Confidence bar */}
                      <div className="mt-2 h-0.5 rounded-full bg-white/5">
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${a.confidence}%`, background: `linear-gradient(90deg, #0d9488, #06b6d4)` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Risk Zones */}
          <div className="glass-card p-5">
            <p className="section-title mb-1">Zone Risk Scores</p>
            <p className="section-subtitle mb-4">ML-computed risk by location</p>
            <div className="space-y-2.5">
              {riskZones.sort((a, b) => b.riskScore - a.riskScore).map(zone => {
                const color = zone.riskScore >= 85 ? '#dc2626' : zone.riskScore >= 70 ? '#f97316' : zone.riskScore >= 55 ? '#eab308' : '#0d9488';
                return (
                  <div key={zone.id} className="group">
                    <div className="flex items-center gap-3 mb-1">
                      <span className="text-xs text-white font-medium flex-1">{zone.name}</span>
                      <span className="text-xs font-bold" style={{ color }}>{zone.riskScore}</span>
                      <span className={`text-[10px] ${zone.trend === 'up' ? 'text-red-400' : zone.trend === 'down' ? 'text-emerald-400' : 'text-slate-400'}`}>
                        {zone.trend === 'up' ? '↑' : zone.trend === 'down' ? '↓' : '→'}
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/5">
                      <div
                        className="h-full rounded-full transition-all duration-700"
                        style={{ width: `${zone.riskScore}%`, background: color }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Crime Risk Radar */}
          <div className="glass-card p-5">
            <p className="section-title mb-1">Crime Risk Radar</p>
            <p className="section-subtitle mb-3">Current risk level by crime category</p>
            <ResponsiveContainer width="100%" height={200}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="rgba(255,255,255,0.08)" />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: '#94a3b8' }} />
                <PolarRadiusAxis tick={false} axisLine={false} />
                <Radar
                  name="Risk Level"
                  dataKey="A"
                  stroke="#0d9488"
                  fill="#0d9488"
                  fillOpacity={0.2}
                  strokeWidth={2}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Scatter Plot: Incidents vs Risk Score */}
      <div className="glass-card p-5">
        <p className="section-title mb-1">Incident Volume vs Risk Score (District Correlation)</p>
        <p className="section-subtitle mb-4">Bubble size = number of hotspots. High-right quadrant = priority districts.</p>
        <ResponsiveContainer width="100%" height={240}>
          <ScatterChart margin={{ top: 10, right: 30, left: 0, bottom: 10 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" dataKey="x" name="Incidents" tick={{ fontSize: 10 }} label={{ value: 'Total Incidents', position: 'insideBottom', offset: -5, fill: '#94a3b8', fontSize: 10 }} />
            <YAxis type="number" dataKey="y" name="Risk Score" tick={{ fontSize: 10 }} label={{ value: 'Risk Score', angle: -90, position: 'insideLeft', fill: '#94a3b8', fontSize: 10 }} />
            <ZAxis type="number" dataKey="z" range={[50, 500]} />
            <Tooltip content={<ScatterTooltip />} />
            <Scatter data={scatterData} fill="#ef4444">
              {scatterData.map((entry, index) => {
                const color = entry.y >= 85 ? '#dc2626' : entry.y >= 70 ? '#f97316' : entry.y >= 55 ? '#eab308' : '#0d9488';
                return <Cell key={index} fill={color} fillOpacity={0.7} />;
              })}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
      </div>

      {/* Forecast Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          {
            title: 'Cybercrime Surge — Bengaluru',
            probability: 91,
            window: 'Next 7 days',
            reason: 'Pattern of coordinated phishing detected. Festival season historically spikes online fraud.',
            icon: '💻',
            color: '#8b5cf6',
          },
          {
            title: 'Robbery Cluster — Hubballi',
            probability: 74,
            window: 'Next 48 hours',
            reason: 'Nighttime MO shift identified. Three new suspects detected near Old Town.',
            icon: '🔪',
            color: '#ef4444',
          },
          {
            title: 'Drug Trafficking — Kalaburagi',
            probability: 67,
            window: 'Next 14 days',
            reason: 'Seizure data correlates with trucking route activity. Cross-border supply chain suspected.',
            icon: '💊',
            color: '#f97316',
          },
        ].map(({ title, probability, window, reason, icon, color }) => (
          <div key={title} className="glass-card p-5">
            <div className="flex items-start gap-3 mb-3">
              <span className="text-xl">{icon}</span>
              <div>
                <p className="text-sm font-semibold text-white leading-tight">{title}</p>
                <p className="text-[11px] text-slate-500 mt-0.5">{window}</p>
              </div>
            </div>
            <div className="mb-3">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] text-slate-400 uppercase">Probability</span>
                <span className="text-sm font-bold" style={{ color }}>{probability}%</span>
              </div>
              <div className="h-2 rounded-full bg-white/5">
                <div
                  className="h-full rounded-full"
                  style={{ width: `${probability}%`, background: `linear-gradient(90deg, ${color}80, ${color})` }}
                />
              </div>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">{reason}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
