import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectSelectedNode } from '../store/selectors';
import * as actions from '../store/actions';
import { NodeType, ProcessNodeStyle } from '../types/process';
import { Settings2, ChevronDown, ChevronRight, Trash2 } from 'lucide-react';

const nodeTypeOptions: NodeType[] = ['ENTRY', 'TASK', 'GATEWAY_EXCLUSIVE', 'GATEWAY_PARALLEL', 'EXIT'];

function Section({ title, defaultOpen = true, children }: { title: string; defaultOpen?: boolean; children: React.ReactNode }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-panel-border">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-1.5 px-3 py-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors"
      >
        {open ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
        {title}
      </button>
      {open && <div className="px-3 pb-3 space-y-2.5 animate-fade-in">{children}</div>}
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1">
      <label className="text-xs text-muted-foreground">{label}</label>
      {children}
    </div>
  );
}

const inputClass = "w-full bg-muted border border-panel-border rounded-md px-2.5 py-1.5 text-sm text-foreground outline-none focus:ring-1 focus:ring-primary/50 transition-shadow";

export default function NodeEditor() {
  const dispatch = useDispatch();
  const node = useSelector(selectSelectedNode);
  const [configJson, setConfigJson] = useState('');
  const [configError, setConfigError] = useState('');

  useEffect(() => {
    if (node) {
      setConfigJson(JSON.stringify(node.config, null, 2));
      setConfigError('');
    }
  }, [node?.id]);

  if (!node) {
    return (
      <div className="h-full flex flex-col bg-panel">
        <div className="flex items-center gap-2 px-3 py-2.5 border-b border-panel-border bg-panel-header">
          <Settings2 size={14} className="text-muted-foreground" />
          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Properties</span>
        </div>
        <div className="flex-1 flex items-center justify-center text-muted-foreground text-xs">
          Select a node to edit
        </div>
      </div>
    );
  }

  const handleStyleChange = (key: keyof ProcessNodeStyle, value: string | number) => {
    dispatch(actions.updateNode(node.id, { style: { ...node.style, [key]: value } }));
  };

  const handleConfigChange = (val: string) => {
    setConfigJson(val);
    try {
      const parsed = JSON.parse(val);
      setConfigError('');
      dispatch(actions.updateNode(node.id, { config: parsed }));
    } catch {
      setConfigError('Invalid JSON');
    }
  };

  return (
    <div className="h-full flex flex-col bg-panel">
      <div className="flex items-center justify-between px-3 py-2.5 border-b border-panel-border bg-panel-header">
        <div className="flex items-center gap-2">
          <Settings2 size={14} className="text-muted-foreground" />
          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Properties</span>
        </div>
        <button
          onClick={() => dispatch(actions.deleteNode(node.id))}
          className="p-1 rounded hover:bg-secondary text-muted-foreground hover:text-destructive transition-colors"
          title="Delete node"
        >
          <Trash2 size={14} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        <Section title="General">
          <Field label="Node ID">
            <input value={node.id} readOnly className={`${inputClass} opacity-60 cursor-not-allowed font-mono text-xs`} />
          </Field>
          <Field label="Type">
            <select
              value={node.type}
              onChange={e => dispatch(actions.updateNode(node.id, { type: e.target.value as NodeType }))}
              className={inputClass}
            >
              {nodeTypeOptions.map(t => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </Field>
          <Field label="Name">
            <input
              value={node.name}
              onChange={e => dispatch(actions.updateNode(node.id, { name: e.target.value }))}
              className={inputClass}
            />
          </Field>
        </Section>

        <Section title="Config">
          <textarea
            value={configJson}
            onChange={e => handleConfigChange(e.target.value)}
            className={`${inputClass} font-mono text-xs min-h-[100px] resize-y`}
            spellCheck={false}
          />
          {configError && <p className="text-xs text-destructive">{configError}</p>}
        </Section>

        <Section title="Styling">
          <Field label="Background Color">
            <div className="flex gap-2 items-center">
              <input
                type="color"
                value={node.style.backgroundColor || '#2d3748'}
                onChange={e => handleStyleChange('backgroundColor', e.target.value)}
                className="w-8 h-8 rounded border border-panel-border cursor-pointer bg-transparent"
              />
              <input
                value={node.style.backgroundColor || ''}
                onChange={e => handleStyleChange('backgroundColor', e.target.value)}
                placeholder="e.g. #2d3748"
                className={`${inputClass} flex-1 font-mono text-xs`}
              />
            </div>
          </Field>
          <Field label="Border Color">
            <div className="flex gap-2 items-center">
              <input
                type="color"
                value={node.style.borderColor || '#4a90d9'}
                onChange={e => handleStyleChange('borderColor', e.target.value)}
                className="w-8 h-8 rounded border border-panel-border cursor-pointer bg-transparent"
              />
              <input
                value={node.style.borderColor || ''}
                onChange={e => handleStyleChange('borderColor', e.target.value)}
                placeholder="e.g. #4a90d9"
                className={`${inputClass} flex-1 font-mono text-xs`}
              />
            </div>
          </Field>
          <Field label="Text Color">
            <div className="flex gap-2 items-center">
              <input
                type="color"
                value={node.style.textColor || '#e2e8f0'}
                onChange={e => handleStyleChange('textColor', e.target.value)}
                className="w-8 h-8 rounded border border-panel-border cursor-pointer bg-transparent"
              />
              <input
                value={node.style.textColor || ''}
                onChange={e => handleStyleChange('textColor', e.target.value)}
                placeholder="e.g. #e2e8f0"
                className={`${inputClass} flex-1 font-mono text-xs`}
              />
            </div>
          </Field>
          <div className="grid grid-cols-2 gap-2">
            <Field label="Width">
              <input
                type="number"
                value={node.style.width || 150}
                onChange={e => handleStyleChange('width', Number(e.target.value))}
                className={`${inputClass} font-mono text-xs`}
              />
            </Field>
            <Field label="Height">
              <input
                type="number"
                value={node.style.height || 56}
                onChange={e => handleStyleChange('height', Number(e.target.value))}
                className={`${inputClass} font-mono text-xs`}
              />
            </Field>
          </div>
          <Field label="Border Radius">
            <input
              type="number"
              value={node.style.borderRadius ?? 8}
              onChange={e => handleStyleChange('borderRadius', Number(e.target.value))}
              className={`${inputClass} font-mono text-xs`}
            />
          </Field>
        </Section>
      </div>
    </div>
  );
}
