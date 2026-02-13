import { Position } from 'reactflow';
import { BaseNode } from './baseNode';

export const LLMNode = ({ id }) => {
  return (
    <BaseNode
      title="LLM"
      subtitle="Prompt processor"
      handles={[
        {
          type: 'target',
          position: Position.Left,
          id: `${id}-system`,
          style: { top: '35%' },
        },
        {
          type: 'target',
          position: Position.Left,
          id: `${id}-prompt`,
          style: { top: '70%' },
        },
        { type: 'source', position: Position.Right, id: `${id}-response` },
      ]}
    >
      <p className="vs-node__copy">Uses system and user prompt inputs to generate a response.</p>
    </BaseNode>
  );
};
