#!/usr/bin/env node

import readline from 'readline';
import fs from 'fs';
import path from 'path';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log('🔥 Configurador Automático do Firebase\n');
console.log('Este script irá te ajudar a configurar o Firebase rapidamente.\n');

function askQuestion(question) {
  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      resolve(answer.trim());
    });
  });
}

async function main() {
  try {
    console.log('📝 Por favor, forneça as credenciais do seu projeto Firebase:\n');

    const apiKey = await askQuestion('🔑 Firebase API Key: ');
    const authDomain = await askQuestion('🌐 Auth Domain (ex: projeto.firebaseapp.com): ');
    const projectId = await askQuestion('📋 Project ID: ');
    const storageBucket = await askQuestion('🗂️  Storage Bucket (ex: projeto.appspot.com): ');
    const messagingSenderId = await askQuestion('📨 Messaging Sender ID: ');
    const appId = await askQuestion('📱 App ID: ');

    // Criar arquivo .env
    const envContent = `# Configuração do Firebase
VITE_FIREBASE_API_KEY=${apiKey}
VITE_FIREBASE_AUTH_DOMAIN=${authDomain}
VITE_FIREBASE_PROJECT_ID=${projectId}
VITE_FIREBASE_STORAGE_BUCKET=${storageBucket}
VITE_FIREBASE_MESSAGING_SENDER_ID=${messagingSenderId}
VITE_FIREBASE_APP_ID=${appId}
`;

    fs.writeFileSync('.env', envContent);
    console.log('\n✅ Arquivo .env criado com sucesso!');

    // Atualizar firebase.ts como backup
    const firebaseConfig = `// filepath: src/lib/firebase.ts
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Configuração do Firebase (usando variáveis de ambiente)
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "${apiKey}",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "${authDomain}",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "${projectId}",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "${storageBucket}",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "${messagingSenderId}",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "${appId}"
};

// Verificar se as configurações são válidas
const hasValidConfig = firebaseConfig.apiKey !== "your-api-key" && 
                      firebaseConfig.projectId !== "your-project-id";

if (!hasValidConfig) {
  console.error('⚠️ CONFIGURAÇÃO DO FIREBASE NECESSÁRIA ⚠️');
  console.error('Para usar a aplicação, configure as credenciais do Firebase em .env ou diretamente no arquivo firebase.ts');
  console.error('Consulte o arquivo GUIA_FIREBASE.md para instruções detalhadas');
}

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Exportar serviços
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;
`;

    fs.writeFileSync('src/lib/firebase.ts', firebaseConfig);
    console.log('✅ Arquivo firebase.ts atualizado como backup!');

    console.log('\n🎉 Configuração concluída!');
    console.log('\n📋 Próximos passos:');
    console.log('1. Reinicie o servidor: npm run dev');
    console.log('2. Acesse http://localhost:5173');
    console.log('3. Teste criando uma conta na página de registro');
    console.log('\n📚 Se tiver problemas, consulte SETUP_RAPIDO.md ou GUIA_FIREBASE.md');

  } catch (error) {
    console.error('\n❌ Erro durante a configuração:', error.message);
  } finally {
    rl.close();
  }
}

main();
