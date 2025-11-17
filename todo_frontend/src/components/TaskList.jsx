// src/components/TaskList.js
import React from 'react';
import TaskSection from './TaskSection';

const TaskList = ({
  expanded,
  toggleExpand,
  pendingTodos,
  inProgressTodos,
  completedTodos,
  pendingCount,
  inProgressCount,
  completedCount,
  onEdit,
  onDelete,
  searchQuery,
  setSearchQuery,
}) => {
  return (
    <main className="tasks-container">
      <div className='search-container'>
        <input
          type="text"
          placeholder=" Search To-Do"
          className="search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>
      <TaskSection
        title="In Progress"
        count={inProgressCount}
        expanded={expanded["In Progress"]}
        toggleExpand={toggleExpand}
        tasks={inProgressTodos}
        onEdit={onEdit}
        onDelete={onDelete}
      />

      <TaskSection
        title="Pending"
        count={pendingCount}
        expanded={expanded["Pending"]}
        toggleExpand={toggleExpand}
        tasks={pendingTodos}
        onEdit={onEdit}
        onDelete={onDelete}
      />

      <TaskSection
        title="Completed"
        count={completedCount}
        expanded={expanded["Completed"]}
        toggleExpand={toggleExpand}
        tasks={completedTodos}
        onEdit={onEdit}
        onDelete={onDelete}
      />
    </main>
  );
};

export default React.memo(TaskList);
