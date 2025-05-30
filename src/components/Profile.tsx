import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

const Profile: React.FC = () => {
  const { currentUser, updateUserEmail } = useAuth();
  const [newEmail, setNewEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleEmailUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!currentUser) {
      setError('Você precisa estar logado');
      return;
    }

    if (!newEmail || !password) {
      setError('Preencha todos os campos');
      return;
    }

    if (newEmail === currentUser.email) {
      setError('O novo email deve ser diferente do atual');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      await updateUserEmail(newEmail, password);
      setSuccess(`Email atualizado com sucesso para: ${newEmail}`);
      setNewEmail('');
      setPassword('');
    } catch (error: any) {
      setError(error.message || 'Erro ao atualizar email');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="profile-container">
      <div className="profile-header">
        <h2>Perfil do Usuário</h2>
        {currentUser && (
          <div className="current-user-info">
            <p>Email atual: <strong>{currentUser.email}</strong></p>
          </div>
        )}
      </div>

      <div className="profile-card">
        <h3>Atualizar Email</h3>
        {error && <div className="error-message">{error}</div>}
        {success && (
          <div className="success-message" style={{
            background: '#e8f5e9',
            color: '#2e7d32',
            padding: '10px',
            borderRadius: '8px',
            marginBottom: '16px'
          }}>
            {success}
          </div>
        )}
        
        <form onSubmit={handleEmailUpdate}>
          <div className="form-group">
            <label htmlFor="new-email">Novo Email:</label>
            <input
              id="new-email"
              type="email"
              value={newEmail}
              onChange={(e) => setNewEmail(e.target.value)}
              placeholder="paulasabino500@gmail.com"
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Senha atual (para confirmar):</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Confirme sua senha"
              required
            />
          </div>
          
          <div className="form-actions">
            <button 
              type="submit" 
              className="btn-primary"
              disabled={loading}
            >
              {loading ? 'Atualizando...' : 'Atualizar Email'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Profile;
