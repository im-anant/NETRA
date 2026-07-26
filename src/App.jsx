import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ReactLenis } from 'lenis/react';
import Layout from './components/layout/Layout';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import CrimeMap from './pages/CrimeMap';
import NetworkAnalysis from './pages/NetworkAnalysis';
import Offenders from './pages/Offenders';
import Predictive from './pages/Predictive';
import Reports from './pages/Reports';

export default function App() {
  return (
    <ReactLenis root options={{ lerp: 0.1, duration: 1.5, smoothWheel: true }}>
      <Router>
        <Routes>
          {/* Landing page — no layout shell */}
          <Route path="/" element={<Landing />} />

          {/* Dashboard shell with sidebar */}
          <Route path="/dashboard" element={<Layout><Dashboard /></Layout>} />
          <Route path="/map" element={<Layout><CrimeMap /></Layout>} />
          <Route path="/network" element={<Layout><NetworkAnalysis /></Layout>} />
          <Route path="/offenders" element={<Layout><Offenders /></Layout>} />
          <Route path="/predictive" element={<Layout><Predictive /></Layout>} />
          <Route path="/reports" element={<Layout><Reports /></Layout>} />
        </Routes>
      </Router>
    </ReactLenis>
  );
}
