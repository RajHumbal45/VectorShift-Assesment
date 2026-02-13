import { Position } from 'reactflow';
import { BaseNode } from './baseNode';
import { useNodeField } from './useNodeField';

export const ConditionNode = ({ id, data }) => {
  const [expression, setExpression] = useNodeField(id, data, 'expression', 'score > 0.7');

  return (
    <BaseNode
      title="Condition"
      subtitle="Route by rule"
      handles={[
        { type: 'target', position: Position.Left, id: `${id}-input` },
        { type: 'source', position: Position.Right, id: `${id}-true`, style: { top: '36%' } },
        { type: 'source', position: Position.Right, id: `${id}-false`, style: { top: '70%' } },
      ]}
    >
      <label className="vs-field">
        Expression
        <input value={expression} onChange={(event) => setExpression(event.target.value)} />
      </label>
    </BaseNode>
  );
};
