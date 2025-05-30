# CRUD de Tarefas com Firebase

Uma aplicação web moderna para gerenciamento de tarefas com autenticação segura usando Firebase.

## 🎯 **STATUS ATUAL**

✅ **FUNCIONANDO**: Firebase, Autenticação, Interface  
⚠️ **PENDENTE**: Configurar regras do Firestore (2 minutos)

👉 **Ver**: `STATUS_ATUAL.md` para instruções de configuração

## ⚠️ CONFIGURAÇÃO NECESSÁRIA

**Para usar esta aplicação, você precisa configurar as regras do Firestore!**

📖 **Guia Rápido**: Consulte `STATUS_ATUAL.md` para correção imediata  
📖 **Setup Inicial**: Consulte `SETUP_RAPIDO.md` para configuração completa  
📚 **Guia Completo**: Consulte `GUIA_FIREBASE.md` para instruções detalhadas

## 🚀 Tecnologias

- **React 18** com TypeScript
- **Vite** para build e desenvolvimento
- **Firebase Authentication** para autenticação de usuários
- **Firestore** para banco de dados NoSQL
- **React Router** para navegação
- **CSS moderno** com design responsivo

## ⚡ Funcionalidades

### Autenticação
- ✅ Registro de novos usuários
- ✅ Login com email e senha
- ✅ Logout seguro
- ✅ Persistência de sessão
- ✅ Proteção de rotas privadas

### CRUD de Tarefas
- ✅ **Criar**: Adicionar novas tarefas com título e descrição
- ✅ **Ler**: Listar todas as tarefas do usuário logado
- ✅ **Atualizar**: Editar título, descrição e status das tarefas
- ✅ **Deletar**: Remover tarefas com confirmação

### Interface
- 📱 Design responsivo para desktop e mobile
- 🎨 Interface moderna e intuitiva
- ⚡ Feedback visual para todas as ações
- 🔄 Estados de loading durante operações

## 🛠️ Configuração

### Pré-requisitos
- Node.js (versão 16 ou superior)
- npm ou yarn
- Projeto Firebase configurado

### Instalação

1. Clone o repositório:
```bash
git clone <url-do-repositorio>
cd crud
```

2. Instale as dependências:
```bash
npm install
```

3. Configure o Firebase:
   - Acesse o [Console do Firebase](https://console.firebase.google.com/)
   - Crie um novo projeto ou use um existente
   - Habilite Authentication (Email/Password)
   - Habilite Firestore Database
   - Copie a configuração do Firebase

4. Configure as variáveis do Firebase:
   - Abra o arquivo `src/lib/firebase.ts`
   - Substitua as configurações pelos dados do seu projeto Firebase

5. Execute o projeto:
```bash
npm run dev
```

## 📁 Estrutura do Projeto

```
src/
├── components/          # Componentes React
│   ├── Dashboard.tsx    # Página principal de tarefas
│   ├── Login.tsx        # Formulário de login
│   ├── Register.tsx     # Formulário de registro
│   ├── TaskForm.tsx     # Formulário para criar/editar tarefas
│   ├── TaskItem.tsx     # Item individual de tarefa
│   └── PrivateRoute.tsx # Proteção de rotas
├── contexts/            # Contextos React
│   └── AuthContext.tsx  # Contexto de autenticação
├── services/            # Serviços externos
│   └── taskService.ts   # Operações CRUD no Firestore
├── types/               # Definições TypeScript
│   └── index.ts         # Tipos da aplicação
├── lib/                 # Configurações
│   └── firebase.ts      # Configuração do Firebase
└── App.tsx              # Componente principal
```

## 🎯 Como Usar

1. **Registro**: Acesse `/register` para criar uma nova conta
2. **Login**: Use `/login` para entrar com suas credenciais
3. **Dashboard**: Após o login, você será redirecionado para `/dashboard`
4. **Criar Tarefa**: Clique em "Nova Tarefa" e preencha os campos
5. **Gerenciar Tarefas**: Use os botões para editar, marcar como concluída ou deletar

## 🔧 Scripts Disponíveis

```bash
npm run dev          # Inicia o servidor de desenvolvimento
npm run build        # Cria build de produção
npm run preview      # Visualiza build de produção
npm run lint         # Executa ESLint
```

## 🛡️ Segurança

- Autenticação baseada em tokens JWT (Firebase)
- Regras de segurança no Firestore
- Validação de dados no frontend e backend
- Proteção de rotas sensíveis

## 📱 Responsividade

A aplicação foi desenvolvida com design mobile-first e funciona perfeitamente em:
- 📱 Smartphones
- 📱 Tablets
- 💻 Desktop

## 🤝 Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config({
  plugins: {
    // Add the react-x and react-dom plugins
    'react-x': reactX,
    'react-dom': reactDom,
  },
  rules: {
    // other rules...
    // Enable its recommended typescript rules
    ...reactX.configs['recommended-typescript'].rules,
    ...reactDom.configs.recommended.rules,
  },
})
```
