import type { Question } from './types'

// Revisadas em docs/REVISAO-PERGUNTAS.md. Para ver o equilíbrio por área:
// node docs/revisao-perguntas/simular.ts
export const QUESTIONS: Question[] = [
  {
    text: 'Numa tarde livre, só por curiosidade, o que você faria?',
    answers: [
      {
        text: 'Montaria uma página que muda de layout do celular para o computador',
        points: {
          frontend: 3,
        },
      },
      {
        text: 'Tentaria descobrir por que um site de compras aceita um cupom vencido',
        points: {
          qa: 3,
        },
      },
      {
        text: 'Cruzaria a planilha de gastos do mês para ver para onde vai o dinheiro',
        points: {
          data: 3,
        },
      },
      {
        text: 'Faria um joguinho de plataforma com um personagem que pula',
        points: {
          gamedev: 3,
        },
      },
    ],
  },
  {
    text: 'Você precisa melhorar um app de agendamento de consultas. Por onde começa?',
    answers: [
      {
        text: 'Converso com quem usa o app para entender onde as pessoas se perdem',
        points: {
          uiux: 3,
        },
      },
      {
        text: 'Reviso como os horários são guardados, para duas pessoas não marcarem o mesmo',
        points: {
          backend: 3,
        },
      },
      {
        text: 'Testo o fluxo inteiro marcando, desmarcando e remarcando de jeitos estranhos',
        points: {
          qa: 3,
        },
      },
      {
        text: 'Crio um assistente que entende pedidos como "quero a próxima terça de manhã"',
        points: {
          ai: 3,
        },
      },
    ],
  },
  {
    text: 'Qual destas notícias você leria até o fim?',
    answers: [
      {
        text: 'Como invasores entraram no sistema de uma empresa e vazaram dados',
        points: {
          security: 3,
        },
      },
      {
        text: 'Como uma empresa cortou pela metade o custo dos servidores',
        points: {
          devops: 3,
        },
      },
      {
        text: 'Como um banco ajustou um modelo de linguagem para atender clientes',
        points: {
          ai: 3,
        },
      },
      {
        text: 'Os bastidores da criação das fases de um jogo independente brasileiro',
        points: {
          gamedev: 3,
        },
      },
    ],
  },
  {
    text: 'Um site está lento. O que você gostaria de investigar?',
    answers: [
      {
        text: 'Imagens pesadas e scripts que travam a tela no celular',
        points: {
          frontend: 3,
        },
      },
      {
        text: 'Consultas ao banco de dados que demoram demais',
        points: {
          backend: 3,
        },
      },
      {
        text: 'Servidores sobrecarregados e a configuração da nuvem',
        points: {
          devops: 3,
        },
      },
      {
        text: 'Os dados de acesso, para ver em que horários e páginas a lentidão aparece',
        points: {
          data: 3,
        },
      },
    ],
  },
  {
    text: 'Qual ferramenta você teria mais vontade de aprender primeiro?',
    answers: [
      {
        text: 'Figma, para desenhar telas e protótipos',
        points: {
          uiux: 3,
        },
      },
      {
        text: 'SQL, para responder perguntas consultando dados',
        points: {
          data: 3,
        },
      },
      {
        text: 'Docker, para rodar um sistema do mesmo jeito em qualquer máquina',
        points: {
          devops: 3,
        },
      },
      {
        text: 'Playwright ou Cypress, para o computador testar o site sozinho',
        points: {
          qa: 3,
        },
      },
    ],
  },
  {
    text: 'Num trabalho em grupo, que papel você costuma assumir?',
    answers: [
      {
        text: 'Desenho o fluxo no quadro para todo mundo entender',
        points: {
          uiux: 3,
        },
      },
      {
        text: 'Pergunto "e se alguém tentar burlar?" e listo os riscos',
        points: {
          security: 2,
          qa: 1,
        },
      },
      {
        text: 'Confiro tudo antes da entrega e acho o que faltou',
        points: {
          qa: 3,
        },
      },
      {
        text: 'Organizo as regras e a estrutura que o resto do grupo vai usar',
        points: {
          backend: 3,
        },
      },
    ],
  },
  {
    text: 'O que dá mais satisfação ao terminar um trabalho?',
    answers: [
      {
        text: 'Ver a tela funcionando igual no celular e no computador',
        points: {
          frontend: 3,
        },
      },
      {
        text: 'Um gráfico que mostra algo que ninguém tinha percebido',
        points: {
          data: 3,
        },
      },
      {
        text: 'Um sistema que vai ao ar sozinho, sem ninguém precisar mexer',
        points: {
          devops: 3,
        },
      },
      {
        text: 'Uma fase de jogo que as pessoas querem jogar de novo',
        points: {
          gamedev: 3,
        },
      },
    ],
  },
  {
    text: 'Qual problema você gostaria de resolver?',
    answers: [
      {
        text: 'Um formulário que quem usa leitor de tela não consegue preencher',
        points: {
          frontend: 2,
          uiux: 1,
        },
      },
      {
        text: 'Contas de clientes sendo invadidas com senhas vazadas',
        points: {
          security: 3,
        },
      },
      {
        text: 'Um chatbot que inventa respostas sobre a política de trocas da loja',
        points: {
          ai: 3,
        },
      },
      {
        text: 'Um pagamento que às vezes é cobrado duas vezes',
        points: {
          backend: 2,
          qa: 1,
        },
      },
    ],
  },
  {
    text: 'Como você prefere aprender algo novo?',
    answers: [
      {
        text: 'Recriando uma tela que admiro para entender como ela foi feita',
        points: {
          frontend: 3,
        },
      },
      {
        text: 'Desmontando algo para ver como funciona por dentro e onde quebra',
        points: {
          security: 3,
        },
      },
      {
        text: 'Fazendo um protótipo rápido e pedindo para alguém usar',
        points: {
          uiux: 3,
        },
      },
      {
        text: 'Testando instruções num modelo de IA até achar o jeito certo de pedir',
        points: {
          ai: 3,
        },
      },
    ],
  },
  {
    text: 'Que tipo de erro mais incomoda você?',
    answers: [
      {
        text: 'Um botão que muda de lugar e faz a pessoa clicar errado',
        points: {
          uiux: 3,
        },
      },
      {
        text: 'Um número que aparece diferente em dois relatórios',
        points: {
          data: 3,
        },
      },
      {
        text: 'Um bug que volta depois de ter sido corrigido',
        points: {
          qa: 3,
        },
      },
      {
        text: 'Uma senha guardada sem proteção nenhuma',
        points: {
          security: 3,
        },
      },
    ],
  },
  {
    text: 'Qual destes projetos você gostaria de ter no portfólio?',
    answers: [
      {
        text: 'Um app de lista de compras que funciona no celular, mesmo sem internet',
        points: {
          frontend: 3,
        },
      },
      {
        text: 'Uma API que outros projetos usam para calcular frete a partir do CEP',
        points: {
          backend: 3,
        },
      },
      {
        text: 'Um painel com os dados de saúde pública da sua cidade',
        points: {
          data: 3,
        },
      },
      {
        text: 'Um jogo curto feito numa game jam',
        points: {
          gamedev: 3,
        },
      },
    ],
  },
  {
    text: 'Imagine um dia tranquilo de trabalho. O que você está fazendo?',
    answers: [
      {
        text: 'Escrevendo testes automáticos para uma parte nova do sistema',
        points: {
          qa: 3,
        },
      },
      {
        text: 'Deixando mais rápida uma rota da API',
        points: {
          backend: 3,
        },
      },
      {
        text: 'Ajustando o monitoramento para avisar antes de o sistema cair',
        points: {
          devops: 3,
        },
      },
      {
        text: 'Revisando registros de acesso em busca de algo suspeito',
        points: {
          security: 3,
        },
      },
    ],
  },
  {
    text: 'O que mais chama sua atenção num jogo?',
    answers: [
      {
        text: 'As regras e o equilíbrio, que deixam o desafio justo',
        points: {
          gamedev: 3,
        },
      },
      {
        text: 'Os menus e o mapa, que deixam tudo fácil de entender',
        points: {
          uiux: 3,
        },
      },
      {
        text: 'Inimigos que parecem aprender com o seu jeito de jogar',
        points: {
          ai: 2,
          gamedev: 1,
        },
      },
      {
        text: 'As falhas que permitem trapacear, e como os criadores fecham essas brechas',
        points: {
          security: 2,
          qa: 1,
        },
      },
    ],
  },
  {
    text: 'Uma empresa pede sua ajuda. Qual problema você escolhe?',
    answers: [
      {
        text: 'Os clientes desistem do cadastro na metade',
        points: {
          uiux: 3,
        },
      },
      {
        text: 'Ninguém sabe quais produtos dão lucro',
        points: {
          data: 3,
        },
      },
      {
        text: 'O site cai toda Black Friday',
        points: {
          devops: 3,
        },
      },
      {
        text: 'O atendimento perde horas respondendo as mesmas dúvidas',
        points: {
          ai: 3,
        },
      },
    ],
  },
  {
    text: 'O que você gostaria de dominar daqui a um ano?',
    answers: [
      {
        text: 'JavaScript e uma biblioteca de interfaces, como React',
        points: {
          frontend: 3,
        },
      },
      {
        text: 'Python para criar e avaliar modelos de aprendizado de máquina',
        points: {
          ai: 2,
          data: 1,
        },
      },
      {
        text: 'Redes e Linux, para entender como os ataques acontecem',
        points: {
          security: 3,
        },
      },
      {
        text: 'Unity ou Godot, para criar jogos',
        points: {
          gamedev: 3,
        },
      },
    ],
  },
  {
    text: 'Quando um sistema quebra, que parte da investigação você prefere?',
    answers: [
      {
        text: 'Repetir o problema passo a passo até ele acontecer sempre',
        points: {
          qa: 3,
        },
      },
      {
        text: 'Seguir o caminho dos dados entre o servidor e o banco',
        points: {
          backend: 3,
        },
      },
      {
        text: 'Olhar os gráficos dos servidores na hora da queda',
        points: {
          devops: 3,
        },
      },
      {
        text: 'Descobrir se alguém causou a falha de propósito',
        points: {
          security: 3,
        },
      },
    ],
  },
  {
    text: 'Qual frase parece mais com você?',
    answers: [
      {
        text: 'Eu reparo quando um espaçamento está torto',
        points: {
          uiux: 2,
          frontend: 1,
        },
      },
      {
        text: 'Eu desconfio de número que ninguém conferiu',
        points: {
          data: 3,
        },
      },
      {
        text: 'Eu automatizo qualquer coisa que preciso fazer duas vezes',
        points: {
          devops: 3,
        },
      },
      {
        text: 'Eu quero ver até onde dá para ensinar uma máquina',
        points: {
          ai: 3,
        },
      },
    ],
  },
  {
    text: 'Uma amiga vai abrir uma loja online. Como você ajudaria?',
    answers: [
      {
        text: 'Monto as páginas da loja e deixo tudo rápido no celular',
        points: {
          frontend: 3,
        },
      },
      {
        text: 'Faço o sistema de pedidos, estoque e pagamento',
        points: {
          backend: 3,
        },
      },
      {
        text: 'Testo a compra inteira antes da inauguração, com cartões e endereços de teste',
        points: {
          qa: 3,
        },
      },
      {
        text: 'Configuro proteções contra fraude e invasão',
        points: {
          security: 3,
        },
      },
    ],
  },
  {
    text: 'Qual destes temas você estudaria por conta própria?',
    answers: [
      {
        text: 'Como as pessoas leem uma tela e o que faz alguém se perder nela',
        points: {
          uiux: 3,
        },
      },
      {
        text: 'Estatística e como não tirar conclusões erradas de dados',
        points: {
          data: 3,
        },
      },
      {
        text: 'Como funcionam os modelos de linguagem e onde eles erram',
        points: {
          ai: 3,
        },
      },
      {
        text: 'Física e animação de personagens',
        points: {
          gamedev: 3,
        },
      },
    ],
  },
  {
    text: 'Qual parte de um app você gostaria de construir?',
    answers: [
      {
        text: 'A tela de cadastro, com validação e mensagens de erro claras',
        points: {
          frontend: 3,
        },
      },
      {
        text: 'O login e as permissões de cada pessoa',
        points: {
          backend: 2,
          security: 1,
        },
      },
      {
        text: 'O processo que testa e publica cada nova versão automaticamente',
        points: {
          devops: 2,
          qa: 1,
        },
      },
      {
        text: 'A busca que entende o que a pessoa quis dizer, mesmo com erro de digitação',
        points: {
          ai: 3,
        },
      },
    ],
  },
  {
    text: 'Num hackathon de uma semana, o que você entregaria?',
    answers: [
      {
        text: 'Um protótipo navegável com as telas principais',
        points: {
          uiux: 3,
        },
      },
      {
        text: 'Uma previsão de demanda feita com dados públicos',
        points: {
          data: 2,
          ai: 1,
        },
      },
      {
        text: 'Um jogo simples com uma mecânica original',
        points: {
          gamedev: 3,
        },
      },
      {
        text: 'Os testes que garantiram que a demonstração não quebrasse no palco',
        points: {
          qa: 3,
        },
      },
    ],
  },
  {
    text: 'O que você faria com uma pesquisa respondida por mil pessoas?',
    answers: [
      {
        text: 'Limparia as respostas e faria gráficos para comparar grupos',
        points: {
          data: 3,
        },
      },
      {
        text: 'Usaria IA para agrupar as respostas abertas por tema',
        points: {
          ai: 3,
        },
      },
      {
        text: 'Garantiria que ninguém pudesse ser identificado pelos dados',
        points: {
          security: 3,
        },
      },
      {
        text: 'Faria uma página para as pessoas explorarem os resultados',
        points: {
          frontend: 2,
          uiux: 1,
        },
      },
    ],
  },
  {
    text: 'Qual elogio você gostaria de ouvir no trabalho?',
    answers: [
      {
        text: '"Ficou tão fácil de usar que ninguém precisou de ajuda"',
        points: {
          uiux: 3,
        },
      },
      {
        text: '"Esse sistema aguenta qualquer volume"',
        points: {
          backend: 2,
          devops: 1,
        },
      },
      {
        text: '"Desde que você chegou, nenhum bug grave chegou aos clientes"',
        points: {
          qa: 3,
        },
      },
      {
        text: '"O jogo ficou muito divertido"',
        points: {
          gamedev: 3,
        },
      },
    ],
  },
  {
    text: 'Qual destas tarefas parece menos chata para você?',
    answers: [
      {
        text: 'Ler a documentação de uma API para integrar dois sistemas',
        points: {
          backend: 3,
        },
      },
      {
        text: 'Configurar servidores e permissões na nuvem',
        points: {
          devops: 3,
        },
      },
      {
        text: 'Comparar respostas de modelos de IA para escolher o melhor',
        points: {
          ai: 3,
        },
      },
      {
        text: 'Revisar uma lista de verificação antes de cada entrega',
        points: {
          qa: 3,
        },
      },
    ],
  },
  {
    text: 'Que bastidor você gostaria de conhecer?',
    answers: [
      {
        text: 'A sala onde uma empresa acompanha tentativas de ataque em tempo real',
        points: {
          security: 3,
        },
      },
      {
        text: 'O estúdio onde um jogo é testado por jogadores pela primeira vez',
        points: {
          gamedev: 2,
          uiux: 1,
        },
      },
      {
        text: 'A equipe que mantém o app de um banco no ar o dia inteiro',
        points: {
          devops: 3,
        },
      },
      {
        text: 'A equipe que mede quando uma IA está errando',
        points: {
          ai: 2,
          qa: 1,
        },
      },
    ],
  },
  {
    text: 'Como você costuma organizar suas ideias?',
    answers: [
      {
        text: 'Em rascunhos e desenhos de telas',
        points: {
          uiux: 3,
        },
      },
      {
        text: 'Em tabelas, com colunas e filtros',
        points: {
          data: 3,
        },
      },
      {
        text: 'Em listas de casos, incluindo os que podem dar errado',
        points: {
          qa: 3,
        },
      },
      {
        text: 'Em diagramas de como as partes de um sistema conversam',
        points: {
          backend: 3,
        },
      },
    ],
  },
  {
    text: 'Qual destas habilidades você gostaria de ter?',
    answers: [
      {
        text: 'Transformar qualquer desenho em uma tela funcionando',
        points: {
          frontend: 3,
        },
      },
      {
        text: 'Pensar como quem ataca para proteger um sistema',
        points: {
          security: 3,
        },
      },
      {
        text: 'Fazer uma aplicação aguentar um milhão de pessoas ao mesmo tempo',
        points: {
          devops: 2,
          backend: 1,
        },
      },
      {
        text: 'Criar personagens com comportamento próprio',
        points: {
          gamedev: 3,
        },
      },
    ],
  },
  {
    text: 'Em qual destes trabalhos você se vê daqui a alguns anos?',
    answers: [
      {
        text: 'Fazendo apps de celular que muita gente usa',
        points: {
          frontend: 3,
        },
      },
      {
        text: 'Construindo o sistema por trás de um serviço de pagamentos',
        points: {
          backend: 3,
        },
      },
      {
        text: 'Ajudando uma empresa a decidir com base em dados',
        points: {
          data: 3,
        },
      },
      {
        text: 'Criando produtos que usam IA para resolver problemas reais',
        points: {
          ai: 3,
        },
      },
    ],
  },
  {
    text: 'Uma versão nova do app vai ao ar amanhã. O que mais preocupa você?',
    answers: [
      {
        text: 'Se as pessoas vão entender o que mudou na tela',
        points: {
          uiux: 3,
        },
      },
      {
        text: 'Se testamos os casos mais estranhos',
        points: {
          qa: 3,
        },
      },
      {
        text: 'Se dá para voltar à versão anterior em minutos',
        points: {
          devops: 3,
        },
      },
      {
        text: 'Se alguma mudança abriu uma brecha para ataques',
        points: {
          security: 3,
        },
      },
    ],
  },
  {
    text: 'Que legado você gostaria de deixar?',
    answers: [
      {
        text: 'Ferramentas que qualquer pessoa usa sem precisar de ajuda',
        points: {
          uiux: 2,
          frontend: 1,
        },
      },
      {
        text: 'Sistemas invisíveis que simplesmente funcionam',
        points: {
          backend: 2,
          devops: 1,
        },
      },
      {
        text: 'Jogos que marcaram a infância de alguém',
        points: {
          gamedev: 3,
        },
      },
      {
        text: 'Uma IA que ajuda as pessoas sem enganá-las',
        points: {
          ai: 3,
        },
      },
    ],
  },
]
