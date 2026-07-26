import { useState } from 'react';
import { repeatOffenders } from '../data/mockData';
import { Search, Filter, User, MapPin, AlertTriangle, Clock, X, ChevronRight } from 'lucide-react';

const statusConfig = {
  wanted: { label: 'WANTED', class: 'badge-critical', dot: 'bg-red-500' },
  active: { label: 'AT LARGE', class: 'badge-high', dot: 'bg-orange-500' },
  custody: { label: 'IN CUSTODY', class: 'badge-low', dot: 'bg-emerald-500' },
};

function OffenderModal({ offender, onClose }) {
  if (!offender) return null;
  const st = statusConfig[offender.status];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(4,7,26,0.8)', backdropFilter: 'blur(8px)' }}
      onClick={onClose}>
      <div className="glass-card w-full max-w-lg p-6 animate-fade-up" onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-start justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center text-xl font-bold text-white"
              style={{ background: 'linear-gradient(135deg, rgba(220,38,38,0.4), rgba(124,58,237,0.4))', border: '1px solid rgba(220,38,38,0.3)' }}>
              {offender.name[0]}
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">{offender.name}</h3>
              <div className="flex items-center gap-2 mt-1">
                <span className={st.class}>{st.label}</span>
                <span className={`badge-${offender.riskLevel}`}>{offender.riskLevel.toUpperCase()} RISK</span>
              </div>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 hover:bg-white/10 rounded-lg transition-colors">
            <X size={16} className="text-slate-400" />
          </button>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          {[
            { label: 'Offender ID', value: offender.id, mono: true },
            { label: 'Age', value: `${offender.age} years` },
            { label: 'Total Incidents', value: offender.incidents, bold: true },
            { label: 'Last Seen', value: new Date(offender.lastSeen).toLocaleDateString('en-IN') },
          ].map(({ label, value, mono, bold }) => (
            <div key={label} className="p-3 rounded-lg bg-white/5 border border-white/5">
              <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-1">{label}</p>
              <p className={`text-sm text-white ${mono ? 'font-mono' : ''} ${bold ? 'font-bold text-red-400 text-lg' : 'font-medium'}`}>
                {value}
              </p>
            </div>
          ))}
        </div>

        {/* Districts */}
        <div className="mb-4">
          <p className="text-xs text-slate-400 uppercase tracking-wider mb-2">Operating Districts</p>
          <div className="flex flex-wrap gap-2">
            {offender.districts.map(d => (
              <span key={d} className="flex items-center gap-1 text-xs px-2.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400">
                <MapPin size={10} /> {d}
              </span>
            ))}
          </div>
        </div>

        {/* Crime Types */}
        <div className="mb-4">
          <p className="text-xs text-slate-400 uppercase tracking-wider mb-2">Crime Categories</p>
          <div className="flex flex-wrap gap-2">
            {offender.crimeTypes.map(c => (
              <span key={c} className="text-xs px-2.5 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-300">
                {c}
              </span>
            ))}
          </div>
        </div>

        {/* MO */}
        <div className="p-3 rounded-lg bg-amber-500/5 border border-amber-500/20">
          <p className="text-[10px] text-amber-400 uppercase tracking-wider font-semibold mb-1.5">⚠ Modus Operandi</p>
          <p className="text-sm text-slate-300 leading-relaxed">{offender.modus}</p>
        </div>
      </div>
    </div>
  );
}

export default function Offenders() {
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterRisk, setFilterRisk] = useState('all');
  const [selected, setSelected] = useState(null);

  const filtered = repeatOffenders.filter(o => {
    const matchSearch = o.name.toLowerCase().includes(search.toLowerCase()) ||
      o.id.toLowerCase().includes(search.toLowerCase()) ||
      o.crimeTypes.some(c => c.toLowerCase().includes(search.toLowerCase()));
    const matchStatus = filterStatus === 'all' || o.status === filterStatus;
    const matchRisk = filterRisk === 'all' || o.riskLevel === filterRisk;
    return matchSearch && matchStatus && matchRisk;
  });

  return (
    <div className="space-y-5">
      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Tracked', value: 287, color: '#7c3aed' },
          { label: 'Wanted', value: repeatOffenders.filter(o => o.status === 'wanted').length, color: '#dc2626' },
          { label: 'At Large', value: repeatOffenders.filter(o => o.status === 'active').length, color: '#f97316' },
          { label: 'In Custody', value: repeatOffenders.filter(o => o.status === 'custody').length, color: '#0d9488' },
        ].map(({ label, value, color }) => (
          <div key={label} className="glass-card p-4">
            <p className="text-xs text-slate-400 mb-1">{label}</p>
            <p className="text-2xl font-bold" style={{ color }}>{value}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-48 max-w-xs">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            className="input-dark w-full pl-8 text-xs"
            placeholder="Search name, ID, crime type..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        <div className="flex items-center gap-2 glass-card px-3 py-2">
          <span className="text-xs text-slate-400">Status:</span>
          {['all', 'wanted', 'active', 'custody'].map(s => (
            <button
              key={s}
              onClick={() => setFilterStatus(s)}
              className={`text-xs px-2 py-1 rounded capitalize transition-all ${filterStatus === s ? 'bg-white/10 text-white' : 'text-slate-400 hover:text-white'}`}
            >
              {s}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 glass-card px-3 py-2">
          <span className="text-xs text-slate-400">Risk:</span>
          {['all', 'critical', 'high', 'medium'].map(r => (
            <button
              key={r}
              onClick={() => setFilterRisk(r)}
              className={`text-xs px-2 py-1 rounded capitalize transition-all ${filterRisk === r ? 'bg-white/10 text-white' : 'text-slate-400 hover:text-white'}`}
            >
              {r}
            </button>
          ))}
        </div>

        <span className="text-xs text-slate-500 ml-auto">{filtered.length} results</span>
      </div>

      {/* Table */}
      <div className="glass-card overflow-hidden">
        <table className="data-table">
          <thead>
            <tr>
              <th>Offender</th>
              <th>Status</th>
              <th>Risk Level</th>
              <th>Crime Types</th>
              <th>Districts</th>
              <th>Incidents</th>
              <th>Last Seen</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(o => {
              const st = statusConfig[o.status];
              return (
                <tr key={o.id} className="cursor-pointer" onClick={() => setSelected(o)}>
                  <td>
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                        style={{ background: 'linear-gradient(135deg, rgba(220,38,38,0.5), rgba(124,58,237,0.5))' }}>
                        {o.name[0]}
                      </div>
                      <div>
                        <p className="font-medium text-white text-xs">{o.name}</p>
                        <p className="text-[10px] text-slate-500 font-mono">{o.id}</p>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="flex items-center gap-1.5">
                      <span className={`w-1.5 h-1.5 rounded-full ${st.dot} ${o.status === 'wanted' ? 'animate-pulse' : ''}`} />
                      <span className={st.class}>{st.label}</span>
                    </div>
                  </td>
                  <td>
                    <span className={`badge-${o.riskLevel}`}>{o.riskLevel.toUpperCase()}</span>
                  </td>
                  <td>
                    <div className="flex flex-wrap gap-1">
                      {o.crimeTypes.map(c => (
                        <span key={c} className="text-[10px] px-1.5 py-0.5 rounded bg-white/5 text-slate-300 border border-white/8">{c}</span>
                      ))}
                    </div>
                  </td>
                  <td>
                    <div className="flex flex-wrap gap-1">
                      {o.districts.slice(0, 2).map(d => (
                        <span key={d} className="text-[10px] px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">{d.split(' ')[0]}</span>
                      ))}
                      {o.districts.length > 2 && <span className="text-[10px] text-slate-500">+{o.districts.length - 2}</span>}
                    </div>
                  </td>
                  <td>
                    <span className="font-bold text-red-400 text-sm">{o.incidents}</span>
                  </td>
                  <td className="text-slate-400 text-xs">{new Date(o.lastSeen).toLocaleDateString('en-IN')}</td>
                  <td>
                    <ChevronRight size={14} className="text-slate-600 group-hover:text-white" />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {selected && <OffenderModal offender={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
