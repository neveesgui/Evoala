# 🐨 Evoala — Microlearning Gamificado para Soft Skills

<div align="center">

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8.2-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-13-0055FF?style=for-the-badge&logo=framer&logoColor=white)
![Zustand](https://img.shields.io/badge/Zustand-5-443E38?style=for-the-badge)

**Plataforma web responsiva (Mobile-First + Desktop 3 colunas) de microlearning gamificado focada exclusivamente no desenvolvimento prático de Soft Skills e Inteligência Emocional.**

</div>

---

## 📌 Sobre o Projeto & Problema Resolvido

Treinamentos tradicionais de soft skills costumam ser longos, teóricos e desconectados da rotina real de trabalho. O **Evoala** (*"Desperte o seu potencial"*) resolve esse problema trazendo uma experiência inspirada na usabilidade do Duolingo, com identidade visual própria em Azul Evoala (`#29B6F6`), mascote Coala oficial em 9 poses reativas e sessões curtas focadas em cenários reais de **Comunicação Assertiva**, **Liderança sob Pressão**, **Controle de Impulsos** e **Negociação**.

---

## ✨ Principais Funcionalidades

- **Splash Screen & Calibragem Inicial em 5 Etapas (`SplashScreen` / `OnboardingScreen`):** Fluxo guiado com escolha da área profissional (*Comercial & Vendas*, *Saúde & Atendimento*, *Gestão/RH*, *Tecnologia*, *Educação & Serviços* e *Estudante/Carreira*), mini conversa interativa em 3 turnos + 2 dilemas situacionais para definir o Elo e o perfil inicial.
- **Layout Responsivo 3 Colunas (`MainLayout`):** `LeftSidebar` fixa + feed central + `RightSidebar` (status em tempo real, Elo, Missões Diárias e Meta Diária de XP) no desktop (`lg+`), e `TopBar` + `BottomBar` otimizados para toque no mobile.
- **Trilhas Personalizadas & Lições em Foco Total (`TrailsTab` / `LessonPage`):** Experiência sem distrações com barra de progresso elástica (`ProgressBar`), botões 3D táteis (`Button`), atalhos de teclado (`1–4` e `Enter`), modais globais (`ExitModal` e `LeavesModal`), síntese sonora nativa via **Web Audio API** (`useSoundEffects`) + vibração tátil e celebração com `react-confetti`.
- **Simulador Gatekeeper IA (`GatekeeperTab`):** Chat corporativo de alta pressão com telemetria animada de **Clareza**, **Empatia** e **Controle Emocional** (IA gratuita integrada + suporte opcional à chave gratuita do Google Gemini).
- **Ligas / 10 Elos & Missões (`LeaderboardPage` / `QuestsPage`):** Ranking semanal com 10 Elos (*Ferro*, *Bronze*, *Prata*, *Ouro*, *Platina*, *Esmeralda*, *Diamante*, *Mestre*, *Grão-Mestre* e *Desafiante*) e metas progressivas de XP conectadas em tempo real ao `useBoundStore`.
- **Perfil & Portfólio (`ProfileTab`):** Acompanhamento de métricas comportamentais, conquistas, troca de área profissional e resumo compartilhável de prontidão.

---

## 🛠️ Arquitetura & Tecnologias

Baseado nas dependências reais do `package.json`:

- **Core:** React 19, TypeScript, Vite 8
- **Estilização & Animações:** Tailwind CSS v4 (`@tailwindcss/postcss`), Framer Motion, Lucide React, `react-confetti`, `react-circular-progressbar`, `react-use`
- **Gerenciamento de Estado:** Zustand (`persist` em `localStorage`)
- **Feedback Sensorial:** Web Audio API nativa (sem assets externos) + `navigator.vibrate`
- **Qualidade de Código:** ESLint + TypeScript ESLint

```text
evoala/
├── public/
│   └── mascot/                     # 9 poses oficiais do Coala + rosto para Splash (PNG transparente)
├── src/
│   ├── components/
│   │   ├── layout/                 # MainLayout, LeftSidebar, RightSidebar, TopBar, BottomBar
│   │   ├── modals/                 # ExitModal e LeavesModal
│   │   ├── quiz/                   # QuizHeader, ChallengeCard (atalhos 1-4/Enter) e QuizFooter
│   │   ├── ui/                     # Button (3D tátil + Liquid Glass) e ProgressBar elástica
│   │   ├── CoalaMascot.tsx         # Mascote Coala reativo (9 poses)
│   │   ├── EvoalaLogo.tsx          # Logo estática oficial
│   │   ├── LessonNode.tsx          # Nó 3D concêntrico da trilha
│   │   ├── OnboardingScreen.tsx    # Cadastro por área + calibragem em 5 etapas
│   │   └── SplashScreen.tsx        # Flash page azul Evoala
│   ├── data/
│   │   ├── units.ts                # 3 módulos estruturados 100% Soft Skills
│   │   └── curriculum.ts           # Trilhas personalizadas por área + cenários Gatekeeper
│   ├── hooks/
│   │   └── useSoundEffects.ts      # Web Audio API + haptic feedback
│   ├── pages/
│   │   ├── LessonPage.tsx          # Experiência de lição em tela cheia com confete
│   │   ├── LeaderboardPage.tsx     # Ranking semanal de 10 Elos
│   │   └── QuestsPage.tsx          # Metas progressivas de XP
│   ├── screens/                    # TrailsTab, GatekeeperTab, EvolutionTab, ProfileTab
│   ├── stores/
│   │   ├── useBoundStore.ts        # XP, streak, folhas, Elos, humor do Coala e som
│   │   └── useModalStore.ts        # Controle global de ExitModal e LeavesModal
│   └── App.tsx
└── package.json
```

---

## 💻 Como Executar Localmente

### Pré-requisitos
- **Node.js** (v18+ recomendado) e **npm**

### Passo a passo
```bash
# 1. Clonar o repositório
git clone https://github.com/neveesgui/Evoala.git
cd Evoala

# 2. Instalar dependências
npm install --legacy-peer-deps

# 3. Iniciar servidor de desenvolvimento
npm run dev
```

Outros scripts disponíveis no `package.json`:
```bash
npm run build    # Compila TypeScript (tsc -b) e gera build de produção (vite build)
npm run lint     # Executa verificação ESLint
npm run preview  # Pré-visualiza o build de produção localmente
```

---

## 📸 Screenshots / Demo

> *Espaço reservado para capturas de tela das abas Aprender, Gatekeeper IA, Ligas/Elos, Missões e link da demo publicada na Vercel.*

---

## 👨‍💻 Autor

Desenvolvido por **Guilherme Neves**  
- **GitHub:** [@neveesgui](https://github.com/neveesgui)
- **LinkedIn:** [Guilherme Neves](https://www.linkedin.com/in/guilherme-neves-54055a428/)
