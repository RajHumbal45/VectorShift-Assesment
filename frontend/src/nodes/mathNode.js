import { Position } from 'reactflow';
import { BaseNode } from './baseNode';
import { useNodeField } from './useNodeField';

export const MathNode = ({ id, data }) => {
  const [operation, setOperation] = useNodeField(id, data, 'operation', 'add');

  return (
    <BaseNode
      title="Math"
      subtitle="Numeric transform"
      handles={[
        { type: 'target', position: Position.Left, id: `${id}-a`, style: { top: '35%' } },
        { type: 'target', position: Position.Left, id: `${id}-b`, style: { top: '70%' } },
        { type: 'source', position: Position.Right, id: `${id}-result` },
      ]}
    >
      <label className="vs-field">
        Operation
        <select value={operation} onChange={(event) => setOperation(event.target.value)}>
          <option value="add">Add</option>
          <option value="subtract">Subtract</option>
          <option value="multiply">Multiply</option>
          <option value="divide">Divide</option>
        </select>
      </label>
    </BaseNode>
  );
};
