import { useState } from 'react';
import { Process } from '../types/process';
import { useSelector, useDispatch } from 'react-redux';
import { selectProcesses, selectSelectedProcessId } from '../store/selectors';
import * as actions from '../store/actions';
import { ChevronRight, ChevronDown, Plus, Trash2, Pencil, FolderTree } from 'lucide-react';

function TreeItem({ process, depth = 0 }: { process: Process; depth?: number }) {
  const [expanded, setExpanded] = useState(true);
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(process.name);
  const dispatch = useDispatch();
  const selectedProcessId = useSelector(selectSelectedProcessId);

  const isSelected = selectedProcessId === process.id;
  const hasChildren = process.children && process.children.length > 0;

  const handleRename = () => {
    dispatch(actions.renameProcess(process.id, name));
    setEditing(false);
  };

  return (
    <div>
      <div
        className={`group flex items-center gap-1 px-2 py-1.5 rounded-md cursor-pointer transition-colors text-sm ${
          isSelected
            ? 'bg-primary/15 text-primary'
            : 'text-secondary-foreground hover:bg-secondary'
        }`}
        style={{ paddingLeft: `${depth * 16 + 8}px` }}
        onClick={() => dispatch(actions.selectProcess(process.id))}
      >
        {hasChildren ? (
          <button
            onClick={e => { e.stopPropagation(); setExpanded(!expanded); }}
            className="p-0.5 rounded hover:bg-muted shrink-0"
          >
            {expanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
          </button>
        ) : (
          <span className="w-5" />
        )}

        {editing ? (
          <input
            value={name}
            onChange={e => setName(e.target.value)}
            onBlur={handleRename}
            onKeyDown={e => e.key === 'Enter' && handleRename()}
            className="flex-1 bg-muted px-1.5 py-0.5 rounded text-sm text-foreground outline-none ring-1 ring-primary/40"
            autoFocus
            onClick={e => e.stopPropagation()}
          />
        ) : (
          <span className="flex-1 truncate">{process.name}</span>
        )}

        <div className="hidden group-hover:flex items-center gap-0.5 shrink-0">
          <button
            onClick={e => { e.stopPropagation(); setEditing(true); setName(process.name); }}
            className="p-1 rounded hover:bg-muted text-muted-foreground hover:text-foreground"
            title="Rename"
          >
            <Pencil size={12} />
          </button>
          <button
            onClick={e => { e.stopPropagation(); dispatch(actions.addProcess(process.id)); }}
            className="p-1 rounded hover:bg-muted text-muted-foreground hover:text-foreground"
            title="Add child"
          >
            <Plus size={12} />
          </button>
          <button
            onClick={e => { e.stopPropagation(); dispatch(actions.deleteProcess(process.id)); }}
            className="p-1 rounded hover:bg-muted text-muted-foreground hover:text-destructive"
            title="Delete"
          >
            <Trash2 size={12} />
          </button>
        </div>
      </div>

      {expanded && hasChildren && (
        <div>
          {process.children!.map(child => (
            <TreeItem key={child.id} process={child} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function ProcessTree() {
  const dispatch = useDispatch();
  const processes = useSelector(selectProcesses);

  return (
    <div className="h-full flex flex-col bg-panel">
      <div className="flex items-center justify-between px-3 py-2.5 border-b border-panel-border bg-panel-header">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          <FolderTree size={14} />
          Processes
        </div>
        <button
          onClick={() => dispatch(actions.addProcess())}
          className="p-1 rounded hover:bg-secondary text-muted-foreground hover:text-primary transition-colors"
          title="Add process"
        >
          <Plus size={16} />
        </button>
      </div>
      <div className="flex-1 overflow-y-auto p-1.5 space-y-0.5">
        {processes.map(proc => (
          <TreeItem key={proc.id} process={proc} />
        ))}
        {processes.length === 0 && (
          <div className="text-center text-muted-foreground text-xs py-8">
            No processes yet. Click + to add one.
          </div>
        )}
      </div>
    </div>
  );
}
