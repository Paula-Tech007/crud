import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { taskService } from '../services/taskService';

interface TaskFormProps {
  onTaskCreated: () => void;
  onCancel: () => void;
}

const TaskForm: React.FC<TaskFormProps> = ({ onTaskCreated, onCancel }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { currentUser } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!currentUser) return;

    if (!title.trim()) {
      setError('O título é obrigatório');
      return;
    }

    try {
      setLoading(true);
      setError('');
      await taskService.createTask(currentUser.uid, title.trim(), description.trim());
      setTitle('');
      setDescription('');
      onTaskCreated();
    } catch (error) {
      setError('Erro ao criar tarefa');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="task-form">
      <h3>Nova Tarefa</h3>
      {error && <div className="error-message">{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Título:</label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            disabled={loading}
            placeholder="Digite o título da tarefa"
          />
        </div>
        <div className="form-group">
          <label htmlFor="description">Descrição:</label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            disabled={loading}
            placeholder="Digite a descrição da tarefa (opcional)"
            rows={3}
          />
        </div>
        <div className="form-actions">
          <button type="submit" disabled={loading} className="btn-primary">
            {loading ? 'Criando...' : 'Criar Tarefa'}
          </button>
          <button type="button" onClick={onCancel} disabled={loading} className="btn-secondary">
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
};

export default TaskForm;
