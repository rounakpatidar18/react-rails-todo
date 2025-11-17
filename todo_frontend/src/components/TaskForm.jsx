// src/components/TaskForm.
import React from 'react';

const TaskForm = ({
  mode,        // "add" or "edit"
  task,
  setTask,
  onSubmit,
  onCancel,
}) => {
  return (
    <div className="form-container">
      <div className='heading'>
        <div>
          <span className="back-arrow" onClick={onCancel}>
            &#8592;
          </span>
        </div>
        <div>
          {mode === 'add' ? 'Add Task' : 'Edit Task'}
        </div>
      </div>
      {/* Title */}
      <div className="input-group">
        <input
          type="text"
          placeholder={mode === 'add' ? 'Enter the title' : 'Edit title'}
          className="form-input"
          value={task?.title || ''}
          onChange={(e) => setTask({ ...task, title: e.target.value })}
        />
      </div>

      {/* Description */}
      <div className="input-group">
        <textarea
          placeholder={mode === 'add' ? 'Enter the description' : 'Edit description'}
          className="form-textarea"
          value={task?.description || ''}
          onChange={(e) => setTask({ ...task, description: e.target.value })}
        />
      </div>

      {/* Status (only for edit mode) */}
      {mode === 'edit' && (
        <div className="input-group">
          <select
            value={task?.status || '1'}
            onChange={(e) => setTask({ ...task, status: e.target.value })}
            className="form-input"
          >
            <option value="1">⚪ Pending</option>
            <option value="2">🟡 In Progress</option>
            <option value="3">🟢 Completed</option>
          </select>

        </div>
      )}

      <div className="form-actions">
        <div><button className="cancel-btn" onClick={onCancel}>Cancel</button></div>
        <div><button
          className={mode === 'add' ? 'add-btn' : 'update-btn'}
          onClick={onSubmit}
        >
          {mode === 'add' ? 'Add' : 'Update'}
        </button></div>
      </div>
    </div>
  );
};

export default TaskForm;
