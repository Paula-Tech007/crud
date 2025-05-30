# 🚀 Configuração Rápida do Firebase

Este guia te ajudará a configurar o Firebase em poucos minutos para usar a aplicação CRUD de Tarefas.

## ⚡ Passos Rápidos

### 1. Criar Projeto Firebase
1. Acesse https://console.firebase.google.com/
2. Clique em **"Criar um projeto"**
3. Digite um nome para o projeto (ex: "crud-tarefas")
4. Desabilite Google Analytics (opcional)
5. Clique em **"Criar projeto"**

### 2. Configurar Authentication
1. No menu lateral, clique em **"Authentication"**
2. Clique em **"Começar"**
3. Na aba **"Sign-in method"**:
   - Clique em **"Email/senha"**
   - Ative a opção **"Email/senha"**
   - Clique em **"Salvar"**

### 3. Configurar Firestore
1. No menu lateral, clique em **"Firestore Database"**
2. Clique em **"Criar banco de dados"**
3. Escolha **"Iniciar no modo de teste"**
4. Selecione uma localização (ex: "southamerica-east1")
5. Clique em **"Concluído"**

### 4. Obter Credenciais
1. Clique no ícone da **engrenagem** ⚙️ > **"Configurações do projeto"**
2. Na seção **"Seus aplicativos"**, clique em **"</>** (Web)
3. Digite um nome para o app (ex: "crud-tarefas-web")
4. **NÃO** marque "Firebase Hosting"
5. Clique em **"Registrar app"**
6. **Copie as credenciais** mostradas na tela

### 5. Configurar na Aplicação

#### Opção A: Usando arquivo .env (Recomendado)
1. Crie um arquivo `.env` na raiz do projeto
2. Copie o conteúdo de `.env.example`
3. Substitua os valores pelas credenciais do Firebase:

```env
VITE_FIREBASE_API_KEY=sua-api-key-aqui
VITE_FIREBASE_AUTH_DOMAIN=seu-projeto.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=seu-project-id
VITE_FIREBASE_STORAGE_BUCKET=seu-projeto.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=seu-app-id
```

#### Opção B: Editando diretamente o código
1. Abra `src/lib/firebase.ts`
2. Substitua os valores de exemplo pelas suas credenciais:

```typescript
const firebaseConfig = {
  apiKey: "sua-api-key-aqui",
  authDomain: "seu-projeto.firebaseapp.com",
  projectId: "seu-project-id", 
  storageBucket: "seu-projeto.appspot.com",
  messagingSenderId: "123456789",
  appId: "seu-app-id"
};
```

### 6. Testar a Aplicação
1. Reinicie o servidor: `npm run dev`
2. Acesse http://localhost:5173
3. Tente criar uma conta na página de registro
4. Se funcionou, parabéns! 🎉

## ❗ Problemas Comuns

### "Firebase not configured"
- Verifique se copiou todas as credenciais corretamente
- Certifique-se de que não há espaços extras nas variáveis
- Reinicie o servidor após alterar o .env

### "Project not found"
- Verifique o `projectId` nas credenciais
- Certifique-se de que o projeto existe no Firebase Console

### "Invalid API key"
- Verifique a `apiKey` nas credenciais
- Certifique-se de que copiou a chave completa

## 📚 Próximos Passos

Após a configuração, você pode:
- Criar contas de usuário
- Fazer login/logout
- Criar, editar e excluir tarefas
- Marcar tarefas como concluídas

## 🆘 Precisa de Ajuda?

Se encontrar problemas:
1. Verifique o console do navegador (F12) para erros
2. Consulte a documentação completa em `GUIA_FIREBASE.md`
3. Verifique se todas as configurações do Firebase estão corretas
