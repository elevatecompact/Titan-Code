import { Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { RealityGraph } from './pages/RealityGraph';
import { AgentChamber } from './pages/AgentChamber';
import { SimulationRoom } from './pages/SimulationRoom';
import { OwnershipVault } from './pages/OwnershipVault';
import { SecurityCenter } from './pages/SecurityCenter';
import { CommandCenter } from './pages/CommandCenter';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/graph" element={<RealityGraph />} />
        <Route path="/agents" element={<AgentChamber />} />
        <Route path="/simulations" element={<SimulationRoom />} />
        <Route path="/ownership" element={<OwnershipVault />} />
        <Route path="/security" element={<SecurityCenter />} />
        <Route path="/command" element={<CommandCenter />} />
      </Route>
    </Routes>
  );
}
