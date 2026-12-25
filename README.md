# Bússola Bugada

Teste de carreira em tecnologia para quem está começando. São 30 perguntas
sobre o que você gosta de fazer, e o resultado indica qual de nove áreas
combina mais com você: Front-End e Mobile, Back-End, Dados, IA aplicada,
Segurança, DevOps e Cloud, QA, Jogos e UI/UX.

Projeto da comunidade [Café Bugado](https://www.cafebugado.com.br). Antes se
chamava TechCompass.

No ar em https://bussola.cafebugado.com.br.

O resultado é um ponto de partida para estudar, não uma avaliação
profissional.

## O que o app faz

- Faz as 30 perguntas, uma por tela, com opção de voltar e trocar a resposta.
- Guarda o progresso no navegador: recarregar a página retoma de onde parou.
- Mostra a área principal, as duas seguintes no ranking e uma rosa dos ventos
  com as nove áreas.
- Aceita, opcionalmente, um usuário do GitHub para mostrar nome e foto no
  topo. Nada disso é enviado para a IA.
- Gera, com o Gemini, um plano de estudos e um texto sobre um dia de trabalho
  na área. Sem IA configurada, o resultado continua completo.

## Como rodar

Requisitos: Node 22.12 ou superior e pnpm. A versão do pnpm está fixada em
`package.json`; com o Corepack ativo (`corepack enable`), ela é usada
automaticamente.

```bash
git clone https://github.com/cafebugado/bussola-bugada.git
cd bussola-bugada
pnpm install
pnpm dev
```

A interface abre em http://localhost:3000. Com `pnpm dev`, o teste funciona
por inteiro; só a seção de IA mostra que a IA não está disponível.

### Com a IA

A IA roda numa função da Vercel em `api/career-content.ts`. Para usá-la
localmente:

1. Copie `.env.example` para `.env` e preencha `GEMINI_API_KEY` e
   `GEMINI_MODEL`. Crie a chave em https://aistudio.google.com/apikey.
2. Associe a pasta ao projeto da Vercel e rode a interface com o endpoint:

```bash
pnpm dlx vercel link   # uma vez
pnpm dlx vercel dev
```

Nunca use o prefixo `VITE_` para segredos: toda variável `VITE_*` vai para o
JavaScript entregue ao navegador.

## Scripts

| Comando           | O que faz                                                      |
| ----------------- | -------------------------------------------------------------- |
| `pnpm dev`        | Interface em modo de desenvolvimento                           |
| `pnpm build`      | Build de produção em `dist`                                    |
| `pnpm preview`    | Serve o build localmente                                       |
| `pnpm check`      | Formatação, lint, tipos, testes, build e tamanho do JavaScript |
| `pnpm test`       | Testes de unidade e de tela (Vitest)                           |
| `pnpm test:e2e`   | Testes de ponta a ponta (Playwright), com axe e CSP            |
| `pnpm lint`       | ESLint                                                         |
| `pnpm format`     | Formata com Prettier                                           |
| `pnpm typecheck`  | TypeScript                                                     |
| `pnpm check:size` | Falha se o JavaScript inicial passar de 85 KB com gzip         |

Na primeira vez que rodar `pnpm test:e2e`, instale o navegador com
`pnpm exec playwright install chromium`.

## Estrutura

```
api/
  career-content.ts   função da Vercel; único lugar que conhece a chave
src/
  App.tsx             escolhe a tela e conecta as features
  domain/             regras puras, sem React e sem rede
    questions.ts      as 30 perguntas e seus pontos, baixadas à parte
    quiz-shape.ts     quantas respostas tem cada pergunta
    careers.ts        textos de cada área
    scoring.ts        cálculo do ranking
    quiz.ts           estado do teste (reducer)
  features/
    start/            tela inicial e busca do perfil no GitHub
    quiz/             tela de pergunta
    results/          tela de resultado e conteúdo da IA
  lib/                progresso salvo no localStorage e carregamento das perguntas
  ui/                 componentes sem regra de negócio
  styles/             tokens.css (cores, espaços, fontes) e global.css
e2e/                  testes de ponta a ponta
scripts/              checagem do tamanho do JavaScript
docs/brand/           logo e mascote em alta resolução, fonte dos arquivos de public/brand
```

Regras de dependência: `domain` não importa nada de fora dele, `ui` não
conhece regras de negócio e uma feature não importa outra.

## Como funciona a pontuação

Cada resposta dá pontos a uma ou mais áreas, como em
`{ frontend: 2, uiux: 2 }`. Somar os pontos e escolher o maior total não é
justo: algumas áreas aparecem em muito mais respostas do que outras e venceriam
quase sempre.

Por isso, `src/domain/scoring.ts` compara cada área com o que ela somaria se a
pessoa respondesse ao acaso:

```
nota = (pontos obtidos - pontos esperados ao acaso) / desvio padrão ao acaso
```

A área com a maior nota vence. Quando a diferença entre as duas primeiras fica
abaixo de `CLOSE_SCORE_GAP` (0,25), a tela avisa que elas ficaram próximas.

Os testes em `src/domain/scoring.test.ts` garantem que:

- em 20 mil testes ao acaso, cada área vence entre 0,7 e 1,33 vez a sua parte
  justa (com 9 áreas, entre 7,8% e 14,8% das vezes);
- quem sempre escolhe a resposta mais forte de uma área recebe essa área, nas
  nove.

## Como adicionar ou mudar uma pergunta

1. Edite `src/domain/questions.ts`. Cada pergunta tem `text` e uma lista de
   `answers`, e cada resposta tem `text` e `points`.
2. Use só as áreas de `CAREERS` em `src/domain/types.ts`. Toda resposta precisa
   de ao menos um ponto.
3. Rode `pnpm test`. Se os testes de equilíbrio falharem, ajuste os pontos;
   não mude os limites do teste. Para ver a tabela de equilíbrio de cada área,
   rode `node docs/revisao-perguntas/simular.ts`.
4. Se mudar a quantidade de perguntas ou de respostas, atualize
   `ANSWER_COUNTS` em `src/domain/quiz-shape.ts` e o teste que confere o total em
   `src/domain/questions.test.ts`. As perguntas ficam fora do JavaScript
   inicial, e `ANSWER_COUNTS` permite validar o progresso salvo sem baixá-las.

O progresso salvo guarda o índice das respostas. Mudar a ordem ou a quantidade
de respostas de uma pergunta altera o resultado de quem está no meio do teste.
Nesse caso, aumente o número em `STORAGE_KEY` (`src/lib/storage.ts`), coloque a
chave antiga em `LEGACY_KEYS` e use `feat!` no commit.

## Deploy

O projeto é publicado na Vercel, no projeto `bussola-bugada`. Cada PR ganha
um preview, e a `main` vai para produção em https://bussola.cafebugado.com.br.

Variáveis em Settings > Environment Variables:

| Variável         | Uso                                               |
| ---------------- | ------------------------------------------------- |
| `GEMINI_API_KEY` | Chave da API do Gemini                            |
| `GEMINI_MODEL`   | Modelo usado, por exemplo `gemini-3.5-flash-lite` |

Confira se o modelo ainda está ativo antes do deploy:
https://ai.google.dev/gemini-api/docs/deprecations

O endpoint `/api/career-content` é público. Configure um limite de
requisições para ele no Firewall da Vercel.

Os cabeçalhos de segurança, incluindo a Content Security Policy, ficam em
`vercel.json`. O teste `e2e/security.spec.ts` aplica a mesma política e falha
se algo for bloqueado.

## Problemas comuns

- **A seção de IA diz que a IA não está disponível.** Com `pnpm dev`, isso é o
  esperado. Com `vercel dev` ou na Vercel, confira as duas variáveis e se o
  modelo ainda existe.
- **O perfil do GitHub não carrega.** A API do GitHub limita requisições sem
  login. Espere alguns minutos ou continue sem GitHub.
- **`pnpm check:size` falhou.** O JavaScript inicial passou de 85 KB. Carregue
  sob demanda o que não for necessário na primeira tela.

## Contribuindo

Veja [CONTRIBUTING.md](CONTRIBUTING.md).

## Licença

[MIT](LICENSE), Comunidade Café Bugado.
