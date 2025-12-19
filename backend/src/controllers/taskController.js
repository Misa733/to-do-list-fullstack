const pool = require('../database/connection');

const getAllTasks = async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM tasks ORDER BY created_at DESC'
    );
    res.json(result.rows);
  } catch (error) {
     console.error('Erro ao buscar tarefa:', error.message);
    res.status(500).json({ error: error.message });
    
  }
};

const createTask = async (req, res) => {
  const { title, description } = req.body;

  // validação básica
  if (!title) {
    return res.status(400).json({ error: 'O título é obrigatório' });
  }

  try {
    const result = await pool.query(
      `INSERT INTO tasks (title, description)
       VALUES ($1, $2)
       RETURNING *`,
      [title, description]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Erro ao criar tarefa:', error.message);
    res.status(500).json({ error: error.message });
  }
};

// const updateTask = async (req, res) => {
//   const { id } = req.params;
//   const { title, description, completed } = req.body;

//   try {
//     const result = await pool.query(
//       `UPDATE tasks
//        SET
//          title = COALESCE($1, title),
//          description = COALESCE($2, description),
//          completed = COALESCE($3, completed)
//        WHERE id = $4
//        RETURNING *`,
//       [title, description, completed, id]
//     );

//     if (result.rows.length === 0) {
//       return res.status(404).json({ error: 'Tarefa não encontrada' });
//     }

//     res.json(result.rows[0]);
//   } catch (error) {
//     res.status(500).json({ error: 'Erro ao atualizar tarefa' });
//   }
// };

const updateTask = async (req, res) => {
  const { id } = req.params;
  const { title } = req.body;

  // validação
  if (!title) {
    return res.status(400).json({ error: 'Título é obrigatório' });
  }

  try {
    const result = await pool.query(
      `
      UPDATE tasks
      SET title = $1
      WHERE id = $2
      RETURNING *
      `,
      [title, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Tarefa não encontrada' });
    }

    return res.status(200).json(result.rows[0]);
  } catch (error) {
    console.error('❌ Erro ao atualizar tarefa:', error.message);
    return res.status(500).json({ error: 'Erro ao atualizar tarefa' });
  }
};

const deleteTask = async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query(
      'DELETE FROM tasks WHERE id = $1 RETURNING *',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Tarefa não encontrada' });
    }

    res.json({ message: 'Tarefa removida com sucesso' });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao remover tarefa' });
  }
};


module.exports = {
  getAllTasks,
  createTask,
  updateTask,
  deleteTask,
};
