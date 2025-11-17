import React from 'react';
import { Routes, Route } from 'react-router-dom';
import useTasks from './hooks/useTasks';
import HomePage from './pages/HomePage';
import AddTaskPage from './pages/AddTaskPage';
import EditTaskPage from './pages/EditTaskPage';
import './App.css';

const App = () => {
  const {
    tasks,
    handleAddTask,
    handleUpdateTask,
    handleDelete,
    pendingTodos,
    inProgressTodos,
    completedTodos,
    counts
  } = useTasks();

  return (
    <div className="app">
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              pendingTodos={pendingTodos}
              inProgressTodos={inProgressTodos}
              completedTodos={completedTodos}
              counts={counts}
              onDelete={handleDelete}
            />
          }
        />
        <Route path="/add" element={<AddTaskPage onAdd={handleAddTask} />} />
        <Route path="/edit/:id" element={<EditTaskPage tasks={tasks} onUpdate={handleUpdateTask} />} />
      </Routes>
    </div>
  );
};

export default App;




// import React, { useState, useEffect, useMemo, useCallback } from 'react';
// import './App.css';
// import api, { addTodo } from './api';
// import Header from './components/Header';
// import Footer from './components/Footer';
// import TaskList from './components/TaskList';
// import TaskForm from './components/TaskForm';
// import { Routes, Route, useNavigate, useParams } from 'react-router-dom';

// const App = () => {
//   const [tasks, setTasks] = useState([]);
//   const [newTask, setNewTask] = useState({ title: '', description: '' });
//   const [editingTask, setEditingTask] = useState(null);
//   const [searchQuery, setSearchQuery] = useState('');
//   const [reloadTrigger, setReloadTrigger] = useState(false);
//   const [expanded, setExpanded] = useState({
//     "In Progress": true,
//     Pending: false,
//     Completed: false,
//   });

//   const navigate = useNavigate();

//   // Fetch tasks
//   useEffect(() => {
//     const fetchTasks = async () => {
//       try {
//         const res = await api.get('/todos');
//         setTasks(res.data);
//       } catch (err) {
//         console.error('Error fetching tasks:', err);
//       }
//     };
//     fetchTasks();
//   }, [reloadTrigger]);

//   const toggleExpand = useCallback((status) =>
//     setExpanded((prev) => ({ ...prev, [status]: !prev[status] })),[]);

//   const handleDelete = useCallback(async (id) => {
//     try {
//       await api.delete(`/todos/${id}`);
//       setTasks((prev) => prev.filter((t) => t.id !== id));
//       setReloadTrigger((prev) => !prev);
//     } catch (err) {
//       console.error('Error deleting task:', err);
//     }
//   },[]);

//   const handleAddTask = useCallback(async () => {
//     if (!newTask.title.trim()) return;
//     try {
//       const today = new Date().toISOString().split('T')[0];
//       const savedTask = await addTodo({ todo: { ...newTask, status: '1', date: today } });
//       setTasks([...tasks, savedTask]);
//       setNewTask({ title: '', description: '' });
//       setReloadTrigger((prev) => !prev);
//       navigate('/'); 
//     } catch (err) {
//       console.error('Error adding task:', err);
//     }
//   },[newTask, navigate, tasks]);

//   const handleUpdateTask = useCallback(async () => {
//     if (!editingTask) return;
//     try {
//       const res = await api.put(`/todos/${editingTask.id}`, { todo: editingTask });
//       const updated = res.data.todo || res.data;
//       setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
//       setEditingTask(null);
//       setReloadTrigger((prev) => !prev);
//       navigate('/'); 
//     } catch (err) {
//       console.error('Error updating task:', err);
//     }
//   },[editingTask, navigate]);

//   const {pendingTodos,inProgressTodos,completedTodos} = useMemo(()=>{
//     return{
//       pendingTodos: tasks.filter((t) => t.status === 1 || t.status === 0),
//       inProgressTodos: tasks.filter((t) => t.status === 2),
//       completedTodos: tasks.filter((t) => t.status === 3)};
//     },[tasks]);
  
//   const counts =useMemo(
//     ()=>({
//       pendingCount: pendingTodos.length,
//       inProgressCount: inProgressTodos.length,
//       completedCount: completedTodos.length,
//     }),
//     [pendingTodos,inProgressTodos,completedTodos]);
    
//   // Component for editing task using URL param
//   const EditTaskPage = () => {
//     const { id } = useParams();
//     const taskToEdit = tasks.find((t) => t.id.toString() === id);
//     const [task, setTask] = useState(taskToEdit || { title: '', description: '' });
//     // console.log(taskToEdit)
//     useEffect(() => {
//     setTask(taskToEdit || { title: '', description: '' });
//     }, [taskToEdit]);

//     return (
//       <TaskForm
//         mode="edit"
//         task={task}
//         setTask={setTask}
//         onSubmit={() => { setEditingTask(task); handleUpdateTask(); }}
//         onCancel={() => navigate('/')}
//       />
//     );
//   };

//   console.log('appp compontn')
//   return (
//     <div className="app">
//       <Routes>
//         <Route
//           path="/"
//           element={
//             <>
//               <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
//               <TaskList
//                 expanded={expanded}
//                 toggleExpand={toggleExpand}
//                 pendingTodos={pendingTodos}
//                 inProgressTodos={inProgressTodos}
//                 completedTodos={completedTodos}
//                 pendingCount={counts.pendingCount}
//                 inProgressCount={counts.inProgressCount}
//                 completedCount={counts.completedCount}
//                 onEdit={(task) => navigate(`/edit/${task.id}`)}
//                 onDelete={handleDelete}
//                 searchQuery={searchQuery}
//                 setSearchQuery={setSearchQuery}
//               />
//               <Footer onAdd={() => navigate('/add')} />
//             </>
//           }
//         />

//         <Route
//           path="/add"
//           element={
//             <TaskForm
//               mode="add"
//               task={newTask}
//               setTask={setNewTask}
//               onSubmit={handleAddTask}
//               onCancel={() => navigate('/')}
//             />
//           }
//         />

//         <Route path="/edit/:id" element={<EditTaskPage />} />
//       </Routes>
//     </div>
//   );
// };

// export default App;



// // src/App.js
// import React, { useState, useEffect, useMemo, useCallback } from 'react';
// import './App.css';
// import api, { addTodo } from './api';
// import Header from './components/Header';
// import Footer from './components/Footer';
// import TaskList from './components/TaskList';
// import TaskForm from './components/TaskForm';
// import { Routes, Route, useNavigate, useParams } from 'react-router-dom';

// const App = () => {
//   // const [currentPage, setCurrentPage] = useState('main');
//   const [tasks, setTasks] = useState([]);
//   const [newTask, setNewTask] = useState({ title: '', description: '' });
//   const [editingTask, setEditingTask] = useState(null);
//   const [searchQuery, setSearchQuery] = useState('');
//   const [reloadTrigger, setReloadTrigger] = useState(false);
//   const [expanded, setExpanded] = useState({
//     "In Progress": true,
//     Pending: false,
//     Completed: false,
//   });
  
//   const navigate = useNavigate();

//   useEffect(() => {
//     const fetchTasks = async () => {
//       try {
//         const res = await api.get('/todos');
//         setTasks(res.data);
//       } catch (err) {
//         console.error('Error fetching tasks:', err);
//       }
//     };
//     fetchTasks();
//   }, [reloadTrigger]);

//   const toggleExpand =useCallback((status) =>
//     setExpanded((prev) => ({ ...prev, [status]: !prev[status] })),[]);

//   const handleDelete = useCallback(async (id) => {
//     try {
//       await api.delete(`/todos/${id}`);
//       setTasks((prev) => prev.filter((t) => t.id !== id));
//       setReloadTrigger((prev) => !prev);
//     } catch (err) {
//       console.error('Error deleting task:', err);
//     }
//   },[]);

//   const handleAddTask = useCallback(async () => {
//     if (!newTask.title.trim()) return;
//     try {
//       const today = new Date().toISOString().split('T')[0];
//       const savedTask = await addTodo({ todo: { ...newTask, status: '1', date: today } });
//       setTasks([...tasks, savedTask]);
//       setNewTask({ title: '', description: '' });
//       setReloadTrigger((prev) => !prev);
//       navigate('/');
//     } catch (err) {
//       console.error('Error adding task:', err);
//     }
//   },[newTask,navigate, tasks]);

//   const handleEditTask = useCallback((task) => {
//     setEditingTask(task);
//     setCurrentPage('edit');
//   },[]);

//   const handleUpdateTask = useCallback(async () => {
//     if (!editingTask) return;
//     try {
//       const res = await api.put(`/todos/${editingTask.id}`, { todo: editingTask });
//       const updated = res.data.todo || res.data;
//       setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
//       setEditingTask(null);
//       navigate('/');
//       setReloadTrigger((prev) => !prev);
//     } catch (err) {
//       console.error('Error updating task:', err);
//     }
//   },[editingTask]);

//   const handleCancel =useCallback(() => {
//     navigate('/');
//     setNewTask({ title: '', description: '' });
//     setEditingTask(null);
//   },[]);

//   const {pendingTodos,inProgressTodos,completedTodos} =useMemo(()=>{
//     return{
//       pendingTodos: tasks.filter((t) => t.status === 1 || t.status === 0),
//       inProgressTodos: tasks.filter((t) => t.status === 2),
//       completedTodos: tasks.filter((t) => t.status === 3)};
//     },[tasks])
  
//   const counts =useMemo(
//     ()=>({
//       pendingCount: pendingTodos.length,
//       inProgressCount: inProgressTodos.length,
//       completedCount: completedTodos.length,
//     }),
//     [pendingTodos,inProgressTodos,completedTodos]);
    
//   return (
//     <div className="app">
//       {currentPage === 'main' && (
//         <>
//           <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
//           <TaskList
//             expanded={expanded}
//             toggleExpand={toggleExpand}
//             pendingTodos={pendingTodos}
//             inProgressTodos={inProgressTodos}
//             completedTodos={completedTodos}
//             pendingCount={counts.pendingCount}
//             inProgressCount={counts.inProgressCount}
//             completedCount={counts.completedCount}
//             onEdit={handleEditTask}
//             onDelete={handleDelete}
//           />
//           <Footer onAdd={() => setCurrentPage('add')} />
//         </>
//       )}

//       {currentPage === 'add' && (
//         <TaskForm
//           mode="add"
//           task={newTask}
//           setTask={setNewTask}
//           onSubmit={handleAddTask}
//           onCancel={handleCancel}
//         />
//       )}

//       {currentPage === 'edit' && (
//         <TaskForm
//           mode="edit"
//           task={editingTask}
//           setTask={setEditingTask}
//           onSubmit={handleUpdateTask}
//           onCancel={handleCancel}
//         />
//       )}
//     </div>


    // <div className="app">
    //   <Routes>
    //     {/* Main Page */}
    //     <Route
    //       path="/"
    //       element={
    //         <>
    //           <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
    //           <TaskList
    //             expanded={expanded}
    //             toggleExpand={toggleExpand}
    //             pendingTodos={pendingTodos}
    //             inProgressTodos={inProgressTodos}
    //             completedTodos={completedTodos}
    //             pendingCount={counts.pendingCount}
    //             inProgressCount={counts.inProgressCount}
    //             completedCount={counts.completedCount}
    //             onEdit={(task) => navigate(`/edit/${task.id}`)}
    //             onDelete={handleDelete}
    //           />
    //           <Footer onAdd={() => navigate('/add')} />
    //         </>
    //       }
    //     />

    //     {/* Add Task */}
    //     <Route
    //       path="/add"
    //       element={
    //         <TaskForm
    //           mode="add"
    //           task={newTask}
    //           setTask={setNewTask}
    //           onSubmit={handleAddTask}
    //           onCancel={() => navigate('/')}
    //         />
    //       }
    //     />

    //     {/* Edit Task */}
    //     <Route path="/edit/:id" element={<EditTaskPage />} />
    //   </Routes>
    // </div>
  // );
// };

// export default App;


// // App.js
// import React, { useState, useEffect } from 'react';
// import './App.css';
// import api, { addTodo } from './api';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faEdit, faTrash } from '@fortawesome/free-solid-svg-icons';

// const App = () => {
//   // ====== STATE MANAGEMENT ======
//   const [currentPage, setCurrentPage] = useState('main'); // Controls which screen is shown
//   const [tasks, setTasks] = useState([]);                  // All tasks fetched from backend
//   const [newTask, setNewTask] = useState({ title: '', description: '' }); // For new task input
//   const [editingTask, setEditingTask] = useState(null);    // For editing an existing task
//   const [searchQuery, setSearchQuery] = useState('');      // For searching tasks
//   const [reloadTrigger, setReloadTrigger] = useState(false); // 🔁 re-fetch trigger


//   // ====== FETCH TASKS FROM BACKEND ======
//   useEffect(() => {
//     const fetchTasks = async () => {
//       try {
//         const response = await api.get('/todos'); // GET all tasks from Rails backend
//         setTasks(response.data);
//       } catch (error) {
//         console.error('Error fetching tasks:', error);
//       }
//     };

//     fetchTasks();
//   }, [reloadTrigger]);



//   // ====== COUNT TASKS BY STATUS ======
//   const pendingCount = tasks.filter(task => task.status === 1 || task.status === 0).length;
//   const inProgressCount = tasks.filter(task => task.status === 2).length;
//   const completedCount = tasks.filter(task => task.status === 3).length;

//   const pendingTodos = tasks.filter(task => task.status === 1 ||task.status === 0);
//   const inProgressTodos = tasks.filter(task => task.status === 2);
//   const completedTodos = tasks.filter(task => task.status === 3);

//   const [expanded, setExpanded] = useState({
//     "In Progress": true,
//     Pending: false,
//     Completed: false,
//   });

//   const toggleExpand = (status) => {
//     setExpanded(prev => ({
//       ...prev,
//       [status]: !prev[status],
//     }));
//   };

//   // ====== FILTER TASKS BY SEARCH QUERY ======
//   const filteredTasks = tasks.filter(task =>
//     task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
//     task.description.toLowerCase().includes(searchQuery.toLowerCase())
//   );

//   // ====== DELETE A TASK ======
//   const handleDelete = async (id) => {
//     try {
//       await api.delete(`/todos/${id}`); // Delete from backend
//       setTasks(prev => prev.filter(task => task.id !== id)); // Remove from frontend
//       setReloadTrigger(prev => !prev);
//     } catch (error) {
//       console.error('Error deleting task:', error);
//     }
//   };

//   // ====== ADD A NEW TASK ======
//   const handleAddTask = async () => {
//     if (newTask.title.trim() === '') return;

//     try {
//       const today = new Date().toISOString().split('T')[0];
//       const savedTask = await addTodo({ todo: { ...newTask, status: 'pending', date: today } });

//       setTasks([...tasks, savedTask]);
//       setNewTask({ title: '', description: '' });
//       setReloadTrigger(prev => !prev) //  toggle to refetch
//       setCurrentPage('main'); // Go back to main page
//     } catch (error) {
//       console.error('Error adding task:', error);
//     }
//   };

//   // ====== START EDITING A TASK ======
//   const handleEditTask = (task) => {
//     setEditingTask(task);
//     setCurrentPage('edit');
//   };

//   // ====== UPDATE AN EXISTING TASK ======
//   const handleUpdateTask = async () => {
//     if (!editingTask) return;

//     try {
//       const response = await api.put(`/todos/${editingTask.id}`, { todo: editingTask });

//       // Some APIs return the updated todo as response.data.todo
//       const updatedTask = response.data.todo || response.data;

//       // Update frontend task list with new data
//       setTasks(prevTasks =>
//         prevTasks.map(task => (task.id === updatedTask.id ? updatedTask : task))
//       );

//       // Reset editing state
//       setEditingTask(null);
//       setCurrentPage('main');
//       setReloadTrigger(prev => !prev); // 🔁 toggle to refetch
//     } catch (error) {
//       console.error('Error updating task:', error);
//     }
//   };

//   // ====== CANCEL (Back to Main Page) ======
//   const handleCancel = () => {
//     setCurrentPage('main');
//     setNewTask({ title: '', description: '' });
//     setEditingTask(null);
//   };

//   // ====== MAIN PAGE (TASK LIST) ======
//   const renderMainPage = () => (
//     <div className="app-container">
//       <header className="app-header">
//         <h1>TO-DO APP</h1>

//         {/* Search Bar */}
//         <div className="search-container">
//           <input
//             type="text"
//             placeholder="Search To-Do"
//             className="search-input"
//             value={searchQuery}
//             onChange={(e) => setSearchQuery(e.target.value)}
//           />
//         </div>
//       </header>

//       <main className="tasks-container">
//         {/* Status Badges */}
//         {/* ===== In Progress Section ===== */}
//   <div className="task-section">
//     <div className="in-status-badge" onClick={() => toggleExpand("In Progress")}>
//       In Progress ({inProgressCount}) <span className="expand-icon">{expanded["In Progress"] ? "▲" : "▼"}</span>
//     </div>

//     {expanded["In Progress"] && (
//       inProgressTodos.map(task => (
//         <div key={task.id} className="task-card" onClick={() => handleEditTask(task)}>
//           <h2>{task.title} </h2>
//           <p>{task.description}</p>

//           <div className="task-actions">
//             <button
//               className='edit-btn'
//               onClick={(e) => {
//                 e.stopPropagation();
//                 handleEditTask(task);
//               }}
//             >
//               <FontAwesomeIcon icon={faEdit} />
//             </button>

//             <button
//               className='delete-btn'
//               onClick={(e) => {
//                 e.stopPropagation();
//                 handleDelete(task.id);
//               }}
//             >
//               <FontAwesomeIcon icon={faTrash} />
//             </button>
//           </div>
//         </div>
//       ))
//     )}
//   </div>

//         {/* Status summary */}
//       <div className="task-section">
//             <div className="in-status-badge" onClick={() => toggleExpand("Pending")}>
//       Pending ({pendingCount}) <span className="expand-icon">{expanded["Pending"] ? "▲" : "▼"}</span>
//     </div>
//     {expanded["Pending"] && (
//       pendingTodos.map(task => (
//         <div key={task.id} className="task-card" onClick={() => handleEditTask(task)}>
//           <h2>{task.title}</h2>
//           <p>{task.description}</p>

//           <div className="task-actions">
//             <button
//               className='edit-btn'
//               onClick={(e) => {
//                 e.stopPropagation();
//                 handleEditTask(task);
//               }}
//             >
//               <FontAwesomeIcon icon={faEdit} />
//             </button>

//             <button
//               onClick={(e) => {
//                 e.stopPropagation();
//                 handleDelete(task.id);
//               }}
//             >
//               <FontAwesomeIcon icon={faTrash} />
//             </button>
//           </div>
//         </div>
//       ))
//     )}
//   </div>


//   <div className="task-section">
//     <div className="in-status-badge" onClick={() => toggleExpand("Completed")}>
//     Completed ({completedCount}) <span className="expand-icon">{expanded["Completed"] ? "▲" : "▼"}</span></div>
//     {expanded["Completed"] && (
//       completedTodos.map(task => (
//         <div key={task.id} className="task-card" onClick={() => handleEditTask(task)}>
//           <h2>{task.title}</h2>
//           <p>{task.description}</p>

//           <div className="task-actions">
//             <button
//               className='edit-btn'
//               onClick={(e) => {
//                 e.stopPropagation();
//                 handleEditTask(task);
//               }}
//             >
//               <FontAwesomeIcon icon={faEdit} />
//             </button>

//             <button
//               onClick={(e) => {
//                 e.stopPropagation();
//                 handleDelete(task.id);
//               }}
//             >
//               <FontAwesomeIcon icon={faTrash} />
//             </button>
//           </div>
//         </div>
//       ))
//     )}
//   </div>

//       </main>

//       <footer className="app-footer">
//         {/* Add Task Button */}
//         <button
//           className="add-task-btn"
//           onClick={() => setCurrentPage('add')}
//         >
//           +
//         </button>
//       </footer>
//     </div>
//   );

//   // ====== ADD TASK PAGE ======
//   const renderAddTaskPage = () => (
//     <div className="form-container">
//       <h2>
//         <button className='back-arrow' onClick={handleCancel}>&#8592;</button>
//         Add Task
//       </h2>

//       {/* Title Input */}
//       <div className="input-group">
//         <input
//           type="text"
//           placeholder="Enter the title"
//           className="form-input"
//           value={newTask.title}
//           onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
//         />
//       </div>

//       {/* Description Input */}
//       <div className="input-group">
//         <textarea
//           placeholder="Enter the description"
//           className="form-textarea"
//           value={newTask.description}
//           onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
//         />
//       </div>

//       <div className="form-actions">
//         <button className="cancel-btn" onClick={handleCancel}>Cancel</button>
//         <button className="add-btn" onClick={handleAddTask}>ADD</button>
//       </div>
//     </div>
//   );

//   // ====== EDIT TASK PAGE ======
//   const renderEditTaskPage = () => (
//     <div className="form-container">
//       <h2>
//         <button className='back-arrow' onClick={handleCancel}>&#8592;</button>
//         Edit Task
//       </h2>

//       {/* Title */}
//       <div className="input-group">
//         <input
//           type="text"
//           placeholder="Edit title"
//           className="form-input"
//           value={editingTask?.title || ''}
//           onChange={(e) => setEditingTask({ ...editingTask, title: e.target.value })}
//         />
//       </div>

//       {/* Description */}
//       <div className="input-group">
//         <textarea
//           placeholder="Edit description"
//           className="form-textarea"
//           value={editingTask?.description || ''}
//           onChange={(e) => setEditingTask({ ...editingTask, description: e.target.value })}
//         />
//       </div>

//       {/* Status */}
//       <div className="input-group">
//         <select
//           value={editingTask?.status || 'pending'}
//           onChange={(e) => setEditingTask({ ...editingTask, status: e.target.value })}
//           className="form-input"
//         >
//           <option value="1">Pending</option>
//           <option value="2">In Progress</option>
//           <option value="3">Completed</option>
//         </select>
//       </div>

//       <div className="form-actions">
//         <button className="cancel-btn" onClick={handleCancel}>Cancel</button>
//         <button className="update-btn" onClick={handleUpdateTask}>Update</button>
//       </div>
//     </div>
//   );

//   // ====== MAIN RENDER ======
//   return (
//     <div className="app">
//       {currentPage === 'main' && renderMainPage()}
//       {currentPage === 'add' && renderAddTaskPage()}
//       {currentPage === 'edit' && renderEditTaskPage()}
//     </div>
//   );
// };

// export default App;

