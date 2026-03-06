# 👨‍🍳 Meu Chef IA

O **Meu Chef IA** é um aplicativo de receitas com uma interface simples e moderna, que permite criar, visualizar, editar e gerar receitas com a ajuda de Inteligência Artificial.

## ✨ Funcionalidades

- **Catálogo de Receitas:** Visualize todas as suas receitas em um formato de grid com cards interativos.
- **Busca:** Filtre facilmente suas receitas pelo nome.
- **Gestão Manual:** Adicione, edite e exclua receitas manualmente, informando nome, categoria (emoji), tempo de preparo, dificuldade, ingredientes e modo de preparo.
- **Geração com IA:** Informe os ingredientes que você tem na geladeira e deixe a Inteligência Artificial (Google Gemini) criar uma receita completa e criativa para você.
- **Armazenamento Local:** Suas receitas são salvas automaticamente no navegador (Local Storage).

## 🚀 Tecnologias Utilizadas

- **React** (com Vite)
- **TypeScript**
- **Tailwind CSS** para estilização
- **Lucide React** para ícones
- **Google Gemini API** (`@google/genai`) para geração de receitas com IA

## 🛠️ Como executar o projeto

1. Clone o repositório ou baixe o código-fonte.
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Configure a variável de ambiente:
   - Crie um arquivo `.env` na raiz do projeto (use o `.env.example` como base).
   - Adicione sua chave de API do Gemini:
     ```env
     GEMINI_API_KEY="SUA_CHAVE_AQUI"
     ```
4. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
5. Acesse o aplicativo no seu navegador.

## 📝 Estrutura do Projeto

- `src/App.tsx`: Componente principal e gerenciamento de estado.
- `src/components/`: Componentes da interface (Cards, Modais).
- `src/types.ts`: Definições de tipos TypeScript.
