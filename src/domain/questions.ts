import type { Question } from './types'

export const QUESTIONS: readonly Question[] = [
  {
    text: 'Qual tipo de tarefa te dá mais satisfação?',
    answers: [
      {
        text: 'Criar algo visualmente bonito e interativo.',
        points: { frontend: 2, uiux: 2 },
      },
      {
        text: 'Resolver um quebra-cabeça lógico complexo.',
        points: { backend: 2, security: 1 },
      },
      {
        text: 'Encontrar padrões e insights em um grande volume de informações.',
        points: { data: 3 },
      },
      {
        text: 'Automatizar um processo manual e repetitivo.',
        points: { devops: 3 },
      },
    ],
  },
  {
    text: 'Ao iniciar um novo projeto, o que mais te empolga?',
    answers: [
      {
        text: 'A aparência final e a experiência do usuário.',
        points: { frontend: 2, uiux: 2 },
      },
      {
        text: 'A arquitetura do sistema e como os dados fluirão.',
        points: { backend: 3 },
      },
      {
        text: 'Proteger o projeto contra possíveis ataques e falhas.',
        points: { security: 3 },
      },
      {
        text: 'Planejar como o projeto será entregue e mantido no ar.',
        points: { devops: 2 },
      },
    ],
  },
  {
    text: 'Qual destes projetos você preferiria construir?',
    answers: [
      {
        text: 'Um aplicativo de celular com uma interface incrível.',
        points: { frontend: 2, uiux: 2 },
      },
      {
        text: 'Um sistema de inteligência artificial que recomenda filmes.',
        points: { data: 3 },
      },
      {
        text: 'Um mundo virtual imersivo com personagens e desafios.',
        points: { gamedev: 3 },
      },
      {
        text: 'Um sistema que processa milhões de pagamentos online de forma segura.',
        points: { backend: 2, security: 1 },
      },
    ],
  },
  {
    text: 'Como você prefere resolver um problema?',
    answers: [
      {
        text: 'Pensando no usuário final e desenhando a solução ideal para ele.',
        points: { uiux: 3 },
      },
      {
        text: 'Analisando dados para entender a raiz do problema.',
        points: { data: 2 },
      },
      {
        text: 'Procurando por vulnerabilidades e pensando como um invasor.',
        points: { security: 3 },
      },
      {
        text: 'Escrevendo um código eficiente e bem estruturado nos bastidores.',
        points: { backend: 2 },
      },
    ],
  },
  {
    text: 'O que é mais importante para você em um software?',
    answers: [
      {
        text: 'Ser fácil e agradável de usar.',
        points: { uiux: 2, frontend: 1 },
      },
      {
        text: 'Ser rápido, escalável e confiável.',
        points: { backend: 2, devops: 1 },
      },
      {
        text: 'Ser extremamente seguro e à prova de falhas.',
        points: { security: 2 },
      },
      { text: 'Ser divertido e engajador.', points: { gamedev: 2 } },
    ],
  },
  {
    text: 'Imagine que você está em uma equipe de tecnologia. Qual papel você gostaria de ter?',
    answers: [
      {
        text: 'O artista que dá vida às telas e interações.',
        points: { frontend: 2, gamedev: 1 },
      },
      {
        text: 'O arquiteto que constrói a fundação sólida do sistema.',
        points: { backend: 2 },
      },
      {
        text: 'O cientista que extrai ouro (informação) dos dados.',
        points: { data: 2 },
      },
      {
        text: 'O guardião que protege a fortaleza digital.',
        points: { security: 2 },
      },
    ],
  },
  {
    text: 'Seu foco principal ao trabalhar é em:',
    answers: [
      {
        text: 'Garantir que tudo funcione sem interrupções e de forma eficiente.',
        points: { devops: 3 },
      },
      {
        text: 'Criar uma narrativa e uma experiência que cativem as pessoas.',
        points: { gamedev: 2, uiux: 1 },
      },
      {
        text: "A lógica e a 'mágica' que acontecem por trás da interface.",
        points: { backend: 2 },
      },
      {
        text: 'Como as pessoas sentem e interagem com o produto.',
        points: { uiux: 2, frontend: 1 },
      },
    ],
  },
  {
    text: 'Qual destes ambientes de trabalho te parece mais atraente?',
    answers: [
      {
        text: 'Um estúdio criativo, discutindo cores, fontes e layouts.',
        points: { frontend: 1, uiux: 2 },
      },
      {
        text: 'Uma sala de controle, monitorando a saúde e performance de sistemas.',
        points: { devops: 3 },
      },
      {
        text: 'Um laboratório de dados, cercado por gráficos e estatísticas.',
        points: { data: 3 },
      },
      {
        text: 'Um ambiente de desenvolvimento de jogos, testando mecânicas e narrativas.',
        points: { gamedev: 3 },
      },
    ],
  },
  {
    text: 'O que você acha mais fascinante no mundo digital?',
    answers: [
      {
        text: 'A capacidade de conectar pessoas através de interfaces intuitivas.',
        points: { frontend: 2, uiux: 2 },
      },
      {
        text: 'A complexa rede de servidores e dados que o sustenta.',
        points: { backend: 2, devops: 1 },
      },
      {
        text: 'A habilidade de prever o futuro com base em dados do passado.',
        points: { data: 3 },
      },
      {
        text: "A constante 'guerra fria' entre atacantes e defensores.",
        points: { security: 3 },
      },
    ],
  },
  {
    text: 'Qual ferramenta de trabalho você se sentiria mais à vontade usando?',
    answers: [
      {
        text: 'Um software de design gráfico como Figma ou Photoshop.',
        points: { uiux: 3 },
      },
      {
        text: 'Um terminal de linha de comando com letras verdes em fundo preto.',
        points: { backend: 1, security: 2, devops: 2 },
      },
      {
        text: 'Uma planilha gigante cheia de números e fórmulas.',
        points: { data: 2 },
      },
      { text: 'Um motor de jogo com visualização 3D.', points: { gamedev: 3 } },
    ],
  },
  {
    text: 'Quando você assiste a um filme de ficção científica, o que mais chama sua atenção?',
    answers: [
      {
        text: 'As interfaces holográficas super avançadas.',
        points: { frontend: 2, uiux: 2 },
      },
      {
        text: 'A inteligência artificial que conversa e pensa por si mesma.',
        points: { data: 3 },
      },
      {
        text: 'O sistema de defesa cibernética da nave espacial.',
        points: { security: 2 },
      },
      {
        text: 'A física e as regras que governam aquele universo.',
        points: { gamedev: 2, backend: 1 },
      },
    ],
  },
  {
    text: 'Se um aplicativo está lento, qual é sua primeira suspeita?',
    answers: [
      {
        text: 'A interface está cheia de animações pesadas e imagens não otimizadas.',
        points: { frontend: 3 },
      },
      {
        text: 'A consulta ao banco de dados deve estar ineficiente.',
        points: { backend: 3 },
      },
      {
        text: 'Os servidores devem estar sobrecarregados ou mal configurados.',
        points: { devops: 3 },
      },
      {
        text: 'Pode ser um malware consumindo recursos.',
        points: { security: 2 },
      },
    ],
  },
  {
    text: 'Que tipo de leitura técnica te interessa mais?',
    answers: [
      {
        text: 'Um artigo sobre psicologia das cores e tipografia.',
        points: { uiux: 3 },
      },
      {
        text: 'A documentação de uma nova linguagem de programação.',
        points: { backend: 2 },
      },
      {
        text: 'Um estudo de caso sobre como a Netflix otimiza sua infraestrutura.',
        points: { devops: 2 },
      },
      {
        text: 'Um relatório detalhado sobre uma nova falha de segurança.',
        points: { security: 3 },
      },
    ],
  },
  {
    text: "Para você, um código 'bom' é um código...",
    answers: [
      {
        text: '...que produz uma experiência de usuário fluida e sem falhas.',
        points: { frontend: 2 },
      },
      {
        text: '...extremamente eficiente e que utiliza o mínimo de recursos.',
        points: { backend: 3 },
      },
      {
        text: '...que é fácil de implantar, monitorar e escalar.',
        points: { devops: 2 },
      },
      {
        text: '...que é blindado contra qualquer tipo de manipulação.',
        points: { security: 2 },
      },
    ],
  },
  {
    text: 'O que você prefere: criar as regras de um jogo ou a arte dele?',
    answers: [
      {
        text: 'As regras, a lógica e o balanceamento.',
        points: { gamedev: 3, backend: 1 },
      },
      {
        text: 'A arte, os personagens e a atmosfera visual.',
        points: { gamedev: 2, uiux: 1 },
      },
    ],
  },
  {
    text: 'Qual afirmação descreve melhor seu jeito de pensar?',
    answers: [
      {
        text: 'Eu penso visualmente, organizando ideias em mapas mentais e fluxogramas.',
        points: { uiux: 3 },
      },
      {
        text: 'Eu penso em sistemas, como peças de um motor que se encaixam.',
        points: { backend: 2, devops: 1 },
      },
      {
        text: 'Eu penso em probabilidades e estatísticas.',
        points: { data: 3 },
      },
      {
        text: 'Eu penso em estratégias, antecipando os movimentos de um oponente.',
        points: { security: 2 },
      },
    ],
  },
  {
    text: 'Um amigo te pede ajuda com um projeto. Qual seria sua contribuição ideal?',
    answers: [
      {
        text: 'Vou criar um protótipo interativo para visualizarmos a ideia.',
        points: { uiux: 2, frontend: 1 },
      },
      {
        text: 'Vou analisar os dados de mercado para ver se a ideia é viável.',
        points: { data: 3 },
      },
      {
        text: 'Vou configurar o ambiente de desenvolvimento e o servidor para começarmos.',
        points: { devops: 3 },
      },
      {
        text: 'Vou pesquisar os riscos de segurança e como podemos nos proteger.',
        points: { security: 2 },
      },
    ],
  },
  {
    text: 'O que te deixa mais frustrado em um site ou app?',
    answers: [
      {
        text: 'Botões que não funcionam ou que são difíceis de encontrar.',
        points: { frontend: 2, uiux: 2 },
      },
      {
        text: 'Lentidão para carregar informações ou realizar uma ação.',
        points: { backend: 2, devops: 1 },
      },
      {
        text: 'Pedir permissões demais ou parecer inseguro.',
        points: { security: 3 },
      },
      {
        text: 'Recomendações que não têm nada a ver comigo.',
        points: { data: 2 },
      },
    ],
  },
  {
    text: 'Qual destes desafios te parece mais interessante?',
    answers: [
      {
        text: 'Construir um sistema que suporte milhões de usuários simultaneamente.',
        points: { backend: 2, devops: 2 },
      },
      {
        text: 'Desenvolver um algoritmo que aprenda com o comportamento do usuário.',
        points: { data: 3 },
      },
      {
        text: 'Criar uma experiência de realidade virtual totalmente imersiva.',
        points: { gamedev: 3, frontend: 1 },
      },
      {
        text: 'Proteger a infraestrutura crítica de um país contra ciberataques.',
        points: { security: 3 },
      },
    ],
  },
  {
    text: 'Qual a sua relação com detalhes?',
    answers: [
      {
        text: 'Eu amo os mínimos detalhes visuais, como o espaçamento entre letras.',
        points: { uiux: 3 },
      },
      {
        text: 'Sou obcecado por otimização, cada milissegundo conta.',
        points: { backend: 2 },
      },
      {
        text: 'Presto atenção em logs e métricas para encontrar anomalias.',
        points: { devops: 2, security: 1 },
      },
      {
        text: 'Gosto de detalhes, mas foco mais no panorama geral e nos padrões.',
        points: { data: 2 },
      },
    ],
  },
  {
    text: 'Se a tecnologia fosse mágica, que tipo de mago você seria?',
    answers: [
      {
        text: 'Mago da Ilusão, criando visuais e experiências incríveis.',
        points: { frontend: 2, gamedev: 1 },
      },
      {
        text: 'Mago da Invocação, trazendo dados e informações de lugares distantes.',
        points: { backend: 2 },
      },
      {
        text: 'Mago da Adivinhação, prevendo o futuro através de padrões místicos (dados).',
        points: { data: 3 },
      },
      {
        text: 'Mago da Proteção, criando barreiras e escudos mágicos.',
        points: { security: 3 },
      },
    ],
  },
  {
    text: 'Qual o seu objetivo final ao criar algo?',
    answers: [
      {
        text: 'Que as pessoas achem fácil e delicioso de usar.',
        points: { uiux: 3 },
      },
      {
        text: 'Que seja robusto, confiável e funcione para sempre.',
        points: { backend: 2, devops: 1 },
      },
      {
        text: 'Que gere insights que ninguém nunca viu antes.',
        points: { data: 2 },
      },
      { text: 'Que seja uma fortaleza impenetrável.', points: { security: 2 } },
    ],
  },
  {
    text: 'Em um projeto em grupo, você geralmente é a pessoa que...',
    answers: [
      {
        text: '...desenha o plano no quadro branco para todos entenderem.',
        points: { uiux: 2 },
      },
      {
        text: '...organiza a estrutura de pastas e a configuração inicial.',
        points: { devops: 2 },
      },
      {
        text: "...faz as perguntas difíceis sobre 'como isso vai funcionar na prática?'.",
        points: { backend: 2 },
      },
      {
        text: '...pensa nos piores cenários e como evitá-los.',
        points: { security: 2 },
      },
    ],
  },
  {
    text: 'Qual destas habilidades você mais gostaria de dominar?',
    answers: [
      {
        text: 'A arte de contar histórias de forma interativa.',
        points: { gamedev: 3, uiux: 1 },
      },
      {
        text: 'A ciência de otimizar processos em larga escala.',
        points: { devops: 3 },
      },
      {
        text: "A capacidade de fazer um computador 'entender' a linguagem humana.",
        points: { data: 3 },
      },
      {
        text: 'A técnica de engenharia reversa para entender como algo funciona por dentro.',
        points: { security: 3, backend: 1 },
      },
    ],
  },
  {
    text: "Qual tipo de 'bastidores' te fascina mais?",
    answers: [
      {
        text: 'Os storyboards e concepts de um filme de animação.',
        points: { uiux: 2, gamedev: 1 },
      },
      {
        text: 'A sala de servidores de uma gigante da tecnologia.',
        points: { devops: 2, backend: 1 },
      },
      {
        text: 'O centro de operações de segurança de uma agência de inteligência.',
        points: { security: 3 },
      },
      {
        text: 'O laboratório de pesquisa de uma empresa de inteligência artificial.',
        points: { data: 2 },
      },
    ],
  },
  {
    text: 'O que é mais recompensador para você?',
    answers: [
      {
        text: 'Ver o rosto de alguém se iluminar ao usar algo que você criou.',
        points: { frontend: 2, uiux: 2 },
      },
      {
        text: 'Corrigir um bug que estava causando problemas para milhares de pessoas.',
        points: { backend: 2 },
      },
      {
        text: 'Descobrir um padrão nos dados que muda a direção da empresa.',
        points: { data: 3 },
      },
      {
        text: 'Impedir um ataque cibernético antes que ele cause danos.',
        points: { security: 3 },
      },
    ],
  },
  {
    text: 'Como você organiza suas ideias?',
    answers: [
      {
        text: 'Com post-its, cores e desenhos. Gosto de ver tudo visualmente.',
        points: { uiux: 3 },
      },
      {
        text: 'Em listas e tópicos, com uma estrutura lógica clara.',
        points: { backend: 2 },
      },
      { text: 'Em scripts e fluxos de automação.', points: { devops: 2 } },
      {
        text: 'Em diagramas de ameaças e cenários de risco.',
        points: { security: 2 },
      },
    ],
  },
  {
    text: 'Que tipo de jogo você prefere?',
    answers: [
      {
        text: 'Jogos com uma direção de arte impecável e uma interface limpa.',
        points: { uiux: 2, frontend: 1 },
      },
      {
        text: 'Jogos de estratégia complexos, com muitas variáveis para gerenciar.',
        points: { backend: 2, gamedev: 1 },
      },
      {
        text: 'Jogos de simulação e gerenciamento, baseados em estatísticas.',
        points: { data: 2 },
      },
      {
        text: "Jogos 'sandbox' onde eu posso quebrar as regras e testar os limites do sistema.",
        points: { security: 1, gamedev: 2 },
      },
    ],
  },
  {
    text: 'Se você pudesse ter um superpoder digital, qual seria?',
    answers: [
      {
        text: 'Dar vida a qualquer interface apenas com o pensamento.',
        points: { frontend: 2, uiux: 1 },
      },
      {
        text: 'Entender e otimizar qualquer sistema, por mais complexo que seja.',
        points: { backend: 2, devops: 1 },
      },
      {
        text: 'Ver o fluxo de dados do mundo todo em tempo real.',
        points: { data: 2, security: 1 },
      },
      {
        text: 'Criar mundos virtuais inteiros com o poder da imaginação.',
        points: { gamedev: 3 },
      },
    ],
  },
  {
    text: 'Finalmente, qual destes legados você gostaria de deixar?',
    answers: [
      {
        text: 'Ferramentas digitais que tornaram a vida das pessoas mais fácil e agradável.',
        points: { uiux: 2, frontend: 1 },
      },
      {
        text: 'Sistemas robustos e invisíveis que simplesmente funcionam, sustentando o mundo digital.',
        points: { backend: 2, devops: 2 },
      },
      {
        text: 'Descobertas e insights que ajudaram a humanidade a resolver grandes problemas.',
        points: { data: 3 },
      },
      {
        text: 'Um mundo digital mais seguro e confiável para todos.',
        points: { security: 3 },
      },
    ],
  },
]
