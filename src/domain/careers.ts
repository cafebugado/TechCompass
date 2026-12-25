import type { Career, CareerInfo } from './types'

export const CAREER_INFO: Record<Career, CareerInfo> = {
  frontend: {
    title: 'Desenvolvimento Front-End e Mobile',
    description:
      'Constrói as telas de sites e apps com que as pessoas interagem, no navegador e no celular.',
    activities: [
      'Transforma o desenho das telas em código, com HTML, CSS e JavaScript',
      'Usa bibliotecas como React, e React Native ou Flutter no celular',
      'Cuida para a tela funcionar em qualquer tamanho e com leitor de tela',
      'Deixa as páginas rápidas mesmo em conexões lentas',
    ],
  },
  backend: {
    title: 'Desenvolvimento Back-End',
    description:
      'Constrói a parte que roda no servidor: regras do negócio, banco de dados e as APIs que as telas usam.',
    activities: [
      'Escreve APIs com linguagens como Java, C#, Python, Go ou Node.js',
      'Modela e consulta bancos de dados',
      'Integra sistemas, como pagamento, frete e envio de e-mail',
      'Garante que os dados fiquem corretos mesmo com muita gente usando',
    ],
  },
  data: {
    title: 'Análise e Engenharia de Dados',
    description:
      'Organiza e analisa dados para responder perguntas e apoiar decisões.',
    activities: [
      'Consulta dados com SQL e planilhas',
      'Monta painéis e relatórios',
      'Limpa e confere dados antes de tirar conclusões',
      'Cria rotinas que juntam dados de vários sistemas num lugar só',
    ],
  },
  ai: {
    title: 'IA Aplicada',
    description:
      'Constrói produtos e funcionalidades que usam modelos de IA, como assistentes, buscas e classificadores.',
    activities: [
      'Integra modelos de linguagem a sistemas, com instruções e dados da empresa',
      'Mede quando o modelo erra e ajusta até ele errar menos',
      'Treina e avalia modelos de aprendizado de máquina com Python',
      'Cuida de custo, privacidade e de respostas inventadas pelo modelo',
    ],
  },
  security: {
    title: 'Segurança da Informação',
    description: 'Protege sistemas e dados contra ataques e vazamentos.',
    activities: [
      'Procura falhas antes que alguém mal-intencionado as encontre',
      'Acompanha registros e alertas em busca de atividade suspeita',
      'Define como senhas, acessos e dados pessoais são protegidos',
      'Responde a incidentes e explica o que aconteceu',
    ],
  },
  devops: {
    title: 'DevOps e Cloud',
    description: 'Cuida de como os sistemas são publicados e mantidos no ar.',
    activities: [
      'Configura servidores e serviços na nuvem',
      'Automatiza testes e publicação de novas versões',
      'Monitora os sistemas e é avisado antes de algo cair',
      'Reduz custos e prepara o sistema para picos de acesso',
    ],
  },
  qa: {
    title: 'Qualidade de Software (QA)',
    description:
      'Garante que o software funcione como deveria antes de chegar às pessoas.',
    activities: [
      'Planeja e executa testes, incluindo os casos estranhos',
      'Escreve testes automáticos com ferramentas como Playwright e Cypress',
      'Descreve bugs de um jeito que qualquer pessoa consiga reproduzir',
      'Acompanha a qualidade de cada versão e o que voltou a quebrar',
    ],
  },
  gamedev: {
    title: 'Desenvolvimento de Jogos',
    description:
      'Cria jogos, das regras e mecânicas ao código que faz tudo funcionar.',
    activities: [
      'Programa mecânicas com motores como Unity e Godot',
      'Ajusta regras e dificuldade para o desafio ficar justo',
      'Trabalha com arte, som e animação de personagens',
      'Testa com jogadores e muda o jogo a partir do que observa',
    ],
  },
  uiux: {
    title: 'Design de UI/UX',
    description: 'Entende as pessoas e desenha produtos fáceis de usar.',
    activities: [
      'Conversa com quem usa o produto e observa onde as pessoas se perdem',
      'Desenha fluxos, telas e protótipos no Figma',
      'Define textos, cores e tipografia da interface',
      'Testa os protótipos com pessoas antes de virar código',
    ],
  },
}
