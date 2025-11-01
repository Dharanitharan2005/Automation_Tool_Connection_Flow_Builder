import React from 'react';

export default function Toolbar({ onAdd }) {
  return (
    <div className='toolbar'>
      <div className='brand'>⚙️ FlowBuilder</div>
      <div className='tools'>
        <button onClick={() => onAdd('trigger')}>🔔 Trigger</button>
        <button onClick={() => onAdd('event')}>📅 Event</button>
        <button onClick={() => onAdd('filter')}>🧮 Filter</button>
        <button onClick={() => onAdd('action')}>⚡ Action</button>
        <button onClick={() => onAdd('run')}>▶ Run</button>
      </div>
      <div style={{flex:1}} />
      <input className='search' placeholder='Search node...' onChange={()=>{}}/>
    </div>
  );
}
