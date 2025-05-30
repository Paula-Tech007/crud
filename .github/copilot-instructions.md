<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# Projeto CRUD de Tarefas com Firebase

Este projeto é uma aplicação React com TypeScript que implementa um sistema CRUD (Create, Read, Update, Delete) de tarefas com autenticação Firebase.

## Tecnologias utilizadas:
- React 18 com TypeScript
- Vite como bundler
- Firebase Authentication para autenticação
- Firestore para banco de dados
- React Router para navegação
- CSS moderno com design responsivo

## Estrutura do projeto:
- `src/components/` - Componentes React
- `src/contexts/` - Contextos React (AuthContext)
- `src/services/` - Serviços para comunicação com Firebase
- `src/types/` - Definições de tipos TypeScript
- `src/lib/` - Configuração do Firebase

## Funcionalidades:
- Registro e login de usuários
- CRUD completo de tarefas
- Proteção de rotas privadas
- Persistência de sessão
- Interface responsiva

## Padrões de código:
- Use TypeScript para tipagem forte
- Implemente tratamento de erros adequado
- Use async/await para operações assíncronas
- Mantenha componentes pequenos e focados
- Use nomes descritivos para variáveis e funções
