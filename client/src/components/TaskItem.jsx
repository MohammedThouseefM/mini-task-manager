import React, { useState } from 'react';
import api from '../api';

export default function TaskItem({ task, onChange }) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description || '');
  const [saving, setSaving] = useState(false);

  const toggleStatus = async () => {
    try {
      await api.patch(`/tasks/${task.id}/status`);
      onChange();
    } catch (err) {
      alert(err.response?.data?.error || err.message);
    }
  };

  const remove = async () => {
    if (!confirm('Delete this task?')) return;
    try {
      await api.delete(`/tasks/${task.id}`);
      onChange();
    } catch (err) {
      alert(err.response?.data?.error || err.message);
    }
  };

  const save = async () => {
    if (!title.trim()) return alert('Title required');
    setSaving(true);
    try {
      await api.put(`/tasks/${task.id}`, { title: title.trim(), description: description.trim() });
      setEditing(false);
      onChange();
    } catch (err) {
      alert(err.response?.data?.error || err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <li className={`task-item ${task.status === 'done' ? 'done' : ''}`}>
      {editing ? (
        <div className="edit">
          <input value={title} onChange={e=>setTitle(e.target.value)} />
          <input value={description} onChange={e=>setDescription(e.target.value)} />
          <div className="actions">
            <button onClick={save} disabled={saving}>{saving ? 'Saving...' : 'Save'}</button>
            <button onClick={()=>setEditing(false)}>Cancel</button>
          </div>
        </div>
      ) : (
        <div className="view">
          <div className="left">
            <input type="checkbox" checked={task.status === 'done'} onChange={toggleStatus} />
            <div className="meta">
              <strong>{task.title}</strong>
              {task.description ? <div className="desc">{task.description}</div> : null}
            </div>
          </div>
          <div className="actions">
            <button onClick={()=>setEditing(true)}>Edit</button>
            <button onClick={remove}>Delete</button>
          </div>
        </div>
      )}
    </li>
  );
}
