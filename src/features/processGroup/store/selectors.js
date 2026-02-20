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

export const selectProcesses = (state) => state.processes;
export const selectSelectedProcessId = (state) => state.selectedProcessId;
export const selectSelectedNodeId = (state) => state.selectedNodeId;

export const selectSelectedProcess = (state) => {
  if (!state.selectedProcessId) return null;
  return findProcess(state.processes, state.selectedProcessId);
};

export const selectSelectedNode = (state) => {
  if (!state.selectedNodeId || !state.selectedProcessId) return null;
  const proc = findProcess(state.processes, state.selectedProcessId);
  if (!proc) return null;
  return proc.processFlow.nodes.find(n => n.id === state.selectedNodeId) ?? null;
};
