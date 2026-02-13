import { DraggableNode } from './draggableNode';

const toolbarNodes = [
  { type: 'customInput', label: 'Input' },
  { type: 'llm', label: 'LLM' },
  { type: 'customOutput', label: 'Output' },
  { type: 'text', label: 'Text' },
  { type: 'condition', label: 'Condition' },
  { type: 'math', label: 'Math' },
  { type: 'api', label: 'API' },
  { type: 'delay', label: 'Delay' },
  { type: 'merge', label: 'Merge' },
];

export const PipelineToolbar = () => {
  return (
    <section className="toolbar-shell">
      <div className="toolbar-header">
        <h2>Nodes</h2>
        <span>Drag onto canvas</span>
      </div>

      <div className="toolbar-grid">
        {toolbarNodes.map((node) => (
          <DraggableNode key={node.type} type={node.type} label={node.label} />
        ))}
      </div>
    </section>
  );
};
