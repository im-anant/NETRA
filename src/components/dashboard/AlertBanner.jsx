import { AlertTriangle, MapPin, ArrowUpRight } from 'lucide-react';
import { hotspotAlerts } from '../../data/mockData';
import { useState, useEffect } from 'react';

const severityConfig = {
  critical: { dot: 'bg-gold-700', pulse: true, class: 'badge-critical', border: 'border-gold-700/20 bg-gold-700/5' },
  high: { dot: 'bg-gold-500', pulse: false, class: 'badge-high', border: 'border-gold-500/20 bg-gold-500/5' },
  medium: { dot: 'bg-brand-500', pulse: false, class: 'badge-medium', border: 'border-brand-500/20 bg-brand-500/5' },
};

export default function AlertBanner() {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActiveIdx(i => (i + 1) % hotspotAlerts.length), 4000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="glass-card border-red-500/20 overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5"
        style={{ background: 'linear-gradient(90deg, rgba(191,130,15,0.1), transparent)' }}>
        <AlertTriangle size={14} className="text-gold-700 animate-pulse" />
        <span className="text-xs font-semibold text-gold-700 uppercase tracking-wider">Live Hotspot Alerts</span>
        <span className="ml-auto text-[10px] text-slate-500">{hotspotAlerts.length} active</span>
      </div>

      {/* Alert list */}
      <div className="divide-y divide-white/5">
        {hotspotAlerts.map((alert, idx) => {
          const cfg = severityConfig[alert.severity];
          return (
            <div
              key={alert.id}
              className={`flex items-start gap-3 px-4 py-3 transition-all duration-500 cursor-pointer hover:bg-white/3 ${
                idx === activeIdx ? cfg.border : ''
              }`}
            >
              {/* Dot */}
              <div className="relative flex-shrink-0 mt-1">
                <span className={`block w-2 h-2 rounded-full ${cfg.dot}`} />
                {cfg.pulse && (
                  <span className={`absolute inset-0 rounded-full ${cfg.dot} animate-ping opacity-60`} />
                )}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className={cfg.class}>{alert.severity.toUpperCase()}</span>
                  <span className="text-xs font-medium text-white">{alert.category}</span>
                  <span className="text-[10px] text-gold-500 font-bold">{alert.spike}</span>
                </div>
                <div className="flex items-center gap-1 mt-0.5">
                  <MapPin size={10} className="text-slate-500 flex-shrink-0" />
                  <span className="text-xs text-slate-400 truncate">{alert.location}</span>
                </div>
              </div>

              {/* Meta */}
              <div className="flex-shrink-0 text-right">
                <p className="text-xs font-bold text-white">{alert.incidents}</p>
                <p className="text-[10px] text-slate-500">incidents</p>
                <p className="text-[10px] text-slate-600">{alert.since} ago</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
