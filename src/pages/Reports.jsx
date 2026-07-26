import { districtData, monthlyTrends, crimeByType } from '../data/mockData';
import { FileText, Download, Filter, Calendar, Building2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell } from 'recharts';
import { useState } from 'react';

const QUARTERS = ['Q1 2025', 'Q2 2025', 'Q3 2025 (YTD)'];

export default function Reports() {
  const [selectedPeriod, setSelectedPeriod] = useState('Q3 2025 (YTD)');
  const [selectedDistrict, setSelectedDistrict] = useState('All Districts');

  const total = districtData.reduce((s, d) => s + d.incidents, 0);
  const totalSolved = districtData.reduce((s, d) => s + d.solved, 0);

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="flex flex-wrap gap-3 items-center">
        <div className="flex items-center gap-2 glass-card px-3 py-2">
          <Calendar size={14} className="text-slate-400" />
          <span className="text-xs text-slate-400">Period:</span>
          {QUARTERS.map(q => (
            <button
              key={q}
              onClick={() => setSelectedPeriod(q)}
              className={`text-xs px-2.5 py-1 rounded transition-all ${selectedPeriod === q ? 'bg-accent-teal/20 text-accent-teal border border-accent-teal/30' : 'text-slate-400 hover:text-white'}`}
            >
              {q}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 glass-card px-3 py-2">
          <Building2 size={14} className="text-slate-400" />
          <select
            className="bg-transparent text-xs text-slate-300 outline-none"
            value={selectedDistrict}
            onChange={e => setSelectedDistrict(e.target.value)}
          >
            <option value="All Districts" className="bg-navy-800">All Districts</option>
            {districtData.map(d => (
              <option key={d.id} value={d.name} className="bg-navy-800">{d.name}</option>
            ))}
          </select>
        </div>

        <button className="btn-primary flex items-center gap-2 ml-auto">
          <Download size={14} />
          Export CSV
        </button>
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Incidents', value: total.toLocaleString(), color: '#ef4444' },
          { label: 'Total Solved', value: totalSolved.toLocaleString(), color: '#0d9488' },
          { label: 'Solve Rate', value: `${((totalSolved/total)*100).toFixed(1)}%`, color: '#8b5cf6' },
          { label: 'Districts Covered', value: districtData.length, color: '#0891b2' },
        ].map(({ label, value, color }) => (
          <div key={label} className="glass-card p-4">
            <p className="text-xs text-slate-400 mb-1">{label}</p>
            <p className="text-2xl font-bold" style={{ color }}>{value}</p>
          </div>
        ))}
      </div>

      {/* District Report Table */}
      <div className="glass-card p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="section-title">District-Level SCRB Summary</p>
            <p className="section-subtitle">State Crime Records Bureau — {selectedPeriod}</p>
          </div>
          <span className="text-xs text-slate-500">{selectedDistrict}</span>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>#</th>
              <th>District</th>
              <th>Total Incidents</th>
              <th>Solved</th>
              <th>Solve Rate</th>
              <th>Risk Score</th>
              <th>Hotspots</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {districtData
              .filter(d => selectedDistrict === 'All Districts' || d.name === selectedDistrict)
              .sort((a, b) => b.incidents - a.incidents)
              .map((d, i) => {
                const solveRate = ((d.solved / d.incidents) * 100).toFixed(1);
                const isHighRisk = d.riskScore >= 75;
                return (
                  <tr key={d.id}>
                    <td className="text-slate-500 font-mono">{String(i + 1).padStart(2, '0')}</td>
                    <td className="font-medium text-white">{d.name}</td>
                    <td className="font-mono font-medium">{d.incidents.toLocaleString()}</td>
                    <td className="font-mono text-emerald-400">{d.solved.toLocaleString()}</td>
                    <td>
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 rounded-full bg-white/5">
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${solveRate}%`,
                              background: parseFloat(solveRate) > 60 ? '#0d9488' : parseFloat(solveRate) > 45 ? '#eab308' : '#ef4444'
                            }}
                          />
                        </div>
                        <span className="text-xs font-medium">{solveRate}%</span>
                      </div>
                    </td>
                    <td>
                      <span
                        className="font-bold text-sm"
                        style={{ color: d.riskScore >= 85 ? '#dc2626' : d.riskScore >= 70 ? '#f97316' : d.riskScore >= 55 ? '#eab308' : '#0d9488' }}
                      >
                        {d.riskScore}
                      </span>
                    </td>
                    <td className="text-orange-400 font-medium">{d.hotspots}</td>
                    <td>
                      {isHighRisk
                        ? <span className="badge-critical">HIGH PRIORITY</span>
                        : <span className="badge-low">NORMAL</span>}
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Solved vs Unsolved */}
        <div className="glass-card p-5">
          <p className="section-title mb-1">Solved vs Unsolved — By District</p>
          <p className="section-subtitle mb-4">Stacked comparison</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={districtData.slice(0, 8)} margin={{ top: 5, right: 5, left: -15, bottom: 30 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" tick={{ fontSize: 9 }} angle={-35} textAnchor="end" interval={0} />
              <YAxis tick={{ fontSize: 10 }} />
              <Tooltip
                contentStyle={{ background: 'rgba(10,18,48,0.95)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, fontSize: 11 }}
              />
              <Bar dataKey="solved" name="Solved" fill="#0d9488" stackId="a" radius={[0,0,0,0]} />
              <Bar dataKey="incidents" name="Total" fill="#ef444440" stackId="b" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Category Breakdown */}
        <div className="glass-card p-5">
          <p className="section-title mb-1">Crime Category Breakdown</p>
          <p className="section-subtitle mb-4">Top categories for reporting period</p>
          <div className="space-y-2.5">
            {crimeByType.slice(0, 6).map(c => {
              const total2 = crimeByType.reduce((s, x) => s + x.value, 0);
              const pct = ((c.value / total2) * 100).toFixed(1);
              return (
                <div key={c.name} className="flex items-center gap-3">
                  <span className="text-xs text-slate-300 w-28 truncate">{c.name}</span>
                  <div className="flex-1 h-2 rounded-full bg-white/5">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${pct}%`, background: c.color }}
                    />
                  </div>
                  <span className="text-xs font-mono text-slate-400 w-8 text-right">{pct}%</span>
                  <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded"
                    style={{ background: `${c.color}20`, color: c.color }}>
                    {c.yoy > 0 ? '+' : ''}{c.yoy}%
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Footer note */}
      <div className="glass-card px-5 py-4 flex items-center gap-3"
        style={{ background: 'linear-gradient(90deg, rgba(13,148,136,0.08), transparent)' }}>
        <FileText size={16} className="text-accent-teal flex-shrink-0" />
        <p className="text-xs text-slate-400">
          This report is generated from the NETRA integrated FIR database. All data is sourced from Catalyst Data Store and aligned with the Karnataka SCRB reporting schema. Exported reports are audit-logged per NFR compliance requirements.
        </p>
      </div>
    </div>
  );
}
