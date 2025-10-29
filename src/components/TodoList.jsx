import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { deleteTodo, toggleComplete, editTodo } from '../features/todoslice.js';

const TodoList = () => {
  const todos = useSelector((state) => state.todos);
  const dispatch = useDispatch();
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState('');

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'important':
        return 'red';
      case 'today':
        return 'blue';
      default:
        return 'black';
    }
  };

  const handleEdit = (id, text) => {
    setEditId(id);
    setEditText(text);
  };

  const handleSave = (id) => {
    dispatch(editTodo({ id, text: editText }));
    setEditId(null);
  };

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <li
          key={todo.id}
          style={{
            color: getPriorityColor(todo.priority),
            textDecoration: todo.completed ? 'line-through' : 'none',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
          className="todo-item"
        >
          {editId === todo.id ? (
            <>
              <input
                type="text"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
              />
              <button onClick={() => handleSave(todo.id)}>Save</button>
            </>
          ) : (
            <>
              <span>{todo.text}</span>
              <div className="todo-actions">
                <button onClick={() => dispatch(toggleComplete(todo.id))}>
                  {todo.completed ? 'Undo' : 'Complete'}
                </button>
                <button onClick={() => dispatch(deleteTodo(todo.id))}>Delete</button>
                <button
                  className="edit-btn"
                  onClick={() => handleEdit(todo.id, todo.text)}
                >
                  Edit
                </button>
              </div>
            </>
          )}
        </li>
      ))}
    </ul>
  );
};

export default TodoList;
