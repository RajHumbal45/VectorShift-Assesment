import { useState } from 'react';
import { useStore } from './store';

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
});

export const SubmitButton = () => {
  const { nodes, edges } = useStore(selector);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = async () => {
    setIsSubmitting(true);

    try {
      const response = await fetch('http://localhost:8000/pipelines/parse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nodes, edges }),
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      const result = await response.json();
      alert(
        [
          'Pipeline Analysis',
          `Nodes: ${result.num_nodes}`,
          `Edges: ${result.num_edges}`,
          `Is DAG: ${result.is_dag ? 'Yes' : 'No'}`,
        ].join('\n')
      );
    } catch (error) {
      alert(`Unable to parse pipeline. ${error.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="submit-shell">
      <button className="submit-button" type="button" onClick={onSubmit} disabled={isSubmitting}>
        {isSubmitting ? 'Submitting...' : 'Submit Pipeline'}
      </button>
    </div>
  );
};
