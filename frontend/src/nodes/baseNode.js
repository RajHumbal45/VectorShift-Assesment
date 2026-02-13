import { Handle } from 'reactflow';

export const BaseNode = ({ title, subtitle, handles = [], children, className = '', style }) => {
  return (
    <div className={`vs-node ${className}`.trim()} style={style}>
      <div className="vs-node__header">
        <span className="vs-node__title">{title}</span>
        {subtitle ? <span className="vs-node__subtitle">{subtitle}</span> : null}
      </div>

      <div className="vs-node__content">{children}</div>

      {handles.map((handle) => (
        <Handle
          key={handle.key || handle.id}
          type={handle.type}
          position={handle.position}
          id={handle.id}
          style={handle.style}
        />
      ))}
    </div>
  );
};
