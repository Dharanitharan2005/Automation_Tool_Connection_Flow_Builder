import React from 'react';

export default function Inspector({ log }) {
  return (
    <div style={{padding:10}}>
      <h4>Execution Log</h4>
      <div className='log'>
        {log.length===0 ? <div className='muted'>No runs yet. Click Run.</div> :
          log.map((l,i)=>(<div key={i} className='logEntry'>{l}</div>))
        }
      </div>
    </div>
  );
}
