import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import TaskForm from '../components/TaskForm';

const EditTaskPage = ({ tasks, onUpdate }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const taskToEdit = tasks.find(t => t.id.toString() === id);
  const [task, setTask] = useState(taskToEdit || { title: '', description: '' });

  useEffect(() => {
    setTask(taskToEdit || { title: '', description: '' });
  }, [taskToEdit]);

  return (
    <TaskForm
      mode="edit"
      task={task}
      setTask={setTask}
      onSubmit={() => { onUpdate(task); navigate('/'); }}
      onCancel={() => navigate('/')}
    />
  );
};

export default EditTaskPage;
