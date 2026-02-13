import { useMemo, useEffect } from 'react';
import { Position, useUpdateNodeInternals } from 'reactflow';
import { BaseNode } from './baseNode';
import { useNodeField } from './useNodeField';

const VARIABLE_PATTERN = /{{\s*([A-Za-z_$][\w$]*)\s*}}/g;

const extractVariables = (text) => {
  const unique = new Set();
  const matches = text.matchAll(VARIABLE_PATTERN);

  for (const match of matches) {
    unique.add(match[1]);
  }

  return Array.from(unique);
};

const getTextSizing = (text) => {
  const lines = text.split('\n');
  const longestLine = lines.reduce((longest, line) => Math.max(longest, line.length), 0);
  const width = Math.min(420, Math.max(240, longestLine * 7.5 + 64));
  const height = Math.min(300, Math.max(140, lines.length * 24 + 94));

  return { width, height };
};

export const TextNode = ({ id, data }) => {
  const [text, setText] = useNodeField(id, data, 'text', '{{input}}');
  const updateNodeInternals = useUpdateNodeInternals();

  const variables = useMemo(() => extractVariables(text), [text]);
  const sizing = useMemo(() => getTextSizing(text), [text]);

  useEffect(() => {
    updateNodeInternals(id);
  }, [id, variables, updateNodeInternals]);

  const variableHandles = variables.map((variable, index) => ({
    key: `${id}-var-${variable}`,
    type: 'target',
    position: Position.Left,
    id: `${id}-${variable}`,
    style: { top: `${((index + 1) * 100) / (variables.length + 1)}%` },
  }));

  return (
    <BaseNode
      title="Text"
      subtitle="Template composer"
      handles={[
        ...variableHandles,
        { type: 'source', position: Position.Right, id: `${id}-output` },
      ]}
      className="vs-node--text"
      style={{ width: sizing.width, minHeight: sizing.height }}
    >
      <label className="vs-field">
        Template
        <textarea
          value={text}
          onChange={(event) => setText(event.target.value)}
          style={{ width: sizing.width - 42, minHeight: sizing.height - 92 }}
          placeholder="Type content with variables, e.g. {{userName}}"
        />
      </label>

      {variables.length ? (
        <div className="vs-node__tokens">
          {variables.map((variable) => (
            <span key={variable} className="vs-token">{`{{${variable}}}`}</span>
          ))}
        </div>
      ) : null}
    </BaseNode>
  );
};
