import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchDeletedTodos, restoreTodo } from '../redux/deletedTodoSlice';

const DeletedTodoList = () => {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector(state => state.deletedTodos);

  useEffect(() => {
    dispatch(fetchDeletedTodos());
  }, [dispatch]);

  const handleRestore = (id) => {
    dispatch(restoreTodo(id));
  };

  if (loading) return <p>Loading deleted todos...</p>;
  if (error) return <p>Error: {error}</p>;
  if (items.length === 0) return <p>No recently deleted todos.</p>;

  return (
    <div>
      <h2>🗑️ Recently Deleted</h2>
      <ul>
        {items.map(todo => (
          <li key={todo.id} className="flex justify-between items-center">
            <span className="line-through text-gray-500">{todo.title}</span>
            <button
              onClick={() => handleRestore(todo.id)}
              className="bg-green-500 text-white px-2 py-1 rounded ml-2"
            >
              Undo
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default DeletedTodoList;
