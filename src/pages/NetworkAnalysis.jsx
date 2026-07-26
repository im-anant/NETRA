import { useEffect, useRef, useState } from 'react';
import cytoscape from 'cytoscape';
import { networkNodes, networkEdges } from '../data/mockData';
import { Filter, ZoomIn, ZoomOut, Maximize2, Info } from 'lucide-react';

const NODE_COLORS = {
  suspect: '#ef4444',
  victim: '#3b82f6',
  location: '#eab308',
};

const RISK_COLORS = {
  critical: '#dc2626',
  high: '#f97316',
  medium: '#eab308',
  low: '#0d9488',
};

export default function NetworkAnalysis() {
  const cyRef = useRef(null);
  const cyInstanceRef = useRef(null);
  const [selectedNode, setSelectedNode] = useState(null);
  const [filterType, setFilterType] = useState('all');

  useEffect(() => {
    if (!cyRef.current) return;

    const filteredNodes = filterType === 'all'
      ? networkNodes
      : networkNodes.filter(n => n.type === filterType);
    const filteredIds = new Set(filteredNodes.map(n => n.id));
    const filteredEdges = networkEdges.filter(
      e => filteredIds.has(e.source) && filteredIds.has(e.target)
    );

    const cy = cytoscape({
      container: cyRef.current,
      elements: [
        ...filteredNodes.map(n => ({
          data: {
            id: n.id,
            label: n.label,
            type: n.type,
            risk: n.risk,
            incidents: n.incidents,
            district: n.district,
            color: NODE_COLORS[n.type] || '#64748b',
            riskColor: n.risk ? RISK_COLORS[n.risk] : NODE_COLORS[n.type],
          },
        })),
        ...filteredEdges.map((e, i) => ({
          data: {
            id: `e${i}`,
            source: e.source,
            target: e.target,
            label: e.label,
            weight: e.weight,
          },
        })),
      ],
      style: [
        {
          selector: 'node',
          style: {
            'background-color': 'data(riskColor)',
            'background-opacity': 0.9,
            'border-width': 2,
            'border-color': 'data(color)',
            'border-opacity': 0.6,
            label: 'data(label)',
            'font-family': 'Inter, sans-serif',
            'font-size': '10px',
            'font-weight': 600,
            color: '#ffffff',
            'text-valign': 'bottom',
            'text-halign': 'center',
            'text-margin-y': 4,
            'text-background-color': 'rgba(7,13,36,0.8)',
            'text-background-opacity': 1,
            'text-background-padding': '3px',
            'text-background-shape': 'roundrectangle',
            width: 32,
            height: 32,
            'box-shadow-blur': 12,
            'box-shadow-color': 'data(color)',
            'box-shadow-opacity': 0.5,
            'transition-property': 'background-color, border-color, width, height',
            'transition-duration': '0.2s',
          },
        },
        {
          selector: 'node[type="location"]',
          style: {
            shape: 'diamond',
            width: 28,
            height: 28,
          },
        },
        {
          selector: 'node[type="victim"]',
          style: {
            shape: 'ellipse',
            width: 26,
            height: 26,
          },
        },
        {
          selector: 'node:selected',
          style: {
            'border-width': 4,
            'border-color': '#ffffff',
            'border-opacity': 1,
            width: 42,
            height: 42,
            'box-shadow-opacity': 0.9,
          },
        },
        {
          selector: 'edge',
          style: {
            width: 'data(weight)',
            'line-color': 'rgba(255,255,255,0.15)',
            'target-arrow-color': 'rgba(255,255,255,0.25)',
            'target-arrow-shape': 'triangle',
            'curve-style': 'bezier',
            'arrow-scale': 1.2,
            'transition-property': 'line-color, width',
            'transition-duration': '0.2s',
          },
        },
        {
          selector: 'edge:selected',
          style: {
            'line-color': '#0d9488',
            'target-arrow-color': '#0d9488',
            width: 3,
          },
        },
        {
          selector: '.highlighted',
          style: {
            'border-width': 3,
            'border-color': '#14b8a6',
          },
        },
      ],
      layout: {
        name: 'cose',
        animate: true,
        animationDuration: 800,
        nodeRepulsion: 12000,
        idealEdgeLength: 100,
        edgeElasticity: 100,
        gravity: 0.8,
        numIter: 1000,
        fit: true,
        padding: 40,
      },
      zoom: 1,
      minZoom: 0.3,
      maxZoom: 3,
    });

    cy.on('tap', 'node', e => {
      const node = e.target;
      const data = node.data();
      setSelectedNode(data);
      // Highlight connected
      cy.elements().removeClass('highlighted');
      node.neighborhood().addClass('highlighted');
    });

    cy.on('tap', evt => {
      if (evt.target === cy) {
        setSelectedNode(null);
        cy.elements().removeClass('highlighted');
      }
    });

    cyInstanceRef.current = cy;
    return () => { cy.destroy(); cyInstanceRef.current = null; };
  }, [filterType]);

  return (
    <div className="space-y-4">
      {/* Controls */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 glass-card px-3 py-2">
          <Filter size={14} className="text-slate-400" />
          <span className="text-xs text-slate-400">Show:</span>
          {['all', 'suspect', 'victim', 'location'].map(type => (
            <button
              key={type}
              onClick={() => setFilterType(type)}
              className={`text-xs px-2.5 py-1 rounded capitalize transition-all ${
                filterType === type
                  ? 'text-white font-semibold'
                  : 'text-slate-400 hover:text-white'
              }`}
              style={filterType === type ? {
                background: `${NODE_COLORS[type] || '#0d9488'}25`,
                border: `1px solid ${NODE_COLORS[type] || '#0d9488'}50`,
                color: NODE_COLORS[type] || '#0d9488',
              } : {}}
            >
              {type}
            </button>
          ))}
        </div>

        {/* Legend */}
        <div className="flex items-center gap-4 glass-card px-3 py-2 ml-auto">
          {Object.entries(NODE_COLORS).map(([type, color]) => (
            <div key={type} className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: color }} />
              <span className="text-xs text-slate-400 capitalize">{type}</span>
            </div>
          ))}
        </div>

        {/* Zoom */}
        <div className="flex gap-1">
          <button
            onClick={() => cyInstanceRef.current?.zoom({ level: cyInstanceRef.current.zoom() * 1.2 })}
            className="p-2 glass-card text-slate-400 hover:text-white transition-colors"
          ><ZoomIn size={14} /></button>
          <button
            onClick={() => cyInstanceRef.current?.zoom({ level: cyInstanceRef.current.zoom() * 0.8 })}
            className="p-2 glass-card text-slate-400 hover:text-white transition-colors"
          ><ZoomOut size={14} /></button>
          <button
            onClick={() => cyInstanceRef.current?.fit(undefined, 40)}
            className="p-2 glass-card text-slate-400 hover:text-white transition-colors"
          ><Maximize2 size={14} /></button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-4">
        {/* Graph Canvas */}
        <div className="xl:col-span-3 glass-card overflow-hidden relative" style={{ height: '580px' }}>
          <div id="cy" ref={cyRef} className="w-full h-full" />
          {/* Hint */}
          <div className="absolute bottom-3 left-3 text-[10px] text-slate-600 glass-card px-2 py-1">
            Click a node to highlight connections
          </div>
        </div>

        {/* Node Detail Panel */}
        <div className="xl:col-span-1 space-y-4">
          {selectedNode ? (
            <div className="glass-card p-4">
              <div className="flex items-center gap-2 mb-3">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
                  style={{ background: NODE_COLORS[selectedNode.type] }}
                >
                  {selectedNode.label[0]}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{selectedNode.label}</p>
                  <p className="text-xs text-slate-400 capitalize">{selectedNode.type}</p>
                </div>
              </div>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between py-1.5 border-b border-white/5">
                  <span className="text-slate-400">District</span>
                  <span className="text-white font-medium">{selectedNode.district}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-white/5">
                  <span className="text-slate-400">Incidents</span>
                  <span className="text-white font-bold">{selectedNode.incidents}</span>
                </div>
                {selectedNode.risk && (
                  <div className="flex justify-between py-1.5 border-b border-white/5">
                    <span className="text-slate-400">Risk Level</span>
                    <span className={`badge-${selectedNode.risk}`}>{selectedNode.risk.toUpperCase()}</span>
                  </div>
                )}
                <div className="flex justify-between py-1.5">
                  <span className="text-slate-400">Type</span>
                  <span
                    className="text-xs font-semibold px-2 py-0.5 rounded-full capitalize"
                    style={{
                      background: `${NODE_COLORS[selectedNode.type]}20`,
                      color: NODE_COLORS[selectedNode.type],
                      border: `1px solid ${NODE_COLORS[selectedNode.type]}40`,
                    }}
                  >
                    {selectedNode.type}
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="glass-card p-4 text-center">
              <Info size={24} className="text-slate-600 mx-auto mb-2" />
              <p className="text-xs text-slate-500">Select a node to view details</p>
            </div>
          )}

          {/* Network Stats */}
          <div className="glass-card p-4">
            <p className="section-title mb-3">Network Stats</p>
            <div className="space-y-2 text-xs">
              {[
                { label: 'Total Nodes', value: networkNodes.length, color: '#64748b' },
                { label: 'Suspects', value: networkNodes.filter(n => n.type === 'suspect').length, color: '#ef4444' },
                { label: 'Victims', value: networkNodes.filter(n => n.type === 'victim').length, color: '#3b82f6' },
                { label: 'Locations', value: networkNodes.filter(n => n.type === 'location').length, color: '#eab308' },
                { label: 'Connections', value: networkEdges.length, color: '#0d9488' },
              ].map(({ label, value, color }) => (
                <div key={label} className="flex justify-between items-center py-1.5 border-b border-white/5">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full" style={{ background: color }} />
                    <span className="text-slate-400">{label}</span>
                  </div>
                  <span className="font-bold text-white">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
