import type { Career, CareerInfo } from './types'

export const CAREER_INFO: Record<Career, CareerInfo> = {
  frontend: {
    title: 'Desenvolvimento Front-End',
    description:
      'Você tem um olho para o design e gosta de criar experiências que as pessoas possam ver e interagir. Sua paixão é transformar ideias em interfaces bonitas e funcionais.',
    activities: [
      'Cria a parte visual de sites e aplicativos com a qual o usuário interage.',
      'Usa linguagens como HTML, CSS e JavaScript para construir layouts, animações e funcionalidades.',
      'Trabalha em conjunto com designers (UI/UX) para garantir a melhor experiência de usuário.',
      'Se preocupa com a responsividade, ou seja, se o site funciona bem em celulares, tablets e desktops.',
    ],
  },
  backend: {
    title: 'Desenvolvimento Back-End',
    description:
      "Você é um pensador lógico que adora construir os 'motores' que fazem tudo funcionar. A estrutura, os dados e a performance do sistema são o seu playground.",
    activities: [
      'Constrói a lógica do servidor, bancos de dados e APIs que alimentam o Front-End.',
      'Trabalha com linguagens como Python, Java, C#, Node.js, entre outras.',
      'Garante que os dados sejam armazenados, processados e entregues de forma segura e eficiente.',
      'É responsável pela performance, escalabilidade e estabilidade da aplicação.',
    ],
  },
  data: {
    title: 'Ciência de Dados & IA',
    description:
      'Você é uma pessoa analítica, curiosa e que adora encontrar respostas em meio a números e informações. Transformar dados brutos em conhecimento e previsões é o que te move.',
    activities: [
      'Coleta, limpa e analisa grandes volumes de dados para extrair insights valiosos.',
      'Cria modelos de Machine Learning e Inteligência Artificial para fazer previsões e automatizar decisões.',
      'Utiliza ferramentas estatísticas e linguagens como Python e R.',
      'Ajuda empresas a tomar decisões mais inteligentes baseadas em evidências.',
    ],
  },
  security: {
    title: 'Segurança da Informação (Cybersecurity)',
    description:
      'Você tem uma mente estratégica e gosta de pensar como um adversário para proteger sistemas. Encontrar e corrigir vulnerabilidades antes que elas sejam exploradas é a sua especialidade.',
    activities: [
      'Protege sistemas, redes e dados contra ataques cibernéticos e acessos não autorizados.',
      'Realiza testes de invasão (pentest) para encontrar falhas de segurança.',
      'Monitora sistemas em busca de atividades suspeitas e responde a incidentes.',
      'Cria políticas e implementa ferramentas para garantir a segurança da informação.',
    ],
  },
  devops: {
    title: 'Infraestrutura & DevOps',
    description:
      'Você é um construtor de pontes, conectando o desenvolvimento de software com a operação de sistemas. Sua meta é automatizar tudo, garantindo entregas rápidas, eficientes e confiáveis.',
    activities: [
      'Automatiza o processo de construção, teste e implantação de software (CI/CD).',
      'Gerencia a infraestrutura de servidores, muitas vezes em nuvem (AWS, Azure, Google Cloud).',
      'Monitora a performance e a saúde dos sistemas para garantir que estejam sempre no ar.',
      'Trabalha para melhorar a colaboração entre as equipes de desenvolvimento e operações.',
    ],
  },
  gamedev: {
    title: 'Desenvolvimento de Jogos',
    description:
      'Você é uma pessoa criativa e técnica, apaixonada por contar histórias e criar mundos interativos. Sua motivação é construir experiências que divirtam e engajem as pessoas.',
    activities: [
      'Programa a lógica, mecânicas e funcionalidades de um jogo.',
      "Utiliza 'engines' (motores) de jogos como Unity ou Unreal Engine.",
      'Trabalha com artistas, designers e roteiristas para dar vida à visão do jogo.',
      'Otimiza o jogo para garantir que ele rode bem em diferentes plataformas (PC, consoles, mobile).',
    ],
  },
  uiux: {
    title: 'Design de UI/UX',
    description:
      'Você é empático e centrado no ser humano. Sua paixão é entender as necessidades das pessoas e desenhar produtos digitais que sejam não apenas bonitos, mas incrivelmente fáceis e prazerosos de usar.',
    activities: [
      'Pesquisa o público-alvo para entender seus comportamentos e necessidades (UX Research).',
      'Cria fluxos de navegação, protótipos e wireframes para planejar a estrutura da aplicação (UX Design).',
      'Desenha a interface visual do produto, incluindo cores, tipografia e ícones (UI Design).',
      'Realiza testes de usabilidade para garantir que o design seja intuitivo e eficiente.',
    ],
  },
}
