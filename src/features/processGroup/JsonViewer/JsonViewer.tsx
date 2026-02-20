import { useState, useEffect, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectSelectedProcess } from '../store/selectors';
import * as actions from '../store/actions';
import { Process } from '../types/process';
import { Code2, Pencil, Check, X, AlertTriangle } from 'lucide-react';

export default function JsonViewer() {
  const dispatch = useDispatch();
  const process = useSelector(selectSelectedProcess);
  const [editMode, setEditMode] = useState(false);
  const [editText, setEditText] = useState('');
  const [error, setError] = useState('');

  const jsonText = useMemo(
    () => (process ? JSON.stringify(process, null, 2) : '// No process selected'),
    [process]
  );

  useEffect(() => {
    if (editMode) {
      setEditText(jsonText);
      setError('');
    }
  }, [editMode]);

  const applyEdit = () => {
    try {
      const parsed: Process = JSON.parse(editText);
      if (!parsed.id || !parsed.processFlow) {
        setError('Missing required fields: id, processFlow');
        return;
      }
      dispatch(actions.updateProcessFromJson(parsed));
      setEditMode(false);
      setError('');
    } catch (e) {
      setError('Invalid JSON: ' + (e instanceof Error ? e.message : 'Parse error'));
    }
  };

  return (
    <div className="h-full flex flex-col bg-panel">
      <div className="flex items-center justify-between px-3 py-2 border-b border-panel-border bg-panel-header shrink-0">
        <div className="flex items-center gap-2">
          <Code2 size={14} className="text-muted-foreground" />
          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Process JSON
          </span>
        </div>
        <div className="flex items-center gap-1">
          {editMode ? (
            <>
              <button
                onClick={applyEdit}
                className="flex items-center gap-1 px-2 py-1 text-xs rounded bg-primary/20 text-primary hover:bg-primary/30 transition-colors"
              >
                <Check size={12} /> Apply
              </button>
              <button
                onClick={() => { setEditMode(false); setError(''); }}
                className="flex items-center gap-1 px-2 py-1 text-xs rounded bg-secondary text-secondary-foreground hover:bg-muted transition-colors"
              >
                <X size={12} /> Cancel
              </button>
            </>
          ) : (
            <button
              onClick={() => setEditMode(true)}
              className="flex items-center gap-1 px-2 py-1 text-xs rounded bg-secondary text-secondary-foreground hover:bg-muted transition-colors"
              disabled={!process}
            >
              <Pencil size={12} /> Edit
            </button>
          )}
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-2 px-3 py-1.5 bg-destructive/10 text-destructive text-xs border-b border-panel-border">
          <AlertTriangle size={12} />
          {error}
        </div>
      )}

      <div className="flex-1 overflow-auto">
        {editMode ? (
          <textarea
            value={editText}
            onChange={e => setEditText(e.target.value)}
            className="w-full h-full bg-transparent font-mono text-xs text-foreground p-3 outline-none resize-none"
            spellCheck={false}
          />
        ) : (
          <pre className="font-mono text-xs text-muted-foreground p-3 whitespace-pre overflow-x-auto">
            {jsonText}
          </pre>
        )}
      </div>
    </div>
  );
}
