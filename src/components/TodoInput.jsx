import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTodo } from '../features/todoslice.js';
import { v4 as uuidv4 } from 'uuid';

const TodoInput = () => {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState('not');
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (text.trim()) {
      dispatch(addTodo({
        id: uuidv4(),
        text,
        completed: false,
        priority,
      }));
      setText('');
      setPriority('not');
    }
  };

  return (
    <div className="todo-input">
      <input
        type="text"
        placeholder="Enter todo..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <select value={priority} onChange={(e) => setPriority(e.target.value)}>
        <option value="important">Important</option>
        <option value="today">Today</option>
        <option value="not">Not Necessary</option>
      </select>
      <button onClick={handleAdd}>Add</button>
    </div>
  );
};

export default TodoInput;
