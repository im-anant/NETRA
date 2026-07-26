import { Bell, Search, RefreshCw, Clock } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Header({ title, subtitle }) {
  const [time, setTime] = useState(new Date());
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1200);
  };

  return (
    <header className="flex items-center justify-between px-6 py-4 border-b border-white/5 glass-panel sticky top-0 z-10">
      {/* Title */}
      <div>
        <h2 className="text-lg font-semibold text-white">{title}</h2>
        {subtitle && <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>}
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="relative hidden md:block">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            placeholder="Search FIR, offender, location..."
            className="input-dark pl-8 pr-4 w-64 text-xs"
          />
        </div>

        {/* Time */}
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/8">
          <Clock size={12} className="text-accent-teal" />
          <span className="text-xs font-mono text-slate-300">
            {time.toLocaleTimeString('en-IN', { hour12: false })}
          </span>
        </div>

        {/* Refresh */}
        <button
          onClick={handleRefresh}
          className="p-2 rounded-lg bg-white/5 border border-white/8 hover:bg-white/10 transition-all"
          title="Refresh data"
        >
          <RefreshCw size={14} className={`text-slate-400 ${refreshing ? 'animate-spin text-accent-teal' : ''}`} />
        </button>

        {/* Alerts Bell */}
        <button className="relative p-2 rounded-lg bg-white/5 border border-white/8 hover:bg-white/10 transition-all">
          <Bell size={14} className="text-slate-400" />
          <span className="absolute top-0.5 right-0.5 w-2 h-2 bg-red-500 rounded-full border border-navy-900" />
        </button>
      </div>
    </header>
  );
}
