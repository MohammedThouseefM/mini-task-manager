import express from 'express';
import { pool } from '../db.js';

const router = express.Router();

/** GET /api/tasks - list all tasks */
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM tasks ORDER BY created_at DESC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/** POST /api/tasks - add a task */
router.post('/', async (req, res) => {
  try {
    const { title, description } = req.body;
    if (!title) return res.status(400).json({ error: 'Title is required' });
    const [result] = await pool.execute(
      'INSERT INTO tasks (title, description) VALUES (?, ?)',
      [title, description || null]
    );
    const [rows] = await pool.execute('SELECT * FROM tasks WHERE id = ?', [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/** PUT /api/tasks/:id - update (title/description) */
router.put('/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const { title, description } = req.body;
    await pool.execute(
      'UPDATE tasks SET title = COALESCE(?, title), description = COALESCE(?, description) WHERE id = ?',
      [title, description, id]
    );
    const [rows] = await pool.execute('SELECT * FROM tasks WHERE id = ?', [id]);
    res.json(rows[0] || null);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/** PATCH /api/tasks/:id/status - toggle status (pending/done) */
router.patch('/:id/status', async (req, res) => {
  try {
    const id = req.params.id;
    // accept optional status in body; if not provided toggle
    const { status } = req.body;
    if (status && !['pending','done'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    if (status) {
      await pool.execute('UPDATE tasks SET status = ? WHERE id = ?', [status, id]);
    } else {
      // toggle
      await pool.execute(
        `UPDATE tasks 
         SET status = CASE WHEN status = 'pending' THEN 'done' ELSE 'pending' END
         WHERE id = ?`,
        [id]
      );
    }

    const [rows] = await pool.execute('SELECT * FROM tasks WHERE id = ?', [id]);
    res.json(rows[0] || null);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/** DELETE /api/tasks/:id - delete task */
router.delete('/:id', async (req, res) => {
  try {
    const id = req.params.id;
    await pool.execute('DELETE FROM tasks WHERE id = ?', [id]);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
