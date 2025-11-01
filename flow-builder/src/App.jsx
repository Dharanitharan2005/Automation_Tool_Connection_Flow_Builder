import React, { useCallback, useState, useEffect, useRef } from 'react';
import ReactFlow, {
  ReactFlowProvider, addEdge, Background, Controls, MiniMap, Panel,
  useNodesState, useEdgesState
} from 'reactflow';
import 'reactflow/dist/style.css';
import { TriggerNode, EventNode, FilterNode, ActionNode } from './components/NodeShapes';
import Toolbar from './components/Toolbar';
import Inspector from './components/Inspector';

const nodeTypes = { trigger: TriggerNode, event: EventNode, filter: FilterNode, action: ActionNode };

let id = 1; const getId = () => `node_${id++}`;

const initialNodes = [
  { id: getId(), type: 'trigger', position: { x: 60, y: 120 }, data: { label: 'onStart' } },
  { id: getId(), type: 'event', position: { x: 320, y: 120 }, data: { label: 'onData' } },
  { id: getId(), type: 'filter', position: { x: 580, y: 120 }, data: { label: 'priorityCheck' } },
  { id: getId(), type: 'action', position: { x: 840, y: 120 }, data: { label: 'sendEmail' } },
];

const initialEdges = [
  { id: 'e1-2', source: 'node_1', target: 'node_2', animated: false, label: 'step1' },
  { id: 'e2-3', source: 'node_2', target: 'node_3', animated: false, label: 'step2' },
  { id: 'e3-4', source: 'node_3', target: 'node_4', animated: false, label: 'step3' },
];

export default function App(){
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [executionLog, setExecutionLog] = useState([]);
  const [activeNodes, setActiveNodes] = useState([]);
  const [activeEdges, setActiveEdges] = useState([]);
  const timersRef = useRef([]);

  useEffect(()=>{},[]);

  const onConnect = useCallback((params) => setEdges(eds => addEdge({...params, animated:false}, eds)),[]);

  const handleAdd = (type) => {
    if(type==='run'){ runWorkflow(); return; }
    const newNode = { id: getId(), type, position: { x: Math.random()*600+80, y: Math.random()*300+80 }, data: { label: `${type}_node` } };
    setNodes(nds => nds.concat(newNode));
  };

  const runWorkflow = ()=>{
    setExecutionLog([]);
    setActiveNodes([]);
    setActiveEdges([]);
    timersRef.current.forEach(t=>clearTimeout(t));
    timersRef.current = [];

    const triggers = nodes.filter(n=>n.type==='trigger');
    if(triggers.length===0){ setExecutionLog(['No trigger nodes found']); return; }

    const seq = [];
    const edgeMap = {};
    edges.forEach(e=>{ if(!edgeMap[e.source]) edgeMap[e.source]=[]; edgeMap[e.source].push(e); });

    const visited = new Set();
    const buildSeq = (start)=>{
      const queue=[start];
      while(queue.length){
        const nid = queue.shift();
        if(visited.has(nid)) continue;
        visited.add(nid);
        seq.push({nodeId:nid});
        const outs = edgeMap[nid]||[];
        outs.forEach(e=>{ seq.push({edgeId:e.id}); queue.push(e.target); });
      }
    };
    triggers.forEach(t=>buildSeq(t.id));

    let tAcc = 0;
    seq.forEach((item)=>{
      if(item.nodeId){
        const tid = setTimeout(()=>{
          setActiveNodes(prev=>[...new Set([...prev,item.nodeId])]);
          setExecutionLog(prev=>[`node:${item.nodeId}`,...prev].slice(0,200));
        }, tAcc);
        timersRef.current.push(tid);
        tAcc += 600;
      } else if(item.edgeId){
        const tid = setTimeout(()=>{
          setActiveEdges(prev=>[...new Set([...prev,item.edgeId])]);
          setExecutionLog(prev=>[`edge:${item.edgeId}`,...prev].slice(0,200));
        }, tAcc);
        timersRef.current.push(tid);
        tAcc += 400;
      }
    });
    const clearTid = setTimeout(()=>{ setActiveNodes([]); setActiveEdges([]); }, tAcc+700);
    timersRef.current.push(clearTid);
  };

  const [contextMenu, setContextMenu] = useState(null);
  const [menuType, setMenuType] = useState(null);

  const onNodeContextMenu = (e, node)=>{ e.preventDefault(); setMenuType('node'); setContextMenu({id:node.id,x:e.clientX,y:e.clientY}); };
  const onEdgeContextMenu = (e, edge)=>{ e.preventDefault(); setMenuType('edge'); setContextMenu({id:edge.id,x:e.clientX,y:e.clientY}); };

  const renameItem = (id)=>{ const name = prompt('New name:'); if(!name) return; if(menuType==='node') setNodes(nds=>nds.map(n=> n.id===id? {...n, data:{...n.data,label:name}}:n )); else setEdges(eds=>eds.map(e=> e.id===id? {...e, label:name}:e )); setContextMenu(null); };
  const deleteItem = (id)=>{ if(menuType==='node'){ setNodes(nds=>nds.filter(n=>n.id!==id)); setEdges(eds=>eds.filter(e=>e.source!==id && e.target!==id)); } else setEdges(eds=>eds.filter(e=>e.id!==id)); setContextMenu(null); };

  useEffect(()=>{ const close=()=>setContextMenu(null); window.addEventListener('click',close); return ()=>window.removeEventListener('click',close); },[]);

  const styledNodes = nodes.map(n=>({ ...n, data: { ...n.data, isActive: activeNodes.includes(n.id) } }));
  const styledEdges = edges.map(e=> ({ ...e, animated: activeEdges.includes(e.id), style: activeEdges.includes(e.id)?{stroke:'#ffb703',strokeWidth:3,filter:'drop-shadow(0 0 6px rgba(255,183,3,0.9))'}:{} } ));

  return (
    <div style={{height:'100vh',display:'flex',flexDirection:'column',background:'white'}}>
      <Toolbar onAdd={handleAdd} />
      <div style={{flex:1,display:'flex'}}>
        <div style={{flex:1}}>
          <ReactFlowProvider>
            <ReactFlow
              nodes={styledNodes}
              edges={styledEdges}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
              onConnect={onConnect}
              nodeTypes={nodeTypes}
              onNodeContextMenu={onNodeContextMenu}
              onEdgeContextMenu={onEdgeContextMenu}
              fitView
            >
              <MiniMap />
              <Controls />
              <Background gap={16} color='#f3f4f6' />
              <Panel position='top-right'><button onClick={()=>runWorkflow()}>Run Workflow</button></Panel>
            </ReactFlow>
          </ReactFlowProvider>
        </div>
        <div className='aside'><Inspector log={executionLog} /></div>
      </div>

      {contextMenu && (
        <div style={{position:'fixed',top:contextMenu.y,left:contextMenu.x,background:'white',border:'1px solid #ccc',borderRadius:6,boxShadow:'0 2px 8px rgba(0,0,0,0.15)'}}>
          <div onClick={()=>renameItem(contextMenu.id)} style={{padding:8,cursor:'pointer',borderBottom:'1px solid #eee'}}>✏️ Rename</div>
          <div onClick={()=>deleteItem(contextMenu.id)} style={{padding:8,cursor:'pointer',color:'red'}}>🗑 Delete</div>
        </div>
      )}

    </div>
  );
}
