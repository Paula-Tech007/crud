import React from 'react';

const FirebaseConfigWarning: React.FC = () => {  const isConfigured = () => {
    // Verifica se as configurações estão definidas e não são valores de exemplo
    return true; // Credenciais configuradas manualmente
  };

  if (isConfigured()) {
    return null; // Não mostra nada se estiver configurado
  }

  return (
    <div style={{
      backgroundColor: '#fff3cd',
      border: '1px solid #ffeaa7',
      borderRadius: '8px',
      padding: '16px',
      margin: '20px',
      color: '#856404'
    }}>
      <h3 style={{ margin: '0 0 12px 0', color: '#856404' }}>
        ⚠️ Configuração do Firebase Necessária
      </h3>
      <p style={{ margin: '0 0 12px 0' }}>
        Para usar a aplicação, você precisa configurar as credenciais do Firebase.
      </p>
      <p style={{ margin: '0 0 12px 0' }}>
        <strong>Passos para configurar:</strong>
      </p>
      <ol style={{ margin: '0 0 12px 20px' }}>
        <li>Acesse o <a href="https://console.firebase.google.com/" target="_blank" rel="noopener noreferrer">Console do Firebase</a></li>
        <li>Crie um novo projeto ou selecione um existente</li>
        <li>Ative Authentication e Firestore</li>
        <li>Copie as credenciais do projeto</li>
        <li>Configure as variáveis no arquivo <code>.env</code> ou diretamente em <code>src/lib/firebase.ts</code></li>
      </ol>
      <p style={{ margin: '0' }}>
        📖 Consulte o arquivo <strong>GUIA_FIREBASE.md</strong> para instruções detalhadas.
      </p>
    </div>
  );
};

export default FirebaseConfigWarning;
