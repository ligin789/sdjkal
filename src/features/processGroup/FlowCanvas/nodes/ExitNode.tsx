import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';

function ExitNode({ data, selected }: NodeProps) {
  return (
    <div
      className={`flex items-center justify-center font-medium text-xs rounded-full border-2 transition-shadow ${
        selected ? 'shadow-[0_0_0_2px_hsl(var(--primary))]' : ''
      }`}
      style={{
        backgroundColor: data.style?.backgroundColor || 'hsl(0, 60%, 55%)',
        borderColor: data.style?.borderColor || 'hsl(0, 60%, 40%)',
        color: data.style?.textColor || 'white',
        width: data.style?.width || 120,
        height: data.style?.height || 50,
        borderRadius: data.style?.borderRadius ?? 25,
      }}
    >
      <Handle type="target" position={Position.Left} />
      {data.label}
    </div>
  );
}

export default memo(ExitNode);
