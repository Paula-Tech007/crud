# 🔥 Configuração do Firebase - Guia Completo

Para testar a aplicação localmente, você precisa configurar um projeto Firebase. Siga este guia passo a passo:

## 📋 Pré-requisitos
- Conta Google
- Navegador web
- Projeto React já configurado (✅ Já feito!)

## 🚀 Passo 1: Criar Projeto Firebase

1. Acesse https://console.firebase.google.com/
2. Clique em **"Criar um projeto"**
3. Digite o nome: `crud-tarefas-[seu-nome]`
4. **Desabilite** Google Analytics (não é necessário)
5. Clique em **"Criar projeto"**
6. Aguarde a criação e clique em **"Continuar"**

## 🔐 Passo 2: Configurar Authentication

1. No menu lateral, clique em **"Authentication"**
2. Clique em **"Vamos começar"**
3. Na aba **"Sign-in method"**:
   - Clique em **"Email/password"**
   - **Habilite** a primeira opção (Email/password)
   - **Desabilite** a segunda opção (Email link)
   - Clique em **"Salvar"**

## 📄 Passo 3: Configurar Firestore Database

1. No menu lateral, clique em **"Firestore Database"**
2. Clique em **"Criar banco de dados"**
3. Escolha **"Iniciar no modo de teste"**
4. Selecione a localização mais próxima (ex: `southamerica-east1`)
5. Clique em **"Concluído"**

## ⚙️ Passo 4: Obter Configuração Web

1. Clique no ícone de **⚙️ Configurações** ao lado de "Visão geral do projeto"
2. Selecione **"Configurações do projeto"**
3. Role até **"Seus aplicativos"**
4. Clique no ícone **"</>"** (Web)
5. Digite o nome: `crud-tarefas-web`
6. **NÃO** marque "Configurar Firebase Hosting"
7. Clique em **"Registrar app"**
8. **COPIE** toda a configuração que aparece

## 🔧 Passo 5: Configurar no Projeto

1. Abra o arquivo `src/lib/firebase.ts`
2. Substitua o objeto `firebaseConfig` pela configuração copiada:

```typescript
// ANTES (exemplo):
const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "your-app-id"
};

// DEPOIS (sua configuração real):
const firebaseConfig = {
  apiKey: "AIzaSyC_SuaChaveAqui...",
  authDomain: "crud-tarefas-seunome.firebaseapp.com",
  projectId: "crud-tarefas-seunome",
  storageBucket: "crud-tarefas-seunome.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef123456"
};
```

## 🛡️ Passo 6: Configurar Regras de Segurança (Recomendado)

1. Volte ao **Firestore Database**
2. Clique na aba **"Regras"**
3. Substitua as regras por:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Permitir acesso apenas a usuários autenticados
    match /tasks/{taskId} {
      allow read, write: if request.auth != null 
        && request.auth.uid == resource.data.userId;
      allow create: if request.auth != null 
        && request.auth.uid == request.resource.data.userId;
    }
  }
}
```

4. Clique em **"Publicar"**

## ✅ Passo 7: Testar a Aplicação

1. Salve o arquivo `firebase.ts`
2. Acesse http://localhost:5173
3. Teste o fluxo completo:
   - Vá para `/register` e crie uma conta
   - Faça login em `/login`
   - Teste criar, editar e deletar tarefas

## 🐛 Solucionando Problemas

### Erro: "Firebase configuration object"
- ✅ Verifique se copiou a configuração corretamente
- ✅ Certifique-se de que todas as aspas estão corretas

### Erro: "auth/operation-not-allowed"
- ✅ Verifique se habilitou Email/Password no Authentication

### Erro: "firestore/permission-denied"
- ✅ Verifique se configurou as regras do Firestore
- ✅ Certifique-se de estar logado

### Aplicação não carrega
- ✅ Execute `npm run dev` novamente
- ✅ Verifique se há erros no console do navegador (F12)

## 📊 Verificando se Funcionou

Após configurar, você deve conseguir:

1. ✅ Ver a tela de login em http://localhost:5173
2. ✅ Criar uma conta nova
3. ✅ Fazer login
4. ✅ Ver o dashboard de tarefas
5. ✅ Criar, editar e deletar tarefas
6. ✅ Ver as tarefas no Console do Firebase (Firestore Database > Dados)

## 🎉 Pronto!

Sua aplicação CRUD de tarefas está funcionando com Firebase! 

**Próximos passos opcionais:**
- Personalizar o CSS em `src/App.css`
- Adicionar mais campos às tarefas
- Implementar filtros ou busca
- Fazer deploy no Firebase Hosting
