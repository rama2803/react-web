import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  fetchTodos,
  addTodo,
  editTodo,
  removeTodo,
  openAddModal,
  openEditModal,
  closeModal,
} from './todoSlice';
import './TodoPage.css';

function TodoPage() {
  const { todos, loading, error, isModalOpen, modalMode, activeTodo } = useSelector((state) => state.todos);
  const dispatch = useDispatch();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    dispatch(fetchTodos());
  }, [dispatch]);

  useEffect(() => {
    if (modalMode === 'edit' && activeTodo) {
      setTitle(activeTodo.title || '');
      setDescription(activeTodo.description || '');
    } else {
      setTitle('');
      setDescription('');
    }
  }, [modalMode, activeTodo]);

  const openCreateModal = () => {
    dispatch(openAddModal());
  };

  const openEdit = (todo) => {
    dispatch(openEditModal(todo));
  };

  const close = () => {
    dispatch(closeModal());
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    if (modalMode === 'add') {
      await dispatch(addTodo({ title: title.trim(), description: description.trim() }));
    } else if (modalMode === 'edit' && activeTodo) {
      await dispatch(editTodo({ id: activeTodo._id, data: { title: title.trim(), description: description.trim() } }));
    }

    close();
  };

  return (
    <div className="todo-page">
      <div className="toolbar">
        <h1>Todo Table</h1>
        <button className="primary-btn" onClick={openCreateModal}>Add Todo</button>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}

      <table className="todo-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Description</th>
            <th>Completed</th>
            <th>Created</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {todos.length === 0 && (
            <tr>
              <td colSpan="5">No todos available.</td>
            </tr>
          )}
          {todos.map((todo) => (
            <tr key={todo._id || todo.id} className={todo.completed ? 'completed-row' : ''}>
              <td>{todo.title}</td>
              <td>{todo.description || '-'}</td>
              <td>{todo.completed ? 'Yes' : 'No'}</td>
              <td>{new Date(todo.createdAt).toLocaleString()}</td>
              <td>
                <button onClick={() => openEdit(todo)}>Edit</button>
                <button className="danger-btn" onClick={() => dispatch(removeTodo(todo._id))}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>{modalMode === 'add' ? 'Add Todo' : 'Edit Todo'}</h2>
            <form onSubmit={onSubmit}>
              <label>Title</label>
              <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required />

              <label>Description</label>
              <textarea value={description} onChange={(e) => setDescription(e.target.value)} />

              <div className="modal-actions">
                <button type="button" onClick={close}>Cancel</button>
                <button type="submit">{modalMode === 'add' ? 'Create' : 'Update'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default TodoPage;
