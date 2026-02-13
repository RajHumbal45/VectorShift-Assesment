import { Position } from 'reactflow';
import { BaseNode } from './baseNode';
import { useNodeField } from './useNodeField';

export const DelayNode = ({ id, data }) => {
  const [milliseconds, setMilliseconds] = useNodeField(id, data, 'milliseconds', '500');

  return (
    <BaseNode
      title="Delay"
      subtitle="Throttle execution"
      handles={[
        { type: 'target', position: Position.Left, id: `${id}-input` },
        { type: 'source', position: Position.Right, id: `${id}-output` },
      ]}
    >
      <label className="vs-field">
        Milliseconds
        <input
          type="number"
          min="0"
          value={milliseconds}
          onChange={(event) => setMilliseconds(event.target.value)}
        />
      </label>
    </BaseNode>
  );
};
