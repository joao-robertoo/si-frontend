<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&size=32&duration=3000&pause=1000&color=F59E0B&center=true&vCenter=true&width=600&lines=SI+Imobili%C3%A1rias+%E2%80%94+Frontend;CRM+Imobili%C3%A1rio+com+IA+Integrada;Desenvolvido+por+Jo%C3%A3o+Roberto" alt="Typing SVG" />

<br/>

![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Status](https://img.shields.io/badge/status-live-22c55e?style=for-the-badge)

<br/>

> **Interface moderna e responsiva para gestão de leads imobiliários com assistente virtual IA em tempo real.**

</div>

---

## 🌟 Sobre o Projeto

A **SI Soluções Imobiliárias** é uma plataforma de CRM imobiliário desenvolvida do zero como case técnico para vaga de estágio Full Stack. O frontend foi construído com foco em experiência do usuário, performance e integração fluida com os serviços de backend e IA.

A assistente virtual **Sofia** está disponível em todas as telas, pronta para auxiliar corretores com dúvidas sobre leads, negociação e estratégias imobiliárias — tudo em português, em tempo real.

---

## 🚀 Funcionalidades

| Funcionalidade | Descrição |
|---|---|
| 🔐 **Autenticação** | Login e cadastro com JWT — rotas protegidas |
| 📋 **Kanban de Leads** | Gestão visual de leads por status com feedback em tempo real |
| 🤖 **Assistente Sofia** | Chat com IA especializada em imóveis — avatar, nome e histórico |
| ⏱️ **Timestamps** | Horário exibido em cada mensagem da conversa |
| 💫 **Digitando...** | Indicador animado enquanto a IA processa a resposta |
| 🔄 **Reset de conversa** | Botão para reiniciar o chat a qualquer momento |
| 🎨 **Design responsivo** | Interface limpa, profissional e consistente |
| ⚡ **Loading states** | Skeleton screens enquanto os dados carregam |

---

## 🛠️ Stack Tecnológica

```
Frontend
├── Next.js 15          → Framework React com App Router
├── TypeScript 5        → Tipagem estática completa
├── Tailwind CSS 3      → Estilização utilitária
├── Axios               → Cliente HTTP para APIs REST
└── Lucide React        → Biblioteca de ícones
```

---

## 🏗️ Arquitetura

```
┌─────────────────────────────────────────────┐
│              si-frontend :3001              │
│                                             │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
│  │  /login  │  │  /dash   │  │  /leads  │  │
│  └──────────┘  └──────────┘  └──────────┘  │
│                      │                      │
│              ┌───────┴───────┐              │
│              │  ChatWidget   │              │
│              │    (Sofia)    │              │
│              └───────────────┘              │
└──────────────────────┬──────────────────────┘
                       │
         ┌─────────────┴─────────────┐
         ▼                           ▼
 [si-backend :3000]         [si-chatbot :8000]
  Auth + Leads API           Sofia IA (Groq)
```

---

## 📁 Estrutura de Pastas

```
si-frontend/
├── app/
│   ├── (auth)/
│   │   ├── login/page.tsx
│   │   └── register/page.tsx
│   └── dashboard/page.tsx
├── components/
│   ├── kanban/
│   │   ├── KanbanBoard.tsx
│   │   ├── KanbanColumn.tsx
│   │   └── LeadCard.tsx
│   ├── leads/
│   │   └── LeadModal.tsx
│   └── chat/
│       └── ChatWidget.tsx       ← Assistente Sofia
├── hooks/
│   ├── useLeads.ts
│   └── useAuth.ts
├── lib/
│   └── api.ts                   ← Configuração Axios
└── types/
    └── index.ts                 ← Tipos globais TypeScript
```

---

## ⚙️ Pré-requisitos

- **Node.js** >= 18.x
- **npm** ou **yarn**
- [si-backend](https://github.com/SEU_USUARIO/si-backend) rodando na porta `3000`
- [si-chatbot](https://github.com/SEU_USUARIO/si-chatbot) rodando na porta `8000`

---

## 📦 Como Rodar Localmente

```bash
# 1. Clone o repositório
git clone https://github.com/SEU_USUARIO/si-frontend.git
cd si-frontend

# 2. Instale as dependências
npm install

# 3. Configure as variáveis de ambiente
cp .env.example .env.local
# Edite o .env.local com suas URLs

# 4. Inicie em modo desenvolvimento
npm run dev
```

✅ Acesse: [http://localhost:3001](http://localhost:3001)

---

## 🔑 Variáveis de Ambiente

```env
# .env.local
NEXT_PUBLIC_API_URL=http://localhost:3000
NEXT_PUBLIC_CHAT_URL=http://localhost:8000
```

---

## 🔗 Outros Repositórios do Projeto

| Serviço | Repositório | Tecnologia |
|---------|------------|------------|
| 🖥️ Frontend | [si-frontend](https://github.com/SEU_USUARIO/si-frontend) | Next.js + TypeScript |
| ⚙️ Backend | [si-backend](https://github.com/SEU_USUARIO/si-backend) | NestJS + PostgreSQL |
| 🤖 IA | [si-chatbot](https://github.com/SEU_USUARIO/si-chatbot) | Python + FastAPI + Groq |

---

<div align="center">

### 👨‍💻 Desenvolvido por João Roberto

[![GitHub](https://img.shields.io/badge/GitHub-João_Roberto-181717?style=for-the-badge&logo=github)](https://github.com/SEU_USUARIO)

*Case Técnico — Vaga de Estágio Full Stack · SI Soluções Imobiliárias · 2026*

</div>
