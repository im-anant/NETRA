import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

export default function StatCard({ title, value, unit, change, changeLabel, icon: Icon, color, glowColor, trend }) {
  const TrendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus;
  const trendClass = trend === 'up' ? 'text-red-400' : trend === 'down' ? 'text-emerald-400' : 'text-slate-400';
  // For crime metrics, UP = bad (red), DOWN = good (green)
  const isPositiveTrend = trend === 'down'; // fewer crimes = good

  return (
    <div className="stat-card group">
      {/* Glow orb */}
      <div className="glow-orb" style={{ background: glowColor || color || '#0d9488' }} />

      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">{title}</p>
        <div
          className="p-2 rounded-lg"
          style={{ background: `${color}20`, border: `1px solid ${color}30` }}
        >
          <Icon size={16} style={{ color }} />
        </div>
      </div>

      {/* Value */}
      <div className="flex items-end gap-2 mb-2">
        <span className="text-2xl font-bold text-white leading-none">
          {typeof value === 'number' ? value.toLocaleString('en-IN') : value}
        </span>
        {unit && <span className="text-sm text-slate-400 mb-0.5">{unit}</span>}
      </div>

      {/* Trend */}
      {change !== undefined && (
        <div className="flex items-center gap-1.5">
          <TrendIcon size={12} className={trendClass} />
          <span className={`text-xs font-medium ${trendClass}`}>
            {change > 0 ? '+' : ''}{change}%
          </span>
          {changeLabel && (
            <span className="text-xs text-slate-500">{changeLabel}</span>
          )}
        </div>
      )}
    </div>
  );
}
