import { useEffect, useState } from 'react';
import api from '../services/api';

function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');

  useEffect(() => {
    loadTasks();
  }, []);

  async function loadTasks() {
    const response = await api.get('/tasks');
    setTasks(response.data);
  }

  async function handleAddTask(e) {
    e.preventDefault();
    if (!title) return;

    await api.post('/tasks', { title });
    setTitle('');
    loadTasks();
  }

  async function toggleTask(task) {
    await api.put(`/tasks/${task.id}`, {
      completed: !task.completed,
    });
    loadTasks();
  }

  async function deleteTask(id) {
    await api.delete(`/tasks/${id}`);
    loadTasks();
  }

  return (
    <div className="container">
      <h2>To-Do List</h2>

      <form onSubmit={handleAddTask}>
        <input
          placeholder="Digite uma nova tarefa"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button type="submit">Adicionar</button>
      </form>

      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <div className="task-info">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleTask(task)}
              />
              <span className={task.completed ? 'completed' : ''}>
                {task.title}
              </span>
            </div>

            <button
              type="button"
              className="delete-btn"
              onClick={() => deleteTask(task.id)}
            >
              ✕
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TaskList;
