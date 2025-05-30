import { useEffect, useState } from 'react';
import { auth, db } from '../lib/firebase';
import { createUserWithEmailAndPassword, signInAnonymously } from 'firebase/auth';
import { collection, addDoc, getDocs } from 'firebase/firestore';

interface FirebaseStatus {
  authEnabled: boolean;
  firestoreEnabled: boolean;
  authError?: string;
  firestoreError?: string;
  testing: boolean;
}

export default function FirebaseStatusChecker() {
  const [status, setStatus] = useState<FirebaseStatus>({
    authEnabled: false,
    firestoreEnabled: false,
    testing: true
  });

  useEffect(() => {
    testFirebaseServices();
  }, []);

  const testFirebaseServices = async () => {
    console.log('🔍 Verificando serviços do Firebase...');
    
    const newStatus: FirebaseStatus = {
      authEnabled: false,
      firestoreEnabled: false,
      testing: true
    };

    // Teste do Authentication
    try {
      console.log('🔐 Testando Authentication...');
      const userCredential = await signInAnonymously(auth);
      console.log('✅ Authentication funcionando:', userCredential.user.uid);
      newStatus.authEnabled = true;
      
      // Teste do Firestore (só testa se auth funcionar)
      try {
        console.log('📊 Testando Firestore...');
        const testDoc = {
          test: true,
          timestamp: new Date(),
          userId: userCredential.user.uid
        };
        
        const docRef = await addDoc(collection(db, 'test'), testDoc);
        console.log('✅ Firestore funcionando:', docRef.id);
        newStatus.firestoreEnabled = true;
        
        // Limpar documento de teste
        const querySnapshot = await getDocs(collection(db, 'test'));
        console.log('📋 Documentos de teste encontrados:', querySnapshot.size);
        
      } catch (firestoreError: any) {
        console.error('❌ Erro no Firestore:', firestoreError);
        newStatus.firestoreError = firestoreError.message;
      }
      
    } catch (authError: any) {
      console.error('❌ Erro no Authentication:', authError);
      newStatus.authError = authError.message;
    }

    newStatus.testing = false;
    setStatus(newStatus);
  };

  if (status.testing) {
    return (
      <div style={{
        background: '#e3f2fd',
        border: '1px solid #2196f3',
        borderRadius: '8px',
        padding: '20px',
        margin: '20px',
        textAlign: 'center'
      }}>
        <h3>🔍 Verificando Firebase...</h3>
        <p>Testando Authentication e Firestore...</p>
      </div>
    );
  }

  const allGood = status.authEnabled && status.firestoreEnabled;

  if (allGood) {
    return (
      <div style={{
        background: '#e8f5e8',
        border: '1px solid #4caf50',
        borderRadius: '8px',
        padding: '20px',
        margin: '20px',
        textAlign: 'center'
      }}>
        <h3>✅ Firebase Configurado Corretamente!</h3>
        <p>✅ Authentication habilitado</p>
        <p>✅ Firestore habilitado</p>
        <p><strong>Todas as funcionalidades devem funcionar!</strong></p>
      </div>
    );
  }

  return (
    <div style={{
      background: '#fff3e0',
      border: '1px solid #ff9800',
      borderRadius: '8px',
      padding: '20px',
      margin: '20px'
    }}>
      <h3>⚠️ Configuração Firebase Incompleta</h3>
      
      <div style={{ marginBottom: '15px' }}>
        <h4>Status dos Serviços:</h4>
        <p>
          🔐 Authentication: {status.authEnabled ? '✅ Funcionando' : '❌ Não configurado'}
          {status.authError && <><br /><small>Erro: {status.authError}</small></>}
        </p>
        <p>
          📊 Firestore: {status.firestoreEnabled ? '✅ Funcionando' : '❌ Não configurado'}
          {status.firestoreError && <><br /><small>Erro: {status.firestoreError}</small></>}
        </p>
      </div>

      <div style={{ background: '#f5f5f5', padding: '15px', borderRadius: '4px' }}>
        <h4>🔧 Como Corrigir:</h4>
        
        {!status.authEnabled && (
          <div style={{ marginBottom: '10px' }}>
            <strong>1. Habilitar Authentication:</strong>
            <ul style={{ margin: '5px 0', paddingLeft: '20px' }}>
              <li>Acesse <a href="https://console.firebase.google.com/project/crud-367c0/authentication" target="_blank" rel="noopener noreferrer">Firebase Authentication</a></li>
              <li>Vá em <strong>Sign-in method</strong></li>
              <li>Habilite <strong>Email/Password</strong></li>
            </ul>
          </div>
        )}

        {!status.firestoreEnabled && (
          <div>
            <strong>2. Configurar Firestore:</strong>
            <ul style={{ margin: '5px 0', paddingLeft: '20px' }}>
              <li>Acesse <a href="https://console.firebase.google.com/project/crud-367c0/firestore" target="_blank" rel="noopener noreferrer">Firestore Database</a></li>
              <li>Crie o database se não existir</li>
              <li>Configure as regras de segurança</li>
            </ul>
          </div>
        )}
      </div>

      <button 
        onClick={testFirebaseServices}
        style={{
          background: '#2196f3',
          color: 'white',
          border: 'none',
          padding: '10px 20px',
          borderRadius: '4px',
          cursor: 'pointer',
          marginTop: '15px'
        }}
      >
        🔄 Testar Novamente
      </button>
    </div>
  );
}
