import React from 'react';
import TodoInput from './components/TodoInput';
import TodoList from './components/TodoList';

const App = () => {
  return (
    <div className="app">
      <h1>📝 React Redux To-Do App</h1>
      <TodoInput />
      <TodoList />
    </div>
  );
};

export default App;
