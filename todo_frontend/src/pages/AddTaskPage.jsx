import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TaskForm from '../components/TaskForm';

const AddTaskPage = ({ onAdd }) => {
  const [task, setTask] = useState({ title: '', description: '' });
  const navigate = useNavigate();

  return (
    <TaskForm
      mode="add"
      task={task}
      setTask={setTask}
      onSubmit={() => { onAdd(task); navigate('/'); }}
      onCancel={() => navigate('/')}
    />
  );
};

export default AddTaskPage;

