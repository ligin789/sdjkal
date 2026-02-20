import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';

function EntryNode({ data, selected }: NodeProps) {
  return (
    <div
      className={`flex items-center justify-center font-medium text-xs rounded-full border-2 transition-shadow ${
        selected ? 'shadow-[0_0_0_2px_hsl(var(--primary))]' : ''
      }`}
      style={{
        backgroundColor: data.style?.backgroundColor || 'hsl(142, 50%, 45%)',
        borderColor: data.style?.borderColor || 'hsl(142, 50%, 35%)',
        color: data.style?.textColor || 'white',
        width: data.style?.width || 120,
        height: data.style?.height || 50,
        borderRadius: data.style?.borderRadius ?? 25,
      }}
    >
      {data.label}
      <Handle type="source" position={Position.Right} />
    </div>
  );
}

export default memo(EntryNode);
