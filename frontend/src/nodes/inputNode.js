import { Position } from 'reactflow';
import { BaseNode } from './baseNode';
import { useNodeField } from './useNodeField';

export const InputNode = ({ id, data }) => {
  const [name, setName] = useNodeField(id, data, 'inputName', id.replace('customInput-', 'input_'));
  const [inputType, setInputType] = useNodeField(id, data, 'inputType', 'Text');

  return (
    <BaseNode
      title="Input"
      subtitle="Pipeline source"
      handles={[
        { type: 'source', position: Position.Right, id: `${id}-value` },
      ]}
    >
      <label className="vs-field">
        Name
        <input value={name} onChange={(event) => setName(event.target.value)} />
      </label>

      <label className="vs-field">
        Type
        <select value={inputType} onChange={(event) => setInputType(event.target.value)}>
          <option value="Text">Text</option>
          <option value="File">File</option>
        </select>
      </label>
    </BaseNode>
  );
};
