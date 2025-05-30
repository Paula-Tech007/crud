import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { taskService } from '../services/taskService';
import type { Task } from '../types';
import TaskItem from './TaskItem.tsx';
import TaskForm from './TaskForm.tsx';
import Chat from './Chat.tsx';
import { testFirestoreConnection } from '../utils/firestoreTest';

const Dashboard: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [activeTab, setActiveTab] = useState<'tasks' | 'chat'>('tasks');
  const { currentUser, logout } = useAuth();

  // 🔥 STREAMING EM TEMPO REAL
  useEffect(() => {
    if (!currentUser) return;

    console.log('🔥 Configurando streaming de tarefas para:', currentUser.uid);
    setLoading(true);
    setError('');

    // Inscrever no stream de tarefas
    const unsubscribe = taskService.subscribeToUserTasks(
      currentUser.uid,
      (updatedTasks) => {
        console.log('📡 Recebida atualização em tempo real:', updatedTasks.length, 'tarefas');
        setTasks(updatedTasks);
        setLoading(false);
      }
    );

    // Limpar inscrição quando componente desmontar
    return () => {
      console.log('🔌 Desconectando stream de tarefas');
      unsubscribe();
    };
  }, [currentUser]);

  const handleTaskCreated = () => {
    setShowForm(false);
    // As tarefas serão atualizadas automaticamente via stream
  };

  const handleTaskUpdated = () => {
    // As tarefas serão atualizadas automaticamente via stream
  };

  const handleTaskDeleted = () => {
    // As tarefas serão atualizadas automaticamente via stream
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
    return <div className="loading">🔥 Conectando streaming em tempo real...</div>;
  }

  return (
    <div className="dashboard">      <header className="dashboard-header">
        <div className="header-content">
          <h1>🔥 CRUD Tempo Real</h1>
          <div className="header-actions">
            <span className="user-email">{currentUser?.email}</span>
            <button onClick={handleTestFirestore} className="btn-secondary" style={{marginRight: '10px'}}>
              🧪 Testar Firestore
            </button>
            <button onClick={handleLogout} className="btn-secondary">
              Sair
            </button>
          </div>
        </div>
        
        {/* Navigation Tabs */}
        <div className="tab-navigation">
          <button 
            className={`tab-button ${activeTab === 'tasks' ? 'active' : ''}`}
            onClick={() => setActiveTab('tasks')}
          >
            📝 Minhas Tarefas
          </button>
          <button 
            className={`tab-button ${activeTab === 'chat' ? 'active' : ''}`}
            onClick={() => setActiveTab('chat')}
          >
            💬 Chat Global
          </button>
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
        
        {/* Tab Content */}
        {activeTab === 'tasks' && (
          <>
            <div className="streaming-indicator" style={{
              background: '#e8f5e8',
              border: '1px solid #4caf50',
              borderRadius: '8px',
              padding: '10px',
              marginBottom: '20px',
              textAlign: 'center',
              color: '#2e7d32'
            }}>
              🔥 <strong>Streaming Ativo</strong> - Atualizações em tempo real habilitadas!
            </div>
            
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
                  <p style={{color: '#666', fontSize: '0.9em'}}>
                    🔥 Quando você criar uma tarefa, ela aparecerá aqui instantaneamente!
                  </p>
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
          </>
        )}

        {activeTab === 'chat' && (
          <div className="chat-tab-content">
            <Chat />
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
