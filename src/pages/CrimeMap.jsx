import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { districtData, hotspotAlerts, riskZones, DISTRICTS } from '../data/mockData';
import { MapPin, Layers, AlertTriangle, Eye, ZoomIn, ZoomOut } from 'lucide-react';

// Fix default icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

function getRiskColor(score) {
  if (score >= 85) return '#dc2626';
  if (score >= 70) return '#f97316';
  if (score >= 55) return '#eab308';
  if (score >= 40) return '#0d9488';
  return '#22c55e';
}

function getIncidentColor(incidents) {
  if (incidents > 5000) return '#dc2626';
  if (incidents > 2000) return '#f97316';
  if (incidents > 1500) return '#eab308';
  if (incidents > 1000) return '#0d9488';
  return '#22c55e';
}

export default function CrimeMapPage() {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const [selectedDistrict, setSelectedDistrict] = useState(null);
  const [activeLayer, setActiveLayer] = useState('incidents');
  const [showHotspots, setShowHotspots] = useState(true);

  useEffect(() => {
    if (mapInstanceRef.current) return;

    const map = L.map(mapRef.current, {
      center: [14.5, 76.0],
      zoom: 7,
      zoomControl: false,
      attributionControl: false,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
    }).addTo(map);

    // District circles
    DISTRICTS.forEach(district => {
      const data = districtData.find(d => d.id === district.id);
      if (!data) return;

      const color = activeLayer === 'risk' ? getRiskColor(data.riskScore) : getIncidentColor(data.incidents);
      const radius = Math.sqrt(data.incidents) * 180;

      const circle = L.circle([district.lat, district.lng], {
        radius,
        fillColor: color,
        fillOpacity: 0.25,
        color: color,
        weight: 2,
        opacity: 0.8,
      }).addTo(map);

      const marker = L.circleMarker([district.lat, district.lng], {
        radius: 8,
        fillColor: color,
        fillOpacity: 0.9,
        color: '#fff',
        weight: 2,
      }).addTo(map);

      const popupContent = `
        <div style="font-family:Inter,sans-serif;min-width:200px">
          <div style="font-weight:700;font-size:14px;color:white;margin-bottom:8px">${data.name}</div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">
            <div>
              <div style="font-size:10px;color:#94a3b8;text-transform:uppercase">Incidents</div>
              <div style="font-size:16px;font-weight:700;color:${color}">${data.incidents.toLocaleString()}</div>
            </div>
            <div>
              <div style="font-size:10px;color:#94a3b8;text-transform:uppercase">Risk Score</div>
              <div style="font-size:16px;font-weight:700;color:${getRiskColor(data.riskScore)}">${data.riskScore}/100</div>
            </div>
            <div>
              <div style="font-size:10px;color:#94a3b8;text-transform:uppercase">Hotspots</div>
              <div style="font-size:14px;font-weight:600;color:#f97316">${data.hotspots}</div>
            </div>
            <div>
              <div style="font-size:10px;color:#94a3b8;text-transform:uppercase">Solved</div>
              <div style="font-size:14px;font-weight:600;color:#0d9488">${data.solved.toLocaleString()}</div>
            </div>
          </div>
        </div>
      `;

      marker.bindPopup(popupContent, { maxWidth: 280, className: 'netra-popup' });
      circle.on('click', () => marker.openPopup());
    });

    // Hotspot markers
    if (showHotspots) {
      hotspotAlerts.forEach(alert => {
        const pulseIcon = L.divIcon({
          className: '',
          html: `
            <div style="position:relative;width:20px;height:20px">
              <div style="
                position:absolute;inset:0;border-radius:50%;
                background:rgba(220,38,38,0.5);
                animation:pulseRing 2s ease-out infinite;
              "></div>
              <div style="
                position:absolute;inset:4px;border-radius:50%;
                background:#dc2626;border:2px solid white;
              "></div>
            </div>
          `,
          iconSize: [20, 20],
          iconAnchor: [10, 10],
        });

        L.marker([alert.lat, alert.lng], { icon: pulseIcon })
          .addTo(map)
          .bindPopup(`
            <div style="font-family:Inter,sans-serif">
              <div style="display:flex;align-items:center;gap:6px;margin-bottom:6px">
                <span style="padding:2px 8px;border-radius:20px;font-size:10px;font-weight:700;
                  background:rgba(220,38,38,0.3);color:#fca5a5;border:1px solid rgba(220,38,38,0.4)">
                  ${alert.severity.toUpperCase()}
                </span>
                <span style="font-size:12px;font-weight:600;color:white">${alert.category}</span>
              </div>
              <div style="color:#94a3b8;font-size:11px">📍 ${alert.location}</div>
              <div style="margin-top:6px;color:#fca5a5;font-weight:700;font-size:18px">${alert.spike}</div>
              <div style="color:#64748b;font-size:10px">vs baseline • ${alert.incidents} incidents in ${alert.since}</div>
            </div>
          `, { maxWidth: 250 });
      });
    }

    mapInstanceRef.current = map;
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  return (
    <div className="space-y-4">
      {/* Controls */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 glass-card px-3 py-2">
          <Layers size={14} className="text-slate-400" />
          <span className="text-xs text-slate-400">Layer:</span>
          <button
            onClick={() => setActiveLayer('incidents')}
            className={`text-xs px-2 py-1 rounded transition-all ${activeLayer === 'incidents' ? 'bg-accent-teal/20 text-accent-teal border border-accent-teal/30' : 'text-slate-400 hover:text-white'}`}
          >
            Incidents
          </button>
          <button
            onClick={() => setActiveLayer('risk')}
            className={`text-xs px-2 py-1 rounded transition-all ${activeLayer === 'risk' ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'text-slate-400 hover:text-white'}`}
          >
            Risk Score
          </button>
        </div>

        <button
          onClick={() => setShowHotspots(v => !v)}
          className={`flex items-center gap-2 glass-card px-3 py-2 text-xs transition-all ${showHotspots ? 'text-red-400 border-red-500/20' : 'text-slate-400'}`}
        >
          <AlertTriangle size={14} />
          Hotspot Alerts {showHotspots ? 'ON' : 'OFF'}
        </button>

        {/* Legend */}
        <div className="flex items-center gap-3 glass-card px-3 py-2 ml-auto">
          {[
            { color: '#dc2626', label: 'Critical' },
            { color: '#f97316', label: 'High' },
            { color: '#eab308', label: 'Medium' },
            { color: '#0d9488', label: 'Low' },
          ].map(({ color, label }) => (
            <div key={label} className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: color }} />
              <span className="text-xs text-slate-400">{label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-4">
        {/* Map */}
        <div className="xl:col-span-3 glass-card overflow-hidden" style={{ height: '580px' }}>
          <div ref={mapRef} className="w-full h-full rounded-xl" />
        </div>

        {/* District Panel */}
        <div className="xl:col-span-1 glass-card p-4 overflow-y-auto" style={{ height: '580px' }}>
          <p className="section-title mb-1 flex items-center gap-2">
            <MapPin size={14} className="text-accent-teal" />
            District Overview
          </p>
          <p className="section-subtitle mb-4">Click a district on the map</p>

          <div className="space-y-2">
            {districtData
              .sort((a, b) => b.incidents - a.incidents)
              .map((d, i) => (
                <div key={d.id} className="p-3 rounded-lg border border-white/5 hover:border-white/10 transition-all cursor-pointer hover:bg-white/3">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-medium text-white truncate pr-2">{d.name}</span>
                    <span className={`text-xs font-bold px-1.5 py-0.5 rounded`}
                      style={{ color: getRiskColor(d.riskScore), background: `${getRiskColor(d.riskScore)}20` }}>
                      {d.riskScore}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-slate-400">
                    <span>{d.incidents.toLocaleString()} incidents</span>
                    <span className="text-red-400">{d.hotspots} hotspots</span>
                  </div>
                  {/* Progress bar */}
                  <div className="mt-2 h-1 rounded-full bg-white/5">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${(d.incidents / 8000) * 100}%`,
                        background: getIncidentColor(d.incidents)
                      }}
                    />
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* Hotspot Table */}
      <div className="glass-card p-5">
        <p className="section-title mb-1 flex items-center gap-2">
          <AlertTriangle size={14} className="text-red-400 animate-pulse" />
          Active Hotspot Alerts
        </p>
        <p className="section-subtitle mb-4">Spatiotemporal spikes vs 30-day historical baseline</p>
        <table className="data-table">
          <thead>
            <tr>
              <th>Severity</th>
              <th>Location</th>
              <th>Category</th>
              <th>Spike vs Baseline</th>
              <th>Incidents</th>
              <th>Time Window</th>
            </tr>
          </thead>
          <tbody>
            {hotspotAlerts.map(alert => (
              <tr key={alert.id}>
                <td>
                  <span className={`badge-${alert.severity}`}>{alert.severity.toUpperCase()}</span>
                </td>
                <td>
                  <div className="flex items-center gap-1.5">
                    <MapPin size={11} className="text-slate-500" />
                    <span className="font-medium text-white">{alert.location}</span>
                  </div>
                </td>
                <td>{alert.category}</td>
                <td className="font-bold text-red-400">{alert.spike}</td>
                <td className="font-mono font-bold text-white">{alert.incidents}</td>
                <td className="text-slate-400">Last {alert.since}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
