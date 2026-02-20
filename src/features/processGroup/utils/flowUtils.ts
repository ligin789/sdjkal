import { Node, Edge } from 'reactflow';
import { ProcessNode, ProcessEdge } from '../types/process';

export function processNodesToFlow(nodes: ProcessNode[]): Node[] {
  return nodes.map(node => ({
    id: node.id,
    type: node.type,
    position: node.position,
    data: {
      label: node.name,
      nodeType: node.type,
      config: node.config,
      style: node.style,
    },
  }));
}

export function processEdgesToFlow(edges: ProcessEdge[]): Edge[] {
  return edges.map(edge => ({
    id: edge.id,
    source: edge.source,
    target: edge.target,
    label: edge.condition || '',
    type: 'smoothstep',
    animated: !!edge.condition,
    labelStyle: { fill: 'hsl(210 20% 70%)', fontSize: 11, fontFamily: 'JetBrains Mono' },
    labelBgStyle: { fill: 'hsl(220 16% 15%)', fillOpacity: 0.9 },
    labelBgPadding: [6, 4] as [number, number],
    labelBgBorderRadius: 4,
  }));
}

export function flowNodesToProcess(flowNodes: Node[], existingNodes: ProcessNode[]): ProcessNode[] {
  return flowNodes.map(fn => {
    const existing = existingNodes.find(n => n.id === fn.id);
    return {
      id: fn.id,
      type: (fn.type as ProcessNode['type']) || existing?.type || 'TASK',
      name: fn.data?.label || existing?.name || 'Unnamed',
      position: fn.position,
      config: fn.data?.config || existing?.config || {},
      style: fn.data?.style || existing?.style || { width: 150, height: 56, borderRadius: 8 },
    };
  });
}
