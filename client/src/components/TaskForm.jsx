import React, { useState } from 'react';
import api from '../api';

export default function TaskForm(){
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return alert('Title required');
    setLoading(true);
    try {
      await api.post('/tasks', { title: title.trim(), description: description.trim() });
      // trigger event for other components
      window.dispatchEvent(new Event('tasks:changed'));
      setTitle('');
      setDescription('');
    } catch (err) {
      alert(err.response?.data?.error || err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="task-form" onSubmit={submit}>
      <input
        type="text"
        placeholder="Task title"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <input
        type="text"
        placeholder="Short description (optional)"
        value={description}
        onChange={e => setDescription(e.target.value)}
      />
      <button type="submit" disabled={loading}>{loading ? 'Adding...' : 'Add Task'}</button>
    </form>
  );
}
