// Cores para o console (sem dependências externas)
const colors = {
  blue: (text) => `\x1b[34m${text}\x1b[0m`,
  yellow: (text) => `\x1b[33m${text}\x1b[0m`,
  cyan: (text) => `\x1b[36m${text}\x1b[0m`,
  green: (text) => `\x1b[32m${text}\x1b[0m`,
  red: (text) => `\x1b[31m${text}\x1b[0m`,
  gray: (text) => `\x1b[90m${text}\x1b[0m`,
  bold: (text) => `\x1b[1m${text}\x1b[0m`
};

console.log(colors.blue(colors.bold('\n🔧 VERIFICAÇÃO FIREBASE - CHECKLIST COMPLETO\n')));

console.log(colors.yellow('📋 Você precisa verificar MANUALMENTE no Firebase Console:\n'));

console.log(colors.cyan('1. AUTHENTICATION (Autenticação):'));
console.log('   📍 Link: https://console.firebase.google.com/project/crud-367c0/authentication');
console.log('   ✅ Verificar: Sign-in method > Email/Password deve estar HABILITADO');
console.log('   🔧 Se não estiver: Clique em Email/Password > Enable > Save\n');

console.log(colors.cyan('2. FIRESTORE DATABASE:'));
console.log('   📍 Link: https://console.firebase.google.com/project/crud-367c0/firestore');
console.log('   ✅ Verificar: Database deve estar CRIADO');
console.log('   🔧 Se não estiver: Create database > Start in test mode > Selecionar localização');
console.log('   🛡️  REGRAS: Aba Rules > Substituir por:');
console.log(colors.gray(`
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /{document=**} {
         allow read, write: if request.auth != null;
       }
     }
   }
`));

console.log(colors.green('\n🚀 APÓS CONFIGURAR:'));
console.log('   1. npm run dev');
console.log('   2. Abrir http://localhost:5175');
console.log('   3. Registrar/Login');
console.log('   4. Testar funcionalidades CRUD');

console.log(colors.blue('\n🔍 STATUS DOS SERVIÇOS será mostrado automaticamente na aplicação!'));

console.log(colors.red('\n⚠️ IMPORTANTE: Configure AMBOS os serviços para a aplicação funcionar completamente!\n'));
