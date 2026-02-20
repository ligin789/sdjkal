import { useState } from 'react';
import ProcessTree from '@/features/processGroup/ProcessTree/ProcessTree';
import FlowCanvas from '@/features/processGroup/FlowCanvas/FlowCanvas';
import NodeEditor from '@/features/processGroup/NodeEditor/NodeEditor';
import JsonViewer from '@/features/processGroup/JsonViewer/JsonViewer';
import { GripVertical } from 'lucide-react';

export default function Index() {
  const [leftWidth, setLeftWidth] = useState(240);
  const [rightWidth, setRightWidth] = useState(280);
  const [bottomHeight, setBottomHeight] = useState(200);

  const startResize = (
    setter: React.Dispatch<React.SetStateAction<number>>,
    direction: 'horizontal' | 'vertical',
    invert = false
  ) => {
    return (e: React.MouseEvent) => {
      e.preventDefault();
      const startPos = direction === 'horizontal' ? e.clientX : e.clientY;
      const startSize = direction === 'horizontal'
        ? (setter === setLeftWidth ? leftWidth : rightWidth)
        : bottomHeight;

      const onMove = (ev: MouseEvent) => {
        const delta = direction === 'horizontal'
          ? ev.clientX - startPos
          : ev.clientY - startPos;
        setter(Math.max(180, startSize + (invert ? -delta : delta)));
      };

      const onUp = () => {
        window.removeEventListener('mousemove', onMove);
        window.removeEventListener('mouseup', onUp);
      };

      window.addEventListener('mousemove', onMove);
      window.addEventListener('mouseup', onUp);
    };
  };

  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden bg-background">
      {/* Top bar */}
      <div className="h-10 flex items-center px-4 border-b border-panel-border bg-panel-header shrink-0">
        <span className="text-sm font-semibold text-foreground tracking-tight">Process Flow Editor</span>
        <span className="ml-2 text-xs text-muted-foreground">v1.0</span>
      </div>

      <div className="flex flex-1 min-h-0">
        {/* Left Panel */}
        <div style={{ width: leftWidth }} className="shrink-0 border-r border-panel-border overflow-hidden">
          <ProcessTree />
        </div>

        {/* Left resize handle */}
        <div
          className="w-1 cursor-col-resize hover:bg-primary/30 transition-colors flex items-center justify-center shrink-0"
          onMouseDown={startResize(setLeftWidth, 'horizontal')}
        >
          <GripVertical size={10} className="text-muted-foreground/40" />
        </div>

        {/* Center + Bottom */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Center canvas */}
          <div className="flex-1 min-h-0">
            <FlowCanvas />
          </div>

          {/* Bottom resize handle */}
          <div
            className="h-1 cursor-row-resize hover:bg-primary/30 transition-colors shrink-0"
            onMouseDown={startResize(setBottomHeight, 'vertical', true)}
          />

          {/* Bottom panel */}
          <div style={{ height: bottomHeight }} className="shrink-0 border-t border-panel-border overflow-hidden">
            <JsonViewer />
          </div>
        </div>

        {/* Right resize handle */}
        <div
          className="w-1 cursor-col-resize hover:bg-primary/30 transition-colors flex items-center justify-center shrink-0"
          onMouseDown={startResize(setRightWidth, 'horizontal', true)}
        >
          <GripVertical size={10} className="text-muted-foreground/40" />
        </div>

        {/* Right Panel */}
        <div style={{ width: rightWidth }} className="shrink-0 border-l border-panel-border overflow-hidden">
          <NodeEditor />
        </div>
      </div>
    </div>
  );
}
