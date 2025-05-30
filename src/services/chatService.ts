import {
  collection,
  addDoc,
  query,
  orderBy,
  onSnapshot,
  serverTimestamp,
  Timestamp
} from 'firebase/firestore';
import type { Unsubscribe } from 'firebase/firestore';
import { db } from '../lib/firebase';
import type { Message } from '../types';

const COLLECTION_NAME = 'globalChat';

// Send a new message to the global chat
export const sendMessage = async (message: Omit<Message, 'id' | 'timestamp'>): Promise<void> => {
  try {
    console.log('💬 Enviando mensagem para o chat global:', message);
    
    const messageData = {
      ...message,
      timestamp: serverTimestamp()
    };

    const docRef = await addDoc(collection(db, COLLECTION_NAME), messageData);
    console.log('✅ Mensagem enviada com sucesso. ID:', docRef.id);
  } catch (error) {
    console.error('❌ Erro ao enviar mensagem:', error);
    throw new Error('Erro ao enviar mensagem. Tente novamente.');
  }
};

// Subscribe to real-time chat messages
export const subscribeToGlobalChat = (
  onMessagesUpdate: (messages: Message[]) => void,
  onError?: (error: Error) => void
): Unsubscribe => {
  try {
    console.log('🔥 Configurando streaming do chat global...');
    
    const q = query(
      collection(db, COLLECTION_NAME),
      orderBy('timestamp', 'asc')
    );

    const unsubscribe = onSnapshot(
      q,
      (querySnapshot) => {
        console.log('📨 Recebidas atualizações do chat:', querySnapshot.size, 'mensagens');
        
        const messages: Message[] = [];
        querySnapshot.forEach((doc) => {
          const data = doc.data();
          messages.push({
            id: doc.id,
            text: data.text,
            userId: data.userId,
            userName: data.userName,
            timestamp: data.timestamp as Timestamp
          });
        });

        console.log('💬 Mensagens processadas para exibição:', messages.length);
        onMessagesUpdate(messages);
      },
      (error) => {
        console.error('❌ Erro no streaming do chat:', error);
        if (onError) {
          onError(new Error('Erro ao conectar com o chat. Verifique sua conexão.'));
        }
      }
    );

    console.log('🔥 Streaming do chat global configurado com sucesso!');
    return unsubscribe;
  } catch (error) {
    console.error('❌ Erro ao configurar streaming do chat:', error);
    throw new Error('Erro ao conectar com o chat.');
  }
};