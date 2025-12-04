import React from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';

export default function App(){
  return (
    <div className="container">
      <h1>Mini Task Manager</h1>
      <TaskForm />
      <TaskList />
    </div>
  );
}
