import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import CrimeMap from './pages/CrimeMap';
import NetworkAnalysis from './pages/NetworkAnalysis';
import Offenders from './pages/Offenders';
import Predictive from './pages/Predictive';
import Reports from './pages/Reports';

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/map" element={<CrimeMap />} />
          <Route path="/network" element={<NetworkAnalysis />} />
          <Route path="/offenders" element={<Offenders />} />
          <Route path="/predictive" element={<Predictive />} />
          <Route path="/reports" element={<Reports />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
