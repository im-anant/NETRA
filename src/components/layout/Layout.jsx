import Sidebar from './Sidebar';
import Header from './Header';
import { useLocation } from 'react-router-dom';

const PAGE_META = {
  '/dashboard': { title: 'Command Center', subtitle: 'Real-time crime intelligence overview — Karnataka State' },
  '/map': { title: 'Crime Map', subtitle: 'Geospatial incident density & hotspot visualization' },
  '/network': { title: 'Network Analysis', subtitle: 'Criminal link analysis — suspects, victims & locations' },
  '/offenders': { title: 'Repeat Offenders', subtitle: 'Cross-jurisdiction offender profiling & MO tracking' },
  '/predictive': { title: 'Predictive Intelligence', subtitle: 'ML risk scoring, anomaly detection & forecasting' },
  '/reports': { title: 'SCRB Reports', subtitle: 'State Crime Records Bureau — district-level summaries' },
};

export default function Layout({ children }) {
  const { pathname } = useLocation();
  const meta = PAGE_META[pathname] || { title: 'NETRA', subtitle: '' };

  return (
    <div className="flex h-screen overflow-hidden bg-navy-950">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header title={meta.title} subtitle={meta.subtitle} />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="page-enter max-w-[1600px] mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
