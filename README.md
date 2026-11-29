# 🐨 Evoala — Microlearning Gamificado para Soft Skills

<div align="center">

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8.2-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-13-0055FF?style=for-the-badge&logo=framer&logoColor=white)
![Zustand](https://img.shields.io/badge/Zustand-5-443E38?style=for-the-badge)

**Plataforma web mobile-first gamificada de microlearning para desenvolvimento de soft skills e inteligência emocional no ambiente corporativo.**

</div>

---

## 📌 Sobre o Projeto & Problema Resolvido

Treinamentos tradicionais de soft skills costumam ser longos, teóricos e desconectados da rotina prática de trabalho. O **Evoala** resolve esse problema trazendo uma experiência inspirada em aplicativos de microlearning (como o Duolingo), com interface mobile-first, identidade visual própria (mascote coala) e sessões curtas focadas em cenários reais de comunicação, liderança e colaboração.

---

## ✨ Principais Funcionalidades

- **Onboarding & Nivelamento Inicial (`OnboardingScreen` / `LevelingAssessment`):** Fluxo guiado de entrada que posiciona o usuário em níveis (*Júnior*, *Pleno* ou *Sênior*) com XP inicial proporcional.
- **Trilhas de Aprendizagem (`TrailsTab` & `LessonPlayer`):** Lições interativas em formato de microlearning com controle de progresso, ganho de XP e sistema de vidas/folhas (`leaves`).
- **Simulador & Duetos (`SimulatorTab` / `DuetsTab`):** Abas dedicadas à prática de cenários corporativos e interações em dupla.
- **Sistema de Ligas e Elos (`LeagueTab`):** Progressão competitiva em 9 elos (*Ferro*, *Bronze*, *Prata*, *Ouro*, *Platina*, *Diamante*, *Mestre*, *Grão-Mestre* e *Desafiante*) com pontuação por XP e *streak* diário.
- **Perfil & Tema Adaptativo (`ProfileTab`):** Acompanhamento de métricas do usuário com alternância entre modo claro e escuro (`isDarkMode`) e persistência local via `Zustand`.

---

## 🛠️ Arquitetura & Tecnologias

Baseado nas dependências reais do `package.json`:

- **Core:** React 19, TypeScript, Vite
- **Estilização & Animações:** Tailwind CSS v4 (`@tailwindcss/postcss`), Framer Motion, Lucide React
- **Gerenciamento de Estado:** Zustand (com `persist` em `localStorage`)
- **Qualidade de Código:** ESLint + TypeScript ESLint

```text
evoala/
├── public/
├── src/
│   ├── components/
│   │   ├── LessonPlayer.tsx        # Player interativo de lições
│   │   ├── LevelingAssessment.tsx  # Avaliação inicial de nivelamento
│   │   ├── NavigationBar.tsx       # Barra de navegação mobile flutuante
│   │   ├── OnboardingScreen.tsx    # Tela inicial de boas-vindas
│   │   └── TopHeader.tsx           # Cabeçalho com XP, streak e folhas
│   ├── data/
│   │   └── lessonsData.ts          # Estrutura das trilhas e lições
│   ├── screens/
│   │   ├── TrailsTab.tsx           # Aba Trilha
│   │   ├── DuetsTab.tsx            # Aba Duetos
│   │   ├── SimulatorTab.tsx        # Aba Simular
│   │   ├── LeagueTab.tsx           # Aba Liga / Elos
│   │   └── ProfileTab.tsx          # Aba Perfil
│   ├── store/
│   │   └── useAppStore.ts          # Estado global persistido (Zustand)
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
git clone https://github.com/neveesgui/evoala.git
cd evoala

# 2. Instalar dependências
npm install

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

> *Espaço reservado para capturas de tela das abas Trilha, Simulador, Liga e link da demo publicada na Vercel.*

---

## 👨‍💻 Autor

Desenvolvido por **Guilherme Neves**  
- **GitHub:** [@neveesgui](https://github.com/neveesgui)
- **LinkedIn:** [Guilherme Neves](https://www.linkedin.com/in/guilherme-neves-54055a428/)
