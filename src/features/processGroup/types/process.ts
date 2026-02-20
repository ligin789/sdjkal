export type NodeType = 'ENTRY' | 'TASK' | 'GATEWAY_PARALLEL' | 'GATEWAY_EXCLUSIVE' | 'EXIT';

export interface ProcessNodeStyle {
  backgroundColor?: string;
  borderColor?: string;
  textColor?: string;
  borderRadius?: number;
  width?: number;
  height?: number;
}

export interface ProcessNodeConfig {
  [key: string]: unknown;
}

export interface ProcessNode {
  id: string;
  type: NodeType;
  name: string;
  position: { x: number; y: number };
  config: ProcessNodeConfig;
  style: ProcessNodeStyle;
}

export interface ProcessEdge {
  id: string;
  source: string;
  target: string;
  condition?: string;
}

export interface ProcessFlow {
  nodes: ProcessNode[];
  edges: ProcessEdge[];
}

export interface Process {
  id: string;
  name: string;
  children?: Process[];
  processFlow: ProcessFlow;
}

export interface ProcessState {
  processes: Process[];
  selectedProcessId: string | null;
  selectedNodeId: string | null;
}
