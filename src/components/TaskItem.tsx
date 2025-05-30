import React, { useState } from 'react';
import type { Task } from '../types';
import { taskService } from '../services/taskService';

interface TaskItemProps {
  task: Task;
  onTaskUpdated: () => void;
  onTaskDeleted: () => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ task, onTaskUpdated, onTaskDeleted }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleToggleComplete = async () => {
    try {
      setLoading(true);
      await taskService.toggleTaskCompletion(task.id, !task.completed);
      onTaskUpdated();
    } catch (error) {
      console.error('Erro ao atualizar tarefa:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      setError('O título é obrigatório');
      return;
    }

    try {
      setLoading(true);
      setError('');
      await taskService.updateTask(task.id, {
        title: title.trim(),
        description: description.trim()
      });
      setIsEditing(false);
      onTaskUpdated();
    } catch (error) {
      setError('Erro ao atualizar tarefa');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Tem certeza que deseja deletar esta tarefa?')) {
      return;
    }

    try {
      setLoading(true);
      await taskService.deleteTask(task.id);
      onTaskDeleted();
    } catch (error) {
      console.error('Erro ao deletar tarefa:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelEdit = () => {
    setTitle(task.title);
    setDescription(task.description);
    setIsEditing(false);
    setError('');
  };

  if (isEditing) {
    return (
      <div className="task-item editing">
        {error && <div className="error-message">{error}</div>}
        <form onSubmit={handleUpdate}>
          <div className="form-group">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              disabled={loading}
              placeholder="Título da tarefa"
            />
          </div>
          <div className="form-group">
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              disabled={loading}
              placeholder="Descrição da tarefa"
              rows={2}
            />
          </div>
          <div className="task-actions">
            <button type="submit" disabled={loading} className="btn-primary btn-sm">
              {loading ? 'Salvando...' : 'Salvar'}
            </button>
            <button type="button" onClick={handleCancelEdit} disabled={loading} className="btn-secondary btn-sm">
              Cancelar
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      <div className="task-content">
        <div className="task-checkbox">
          <input
            type="checkbox"
            checked={task.completed}
            onChange={handleToggleComplete}
            disabled={loading}
          />
        </div>
        <div className="task-details">
          <h4 className="task-title">{task.title}</h4>
          {task.description && (
            <p className="task-description">{task.description}</p>
          )}
          <div className="task-meta">
            <span className="task-status">
              {task.completed ? 'Concluída' : 'Pendente'}
            </span>
            <span className="task-date">
              Criada em: {task.createdAt.toLocaleDateString('pt-BR')}
            </span>
          </div>
        </div>
      </div>
      <div className="task-actions">
        <button
          onClick={() => setIsEditing(true)}
          disabled={loading}
          className="btn-secondary btn-sm"
        >
          Editar
        </button>
        <button
          onClick={handleDelete}
          disabled={loading}
          className="btn-danger btn-sm"
        >
          {loading ? 'Deletando...' : 'Deletar'}
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
