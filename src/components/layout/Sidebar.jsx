import { NavLink, useLocation, Link } from 'react-router-dom';
import {
  LayoutDashboard, Map, Network, Users, Brain, FileText,
  AlertTriangle, Activity, ChevronRight, Zap
} from 'lucide-react';
import { Logo } from '../ui/Logo';

const navItems = [
  { to: '/dashboard', label: 'Command Center', icon: LayoutDashboard, end: true },
  { to: '/map', label: 'Crime Map', icon: Map },
  { to: '/network', label: 'Network Analysis', icon: Network },
  { to: '/offenders', label: 'Repeat Offenders', icon: Users },
  { to: '/predictive', label: 'Predictive Intel', icon: Brain },
  { to: '/reports', label: 'SCRB Reports', icon: FileText },
];

export default function Sidebar() {
  const location = useLocation();

  return (
    <aside className="w-64 flex-shrink-0 flex flex-col h-screen glass-panel border-r border-white/5">
      {/* Brand */}
      <div className="h-16 flex items-center px-6 border-b border-white/5">
        <Link to="/" className="flex items-center gap-3">
          <Logo className="w-8 h-8" />
          <span className="font-bold text-lg tracking-wide gradient-text-teal">NETRA</span>
        </Link>
      </div>

      {/* Status Badge */}
      <div className="px-4 py-2.5">
        <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
          <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
          <span className="text-[11px] text-emerald-400 font-medium">Live — Karnataka State</span>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-2 space-y-0.5 overflow-y-auto">
        <p className="text-[10px] text-slate-600 uppercase font-semibold tracking-widest px-3 py-2">Analytics</p>
        {navItems.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <Icon size={16} />
            <span className="flex-1">{label}</span>
            {location.pathname === to && <ChevronRight size={14} className="text-brand-500 opacity-60" />}
          </NavLink>
        ))}

        <p className="text-[10px] text-slate-600 uppercase font-semibold tracking-widest px-3 py-3 pt-4">Monitoring</p>
        <div className="nav-item">
          <AlertTriangle size={16} />
          <span className="flex-1">Active Alerts</span>
          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-red-500/20 text-red-400 border border-red-500/30">26</span>
        </div>
        <div className="nav-item">
          <Activity size={16} />
          <span className="flex-1">Live Feed</span>
          <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
        </div>
      </nav>

      {/* Footer */}
      <div className="px-4 py-4 border-t border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-slate-600 to-slate-700 flex items-center justify-center text-xs font-bold text-white">
            SP
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium text-white truncate">SCRB HQ Admin</p>
            <p className="text-[10px] text-slate-500 truncate">Karnataka State Police</p>
          </div>
          <Zap size={14} className="text-brand-500 flex-shrink-0" />
        </div>
      </div>
    </aside>
  );
}
