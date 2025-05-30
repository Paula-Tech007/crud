# Configuração do Firebase

Este arquivo contém as instruções para configurar o Firebase no projeto.

## Passos para configurar o Firebase:

### 1. Criar projeto no Firebase Console
1. Acesse https://console.firebase.google.com/
2. Clique em "Criar um projeto"
3. Digite o nome do projeto (ex: "crud-tarefas")
4. Configure o Google Analytics (opcional)
5. Clique em "Criar projeto"

### 2. Configurar Authentication
1. No menu lateral, clique em "Authentication"
2. Clique na aba "Sign-in method"
3. Habilite "Email/password"
4. Salve as configurações

### 3. Configurar Firestore Database
1. No menu lateral, clique em "Firestore Database"
2. Clique em "Criar banco de dados"
3. Escolha "Iniciar no modo de teste" (por enquanto)
4. Escolha uma localização próxima a você
5. Clique em "Concluído"

### 4. Obter configuração do Firebase
1. Clique no ícone de configurações (engrenagem) ao lado de "Visão geral do projeto"
2. Clique em "Configurações do projeto"
3. Role para baixo até "Seus aplicativos"
4. Clique no ícone "</>" para adicionar um app da web
5. Digite um nome para o app (ex: "crud-tarefas-web")
6. Marque "Configurar o Firebase Hosting" (opcional)
7. Clique em "Registrar app"
8. Copie a configuração que aparece

### 5. Configurar no projeto
1. Abra o arquivo `src/lib/firebase.ts`
2. Substitua o objeto `firebaseConfig` pela configuração copiada do Firebase Console

Exemplo:
```typescript
const firebaseConfig = {
  apiKey: "AIzaSyC...",
  authDomain: "crud-tarefas.firebaseapp.com",
  projectId: "crud-tarefas",
  storageBucket: "crud-tarefas.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef123456"
};
```

### 6. Configurar regras de segurança do Firestore (Opcional)
No Console do Firebase, vá para Firestore Database > Regras e substitua por:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Regras para a coleção de tarefas
    match /tasks/{taskId} {
      allow read, write: if request.auth != null && request.auth.uid == resource.data.userId;
      allow create: if request.auth != null && request.auth.uid == request.resource.data.userId;
    }
  }
}
```

Essas regras garantem que:
- Apenas usuários autenticados podem acessar dados
- Usuários só podem ver/editar suas próprias tarefas

## Testando a aplicação

Após configurar o Firebase:

1. Execute `npm run dev` 
2. Acesse http://localhost:5174
3. Tente criar uma conta em `/register`
4. Faça login em `/login`
5. Teste o CRUD de tarefas no dashboard

## Troubleshooting

Se encontrar erros:

1. **Erro de configuração**: Verifique se copiou corretamente a configuração do Firebase
2. **Erro de autenticação**: Certifique-se de que habilitou Email/Password no Authentication
3. **Erro de Firestore**: Verifique se criou o banco de dados Firestore
4. **Erro de permissão**: Verifique as regras de segurança do Firestore
