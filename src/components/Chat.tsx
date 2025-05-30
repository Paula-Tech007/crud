import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { sendMessage, subscribeToGlobalChat } from '../services/chatService';
import type { Message } from '../types';

const Chat: React.FC = () => {
  const { currentUser } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [isConnected, setIsConnected] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new messages arrive
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Set up real-time chat subscription
  useEffect(() => {
    if (!currentUser) return;

    console.log('🔥 Configurando chat em tempo real...');
    setLoading(true);
    setError('');

    const unsubscribe = subscribeToGlobalChat(
      (updatedMessages) => {
        console.log('💬 Recebidas mensagens do chat:', updatedMessages.length);
        setMessages(updatedMessages);
        setLoading(false);
        setIsConnected(true);
      },
      (error) => {
        console.error('❌ Erro no chat:', error);
        setError(error.message);
        setLoading(false);
        setIsConnected(false);
      }
    );

    // Cleanup subscription on unmount
    return () => {
      console.log('🧹 Limpando subscription do chat...');
      unsubscribe();
      setIsConnected(false);
    };
  }, [currentUser]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newMessage.trim() || !currentUser || sending) return;

    setSending(true);
    setError('');

    try {
      await sendMessage({
        text: newMessage.trim(),
        userId: currentUser.uid,
        userName: currentUser.email || 'Usuário Anônimo'
      });
      
      setNewMessage('');
    } catch (error: any) {
      console.error('❌ Erro ao enviar mensagem:', error);
      setError(error.message || 'Erro ao enviar mensagem');
    } finally {
      setSending(false);
    }
  };

  const formatTimestamp = (timestamp: any) => {
    if (!timestamp) return '';
    
    try {
      const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
      return date.toLocaleString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (error) {
      return '';
    }
  };

  const isMyMessage = (message: Message) => {
    return currentUser && message.userId === currentUser.uid;
  };

  if (loading) {
    return (
      <div className="chat-container">
        <div className="chat-header">
          <h2>💬 Chat Global</h2>
          <div className="chat-status loading">
            🔥 Conectando chat em tempo real...
          </div>
        </div>
        <div className="chat-loading">
          <div className="loading-spinner"></div>
          <p>Carregando mensagens...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="chat-container">
      <div className="chat-header">
        <h2>💬 Chat Global</h2>
        <div className={`chat-status ${isConnected ? 'connected' : 'disconnected'}`}>
          {isConnected ? (
            <span>🟢 Streaming Ativo - {messages.length} mensagens</span>
          ) : (
            <span>🔴 Desconectado</span>
          )}
        </div>
      </div>

      {error && (
        <div className="error-message">
          <p>❌ {error}</p>
        </div>
      )}

      <div className="chat-messages">
        {messages.length === 0 ? (
          <div className="no-messages">
            <p>💬 Nenhuma mensagem ainda. Seja o primeiro a conversar!</p>
          </div>
        ) : (
          messages.map((message) => (
            <div 
              key={message.id} 
              className={`message ${isMyMessage(message) ? 'my-message' : 'other-message'}`}
            >
              <div className="message-header">
                <span className="message-user">
                  {isMyMessage(message) ? 'Você' : message.userName}
                </span>
                <span className="message-time">
                  {formatTimestamp(message.timestamp)}
                </span>
              </div>
              <div className="message-text">
                {message.text}
              </div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSendMessage} className="chat-form">
        <div className="chat-input-container">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Digite sua mensagem..."
            className="chat-input"
            disabled={sending || !isConnected}
            maxLength={500}
          />
          <button 
            type="submit" 
            className="chat-send-button"
            disabled={!newMessage.trim() || sending || !isConnected}
          >
            {sending ? '📤' : '🚀'}
          </button>
        </div>
        <div className="chat-input-info">
          <small>
            {newMessage.length}/500 caracteres
            {!isConnected && ' - Aguardando conexão...'}
          </small>
        </div>
      </form>
    </div>
  );
};

export default Chat;
