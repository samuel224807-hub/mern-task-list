import React from 'react';
import './TodoItem.css';

const TodoItem = ({ todo, onToggleComplete, onDelete }) => {
  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-content">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggleComplete(todo._id)}
          className="todo-checkbox"
        />
        <span className="todo-title">{todo.title}</span>
      </div>
      <button 
        onClick={() => onDelete(todo._id)}
        className="delete-button"
      >
        Delete
      </button>
    </div>
  );
};

export default TodoItem;