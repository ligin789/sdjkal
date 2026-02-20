import * as types from './actionTypes';
import { mockProcesses } from '../data/mockData';

function findProcess(processes, id) {
  for (const p of processes) {
    if (p.id === id) return p;
    if (p.children) {
      const found = findProcess(p.children, id);
      if (found) return found;
    }
  }
  return null;
}

function updateProcessInTree(processes, id, updater) {
  return processes.map(p => {
    if (p.id === id) return updater(p);
    if (p.children) {
      return { ...p, children: updateProcessInTree(p.children, id, updater) };
    }
    return p;
  });
}

function deleteProcessFromTree(processes, id) {
  return processes
    .filter(p => p.id !== id)
    .map(p => ({
      ...p,
      children: p.children ? deleteProcessFromTree(p.children, id) : undefined,
    }));
}

let idCounter = 100;
const nextId = (prefix) => `${prefix}-${++idCounter}`;

const initialState = {
  processes: mockProcesses,
  selectedProcessId: mockProcesses[0]?.id ?? null,
  selectedNodeId: null,
};

export default function processReducer(state = initialState, action) {
  switch (action.type) {
    case types.SELECT_PROCESS:
      return {
        ...state,
        selectedProcessId: action.payload,
        selectedNodeId: null,
      };

    case types.ADD_PROCESS: {
      const parentId = action.payload;
      const newProc = {
        id: nextId('proc'),
        name: 'New Process',
        processFlow: { nodes: [], edges: [] },
      };
      if (!parentId) {
        return {
          ...state,
          processes: [...state.processes, newProc],
        };
      }
      return {
        ...state,
        processes: updateProcessInTree(state.processes, parentId, p => ({
          ...p,
          children: [...(p.children || []), newProc],
        })),
      };
    }

    case types.DELETE_PROCESS:
      return {
        ...state,
        processes: deleteProcessFromTree(state.processes, action.payload),
        selectedProcessId: state.selectedProcessId === action.payload ? null : state.selectedProcessId,
      };

    case types.RENAME_PROCESS:
      return {
        ...state,
        processes: updateProcessInTree(state.processes, action.payload.id, p => ({
          ...p,
          name: action.payload.name,
        })),
      };

    case types.SELECT_NODE:
      return {
        ...state,
        selectedNodeId: action.payload,
      };

    case types.UPDATE_NODES:
      if (!state.selectedProcessId) return state;
      return {
        ...state,
        processes: updateProcessInTree(state.processes, state.selectedProcessId, p => ({
          ...p,
          processFlow: { ...p.processFlow, nodes: action.payload },
        })),
      };

    case types.UPDATE_EDGES:
      if (!state.selectedProcessId) return state;
      return {
        ...state,
        processes: updateProcessInTree(state.processes, state.selectedProcessId, p => ({
          ...p,
          processFlow: { ...p.processFlow, edges: action.payload },
        })),
      };

    case types.UPDATE_NODE:
      if (!state.selectedProcessId) return state;
      return {
        ...state,
        processes: updateProcessInTree(state.processes, state.selectedProcessId, p => ({
          ...p,
          processFlow: {
            ...p.processFlow,
            nodes: p.processFlow.nodes.map(n =>
              n.id === action.payload.nodeId ? { ...n, ...action.payload.updates } : n
            ),
          },
        })),
      };

    case types.ADD_NODE: {
      if (!state.selectedProcessId) return state;
      const { nodeType, position } = action.payload;
      const node = {
        id: nextId('node'),
        type: nodeType,
        name: nodeType === 'ENTRY' ? 'Start' : nodeType === 'EXIT' ? 'End' : `New ${nodeType}`,
        position,
        config: {},
        style: {
          width: nodeType.startsWith('GATEWAY') ? 80 : 150,
          height: nodeType.startsWith('GATEWAY') ? 80 : 56,
          borderRadius: nodeType === 'ENTRY' || nodeType === 'EXIT' ? 25 : nodeType.startsWith('GATEWAY') ? 0 : 8,
        },
      };
      return {
        ...state,
        processes: updateProcessInTree(state.processes, state.selectedProcessId, p => ({
          ...p,
          processFlow: {
            ...p.processFlow,
            nodes: [...p.processFlow.nodes, node],
          },
        })),
      };
    }

    case types.DELETE_NODE:
      if (!state.selectedProcessId) return state;
      return {
        ...state,
        selectedNodeId: state.selectedNodeId === action.payload ? null : state.selectedNodeId,
        processes: updateProcessInTree(state.processes, state.selectedProcessId, p => ({
          ...p,
          processFlow: {
            nodes: p.processFlow.nodes.filter(n => n.id !== action.payload),
            edges: p.processFlow.edges.filter(e => e.source !== action.payload && e.target !== action.payload),
          },
        })),
      };

    case types.ADD_EDGE:
      if (!state.selectedProcessId) return state;
      return {
        ...state,
        processes: updateProcessInTree(state.processes, state.selectedProcessId, p => ({
          ...p,
          processFlow: {
            ...p.processFlow,
            edges: [...p.processFlow.edges, action.payload],
          },
        })),
      };

    case types.DELETE_EDGE:
      if (!state.selectedProcessId) return state;
      return {
        ...state,
        processes: updateProcessInTree(state.processes, state.selectedProcessId, p => ({
          ...p,
          processFlow: {
            ...p.processFlow,
            edges: p.processFlow.edges.filter(e => e.id !== action.payload),
          },
        })),
      };

    case types.UPDATE_PROCESS_FROM_JSON:
      return {
        ...state,
        processes: updateProcessInTree(state.processes, action.payload.id, () => action.payload),
      };

    default:
      return state;
  }
}
