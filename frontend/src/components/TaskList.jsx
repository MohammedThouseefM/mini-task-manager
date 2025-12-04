import React, { useEffect, useState } from 'react';
import api from '../api';
import TaskItem from './TaskItem';

export default function TaskList(){
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const res = await api.get('/tasks');
      setTasks(res.data);
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(()=> {
    load();
    const handler = () => load();
    window.addEventListener('tasks:changed', handler);
    return () => window.removeEventListener('tasks:changed', handler);
  }, []);

  if (loading) return <p>Loading tasks…</p>;
  if (!tasks.length) return <p>No tasks yet — add one above.</p>;

  return (
    <ul className="task-list">
      {tasks.map(task => (
        <TaskItem key={task.id} task={task} onChange={load} />
      ))}
    </ul>
  );
}
