# Tarefas+ / Tasks+

🌐 [Português](#-português) | [English](#-english)

---

## 🇧🇷 Português

🚀 **Demo online:** [https://tasks-plus-plum.vercel.app/](https://tasks-plus-plum.vercel.app/)

### Sobre o projeto

**Tarefas+** é um sistema web para organizar seus estudos e tarefas. O usuário faz login com a conta Google, cadastra tarefas (públicas ou privadas), compartilha o link das tarefas públicas e recebe comentários de outras pessoas. A página inicial exibe estatísticas com o total de tarefas e comentários cadastrados.

### Funcionalidades

- 🔐 Autenticação com Google (NextAuth)
- ✅ Criação de tarefas, com opção de torná-las públicas
- 📋 Painel privado (dashboard) com a lista de tarefas do usuário
- 🔗 Página pública de cada tarefa, compartilhável por link
- 💬 Comentários nas tarefas públicas (e exclusão de comentários)
- 📊 Estatísticas na home (total de tarefas e comentários), com cache
- 🔔 Notificações com toast

### Tecnologias

- [Next.js](https://nextjs.org) (App Router, Server Actions)
- [React](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [NextAuth.js](https://next-auth.js.org)
- [Firebase Firestore](https://firebase.google.com)
- [React Hot Toast](https://react-hot-toast.com) e [React Icons](https://react-icons.github.io/react-icons/)

### Estrutura

```
src/
├── app/
│   ├── api/auth/[...nextauth]/   # Rota de autenticação
│   └── (site)/
│       ├── (public)/             # Home e página da tarefa (/task/[id])
│       └── (private)/dashboard/  # Painel do usuário (requer login)
├── components/                   # Componentes reutilizáveis
├── services/firebaseConnection.ts
└── styles/
```

### Capturas de tela

**Home**

![Home](.github/home.png)

**Dashboard**

![Dashboard](.github/dashboard.png)

**Detalhes da tarefa**

![Detalhes da tarefa](.github/taskDetail.png)

### Como executar

**Pré-requisitos:** Node.js, Yarn, um projeto no [Firebase](https://console.firebase.google.com) (Firestore) e credenciais OAuth do [Google Cloud](https://console.cloud.google.com/apis/credentials).

```bash
# 1. Clone o repositório
git clone https://github.com/Pedrohmdn/tasks-plus.git
cd tasks-plus

# 2. Instale as dependências
yarn install

# 3. Configure as variáveis de ambiente (veja abaixo)

# 4. Inicie o servidor de desenvolvimento
yarn dev
```

Acesse [http://localhost:3000](http://localhost:3000).

### Variáveis de ambiente

Crie um arquivo `.env.local` na raiz do projeto:

```env
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=

NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=

NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
```

### Scripts

| Comando      | Descrição                       |
| ------------ | ------------------------------- |
| `yarn dev`   | Servidor de desenvolvimento     |
| `yarn build` | Gera o build de produção        |
| `yarn start` | Executa o build de produção     |

---

## 🇺🇸 English

🚀 **Live demo:** [https://tasks-plus-plum.vercel.app/](https://tasks-plus-plum.vercel.app/)

### About

**Tasks+** is a web app to organize your studies and tasks. Users sign in with Google, create tasks (public or private), share public task links and receive comments from others. The home page shows statistics with the total number of tasks and comments.

### Features

- 🔐 Google authentication (NextAuth)
- ✅ Task creation, with an option to make them public
- 📋 Private dashboard listing the user's tasks
- 🔗 Public page for each task, shareable by link
- 💬 Comments on public tasks (including comment deletion)
- 📊 Home page statistics (total tasks and comments), cached
- 🔔 Toast notifications

### Tech stack

- [Next.js](https://nextjs.org) (App Router, Server Actions)
- [React](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [NextAuth.js](https://next-auth.js.org)
- [Firebase Firestore](https://firebase.google.com)
- [React Hot Toast](https://react-hot-toast.com) and [React Icons](https://react-icons.github.io/react-icons/)

### Structure

```
src/
├── app/
│   ├── api/auth/[...nextauth]/   # Authentication route
│   └── (site)/
│       ├── (public)/             # Home and task page (/task/[id])
│       └── (private)/dashboard/  # User dashboard (login required)
├── components/                   # Reusable components
├── services/firebaseConnection.ts
└── styles/
```

### Screenshots

**Home**

![Home](.github/home.png)

**Dashboard**

![Dashboard](.github/dashboard.png)

**Task details**

![Task details](.github/taskDetail.png)

### Getting started

**Prerequisites:** Node.js, Yarn, a [Firebase](https://console.firebase.google.com) project (Firestore) and OAuth credentials from [Google Cloud](https://console.cloud.google.com/apis/credentials).

```bash
# 1. Clone the repository
git clone https://github.com/Pedrohmdn/tasks-plus.git
cd tasks-plus

# 2. Install dependencies
yarn install

# 3. Set up environment variables (see below)

# 4. Start the development server
yarn dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables

Create a `.env.local` file in the project root:

```env
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=

NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=

NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
```


### Scripts

| Command      | Description              |
| ------------ | ------------------------ |
| `yarn dev`   | Development server       |
| `yarn build` | Production build         |
| `yarn start` | Run the production build |
