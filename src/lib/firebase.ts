import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Configuração do Firebase com suas credenciais reais
const firebaseConfig = {
  apiKey: "AIzaSyC_x9uqepRsmqNrRtuqZGNaBhT9Hr0QLgY",
  authDomain: "crud-367c0.firebaseapp.com",
  projectId: "crud-367c0",
  storageBucket: "crud-367c0.firebasestorage.app",
  messagingSenderId: "177282689129",
  appId: "1:177282689129:web:51874ab1fa269c57c51af8"
};

// Log para debug
console.log('🔥 Configuração Firebase carregada:', {
  projectId: firebaseConfig.projectId,
  authDomain: firebaseConfig.authDomain
});

// Inicializar Firebase
const app = initializeApp(firebaseConfig);
console.log('✅ Firebase inicializado com sucesso');

// Exportar serviços
export const auth = getAuth(app);
export const db = getFirestore(app);

console.log('🔐 Auth service:', auth);
console.log('🗄️ Firestore service:', db);

export default app;
