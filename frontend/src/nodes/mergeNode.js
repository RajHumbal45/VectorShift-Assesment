import { Position } from 'reactflow';
import { BaseNode } from './baseNode';

export const MergeNode = ({ id }) => {
  return (
    <BaseNode
      title="Merge"
      subtitle="Combine branches"
      handles={[
        { type: 'target', position: Position.Left, id: `${id}-a`, style: { top: '35%' } },
        { type: 'target', position: Position.Left, id: `${id}-b`, style: { top: '70%' } },
        { type: 'source', position: Position.Right, id: `${id}-out` },
      ]}
    >
      <p className="vs-node__copy">Aggregates two upstream streams into a single output.</p>
    </BaseNode>
  );
};
