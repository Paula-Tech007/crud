import { auth, db } from './src/lib/firebase.ts';
import { signInAnonymously } from 'firebase/auth';
import { collection, addDoc, getDocs } from 'firebase/firestore';

async function quickFirebaseTest() {
  console.log('\n🔍 Verificação Rápida dos Serviços Firebase...\n');
  
  let authWorking = false;
  let firestoreWorking = false;
  
  // Teste 1: Authentication
  try {
    console.log('🔐 Testando Authentication...');
    const userCredential = await signInAnonymously(auth);
    console.log('✅ Authentication FUNCIONANDO - User ID:', userCredential.user.uid);
    authWorking = true;
  } catch (error) {
    console.log('❌ Authentication NÃO CONFIGURADO:', error.message);
    console.log('🔧 Solução: Habilite Email/Password no Firebase Console Authentication');
  }
  
  // Teste 2: Firestore (só se Authentication funcionar)
  if (authWorking) {
    try {
      console.log('\n📊 Testando Firestore...');
      
      // Tentar escrever
      const testDoc = {
        test: 'verificacao',
        timestamp: new Date()
      };
      
      const docRef = await addDoc(collection(db, 'test_connection'), testDoc);
      console.log('✅ Firestore ESCRITA funcionando - Doc ID:', docRef.id);
      
      // Tentar ler
      const querySnapshot = await getDocs(collection(db, 'test_connection'));
      console.log('✅ Firestore LEITURA funcionando - Docs encontrados:', querySnapshot.size);
      
      firestoreWorking = true;
      
    } catch (error) {
      console.log('❌ Firestore NÃO CONFIGURADO:', error.message);
      
      if (error.code === 'permission-denied') {
        console.log('🔧 Solução: Configure as regras do Firestore Database');
      } else if (error.message.includes('projectId')) {
        console.log('🔧 Solução: Crie o Firestore Database no Firebase Console');
      }
    }
  }
  
  // Resultado final
  console.log('\n📋 RESULTADO DA VERIFICAÇÃO:');
  console.log('🔐 Authentication:', authWorking ? '✅ Configurado' : '❌ Precisa configurar');
  console.log('📊 Firestore:', firestoreWorking ? '✅ Configurado' : '❌ Precisa configurar');
  
  if (authWorking && firestoreWorking) {
    console.log('\n🎉 TUDO CONFIGURADO! A aplicação deve funcionar completamente.');
  } else {
    console.log('\n⚠️ CONFIGURAÇÃO INCOMPLETA - Veja as soluções acima.');
  }
  
  return { authWorking, firestoreWorking };
}

// Executar teste
quickFirebaseTest()
  .then(result => {
    process.exit(result.authWorking && result.firestoreWorking ? 0 : 1);
  })
  .catch(error => {
    console.error('\n💥 Erro no teste:', error);
    process.exit(1);
  });
