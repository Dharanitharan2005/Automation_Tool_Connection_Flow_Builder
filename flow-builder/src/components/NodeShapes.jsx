import React from 'react';
import { Handle, Position } from 'reactflow';

export const TriggerNode = ({ data }) => (
  <div style={{
    width: 80, height: 80, borderRadius: '50%',
    background: '#4ade80', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontWeight: 600, border: '3px solid #22c55e'
  }}>
    <Handle type="source" position={Position.Right} id="out" style={{ background: '#22c55e' }} />
    {'🔔 '}{data.label}
  </div>
);

export const EventNode = ({ data }) => (
  <div style={{
    width: 120, height: 60, borderRadius: 14,
    background: '#a78bfa', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontWeight: 600, border: '3px solid #7c3aed', position: 'relative'
  }}>
    <Handle type="target" position={Position.Left} id="in" style={{ left: -8, background: '#7c3aed' }} />
    <Handle type="source" position={Position.Right} id="out" style={{ right: -8, background: '#7c3aed' }} />
    {'📅 '}{data.label}
  </div>
);

export const FilterNode = ({ data }) => (
  <div style={{
    width: 100, height: 100, background: '#fb923c', color: 'white', transform: 'rotate(45deg)',
    display: 'flex', alignItems: 'center', justifyContent: 'center', border: '3px solid #f97316', fontWeight: 600, position: 'relative'
  }}>
    <Handle type="target" position={Position.Left} id="in" style={{ left: -12, background: '#f97316' }} />
    <Handle type="source" position={Position.Right} id="out" style={{ right: -12, background: '#f97316' }} />
    <div style={{ transform: 'rotate(-45deg)' }}>{'🧮 '}{data.label}</div>
  </div>
);

export const ActionNode = ({ data }) => (
  <div style={{
    width: 100, height: 80, clipPath: 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)',
    background: '#3b82f6', color: 'white', fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center',
    border: '3px solid #2563eb', position: 'relative'
  }}>
    <Handle type="target" position={Position.Left} id="in" style={{ left: -8, background: '#2563eb' }} />
    {'⚡ '}{data.label}
  </div>
);
