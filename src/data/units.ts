export type UnitNodeType = 'star' | 'book' | 'chest' | 'trophy';

export type UnitTheme = 'blue' | 'purple' | 'emerald';

export interface SoftSkillQuestion {
  id: string;
  context: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface UnitLessonNode {
  id: string;
  title: string;
  description: string;
  type: UnitNodeType;
  xpReward: number;
  questions: SoftSkillQuestion[];
}

export interface SoftSkillUnit {
  id: string;
  order: number;
  sectionLabel: string;
  title: string;
  subtitle: string;
  theme: UnitTheme;
  accentColor: string;
  shadowColor: string;
  nodes: UnitLessonNode[];
}

export const SOFT_SKILL_UNITS: SoftSkillUnit[] = [
  /* ===============================================================
     MÓDULO 1 — COMUNICAÇÃO ASSERTIVA (AZUL)
     =============================================================== */
  {
    id: 'mod-1',
    order: 1,
    sectionLabel: 'MÓDULO 1 • COMUNICAÇÃO',
    title: 'Comunicação Assertiva',
    subtitle: 'Alinhe expectativas com clareza, pratique escuta ativa e dê feedbacks que constroem.',
    theme: 'blue',
    accentColor: '#1CB0F6',
    shadowColor: '#1484B8',
    nodes: [
      {
        id: 'm1-n1',
        title: 'Alinhamento sem Ruído',
        description: 'Confirme combinados e elimine mal-entendidos no dia a dia.',
        type: 'star',
        xpReward: 25,
        questions: [
          {
            id: 'm1-n1-q1',
            context: 'Pedido de Corredor',
            prompt:
              'Seu gestor pediu um levantamento urgente verbalmente enquanto saía de uma reunião, sem especificar o formato nem o horário exato.',
            options: [
              'Começo imediatamente do jeito que imagino para mostrar velocidade.',
              'Envio uma mensagem objetiva confirmando os pontos principais e o horário de entrega.',
              'Espero ele lembrar e enviar um e-mail formal depois.',
              'Pergunto a outro colega o que ele acha que o gestor quis dizer.',
            ],
            correctIndex: 1,
            explanation:
              'Formalizar combinados verbais em duas linhas economiza retrabalho, transmite organização e protege prazos.',
          },
          {
            id: 'm1-n1-q2',
            context: 'Prioridades Concorrentes',
            prompt:
              'Você recebeu duas demandas urgentes de líderes diferentes para o mesmo horário.',
            options: [
              'Tento fazer as duas correndo mesmo correndo risco de errar.',
              'Faço apenas a de quem falou mais alto.',
              'Sinalizo com transparência as duas demandas e peço alinhamento de qual tem maior impacto imediato.',
              'Deixo uma delas sem resposta até terminar a outra.',
            ],
            correctIndex: 2,
            explanation:
              'Comunicação assertiva expõe trade-offs cedo e envolve quem decide na priorização.',
          },
        ],
      },
      {
        id: 'm1-n2',
        title: 'Guia da Escuta Ativa',
        description: 'Ouça para compreender antes de formular sua defesa.',
        type: 'book',
        xpReward: 30,
        questions: [
          {
            id: 'm1-n2-q1',
            context: 'Divergência em Reunião',
            prompt:
              'Um colega discordou da sua proposta na frente de um cliente importante.',
            options: [
              'Corto a fala dele para defender minha autoridade na hora.',
              'Fico em silêncio magoado e não opino mais.',
              'Agradeço o ponto de vista, anoto a preocupação e proponho avaliar ambos os caminhos juntos.',
              'Digo que isso já tinha sido decidido e ele não leu o resumo.',
            ],
            correctIndex: 2,
            explanation:
              'Acolher divergências com serenidade transmite segurança ao cliente e fortalece a imagem da equipe.',
          },
          {
            id: 'm1-n2-q2',
            context: 'Parafraseamento Empático',
            prompt:
              'Um cliente desabafa por três minutos sobre a demora no atendimento. Qual a abertura mais eficaz?',
            options: [
              'Calma, nossa fila está cheia hoje, já vamos resolver.',
              'Se entendi bem, a espera atrapalhou sua agenda de hoje. Vou priorizar seu caso agora e te retorno às 15h.',
              'O prazo padrão está escrito no contrato.',
              'Você precisa abrir um chamado formal primeiro.',
            ],
            correctIndex: 1,
            explanation:
              'Parafrasear a dor principal mostra que você escutou de verdade, reduzindo a tensão em segundos.',
          },
        ],
      },
      {
        id: 'm1-n3',
        title: 'Feedback que Constrói',
        description: 'Separe fatos observáveis de julgamentos pessoais.',
        type: 'star',
        xpReward: 30,
        questions: [
          {
            id: 'm1-n3-q1',
            context: 'Feedback Lateral (1:1)',
            prompt:
              'Um colega tem chegado 15 minutos atrasado nos encontros semanais, atrasando o início de toda a equipe.',
            options: [
              'Faço uma piada na frente de todos para ele se tocar.',
              'Ignoro para evitar desconforto.',
              'Converso em particular, cito os últimos três atrasos, explico o impacto no time e pergunto como ajustar.',
              'Reporto direto à diretoria sem falar com ele.',
            ],
            correctIndex: 2,
            explanation:
              'Feedback eficaz usa a fórmula Fato + Impacto + Pergunta colaborativa, sempre em conversa privada.',
          },
        ],
      },
      {
        id: 'm1-n4',
        title: 'Baú da Clareza',
        description: 'Recompensa especial por consolidar sua base de comunicação.',
        type: 'chest',
        xpReward: 40,
        questions: [],
      },
      {
        id: 'm1-n5',
        title: 'Síntese Executiva',
        description: 'Comece pela conclusão e comunique riscos com objetividade.',
        type: 'star',
        xpReward: 35,
        questions: [
          {
            id: 'm1-n5-q1',
            context: 'Alinhamento com Diretoria',
            prompt:
              'A diretora pergunta de forma direta se o projeto será entregue até o fim do mês.',
            options: [
              'Começo explicando todos os obstáculos das últimas duas semanas antes de responder.',
              'Respondo primeiro: "Sim, entregamos o escopo principal dia 28; o único risco mapeado é X e já temos plano B."',
              'Digo que depende de várias pessoas e não dá para saber.',
              'Prometo tudo 100% mesmo sabendo de um bloqueio sério.',
            ],
            correctIndex: 1,
            explanation:
              'Na comunicação executiva (princípio da pirâmide), a resposta direta vem primeiro e o contexto logo depois.',
          },
        ],
      },
      {
        id: 'm1-n6',
        title: 'Desafio Final: Comunicação',
        description: 'Valide sua maestria em comunicação assertiva.',
        type: 'trophy',
        xpReward: 50,
        questions: [
          {
            id: 'm1-n6-q1',
            context: 'Recebendo Crítica Vaga',
            prompt:
              'Seu líder diz apenas: "Você precisa se comunicar melhor nas reuniões." Qual sua melhor resposta?',
            options: [
              'Fico na defensiva dizendo que todos sempre me entendem.',
              'Concordo em silêncio e não pergunto nada.',
              'Agradeço o retorno e peço dois exemplos recentes do que posso tornar mais claro na próxima reunião.',
              'Decido falar o mínimo possível nas próximas reuniões.',
            ],
            correctIndex: 2,
            explanation:
              'Pedir exemplos específicos transforma feedbacks vagos em planos práticos de crescimento.',
          },
        ],
      },
    ],
  },

  /* ===============================================================
     MÓDULO 2 — LIDERANÇA SOB PRESSÃO (ROXO)
     =============================================================== */
  {
    id: 'mod-2',
    order: 2,
    sectionLabel: 'MÓDULO 2 • LIDERANÇA',
    title: 'Liderança sob Pressão',
    subtitle: 'Conduza pessoas em momentos críticos, delegue com clareza e influencie sem autoritarismo.',
    theme: 'purple',
    accentColor: '#CE82FF',
    shadowColor: '#A55EEA',
    nodes: [
      {
        id: 'm2-n1',
        title: 'Liderança sem Cargo',
        description: 'Desenvolva autonomia e segurança psicológica no time.',
        type: 'star',
        xpReward: 30,
        questions: [
          {
            id: 'm2-n1-q1',
            context: 'Apoio a Colega Novo',
            prompt:
              'Um integrante recém-chegado está travado há dois dias na mesma tarefa e com receio de pedir ajuda.',
            options: [
              'Faço a tarefa no lugar dele para entregar rápido.',
              'Digo que ele precisa se virar sozinho para aprender.',
              'Convido para 20 minutos juntos, guiando-o com perguntas para ele construir a solução.',
              'Aponto o atraso dele na reunião geral da equipe.',
            ],
            correctIndex: 2,
            explanation:
              'Mentoria real habilita autonomia sem expor o colega nem criar dependência.',
          },
        ],
      },
      {
        id: 'm2-n2',
        title: 'Calma em Sala de Crise',
        description: 'Estabilidade emocional que organiza o ambiente inteiro.',
        type: 'book',
        xpReward: 35,
        questions: [
          {
            id: 'm2-n2-q1',
            context: 'Incidente em Horário de Pico',
            prompt:
              'Um problema grave travou o atendimento no horário mais movimentado e o time entrou em pânico falando ao mesmo tempo.',
            options: [
              'Elevo a voz mandando todos ficarem quietos.',
              'Tento resolver todas as frentes sozinho sem avisar ninguém.',
              'Mantenho a calma, divido papéis claros (quem investiga, quem corrige, quem comunica) e defino check-ins de 10 minutos.',
              'Começo a procurar quem foi o culpado antes de resolver.',
            ],
            correctIndex: 2,
            explanation:
              'Em crises, o clima emocional da liderança define a velocidade da recuperação. Clareza de papéis elimina o caos.',
          },
        ],
      },
      {
        id: 'm2-n3',
        title: 'Protagonismo no Erro',
        description: 'Assuma responsabilidade com plano de prevenção.',
        type: 'star',
        xpReward: 35,
        questions: [
          {
            id: 'm2-n3-q1',
            context: 'Falha em Entrega Importante',
            prompt:
              'Você descobre que um erro seu gerou um atraso relevante para outra área.',
            options: [
              'Tento esconder e consertar sem avisar ninguém.',
              'Aponto que outra pessoa também não conferiu.',
              'Comunico o ocorrido de imediato, assumo a responsabilidade, aplico a correção e proponho um checklist preventivo.',
              'Espero alguém perceber para me justificar.',
            ],
            correctIndex: 2,
            explanation:
              'Ownership transparente acompanhado de ação preventiva fortalece a confiança muito mais do que desculpas.',
          },
        ],
      },
      {
        id: 'm2-n4',
        title: 'Baú da Influência',
        description: 'Bônus de XP pela sua evolução em liderança prática.',
        type: 'chest',
        xpReward: 45,
        questions: [],
      },
      {
        id: 'm2-n5',
        title: 'Influência por Evidências',
        description: 'Convença equipes resistentes sem usar imposição.',
        type: 'star',
        xpReward: 40,
        questions: [
          {
            id: 'm2-n5-q1',
            context: 'Resistência à Mudança',
            prompt:
              'Você quer propor um novo processo que economiza horas da equipe, mas os colegas mais antigos resistem a mudanças.',
            options: [
              'Peço para a diretoria obrigar todos a seguirem.',
              'Desisto da ideia para não gerar atrito.',
              'Convido um colega aberto a testes, rodo um piloto pequeno de uma semana e compartilho os resultados reais.',
              'Mudo o processo sozinho sem avisar ninguém.',
            ],
            correctIndex: 2,
            explanation:
              'Mudanças sustentáveis nascem de pilotos visíveis e resultados concretos, não de autoridade forçada.',
          },
        ],
      },
      {
        id: 'm2-n6',
        title: 'Desafio Final: Liderança',
        description: 'Prove sua prontidão liderando conversas decisivas.',
        type: 'trophy',
        xpReward: 60,
        questions: [
          {
            id: 'm2-n6-q1',
            context: 'Crítica Pública',
            prompt:
              'No meio de uma apresentação para 15 pessoas, um diretor critica sua análise em tom áspero.',
            options: [
              'Rebato no mesmo tom dizendo que tive pouco tempo.',
              'Peço desculpas repetidas e encerro a apresentação.',
              'Mantenho a serenidade, agradeço o retorno direto e pergunto quais dois indicadores ele gostaria de aprofundar ali ou logo após.',
              'Ignoro o comentário e passo o slide rápido.',
            ],
            correctIndex: 2,
            explanation:
              'Manter compostura sob crítica pública demonstra inteligência emocional executiva.',
          },
        ],
      },
    ],
  },

  /* ===============================================================
     MÓDULO 3 — CONTROLE DE IMPULSOS & NEGOCIAÇÃO (ESMERALDA)
     =============================================================== */
  {
    id: 'mod-3',
    order: 3,
    sectionLabel: 'MÓDULO 3 • EQUILÍBRIO',
    title: 'Controle de Impulsos & Negociação',
    subtitle: 'Pause antes de reagir, negocie limites saudáveis e transforme conflitos em acordos.',
    theme: 'emerald',
    accentColor: '#10D998',
    shadowColor: '#00A676',
    nodes: [
      {
        id: 'm3-n1',
        title: 'A Pausa Estratégica',
        description: 'Responda com intenção em vez de reagir por adrenalina.',
        type: 'star',
        xpReward: 35,
        questions: [
          {
            id: 'm3-n1-q1',
            context: 'Mensagem Hostil',
            prompt:
              'Um cliente escreveu em letras maiúsculas te acusando injustamente de uma falha que não foi sua.',
            options: [
              'Respondo imediatamente apontando que a culpa foi dele.',
              'Encerro o atendimento por falta de educação.',
              'Respiro por 30 segundos, mantenho o tom cordial, apresento os fatos objetivos e foco na solução imediata.',
              'Assumo uma culpa inexistente só para acabar logo.',
            ],
            correctIndex: 2,
            explanation:
              'Você não precisa absorver nem devolver agressividade. Fatos objetivos + serenidade desarmam ataques.',
          },
        ],
      },
      {
        id: 'm3-n2',
        title: 'Dizer Não com Elegância',
        description: 'Estabeleça limites saudáveis mantendo a parceria.',
        type: 'book',
        xpReward: 40,
        questions: [
          {
            id: 'm3-n2-q1',
            context: 'Pedido no Fim do Expediente',
            prompt:
              'Faltam 10 minutos para encerrar seu turno e pedem um "favor rápido" que levaria 2 horas.',
            options: [
              'Faço virando a noite para não parecer indisponível.',
              'Respondo seco: "Meu horário acabou."',
              'Digo: "Consigo iniciar isso como primeira prioridade amanhã às 9h para entregar com qualidade. Te atende?"',
              'Ignoro a mensagem até o dia seguinte.',
            ],
            correctIndex: 2,
            explanation:
              'O "não construtivo" protege seu tempo e sua qualidade ao oferecer uma alternativa confiável.',
          },
        ],
      },
      {
        id: 'm3-n3',
        title: 'Baú da Serenidade',
        description: 'Recompensa por dominar pausa estratégica e limites.',
        type: 'chest',
        xpReward: 50,
        questions: [],
      },
      {
        id: 'm3-n4',
        title: 'Mediação Ganha-Ganha',
        description: 'Encontre critérios objetivos para destravar impasses.',
        type: 'star',
        xpReward: 45,
        questions: [
          {
            id: 'm3-n4-q1',
            context: 'Conflito Entre Áreas',
            prompt:
              'Dois setores estão travando um lançamento importante porque cada um defende uma prioridade diferente.',
            options: [
              'Deixo eles discutirem até um lado ceder.',
              'Tomo partido do setor mais próximo de mim.',
              'Reúno os dois lados por 15 minutos, traduzo os interesses em critérios objetivos e proponho uma entrega em 2 fases.',
              'Cancelo o lançamento.',
            ],
            correctIndex: 2,
            explanation:
              'Mediação eficaz troca disputa de ego por critérios objetivos e entregas incrementais.',
          },
        ],
      },
      {
        id: 'm3-n5',
        title: 'Desafio Final: Negociação',
        description: 'Domine o equilíbrio sob alta pressão executiva.',
        type: 'trophy',
        xpReward: 70,
        questions: [
          {
            id: 'm3-n5-q1',
            context: 'Escopo Irrealista',
            prompt:
              'Um executivo exige o projeto inteiro pronto em metade do tempo necessário para um evento na sexta.',
            options: [
              'Aceito tudo sabendo que vai falhar no meio do evento.',
              'Digo apenas que é impossível.',
              'Mapeio o risco ao vivo e apresento duas opções: núcleo essencial estável na sexta ou pacote completo na semana seguinte.',
              'Peço para outra equipe assumir.',
            ],
            correctIndex: 2,
            explanation:
              'Oferecer opções claras de escopo vs. prazo posiciona você como parceiro estratégico, não obstáculo.',
          },
        ],
      },
    ],
  },
];
