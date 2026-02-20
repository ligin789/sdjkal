import * as types from './actionTypes';

export const selectProcess = (id) => ({
  type: types.SELECT_PROCESS,
  payload: id,
});

export const addProcess = (parentId) => ({
  type: types.ADD_PROCESS,
  payload: parentId,
});

export const deleteProcess = (id) => ({
  type: types.DELETE_PROCESS,
  payload: id,
});

export const renameProcess = (id, name) => ({
  type: types.RENAME_PROCESS,
  payload: { id, name },
});

export const selectNode = (id) => ({
  type: types.SELECT_NODE,
  payload: id,
});

export const updateNodes = (nodes) => ({
  type: types.UPDATE_NODES,
  payload: nodes,
});

export const updateEdges = (edges) => ({
  type: types.UPDATE_EDGES,
  payload: edges,
});

export const updateNode = (nodeId, updates) => ({
  type: types.UPDATE_NODE,
  payload: { nodeId, updates },
});

export const addNode = (nodeType, position) => ({
  type: types.ADD_NODE,
  payload: { nodeType, position },
});

export const deleteNode = (nodeId) => ({
  type: types.DELETE_NODE,
  payload: nodeId,
});

export const addEdge = (edge) => ({
  type: types.ADD_EDGE,
  payload: edge,
});

export const deleteEdge = (edgeId) => ({
  type: types.DELETE_EDGE,
  payload: edgeId,
});

export const updateProcessFromJson = (json) => ({
  type: types.UPDATE_PROCESS_FROM_JSON,
  payload: json,
});
