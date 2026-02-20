import { memo } from 'react';
import { Handle, Position, NodeProps } from 'reactflow';

function GatewayNode({ data, selected }: NodeProps) {
  const isParallel = data.nodeType === 'GATEWAY_PARALLEL';
  return (
    <div className="relative flex items-center justify-center" style={{ width: data.style?.width || 80, height: data.style?.height || 80 }}>
      <div
        className={`absolute inset-0 border-2 transition-shadow ${
          selected ? 'shadow-[0_0_0_2px_hsl(var(--primary))]' : ''
        }`}
        style={{
          backgroundColor: data.style?.backgroundColor || 'hsl(220, 16%, 18%)',
          borderColor: data.style?.borderColor || 'hsl(38, 80%, 55%)',
          transform: 'rotate(45deg)',
          borderRadius: data.style?.borderRadius ?? 4,
        }}
      />
      <span
        className="relative z-10 font-bold text-lg select-none"
        style={{ color: data.style?.textColor || 'hsl(38, 80%, 55%)' }}
      >
        {isParallel ? '+' : '×'}
      </span>
      <Handle type="target" position={Position.Left} className="!-left-1" />
      <Handle type="source" position={Position.Right} className="!-right-1" />
      <Handle type="source" position={Position.Bottom} id="bottom" className="!-bottom-1" />
      <Handle type="source" position={Position.Top} id="top" className="!-top-1" />
    </div>
  );
}

export default memo(GatewayNode);
