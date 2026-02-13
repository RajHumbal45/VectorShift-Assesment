import { Position } from 'reactflow';
import { BaseNode } from './baseNode';
import { useNodeField } from './useNodeField';

export const OutputNode = ({ id, data }) => {
  const [name, setName] = useNodeField(id, data, 'outputName', id.replace('customOutput-', 'output_'));
  const [outputType, setOutputType] = useNodeField(id, data, 'outputType', 'Text');

  return (
    <BaseNode
      title="Output"
      subtitle="Pipeline sink"
      handles={[
        { type: 'target', position: Position.Left, id: `${id}-value` },
      ]}
    >
      <label className="vs-field">
        Name
        <input value={name} onChange={(event) => setName(event.target.value)} />
      </label>

      <label className="vs-field">
        Type
        <select value={outputType} onChange={(event) => setOutputType(event.target.value)}>
          <option value="Text">Text</option>
          <option value="Image">Image</option>
        </select>
      </label>
    </BaseNode>
  );
};
