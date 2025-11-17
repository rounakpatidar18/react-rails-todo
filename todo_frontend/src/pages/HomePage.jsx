import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import TaskList from '../components/TaskList';

const HomePage = ({ pendingTodos, inProgressTodos, completedTodos, counts, onDelete }) => {
  const navigate = useNavigate();
  const [expanded, setExpanded] = useState({
    "In Progress": true,
    Pending: false,
    Completed: false,
  });
  const [searchQuery, setSearchQuery] = useState('');

  const toggleExpand = useCallback(
    (status) => setExpanded(prev => ({ ...prev, [status]: !prev[status] })),
    []
  );

  return (
    <>
      <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <TaskList
        expanded={expanded}
        toggleExpand={toggleExpand}
        pendingTodos={pendingTodos}
        inProgressTodos={inProgressTodos}
        completedTodos={completedTodos}
        pendingCount={counts.pending}
        inProgressCount={counts.inProgress}
        completedCount={counts.completed}
        onEdit={(task) => navigate(`/edit/${task.id}`)}
        onDelete={onDelete}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />
      <Footer onAdd={() => navigate('/add')} />
    </>
  );
};

export default HomePage;
