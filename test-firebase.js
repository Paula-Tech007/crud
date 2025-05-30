import { auth, db } from './src/lib/firebase';
import { signInAnonymously } from 'firebase/auth';
import { collection, addDoc, getDocs } from 'firebase/firestore';

// Teste rápido de conectividade Firebase
async function testFirebaseConnection() {
  try {
    console.log('🔍 Testando conexão com Firebase...');
    
    // Teste de autenticação anônima
    console.log('🔐 Testando autenticação...');
    const userCredential = await signInAnonymously(auth);
    console.log('✅ Autenticação bem-sucedida:', userCredential.user.uid);
    
    // Teste de escrita no Firestore
    console.log('📝 Testando escrita no Firestore...');
    const testDoc = {
      message: 'Teste de conectividade',
      timestamp: new Date(),
      userId: userCredential.user.uid
    };
    
    const docRef = await addDoc(collection(db, 'test'), testDoc);
    console.log('✅ Documento criado:', docRef.id);
    
    // Teste de leitura do Firestore
    console.log('📖 Testando leitura do Firestore...');
    const querySnapshot = await getDocs(collection(db, 'test'));
    console.log('✅ Documentos encontrados:', querySnapshot.size);
    
    console.log('🎉 Todos os testes passaram! Firebase está funcionando.');
    return true;
    
  } catch (error) {
    console.error('❌ Erro nos testes:', error);
    
    if (error.code === 'permission-denied') {
      console.error('🚫 PROBLEMA: Regras do Firestore não configuradas');
      console.error('📋 SOLUÇÃO: Configure as regras no Firebase Console');
    }
    
    return false;
  }
}

// Executar teste se este arquivo for executado diretamente
if (typeof window !== 'undefined') {
  // Executar no navegador
  testFirebaseConnection();
} else {
  // Executar no Node.js
  import('firebase/app').then(() => {
    testFirebaseConnection();
  });
}
