import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { taskService } from '../services/taskService';
import type { Task } from '../types';
import TaskItem from './TaskItem.tsx';
import TaskForm from './TaskForm.tsx';
import { testFirestoreConnection } from '../utils/firestoreTest';

const Dashboard: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const { currentUser, logout } = useAuth();
  const loadTasks = async () => {
    if (!currentUser) return;

    try {
      console.log('🔄 Carregando tarefas para usuário:', currentUser.uid);
      setLoading(true);
      setError(''); // Limpar erro anterior
      
      const userTasks = await taskService.getUserTasks(currentUser.uid);
      setTasks(userTasks);
      console.log('✅ Tarefas carregadas no Dashboard:', userTasks.length);
    } catch (error: any) {
      console.error('❌ Erro detalhado no Dashboard:', error);
      
      if (error.code === 'permission-denied') {
        setError('❌ Sem permissão para acessar tarefas. Verifique as regras do Firestore.');
      } else if (error.code === 'unavailable') {
        setError('❌ Firestore indisponível. Verifique sua conexão.');
      } else {
        setError(`❌ Erro ao carregar tarefas: ${error.message}`);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, [currentUser]);

  const handleTaskCreated = () => {
    setShowForm(false);
    loadTasks();
  };

  const handleTaskUpdated = () => {
    loadTasks();
  };

  const handleTaskDeleted = () => {
    loadTasks();
  };
  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Erro ao fazer logout:', error);
    }
  };

  const handleTestFirestore = async () => {
    console.log('🧪 Iniciando teste do Firestore...');
    const success = await testFirestoreConnection();
    if (success) {
      alert('✅ Teste do Firestore bem-sucedido! Verifique o console para detalhes.');
    } else {
      alert('❌ Teste do Firestore falhou. Verifique o console e as regras do Firebase.');
    }
  };

  if (loading) {
    return <div className="loading">Carregando tarefas...</div>;
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>Minhas Tarefas</h1>          <div className="header-actions">
            <span className="user-email">{currentUser?.email}</span>
            <button onClick={handleTestFirestore} className="btn-secondary" style={{marginRight: '10px'}}>
              🧪 Testar Firestore
            </button>
            <button onClick={handleLogout} className="btn-secondary">
              Sair
            </button>
          </div>
        </div>
      </header>      <main className="dashboard-content">
        {error && (
          <div className="error-container">
            <div className="error-message">{error}</div>
            {error.includes('permissão') && (
              <div className="firestore-help">
                <h3>🔧 Como corrigir:</h3>
                <ol>
                  <li>Acesse o <a href="https://console.firebase.google.com/" target="_blank" rel="noopener noreferrer">Firebase Console</a></li>
                  <li>Selecione seu projeto <strong>crud-367c0</strong></li>
                  <li>Vá em <strong>Firestore Database &gt; Regras</strong></li>
                  <li>Substitua as regras por:
                    <pre><code>{`rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}`}</code></pre>
                  </li>
                  <li>Clique em <strong>Publicar</strong></li>
                </ol>
                <button onClick={handleTestFirestore} className="btn-primary">
                  🧪 Testar Novamente
                </button>
              </div>
            )}
          </div>
        )}
        
        <div className="task-actions">
          <button 
            onClick={() => setShowForm(!showForm)} 
            className="btn-primary"
          >
            {showForm ? 'Cancelar' : 'Nova Tarefa'}
          </button>
        </div>

        {showForm && (
          <TaskForm 
            onTaskCreated={handleTaskCreated}
            onCancel={() => setShowForm(false)}
          />
        )}

        <div className="tasks-container">
          {tasks.length === 0 ? (
            <div className="no-tasks">
              <p>Nenhuma tarefa encontrada. Crie sua primeira tarefa!</p>
            </div>
          ) : (
            <div className="tasks-list">
              {tasks.map(task => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onTaskUpdated={handleTaskUpdated}
                  onTaskDeleted={handleTaskDeleted}
                />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
