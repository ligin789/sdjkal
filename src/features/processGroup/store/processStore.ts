import { create } from 'zustand';
import { Process, ProcessNode, ProcessEdge, NodeType } from '../types/process';
import { mockProcesses } from '../data/mockData';

interface ProcessStore {
  processes: Process[];
  selectedProcessId: string | null;
  selectedNodeId: string | null;

  // Process actions
  selectProcess: (id: string) => void;
  addProcess: (parentId?: string) => void;
  deleteProcess: (id: string) => void;
  renameProcess: (id: string, name: string) => void;

  // Node actions
  selectNode: (id: string | null) => void;
  updateNodes: (nodes: ProcessNode[]) => void;
  updateEdges: (edges: ProcessEdge[]) => void;
  updateNode: (nodeId: string, updates: Partial<ProcessNode>) => void;
  addNode: (type: NodeType, position: { x: number; y: number }) => void;
  deleteNode: (nodeId: string) => void;

  // Edge actions
  addEdge: (edge: ProcessEdge) => void;
  deleteEdge: (edgeId: string) => void;

  // JSON
  updateProcessFromJson: (json: Process) => void;

  // Helpers
  getSelectedProcess: () => Process | null;
  getSelectedNode: () => ProcessNode | null;
}

function findProcess(processes: Process[], id: string): Process | null {
  for (const p of processes) {
    if (p.id === id) return p;
    if (p.children) {
      const found = findProcess(p.children, id);
      if (found) return found;
    }
  }
  return null;
}

function updateProcessInTree(processes: Process[], id: string, updater: (p: Process) => Process): Process[] {
  return processes.map(p => {
    if (p.id === id) return updater(p);
    if (p.children) {
      return { ...p, children: updateProcessInTree(p.children, id, updater) };
    }
    return p;
  });
}

function deleteProcessFromTree(processes: Process[], id: string): Process[] {
  return processes
    .filter(p => p.id !== id)
    .map(p => ({
      ...p,
      children: p.children ? deleteProcessFromTree(p.children, id) : undefined,
    }));
}

let idCounter = 100;
const nextId = (prefix: string) => `${prefix}-${++idCounter}`;

export const useProcessStore = create<ProcessStore>((set, get) => ({
  processes: mockProcesses,
  selectedProcessId: mockProcesses[0]?.id ?? null,
  selectedNodeId: null,

  selectProcess: (id) => set({ selectedProcessId: id, selectedNodeId: null }),

  addProcess: (parentId) => {
    const newProc: Process = {
      id: nextId('proc'),
      name: 'New Process',
      processFlow: { nodes: [], edges: [] },
    };
    set(state => {
      if (!parentId) {
        return { processes: [...state.processes, newProc] };
      }
      return {
        processes: updateProcessInTree(state.processes, parentId, p => ({
          ...p,
          children: [...(p.children || []), newProc],
        })),
      };
    });
  },

  deleteProcess: (id) => set(state => ({
    processes: deleteProcessFromTree(state.processes, id),
    selectedProcessId: state.selectedProcessId === id ? null : state.selectedProcessId,
  })),

  renameProcess: (id, name) => set(state => ({
    processes: updateProcessInTree(state.processes, id, p => ({ ...p, name })),
  })),

  selectNode: (id) => set({ selectedNodeId: id }),

  updateNodes: (nodes) => set(state => {
    if (!state.selectedProcessId) return state;
    return {
      processes: updateProcessInTree(state.processes, state.selectedProcessId, p => ({
        ...p,
        processFlow: { ...p.processFlow, nodes },
      })),
    };
  }),

  updateEdges: (edges) => set(state => {
    if (!state.selectedProcessId) return state;
    return {
      processes: updateProcessInTree(state.processes, state.selectedProcessId, p => ({
        ...p,
        processFlow: { ...p.processFlow, edges },
      })),
    };
  }),

  updateNode: (nodeId, updates) => set(state => {
    if (!state.selectedProcessId) return state;
    return {
      processes: updateProcessInTree(state.processes, state.selectedProcessId, p => ({
        ...p,
        processFlow: {
          ...p.processFlow,
          nodes: p.processFlow.nodes.map(n =>
            n.id === nodeId ? { ...n, ...updates } : n
          ),
        },
      })),
    };
  }),

  addNode: (type, position) => set(state => {
    if (!state.selectedProcessId) return state;
    const node: ProcessNode = {
      id: nextId('node'),
      type,
      name: type === 'ENTRY' ? 'Start' : type === 'EXIT' ? 'End' : `New ${type}`,
      position,
      config: {},
      style: {
        width: type.startsWith('GATEWAY') ? 80 : 150,
        height: type.startsWith('GATEWAY') ? 80 : 56,
        borderRadius: type === 'ENTRY' || type === 'EXIT' ? 25 : type.startsWith('GATEWAY') ? 0 : 8,
      },
    };
    return {
      processes: updateProcessInTree(state.processes, state.selectedProcessId, p => ({
        ...p,
        processFlow: {
          ...p.processFlow,
          nodes: [...p.processFlow.nodes, node],
        },
      })),
    };
  }),

  deleteNode: (nodeId) => set(state => {
    if (!state.selectedProcessId) return state;
    return {
      selectedNodeId: state.selectedNodeId === nodeId ? null : state.selectedNodeId,
      processes: updateProcessInTree(state.processes, state.selectedProcessId, p => ({
        ...p,
        processFlow: {
          nodes: p.processFlow.nodes.filter(n => n.id !== nodeId),
          edges: p.processFlow.edges.filter(e => e.source !== nodeId && e.target !== nodeId),
        },
      })),
    };
  }),

  addEdge: (edge) => set(state => {
    if (!state.selectedProcessId) return state;
    return {
      processes: updateProcessInTree(state.processes, state.selectedProcessId, p => ({
        ...p,
        processFlow: {
          ...p.processFlow,
          edges: [...p.processFlow.edges, edge],
        },
      })),
    };
  }),

  deleteEdge: (edgeId) => set(state => {
    if (!state.selectedProcessId) return state;
    return {
      processes: updateProcessInTree(state.processes, state.selectedProcessId, p => ({
        ...p,
        processFlow: {
          ...p.processFlow,
          edges: p.processFlow.edges.filter(e => e.id !== edgeId),
        },
      })),
    };
  }),

  updateProcessFromJson: (json) => set(state => ({
    processes: updateProcessInTree(state.processes, json.id, () => json),
  })),

  getSelectedProcess: () => {
    const state = get();
    if (!state.selectedProcessId) return null;
    return findProcess(state.processes, state.selectedProcessId);
  },

  getSelectedNode: () => {
    const state = get();
    if (!state.selectedNodeId || !state.selectedProcessId) return null;
    const proc = findProcess(state.processes, state.selectedProcessId);
    if (!proc) return null;
    return proc.processFlow.nodes.find(n => n.id === state.selectedNodeId) ?? null;
  },
}));
