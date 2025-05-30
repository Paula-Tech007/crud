// Utilitário para testar conexão com Firestore
import { auth, db } from '../lib/firebase';
import { collection, addDoc, getDocs, query, where } from 'firebase/firestore';

export const testFirestoreConnection = async () => {
  try {
    console.log('🔍 Testando conexão com Firestore...');
    
    // Verificar se o usuário está autenticado
    const user = auth.currentUser;
    if (!user) {
      console.error('❌ Usuário não autenticado');
      return false;
    }
    
    console.log('✅ Usuário autenticado:', user.uid);
    
    // Tentar criar uma tarefa de teste
    console.log('📝 Tentando criar tarefa de teste...');
    const testTask = {
      title: 'Teste de Conexão',
      description: 'Esta é uma tarefa de teste para verificar as permissões do Firestore',
      completed: false,
      userId: user.uid,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    const docRef = await addDoc(collection(db, 'tasks'), testTask);
    console.log('✅ Tarefa de teste criada com ID:', docRef.id);
    
    // Tentar ler as tarefas
    console.log('📖 Tentando ler tarefas...');
    const q = query(
      collection(db, 'tasks'),
      where('userId', '==', user.uid)
    );
    
    const querySnapshot = await getDocs(q);
    console.log('✅ Tarefas encontradas:', querySnapshot.size);
    
    querySnapshot.forEach((doc) => {
      console.log('📄 Tarefa:', doc.id, doc.data());
    });
    
    return true;
    
  } catch (error: any) {
    console.error('❌ Erro no teste de Firestore:', error);
    
    if (error.code === 'permission-denied') {
      console.error('🚫 ERRO DE PERMISSÃO: As regras do Firestore estão bloqueando o acesso');
      console.error('📝 Solução: Configure as regras no Firebase Console');
    } else if (error.code === 'unavailable') {
      console.error('📡 ERRO DE CONEXÃO: Firestore indisponível');
    }
    
    return false;
  }
};

// Função para testar apenas leitura
export const testFirestoreRead = async (userId: string) => {
  try {
    console.log('📖 Testando apenas leitura do Firestore...');
    
    const q = query(
      collection(db, 'tasks'),
      where('userId', '==', userId)
    );
    
    const querySnapshot = await getDocs(q);
    console.log('✅ Leitura bem-sucedida. Documentos:', querySnapshot.size);
    
    return querySnapshot.size;
    
  } catch (error: any) {
    console.error('❌ Erro na leitura:', error);
    throw error;
  }
};
