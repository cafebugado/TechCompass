# Revisão das perguntas e das áreas

Proposta para revisão da comunidade. Nada aqui está no app ainda: depois que
este documento for aprovado, um PR separado leva as perguntas para o código.

Os dados da proposta ficam em
[revisao-perguntas/perguntas.json](revisao-perguntas/perguntas.json). Para
conferir o equilíbrio depois de mudar qualquer resposta ou ponto:

```bash
node docs/revisao-perguntas/simular.ts
```

## Resumo

- De 7 para 9 áreas: entram **QA** e **IA aplicada**. Dados passa a cuidar só
  de análise e engenharia de dados.
- Mobile fica dentro de Front-End, e Cloud dentro de DevOps.
- Continuam 30 perguntas, agora todas com 4 respostas.
- As perguntas falam de tarefas e situações de trabalho, não de metáforas como
  mago, superpoder ou filme de ficção.
- Front-End e UI/UX passam a se separar: dividem 4 respostas em vez de 14.
- A simulação passa nas duas regras de equilíbrio do projeto, com os limites
  ajustados para 9 áreas.

## Por que mudar

Problemas do conjunto atual:

- **Front-End e UI/UX quase não se separam.** Das 19 respostas que pontuam
  Front-End, só 2 são exclusivas, e 14 também pontuam UI/UX. O teste não
  distingue quem gosta de programar telas de quem gosta de desenhá-las.
- **A pergunta 15 tem só 2 respostas, e as duas pontuam Jogos.** Ela só ajuda
  quem já gosta de jogos.
- **Algumas respostas são clichê ou passam uma ideia errada da área:**
  "terminal com letras verdes em fundo preto", "fortaleza impenetrável" e
  "pode ser um malware" como causa de um app lento.
- **Muitas perguntas são metáforas.** Mago, superpoder e filme de ficção
  dizem pouco sobre o dia a dia, e quem está começando decide melhor com
  tarefas concretas.
- **IA aparece só como ciência de dados.** Construir produtos com modelos de
  linguagem virou um trabalho comum e não tinha lugar no teste.
- **Não havia QA**, uma porta de entrada comum e diferente das outras áreas.

## Critérios usados

- Toda pergunta tem 4 respostas, cada uma ligada a uma área diferente.
- Cada área aparece em 13 a 18 respostas, quase sempre como a de maior ponto.
- A maioria das respostas pontua uma área só, com 3 pontos. Quando há
  sobreposição real entre áreas, a resposta dá 2 pontos à principal e 1 à
  vizinha.
- As respostas descrevem algo que a pessoa faria, leria ou gostaria de
  resolver. Nenhuma exige conhecer termos técnicos para ser entendida.
- Sem exclamação, sem emoji e sem frases sobre talento ou personalidade.

## As 9 áreas

Títulos, nomes curtos para a rosa dos ventos e textos do resultado. Os textos
atuais das 7 áreas antigas também foram revistos.

### Desenvolvimento Front-End e Mobile (Front-End)

Constrói as telas de sites e apps com que as pessoas interagem, no navegador e
no celular.

- Transforma o desenho das telas em código, com HTML, CSS e JavaScript
- Usa bibliotecas como React, e React Native ou Flutter no celular
- Cuida para a tela funcionar em qualquer tamanho e com leitor de tela
- Deixa as páginas rápidas mesmo em conexões lentas

### Desenvolvimento Back-End (Back-End)

Constrói a parte que roda no servidor: regras do negócio, banco de dados e as
APIs que as telas usam.

- Escreve APIs com linguagens como Java, C#, Python, Go ou Node.js
- Modela e consulta bancos de dados
- Integra sistemas, como pagamento, frete e envio de e-mail
- Garante que os dados fiquem corretos mesmo com muita gente usando

### Análise e Engenharia de Dados (Dados)

Organiza e analisa dados para responder perguntas e apoiar decisões.

- Consulta dados com SQL e planilhas
- Monta painéis e relatórios
- Limpa e confere dados antes de tirar conclusões
- Cria rotinas que juntam dados de vários sistemas num lugar só

### IA Aplicada (IA)

Constrói produtos e funcionalidades que usam modelos de IA, como assistentes,
buscas e classificadores.

- Integra modelos de linguagem a sistemas, com instruções e dados da empresa
- Mede quando o modelo erra e ajusta até ele errar menos
- Treina e avalia modelos de aprendizado de máquina com Python
- Cuida de custo, privacidade e de respostas inventadas pelo modelo

### Segurança da Informação (Segurança)

Protege sistemas e dados contra ataques e vazamentos.

- Procura falhas antes que alguém mal-intencionado as encontre
- Acompanha registros e alertas em busca de atividade suspeita
- Define como senhas, acessos e dados pessoais são protegidos
- Responde a incidentes e explica o que aconteceu

### DevOps e Cloud (DevOps)

Cuida de como os sistemas são publicados e mantidos no ar.

- Configura servidores e serviços na nuvem
- Automatiza testes e publicação de novas versões
- Monitora os sistemas e é avisado antes de algo cair
- Reduz custos e prepara o sistema para picos de acesso

### Qualidade de Software (QA)

Garante que o software funcione como deveria antes de chegar às pessoas.

- Planeja e executa testes, incluindo os casos estranhos
- Escreve testes automáticos com ferramentas como Playwright e Cypress
- Descreve bugs de um jeito que qualquer pessoa consiga reproduzir
- Acompanha a qualidade de cada versão e o que voltou a quebrar

### Desenvolvimento de Jogos (Jogos)

Cria jogos, das regras e mecânicas ao código que faz tudo funcionar.

- Programa mecânicas com motores como Unity e Godot
- Ajusta regras e dificuldade para o desafio ficar justo
- Trabalha com arte, som e animação de personagens
- Testa com jogadores e muda o jogo a partir do que observa

### Design de UI/UX (UI/UX)

Entende as pessoas e desenha produtos fáceis de usar.

- Conversa com quem usa o produto e observa onde as pessoas se perdem
- Desenha fluxos, telas e protótipos no Figma
- Define textos, cores e tipografia da interface
- Testa os protótipos com pessoas antes de virar código

## Equilíbrio

Simulação com a mesma pontuação do app, em 20 mil testes respondidos ao acaso.
Com 9 áreas, o equilíbrio perfeito seria 11,1% por área. Os limites propostos
são os atuais (10% a 19% para 7 áreas) convertidos para 9: de 0,7/N a 1,33/N,
ou seja, 7,8% a 14,8%.

"Perfil forte" é quem sempre escolhe a resposta com mais pontos de uma área.
A regra exige que essa pessoa receba a área em 100% dos casos.

| Área        | Respostas | Sozinha | Maior ponto | Vence ao acaso | Perfil forte |
| ----------- | --------- | ------- | ----------- | -------------- | ------------ |
| Front-End   | 14        | 10      | 12          | 11,1%          | 100%         |
| Back-End    | 15        | 10      | 14          | 11,7%          | 100%         |
| Dados       | 14        | 12      | 13          | 10,9%          | 100%         |
| IA aplicada | 16        | 12      | 15          | 10,9%          | 100%         |
| Segurança   | 15        | 12      | 14          | 11,0%          | 100%         |
| DevOps      | 15        | 11      | 13          | 11,0%          | 100%         |
| QA          | 18        | 13      | 13          | 11,0%          | 100%         |
| Jogos       | 13        | 11      | 12          | 10,8%          | 100%         |
| UI/UX       | 17        | 12      | 14          | 11,6%          | 100%         |

## Perguntas propostas

No app, a ordem das respostas continua fixa. A área de cada letra muda de
pergunta para pergunta, para não criar padrão.

### 1. Numa tarde livre, só por curiosidade, o que você faria?

| Resposta                                                                  | Pontos      |
| ------------------------------------------------------------------------- | ----------- |
| A. Montaria uma página que muda de layout do celular para o computador    | Front-End 3 |
| B. Tentaria descobrir por que um site de compras aceita um cupom vencido  | QA 3        |
| C. Cruzaria a planilha de gastos do mês para ver para onde vai o dinheiro | Dados 3     |
| D. Faria um joguinho de plataforma com um personagem que pula             | Jogos 3     |

### 2. Você precisa melhorar um app de agendamento de consultas. Por onde começa?

| Resposta                                                                         | Pontos     |
| -------------------------------------------------------------------------------- | ---------- |
| A. Converso com quem usa o app para entender onde as pessoas se perdem           | UI/UX 3    |
| B. Reviso como os horários são guardados, para duas pessoas não marcarem o mesmo | Back-End 3 |
| C. Testo o fluxo inteiro marcando, desmarcando e remarcando de jeitos estranhos  | QA 3       |
| D. Crio um assistente que entende pedidos como "quero a próxima terça de manhã"  | IA 3       |

### 3. Qual destas notícias você leria até o fim?

| Resposta                                                                 | Pontos      |
| ------------------------------------------------------------------------ | ----------- |
| A. Como invasores entraram no sistema de uma empresa e vazaram dados     | Segurança 3 |
| B. Como uma empresa cortou pela metade o custo dos servidores            | DevOps 3    |
| C. Como um banco ajustou um modelo de linguagem para atender clientes    | IA 3        |
| D. Os bastidores da criação das fases de um jogo independente brasileiro | Jogos 3     |

### 4. Um site está lento. O que você gostaria de investigar?

| Resposta                                                                     | Pontos      |
| ---------------------------------------------------------------------------- | ----------- |
| A. Imagens pesadas e scripts que travam a tela no celular                    | Front-End 3 |
| B. Consultas ao banco de dados que demoram demais                            | Back-End 3  |
| C. Servidores sobrecarregados e a configuração da nuvem                      | DevOps 3    |
| D. Os dados de acesso, para ver em que horários e páginas a lentidão aparece | Dados 3     |

### 5. Qual ferramenta você teria mais vontade de aprender primeiro?

| Resposta                                                            | Pontos   |
| ------------------------------------------------------------------- | -------- |
| A. Figma, para desenhar telas e protótipos                          | UI/UX 3  |
| B. SQL, para responder perguntas consultando dados                  | Dados 3  |
| C. Docker, para rodar um sistema do mesmo jeito em qualquer máquina | DevOps 3 |
| D. Playwright ou Cypress, para o computador testar o site sozinho   | QA 3     |

### 6. Num trabalho em grupo, que papel você costuma assumir?

| Resposta                                                          | Pontos            |
| ----------------------------------------------------------------- | ----------------- |
| A. Desenho o fluxo no quadro para todo mundo entender             | UI/UX 3           |
| B. Pergunto "e se alguém tentar burlar?" e listo os riscos        | Segurança 2, QA 1 |
| C. Confiro tudo antes da entrega e acho o que faltou              | QA 3              |
| D. Organizo as regras e a estrutura que o resto do grupo vai usar | Back-End 3        |

### 7. O que dá mais satisfação ao terminar um trabalho?

| Resposta                                                        | Pontos      |
| --------------------------------------------------------------- | ----------- |
| A. Ver a tela funcionando igual no celular e no computador      | Front-End 3 |
| B. Um gráfico que mostra algo que ninguém tinha percebido       | Dados 3     |
| C. Um sistema que vai ao ar sozinho, sem ninguém precisar mexer | DevOps 3    |
| D. Uma fase de jogo que as pessoas querem jogar de novo         | Jogos 3     |

### 8. Qual problema você gostaria de resolver?

| Resposta                                                               | Pontos               |
| ---------------------------------------------------------------------- | -------------------- |
| A. Um formulário que quem usa leitor de tela não consegue preencher    | Front-End 2, UI/UX 1 |
| B. Contas de clientes sendo invadidas com senhas vazadas               | Segurança 3          |
| C. Um chatbot que inventa respostas sobre a política de trocas da loja | IA 3                 |
| D. Um pagamento que às vezes é cobrado duas vezes                      | Back-End 2, QA 1     |

### 9. Como você prefere aprender algo novo?

| Resposta                                                                 | Pontos      |
| ------------------------------------------------------------------------ | ----------- |
| A. Recriando uma tela que admiro para entender como ela foi feita        | Front-End 3 |
| B. Desmontando algo para ver como funciona por dentro e onde quebra      | Segurança 3 |
| C. Fazendo um protótipo rápido e pedindo para alguém usar                | UI/UX 3     |
| D. Testando instruções num modelo de IA até achar o jeito certo de pedir | IA 3        |

### 10. Que tipo de erro mais incomoda você?

| Resposta                                                   | Pontos      |
| ---------------------------------------------------------- | ----------- |
| A. Um botão que muda de lugar e faz a pessoa clicar errado | UI/UX 3     |
| B. Um número que aparece diferente em dois relatórios      | Dados 3     |
| C. Um bug que volta depois de ter sido corrigido           | QA 3        |
| D. Uma senha guardada sem proteção nenhuma                 | Segurança 3 |

### 11. Qual destes projetos você gostaria de ter no portfólio?

| Resposta                                                                  | Pontos      |
| ------------------------------------------------------------------------- | ----------- |
| A. Um app de lista de compras que funciona no celular, mesmo sem internet | Front-End 3 |
| B. Uma API que outros projetos usam para calcular frete a partir do CEP   | Back-End 3  |
| C. Um painel com os dados de saúde pública da sua cidade                  | Dados 3     |
| D. Um jogo curto feito numa game jam                                      | Jogos 3     |

### 12. Imagine um dia tranquilo de trabalho. O que você está fazendo?

| Resposta                                                         | Pontos      |
| ---------------------------------------------------------------- | ----------- |
| A. Escrevendo testes automáticos para uma parte nova do sistema  | QA 3        |
| B. Deixando mais rápida uma rota da API                          | Back-End 3  |
| C. Ajustando o monitoramento para avisar antes de o sistema cair | DevOps 3    |
| D. Revisando registros de acesso em busca de algo suspeito       | Segurança 3 |

### 13. O que mais chama sua atenção num jogo?

| Resposta                                                                      | Pontos            |
| ----------------------------------------------------------------------------- | ----------------- |
| A. As regras e o equilíbrio, que deixam o desafio justo                       | Jogos 3           |
| B. Os menus e o mapa, que deixam tudo fácil de entender                       | UI/UX 3           |
| C. Inimigos que parecem aprender com o seu jeito de jogar                     | IA 2, Jogos 1     |
| D. As falhas que permitem trapacear, e como os criadores fecham essas brechas | Segurança 2, QA 1 |

### 14. Uma empresa pede sua ajuda. Qual problema você escolhe?

| Resposta                                                   | Pontos   |
| ---------------------------------------------------------- | -------- |
| A. Os clientes desistem do cadastro na metade              | UI/UX 3  |
| B. Ninguém sabe quais produtos dão lucro                   | Dados 3  |
| C. O site cai toda Black Friday                            | DevOps 3 |
| D. O atendimento perde horas respondendo as mesmas dúvidas | IA 3     |

### 15. O que você gostaria de dominar daqui a um ano?

| Resposta                                                         | Pontos        |
| ---------------------------------------------------------------- | ------------- |
| A. JavaScript e uma biblioteca de interfaces, como React         | Front-End 3   |
| B. Python para criar e avaliar modelos de aprendizado de máquina | IA 2, Dados 1 |
| C. Redes e Linux, para entender como os ataques acontecem        | Segurança 3   |
| D. Unity ou Godot, para criar jogos                              | Jogos 3       |

### 16. Quando um sistema quebra, que parte da investigação você prefere?

| Resposta                                                     | Pontos      |
| ------------------------------------------------------------ | ----------- |
| A. Repetir o problema passo a passo até ele acontecer sempre | QA 3        |
| B. Seguir o caminho dos dados entre o servidor e o banco     | Back-End 3  |
| C. Olhar os gráficos dos servidores na hora da queda         | DevOps 3    |
| D. Descobrir se alguém causou a falha de propósito           | Segurança 3 |

### 17. Qual frase parece mais com você?

| Resposta                                                     | Pontos               |
| ------------------------------------------------------------ | -------------------- |
| A. Eu reparo quando um espaçamento está torto                | UI/UX 2, Front-End 1 |
| B. Eu desconfio de número que ninguém conferiu               | Dados 3              |
| C. Eu automatizo qualquer coisa que preciso fazer duas vezes | DevOps 3             |
| D. Eu quero ver até onde dá para ensinar uma máquina         | IA 3                 |

### 18. Uma amiga vai abrir uma loja online. Como você ajudaria?

| Resposta                                                                         | Pontos      |
| -------------------------------------------------------------------------------- | ----------- |
| A. Monto as páginas da loja e deixo tudo rápido no celular                       | Front-End 3 |
| B. Faço o sistema de pedidos, estoque e pagamento                                | Back-End 3  |
| C. Testo a compra inteira antes da inauguração, com cartões e endereços de teste | QA 3        |
| D. Configuro proteções contra fraude e invasão                                   | Segurança 3 |

### 19. Qual destes temas você estudaria por conta própria?

| Resposta                                                           | Pontos  |
| ------------------------------------------------------------------ | ------- |
| A. Como as pessoas leem uma tela e o que faz alguém se perder nela | UI/UX 3 |
| B. Estatística e como não tirar conclusões erradas de dados        | Dados 3 |
| C. Como funcionam os modelos de linguagem e onde eles erram        | IA 3    |
| D. Física e animação de personagens                                | Jogos 3 |

### 20. Qual parte de um app você gostaria de construir?

| Resposta                                                                      | Pontos                  |
| ----------------------------------------------------------------------------- | ----------------------- |
| A. A tela de cadastro, com validação e mensagens de erro claras               | Front-End 3             |
| B. O login e as permissões de cada pessoa                                     | Back-End 2, Segurança 1 |
| C. O processo que testa e publica cada nova versão automaticamente            | DevOps 2, QA 1          |
| D. A busca que entende o que a pessoa quis dizer, mesmo com erro de digitação | IA 3                    |

### 21. Num hackathon de uma semana, o que você entregaria?

| Resposta                                                              | Pontos        |
| --------------------------------------------------------------------- | ------------- |
| A. Um protótipo navegável com as telas principais                     | UI/UX 3       |
| B. Uma previsão de demanda feita com dados públicos                   | Dados 2, IA 1 |
| C. Um jogo simples com uma mecânica original                          | Jogos 3       |
| D. Os testes que garantiram que a demonstração não quebrasse no palco | QA 3          |

### 22. O que você faria com uma pesquisa respondida por mil pessoas?

| Resposta                                                       | Pontos               |
| -------------------------------------------------------------- | -------------------- |
| A. Limparia as respostas e faria gráficos para comparar grupos | Dados 3              |
| B. Usaria IA para agrupar as respostas abertas por tema        | IA 3                 |
| C. Garantiria que ninguém pudesse ser identificado pelos dados | Segurança 3          |
| D. Faria uma página para as pessoas explorarem os resultados   | Front-End 2, UI/UX 1 |

### 23. Qual elogio você gostaria de ouvir no trabalho?

| Resposta                                                         | Pontos               |
| ---------------------------------------------------------------- | -------------------- |
| A. "Ficou tão fácil de usar que ninguém precisou de ajuda"       | UI/UX 3              |
| B. "Esse sistema aguenta qualquer volume"                        | Back-End 2, DevOps 1 |
| C. "Desde que você chegou, nenhum bug grave chegou aos clientes" | QA 3                 |
| D. "O jogo ficou muito divertido"                                | Jogos 3              |

### 24. Qual destas tarefas parece menos chata para você?

| Resposta                                                      | Pontos     |
| ------------------------------------------------------------- | ---------- |
| A. Ler a documentação de uma API para integrar dois sistemas  | Back-End 3 |
| B. Configurar servidores e permissões na nuvem                | DevOps 3   |
| C. Comparar respostas de modelos de IA para escolher o melhor | IA 3       |
| D. Revisar uma lista de verificação antes de cada entrega     | QA 3       |

### 25. Que bastidor você gostaria de conhecer?

| Resposta                                                                | Pontos           |
| ----------------------------------------------------------------------- | ---------------- |
| A. A sala onde uma empresa acompanha tentativas de ataque em tempo real | Segurança 3      |
| B. O estúdio onde um jogo é testado por jogadores pela primeira vez     | Jogos 2, UI/UX 1 |
| C. A equipe que mantém o app de um banco no ar o dia inteiro            | DevOps 3         |
| D. A equipe que mede quando uma IA está errando                         | IA 2, QA 1       |

### 26. Como você costuma organizar suas ideias?

| Resposta                                                  | Pontos     |
| --------------------------------------------------------- | ---------- |
| A. Em rascunhos e desenhos de telas                       | UI/UX 3    |
| B. Em tabelas, com colunas e filtros                      | Dados 3    |
| C. Em listas de casos, incluindo os que podem dar errado  | QA 3       |
| D. Em diagramas de como as partes de um sistema conversam | Back-End 3 |

### 27. Qual destas habilidades você gostaria de ter?

| Resposta                                                            | Pontos               |
| ------------------------------------------------------------------- | -------------------- |
| A. Transformar qualquer desenho em uma tela funcionando             | Front-End 3          |
| B. Pensar como quem ataca para proteger um sistema                  | Segurança 3          |
| C. Fazer uma aplicação aguentar um milhão de pessoas ao mesmo tempo | DevOps 2, Back-End 1 |
| D. Criar personagens com comportamento próprio                      | Jogos 3              |

### 28. Em qual destes trabalhos você se vê daqui a alguns anos?

| Resposta                                                      | Pontos      |
| ------------------------------------------------------------- | ----------- |
| A. Fazendo apps de celular que muita gente usa                | Front-End 3 |
| B. Construindo o sistema por trás de um serviço de pagamentos | Back-End 3  |
| C. Ajudando uma empresa a decidir com base em dados           | Dados 3     |
| D. Criando produtos que usam IA para resolver problemas reais | IA 3        |

### 29. Uma versão nova do app vai ao ar amanhã. O que mais preocupa você?

| Resposta                                           | Pontos      |
| -------------------------------------------------- | ----------- |
| A. Se as pessoas vão entender o que mudou na tela  | UI/UX 3     |
| B. Se testamos os casos mais estranhos             | QA 3        |
| C. Se dá para voltar à versão anterior em minutos  | DevOps 3    |
| D. Se alguma mudança abriu uma brecha para ataques | Segurança 3 |

### 30. Que legado você gostaria de deixar?

| Resposta                                                     | Pontos               |
| ------------------------------------------------------------ | -------------------- |
| A. Ferramentas que qualquer pessoa usa sem precisar de ajuda | UI/UX 2, Front-End 1 |
| B. Sistemas invisíveis que simplesmente funcionam            | Back-End 2, DevOps 1 |
| C. Jogos que marcaram a infância de alguém                   | Jogos 3              |
| D. Uma IA que ajuda as pessoas sem enganá-las                | IA 3                 |

## O que muda no código, no PR seguinte

- `src/domain/types.ts` ganha `ai` e `qa`. Questões, áreas, nomes curtos e a
  função de IA (`api/career-content.ts`) passam a usar os mesmos títulos.
- Os limites do teste de equilíbrio ficam relativos ao número de áreas, de
  0,7/N a 1,33/N.
- A rosa dos ventos passa a ter 9 pontas. Os rótulos precisam caber em 320 px.
- O progresso salvo muda para a chave `techcompass:v2`. Quem estiver no meio
  do teste recomeça, por isso o commit leva `!` e gera versão major.
- As perguntas passam a ser carregadas só quando o teste começa, para o
  JavaScript inicial continuar abaixo de 85 KB.

## Pontos para a comunidade decidir

1. Os títulos e os nomes curtos das 9 áreas estão bons?
2. Alguma pergunta ou resposta soa estranha, difícil ou injusta?
3. Os textos do resultado de cada área descrevem bem o trabalho no Brasil?
4. As respostas devem aparecer em ordem aleatória? Isso evita que a pessoa
   escolha sempre a primeira, mas muda a posição de cada resposta ao voltar.
