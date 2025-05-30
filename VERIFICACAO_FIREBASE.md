# 🔧 Checklist Completo: Firebase Authentication + Firestore

## ⚠️ **IMPORTANTE: Verificar Configurações no Firebase Console**

### 1. **Authentication (Autenticação)**

**Acesse:** https://console.firebase.google.com/project/crud-367c0/authentication

#### ✅ **Verificar se está habilitado:**
1. No Firebase Console, vá em **"Authentication"**
2. Clique na aba **"Sign-in method"**
3. **Email/Password** deve estar **HABILITADO** ✅

#### 🔧 **Se não estiver habilitado:**
1. Clique em **"Email/Password"**
2. Clique no switch para **"Enable"**
3. Clique em **"Save"**

---

### 2. **Firestore Database**

**Acesse:** https://console.firebase.google.com/project/crud-367c0/firestore

#### ✅ **Verificar se está criado:**
1. No Firebase Console, vá em **"Firestore Database"**
2. Deve mostrar o banco de dados criado

#### 🔧 **Se não estiver criado:**
1. Clique em **"Create database"**
2. Escolha **"Start in test mode"** (para desenvolvimento)
3. Selecione uma localização (ex: `us-central1`)
4. Clique em **"Done"**

#### 🛡️ **Configurar Regras (OBRIGATÓRIO):**
1. Vá na aba **"Rules"**
2. Substitua por estas regras:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Permite acesso para usuários autenticados
    match /{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

3. Clique em **"Publish"**

---

## 🧪 **Teste Rápido**

### No Terminal:
```powershell
cd "d:\OneDrive\Ambiente de Trabalho\crud"
npm run dev
```

### No Navegador:
1. Abra http://localhost:5175
2. **Registre um novo usuário** ou faça login
3. Clique em **"🧪 Testar Firestore"**
4. Abra o Console (F12) para ver os logs

---

## 🚨 **Erros Comuns**

### ❌ **"FirebaseError: Missing or insufficient permissions"**
- **Causa:** Firestore não habilitado ou regras incorretas
- **Solução:** Criar database e configurar regras

### ❌ **"FirebaseError: Invalid project credentials"**
- **Causa:** Authentication não habilitado
- **Solução:** Habilitar Email/Password no Authentication

### ❌ **"auth/operation-not-allowed"**
- **Causa:** Método de login não habilitado
- **Solução:** Habilitar Email/Password

---

## ✅ **Status Esperado Após Configuração**
- ✅ Registro de usuário funciona
- ✅ Login funciona  
- ✅ Dashboard carrega sem erros
- ✅ Botão "Testar Firestore" mostra sucesso
- ✅ Criar/editar/excluir tarefas funciona
