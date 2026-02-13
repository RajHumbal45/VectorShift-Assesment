import { Position } from 'reactflow';
import { BaseNode } from './baseNode';
import { useNodeField } from './useNodeField';

export const ApiNode = ({ id, data }) => {
  const [method, setMethod] = useNodeField(id, data, 'method', 'GET');
  const [path, setPath] = useNodeField(id, data, 'path', '/v1/resource');

  return (
    <BaseNode
      title="API"
      subtitle="HTTP request"
      handles={[
        { type: 'target', position: Position.Left, id: `${id}-payload` },
        { type: 'source', position: Position.Right, id: `${id}-response` },
      ]}
    >
      <label className="vs-field vs-field--inline">
        Method
        <select value={method} onChange={(event) => setMethod(event.target.value)}>
          <option value="GET">GET</option>
          <option value="POST">POST</option>
          <option value="PUT">PUT</option>
          <option value="DELETE">DELETE</option>
        </select>
      </label>

      <label className="vs-field">
        Path
        <input value={path} onChange={(event) => setPath(event.target.value)} />
      </label>
    </BaseNode>
  );
};
