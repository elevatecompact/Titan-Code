import { useEffect, useRef } from 'react';

export function RealityGraph() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const initGraph = async () => {
      const cytoscape = (await import('cytoscape')).default;
      if (!containerRef.current) return;

      cytoscape({
        container: containerRef.current,
        elements: [
          { data: { id: 'alice', label: 'Alice (Developer)', type: 'developer' } },
          { data: { id: 'titan-core', label: 'titan-core', type: 'repo' } },
          { data: { id: 'reality-engine', label: 'reality-engine', type: 'service' } },
          { data: { id: 'payment-api', label: 'payment-api', type: 'api' } },
          { data: { id: 'user-db', label: 'user-db', type: 'database' } },
          { data: { id: 'k8s-cluster', label: 'k8s-cluster', type: 'infra' } },
          { data: { id: 'bob', label: 'Bob (Developer)', type: 'developer' } },
          { data: { id: 'swarm-engine', label: 'swarm-engine', type: 'service' } },
          { data: { source: 'alice', target: 'titan-core', label: 'owns' } },
          { data: { source: 'alice', target: 'reality-engine', label: 'contributes' } },
          { data: { source: 'titan-core', target: 'reality-engine', label: 'depends-on' } },
          { data: { source: 'reality-engine', target: 'payment-api', label: 'calls' } },
          { data: { source: 'payment-api', target: 'user-db', label: 'reads' } },
          { data: { source: 'titan-core', target: 'k8s-cluster', label: 'deployed-on' } },
          { data: { source: 'reality-engine', target: 'k8s-cluster', label: 'deployed-on' } },
          { data: { source: 'bob', target: 'swarm-engine', label: 'owns' } },
          { data: { source: 'bob', target: 'k8s-cluster', label: 'manages' } },
          { data: { source: 'swarm-engine', target: 'reality-engine', label: 'depends-on' } },
          { data: { source: 'payment-api', target: 'user-db', label: 'hidden-dependency', classes: 'hidden' } },
        ],
        style: [
          {
            selector: 'node',
            style: {
              label: 'data(label)',
              'text-valign': 'center',
              'text-halign': 'center',
              'font-size': '10px',
              'text-wrap': 'wrap',
              'text-max-width': '80px',
              color: '#e8e8f0',
              width: 60,
              height: 60,
            },
          },
          {
            selector: 'node[type="developer"]',
            style: { 'background-color': '#6c63ff', shape: 'round-rectangle' },
          },
          {
            selector: 'node[type="repo"]',
            style: { 'background-color': '#00d4aa', shape: 'diamond' },
          },
          {
            selector: 'node[type="service"]',
            style: { 'background-color': '#1e90ff', shape: 'ellipse' },
          },
          {
            selector: 'node[type="api"]',
            style: { 'background-color': '#ffa502', shape: 'round-triangle' },
          },
          {
            selector: 'node[type="database"]',
            style: { 'background-color': '#ff4757', shape: 'barrel' },
          },
          {
            selector: 'node[type="infra"]',
            style: { 'background-color': '#a855f7', shape: 'hexagon' },
          },
          {
            selector: 'edge',
            style: {
              width: 1.5,
              'line-color': '#2a2a3e',
              'target-arrow-color': '#2a2a3e',
              'target-arrow-shape': 'triangle',
              'curve-style': 'bezier',
              label: 'data(label)',
              'font-size': '8px',
              color: '#6868a0',
            },
          },
          {
            selector: 'edge.hidden',
            style: {
              'line-color': '#ff4757',
              'target-arrow-color': '#ff4757',
              'line-style': 'dashed',
              'font-size': '8px',
              color: '#ff4757',
            },
          },
        ],
        layout: {
          name: 'cose',
          animate: true,
          animationDuration: 1000,
          nodeRepulsion: () => 8000,
          idealEdgeLength: () => 120,
        },
      });
    };

    initGraph();
  }, []);

  return (
    <div>
      <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 4 }}>Reality Graph</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 24, fontSize: 14 }}>
        Interactive visualization of your software ecosystem
      </p>

      <div style={{
        background: 'var(--bg-card)',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--border-color)',
        height: 'calc(100vh - 180px)',
        overflow: 'hidden',
      }}>
        <div
          ref={containerRef}
          style={{ width: '100%', height: '100%' }}
        />
      </div>

      <div style={{
        display: 'flex', gap: 16, marginTop: 12, flexWrap: 'wrap',
      }}>
        {[
          { color: '#6c63ff', label: 'Developer' },
          { color: '#00d4aa', label: 'Repository' },
          { color: '#1e90ff', label: 'Service' },
          { color: '#ffa502', label: 'API' },
          { color: '#ff4757', label: 'Database' },
          { color: '#a855f7', label: 'Infrastructure' },
        ].map((l) => (
          <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12 }}>
            <div style={{ width: 12, height: 12, borderRadius: 3, background: l.color }} />
            <span style={{ color: 'var(--text-secondary)' }}>{l.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
