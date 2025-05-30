# 🔧 Configuração das Regras do Firestore

## ⚠️ Problema: "Erro ao carregar tarefas"

Este erro geralmente acontece por problemas nas regras de segurança do Firestore.

## 🚀 Solução Rápida: Regras Permissivas para Teste

1. **Acesse o Console Firebase:**
   - Vá para https://console.firebase.google.com/
   - Selecione seu projeto `crud-367c0`

2. **Configure as Regras do Firestore:**
   - Clique em **"Firestore Database"** no menu lateral
   - Clique na aba **"Regras"**
   - **Substitua** todo o conteúdo por estas regras temporárias:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Regras permissivas para desenvolvimento/teste
    match /{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

3. **Clique em "Publicar"**

## 🔒 Regras de Produção (Mais Seguras)

Após testar, substitua pelas regras mais seguras:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Apenas usuários autenticados podem acessar suas próprias tarefas
    match /tasks/{taskId} {
      allow read, write: if request.auth != null 
        && request.auth.uid == resource.data.userId;
      allow create: if request.auth != null 
        && request.auth.uid == request.resource.data.userId;
    }
  }
}
```

## 🧪 Testando

Após configurar as regras:

1. **Recarregue a aplicação**: http://localhost:5174
2. **Faça login** com sua conta
3. **Verifique se as tarefas carregam** sem erro
4. **Tente criar uma nova tarefa**

## 🔍 Outros Problemas Possíveis

### Modo de Teste Expirado
Se ainda der erro, pode ser que o "modo de teste" expirou:

1. Vá para **Firestore Database > Regras**
2. Use as regras permissivas acima
3. Clique em **"Publicar"**

### Índices Faltando
Se aparecer erro sobre índices:

1. O erro mostrará um link para criar o índice
2. Clique no link e aceite criar o índice
3. Aguarde alguns minutos para o índice ser criado

## ✅ Verificação Final

No console do navegador (F12), você deve ver:
```
📋 Buscando tarefas para usuário: [user-id]
🔍 Executando consulta no Firestore...
📊 Documentos encontrados: 0
✅ Tarefas carregadas com sucesso: 0
```

Se ainda houver erro, copie a mensagem de erro completa!
