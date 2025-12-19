import { useEffect, useState } from 'react';
import { getTasks, createTask, deleteTask, updateTask } from '../services/api'; // Importa a nova função
import '../styles.css';

const TaskList = () => {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');
  const [editingId, setEditingId] = useState(null); // Estado para saber qual ID está em edição
  const [editTitle, setEditTitle] = useState('');   // Estado para o novo título temporário

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    const data = await getTasks(); // Busca tarefas do backend
    setTasks(data);
  };

  const handleCreate = async () => {
    if (!newTask) return;
    await createTask(newTask); // Cria nova tarefa
    setNewTask('');
    loadTasks();
  };

  const handleDelete = async (id) => {
    await deleteTask(id); // Elimina tarefa
    loadTasks();
  };

const handleUpdate = async (id) => {
  try {
    await updateTask(id, { title: editTitle });
    setEditingId(null);
    loadTasks();
  } catch (error) {
    console.error("Erro ao atualizar:", error);
    alert("Não foi possível atualizar a tarefa.");
  }
};



  const startEditing = (task) => {
    setEditingId(task.id);
    setEditTitle(task.title);
  };

  return (
    <div className="container">
      <h1>Lista de Tarefas</h1>
      <div className="input-group">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Nova tarefa..."
        />
        <button onClick={handleCreate}>Adicionar</button>
      </div>

      <ul>
  {tasks.map((task) => (
    <li
      key={task.id}
      className={`task-item ${task.completed ? 'completed' : ''}`}
    >
      {editingId === task.id ? (
        <>
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            autoFocus
          />
          <button onClick={() => handleUpdate(task.id)} className="save-btn">
            Salvar
          </button>
          <button
            onClick={() => setEditingId(null)}
            className="cancel-btn"
          >
            Cancelar
          </button>
        </>
      ) : (
        <>
          <div className="task-left">
            <input
                type="checkbox"
                checked={task.completed}
                onChange={() =>
                  updateTask(task.id, { completed: !task.completed })
                    .then(loadTasks)
                    .catch(() => alert('Erro ao atualizar status'))
                }
            />

            <span>{task.title}</span>
          </div>

          <div className="actions">
            <button
              onClick={() => startEditing(task)}
              className="edit-btn"
            >
              Editar
            </button>
            <button
              onClick={() => handleDelete(task.id)}
              className="delete-btn"
            >
              Excluir
            </button>
          </div>
        </>
      )}
    </li>
  ))}
</ul>

    </div>
  );
};

export default TaskList;