// src/components/TaskSection.js
import React from 'react';
import TaskCard from './TaskCard';

const TaskSection = ({ title, count, expanded, toggleExpand, tasks, onEdit, onDelete }) => {
  return (
    
    <div className="task-section">
      <div className="in-status-badge" onClick={() => toggleExpand(title)}>
        <>{title} ({count}){" "}</>
        <div className="expand-icon">{expanded ? "^" : "⌄"}</div>
      </div>

      {expanded &&
        tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onEdit={onEdit}
            expanded={expanded}
            onDelete={onDelete}
          />
        ))}
    </div>
  );
};

export default TaskSection;
