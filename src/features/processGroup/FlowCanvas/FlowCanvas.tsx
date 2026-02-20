import { useCallback, useEffect, useMemo, useState } from 'react';
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  Connection,
  useNodesState,
  useEdgesState,
  BackgroundVariant,
  Node,
  NodeMouseHandler,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { useSelector, useDispatch } from 'react-redux';
import { selectSelectedProcessId, selectSelectedNodeId } from '../store/selectors';
import * as actions from '../store/actions';
import { processNodesToFlow, processEdgesToFlow } from '../utils/flowUtils';
import { ProcessEdge, ProcessNode, NodeType } from '../types/process';
import EntryNode from './nodes/EntryNode';
import TaskNode from './nodes/TaskNode';
import GatewayNode from './nodes/GatewayNode';
import ExitNode from './nodes/ExitNode';
import { Workflow, Plus } from 'lucide-react';

const nodeTypes = {
  ENTRY: EntryNode,
  TASK: TaskNode,
  GATEWAY_PARALLEL: GatewayNode,
  GATEWAY_EXCLUSIVE: GatewayNode,
  EXIT: ExitNode,
};

const addNodeOptions: { type: NodeType; label: string }[] = [
  { type: 'ENTRY', label: 'Entry' },
  { type: 'TASK', label: 'Task' },
  { type: 'GATEWAY_EXCLUSIVE', label: 'Exclusive GW' },
  { type: 'GATEWAY_PARALLEL', label: 'Parallel GW' },
  { type: 'EXIT', label: 'Exit' },
];

export default function FlowCanvas() {
  const dispatch = useDispatch();
  const selectedProcessId = useSelector(selectSelectedProcessId);
  const selectedNodeId = useSelector(selectSelectedNodeId);

  const process = useSelector((s: any) => {
    if (!s.selectedProcessId) return null;
    const find = (procs: any[]): any => {
      for (const p of procs) {
        if (p.id === s.selectedProcessId) return p;
        if (p.children) { const f = find(p.children); if (f) return f; }
      }
      return null;
    };
    return find(s.processes);
  });

  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [initialized, setInitialized] = useState(false);

  // Sync store → local state when process changes
  useEffect(() => {
    if (process) {
      setNodes(processNodesToFlow(process.processFlow.nodes));
      setEdges(processEdgesToFlow(process.processFlow.edges));
      setInitialized(false);
    } else {
      setNodes([]);
      setEdges([]);
    }
  }, [selectedProcessId, process?.processFlow?.nodes?.length, process?.processFlow?.edges?.length]);

  // Sync local → store on node drag end
  const onNodeDragStop = useCallback(
    (_: React.MouseEvent, node: Node) => {
      if (!process) return;
      const updatedNodes: ProcessNode[] = process.processFlow.nodes.map(n =>
        n.id === node.id ? { ...n, position: node.position } : n
      );
      dispatch(actions.updateNodes(updatedNodes));
    },
    [process, dispatch]
  );

  const onConnect = useCallback(
    (connection: Connection) => {
      if (!connection.source || !connection.target) return;
      const edge: ProcessEdge = {
        id: `e-${connection.source}-${connection.target}-${Date.now()}`,
        source: connection.source,
        target: connection.target,
      };
      dispatch(actions.addEdge(edge));
    },
    [dispatch]
  );

  const onNodeClick: NodeMouseHandler = useCallback(
    (_, node) => {
      dispatch(actions.selectNode(node.id));
    },
    [dispatch]
  );

  const onPaneClick = useCallback(() => dispatch(actions.selectNode(null)), [dispatch]);

  const handleAddNode = useCallback(
    (type: NodeType) => {
      dispatch(actions.addNode(type, { x: Math.random() * 400 + 100, y: Math.random() * 200 + 100 }));
    },
    [dispatch]
  );

  if (!selectedProcessId || !process) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-muted-foreground gap-3 bg-background">
        <Workflow size={48} strokeWidth={1} />
        <p className="text-sm">Select a process to view its workflow</p>
      </div>
    );
  }

  return (
    <div className="h-full relative">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={onNodeClick}
        onNodeDragStop={onNodeDragStop}
        onPaneClick={onPaneClick}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.3 }}
        deleteKeyCode="Delete"
        className="bg-background"
      >
        <Background variant={BackgroundVariant.Dots} gap={20} size={1} color="hsl(220, 14%, 20%)" />
        <Controls />
        <MiniMap
          nodeColor={node => {
            switch (node.type) {
              case 'ENTRY': return 'hsl(142, 50%, 45%)';
              case 'EXIT': return 'hsl(0, 60%, 55%)';
              case 'GATEWAY_PARALLEL':
              case 'GATEWAY_EXCLUSIVE': return 'hsl(38, 80%, 55%)';
              default: return 'hsl(210, 60%, 55%)';
            }
          }}
          maskColor="hsla(220, 16%, 8%, 0.7)"
        />
      </ReactFlow>

      {/* Add Node Toolbar */}
      <div className="absolute top-3 left-3 flex gap-1.5 z-10">
        {addNodeOptions.map(opt => (
          <button
            key={opt.type}
            onClick={() => handleAddNode(opt.type)}
            className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-md bg-secondary text-secondary-foreground hover:bg-muted border border-panel-border transition-colors"
          >
            <Plus size={12} />
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}
