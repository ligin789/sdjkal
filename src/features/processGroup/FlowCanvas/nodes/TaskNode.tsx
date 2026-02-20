import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';

function TaskNode({ data, selected }: NodeProps) {
  return (
    <div
      className={`flex items-center justify-center font-medium text-xs border-2 transition-shadow ${
        selected ? 'shadow-[0_0_0_2px_hsl(var(--primary))]' : ''
      }`}
      style={{
        backgroundColor: data.style?.backgroundColor || 'hsl(220, 16%, 18%)',
        borderColor: data.style?.borderColor || 'hsl(210, 60%, 55%)',
        color: data.style?.textColor || 'hsl(210, 20%, 90%)',
        width: data.style?.width || 160,
        height: data.style?.height || 60,
        borderRadius: data.style?.borderRadius ?? 8,
      }}
    >
      <Handle type="target" position={Position.Left} />
      {data.label}
      <Handle type="source" position={Position.Right} />
    </div>
  );
}

export default memo(TaskNode);
