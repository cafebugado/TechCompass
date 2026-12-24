# TechCompass: prompt de refatoração

Base analisada: `cafebugado/TechCompass`, branch `main`, commit `f24b133`.
Destino sugerido no repositório: `docs/REFATORACAO.md`.

## 1. Papel e objetivo

Você é o engenheiro responsável por refatorar o TechCompass, um teste de carreira em tecnologia com 30 perguntas e 7 áreas, mantido pela comunidade Café Bugado. O público é iniciante, brasileiro e chega em boa parte pelo celular.

Ao final, o projeto deve:

1. indicar a área certa, com pontuação justa entre as 7 opções;
2. não expor a chave do Gemini nem executar HTML vindo da IA;
3. ter domínio, tela e integrações separados, em TypeScript e com testes;
4. ter identidade visual própria, usando a skill Unslop;
5. ter um padrão escrito que qualquer contribuidor consiga seguir.

As prioridades seguem essa ordem. Quando houver conflito, o item de número menor vence.

## 2. Regras de trabalho

- Leia o repositório antes de editar. Se o código tiver mudado desde `f24b133`, confirme cada diagnóstico da seção 3 e descarte o que já foi resolvido.
- Trabalhe uma fase por vez, na ordem da seção 5. Cada fase é um branch e um PR.
- **Pare ao fim de cada fase.** Mostre o que mudou, a saída dos comandos de verificação e as pendências. Espere aprovação para seguir.
- Rode os comandos de verificação de verdade. Se algum falhar ou não puder ser executado, diga isso no relatório.
- Correção de bug começa com um teste que falha.
- Não altere o texto das perguntas, das respostas ou os pontos. Se achar um problema de conteúdo, registre no relatório.
- Não instale dependência fora da seção 4.1 sem justificar e perguntar.
- Não invente números, depoimentos, logotipos ou funcionalidades.
- Não leia, imprima nem versione valores de `.env`. Rotação de chave e configuração da Vercel são tarefas humanas: liste-as e aguarde.
- Não faça push direto na `main`, merge, tag ou release.

## 3. Diagnóstico

Itens marcados como **reproduzido** foram executados no build de produção local ou em simulação. Os demais vêm da leitura do código.

### 3.1 Crítico

| ID | Problema | Onde | Evidência |
| --- | --- | --- | --- |
| C1 | A pontuação impede que Front-End apareça como resultado | `src/App.jsx` (`selectAnswer`), `src/data/questionsData.js` | Reproduzido. Ver 3.2 |
| C2 | A chave do Gemini vai para o navegador | `src/components/ResultsScreen.jsx` (`callGeminiAPI`) | Toda variável `VITE_*` é embutida no bundle, e a chave ainda segue na URL (`?key=`) |
| C3 | HTML devolvido pela IA é executado na página | `ResultsScreen.jsx`, dois usos de `dangerouslySetInnerHTML` | Reproduzido: uma resposta simulada com `<img onerror>` executou JavaScript. O nome do GitHub entra no prompt sem tratamento |
| C4 | Recarregar durante "Analisando suas respostas..." trava o teste | `App.jsx`, `setTimeout` de 2 s | Reproduzido: `resultKey` vazio é salvo com a tela `results`, e o carregamento nunca termina. Não há botão de saída |

### 3.2 Detalhe de C1

O código soma pontos brutos e escolhe o maior total, mas as áreas não têm a mesma oferta de pontos:

| Área | Máximo possível | Média ao acaso | Vence ao acaso (hoje) | Vence ao acaso (corrigido) |
| --- | --- | --- | --- | --- |
| Front-End | 32 | 8,00 | 0,5% | 12,3% |
| Back-End | 54 | 13,75 | 20,6% | 14,7% |
| Dados e IA | 54 | 13,50 | 21,5% | 15,8% |
| Segurança | 60 | 15,00 | 28,5% | 15,7% |
| DevOps | 44 | 11,00 | 6,3% | 14,5% |
| Jogos | 32 | 10,00 | 2,9% | 14,0% |
| UI/UX | 54 | 14,00 | 19,8% | 12,9% |

Simulação com 100 mil testes por fórmula. O equilíbrio perfeito seria 14,3% por área.

Uma pessoa que sempre escolhe a resposta com mais pontos de Front-End recebe Front-End em cerca de 35% das vezes. Nas outras seis áreas, o mesmo comportamento acerta 100%. A causa: das 19 respostas que pontuam Front-End, 14 também pontuam UI/UX, e em 13 delas UI/UX recebe pontos iguais ou maiores.

A correção compara cada área com o que ela somaria ao acaso (seção 4.4). Com ela, as sete áreas chegam a 100% nesse cenário, sem alterar nenhuma pergunta.

### 3.3 Alto

| ID | Problema | Onde | Evidência |
| --- | --- | --- | --- |
| A1 | `pnpm lint` não roda | `eslint.config.js` | Reproduzido: importa `eslint-plugin-react`, ausente do `package.json` |
| A2 | Clique duplo responde duas perguntas | `QuestionScreen.jsx` | Reproduzido: um clique duplo na pergunta 1 leva à pergunta 3. Os botões usam `key={index}` e são reaproveitados |
| A3 | Não há como voltar e corrigir uma resposta | `App.jsx` | Os pontos são acumulados, então não podem ser desfeitos |
| A4 | Todo erro do GitHub vira "Usuário do GitHub não encontrado." | `StartScreen.jsx` | Reproduzido com resposta 403, que indica limite de requisições. A pessoa fica bloqueada por um campo opcional |
| A5 | Dependências de desenvolvimento desatualizadas | `pnpm-lock.yaml` | `pnpm audit`: 49 avisos, 2 críticos (`vite` abaixo de 7.3.8 e `cross-spawn`). Com `--prod`, nenhum |
| A6 | Release automática sem verificação | `.github/workflows/auto-release.yml` | Todo push na `main` gera versão, inclusive de documentação, sem lint, teste ou build. O `exit 0` da checagem de fork encerra só aquele passo, não o job |
| A7 | Nenhum teste automatizado | Repositório | Não há framework nem script `test` |

O servidor de desenvolvimento usa `host: true`, ou seja, fica visível na rede local. O aviso crítico do Vite trata justamente de servidor exposto na rede.

### 3.4 Médio

| ID | Problema | Onde |
| --- | --- | --- |
| M1 | `App.jsx` tem 270 linhas com persistência, regras, estado e telas | `src/App.jsx` |
| M2 | Pontuação calculada em dois lugares, com `scores` e `resultKey` guardados embora sejam deriváveis das respostas | `src/App.jsx` |
| M3 | IndexedDB para um único registro pequeno. O `await store.put()` não espera a gravação, e os dados lidos não são validados | `src/App.jsx` |
| M4 | Texto branco sobre ciano `#22d3ee` tem contraste 1,81:1 nos botões principais. O mínimo da WCAG AA é 4,5:1, ou 3:1 para texto grande | `src/index.css` |
| M5 | Botões roxos também ficam abaixo de 4,5:1: `#6366f1` com 4,47 e `#8b5cf6` com 4,23 | `src/index.css` |
| M6 | `<html lang="en">` em página em português | `index.html` |
| M7 | Campo do GitHub sem `<label>`, erro sem `role="alert"`, progresso sem `role="progressbar"`, foco perdido na troca de tela | Componentes |
| M8 | Animações sem alternativa para `prefers-reduced-motion` | `src/index.css` |
| M9 | Botões de resposta não herdam a fonte e aparecem em Arial. `Inter` é citada, mas nunca carregada | `src/index.css` |
| M10 | Código morto: `src/App.css` e `src/assets/react.svg` | `src/` |
| M11 | Seis das sete variáveis de `.env.example` não são usadas. `VITE_GEMINI_API_URL` existe, mas o endereço está fixo no código | `.env.example` |
| M12 | Sourcemaps públicos em produção (`sourcemap: true`) | `vite.config.js` |
| M13 | Sem descrição, Open Graph ou ícone correto: `logo.ico` tem 144 KB e é declarado como SVG | `index.html` |

### 3.5 Documentação que não corresponde ao código

O README afirma recursos que não existem no repositório:

- React Compiler ativo (está comentado em `vite.config.js`);
- Custom Properties, Container Queries e Lightning CSS;
- code splitting por rotas, estrutura para Server Components e streaming;
- validação da chave do Gemini antes das chamadas (sem chave, o app envia `key=undefined` três vezes);
- "carregamento seguro" da chave por `VITE_`;
- arquivo `LICENSE`, que é citado e não existe;
- instrução para editar uma `const apiKey = ""`, que também não existe.

O README manda usar `npm`, mas o lockfile é do `pnpm`. O `INSTRUÇÕES-ENV.md` orienta a colocar a chave de produção em `VITE_GEMINI_API_KEY`, o que causa C2.

## 4. Padrão de destino

### 4.1 Stack

Conjunto instalado e auditado em 24/12/2026, sem conflitos nem vulnerabilidades conhecidas:

| Uso | Pacote | Versão |
| --- | --- | --- |
| Interface | `react`, `react-dom` | 19.3 |
| Build | `vite`, `@vitejs/plugin-react` | 7.3.8 ou superior na 7.x, 5.2 |
| Linguagem | `typescript` | 6.0.x |
| Validação | `zod` | 4.6 |
| Texto da IA | `react-markdown` | 10.1 |
| Métricas | `@vercel/analytics` | 1.6 |
| Lint | `eslint`, `@eslint/js`, `typescript-eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `globals` | 10.17, 10.x, 8.77, 7.1, 0.5, 17.x |
| Formatação | `prettier` | 3.10 |
| Testes | `vitest`, `jsdom`, `@testing-library/react`, `@testing-library/user-event`, `@testing-library/jest-dom` | 5.1, 31.x, 16.3, 14.6, 8.0 |
| Ponta a ponta | `@playwright/test`, `@axe-core/playwright` | 1.66, 4.14 |

Restrições de versão:

- **TypeScript fica na 6.0.x.** O `typescript-eslint` 8.77 aceita versões abaixo de 6.1, e a 7 já saiu.
- **Não reinstale `eslint-plugin-react` nem adicione `eslint-plugin-jsx-a11y`.** As versões atuais não declaram suporte ao ESLint 10. O TypeScript e o axe cobrem o que este projeto precisa.
- **Node 22.12 ou superior**, exigido pelo Vitest 5. Declare em `engines` e em `.nvmrc`.
- **`pnpm` é o único gerenciador.** Fixe a versão em `packageManager`. Se a instalação bloquear o script do `esbuild`, libere só esse pacote.

Não adicione roteador, gerenciador de estado global, framework de CSS ou biblioteca de componentes. São três telas.

### 4.2 Estrutura

```
api/
  career-content.ts          endpoint da Vercel; único lugar que conhece a chave
src/
  main.tsx
  App.tsx                    escolhe a tela e conecta as features
  domain/                    TypeScript puro, sem React e sem rede
    types.ts
    questions.ts
    careers.ts
    scoring.ts
    quiz.ts
  features/
    start/                   StartScreen, busca do perfil no GitHub
    quiz/                    QuestionScreen, useQuiz
    results/                 ResultsScreen, CareerContent, useCareerContent
  lib/
    storage.ts               persistência validada e versionada
  ui/                        Button, ProgressBar, Spinner
  styles/
    tokens.css
    global.css
e2e/
```

Regras de dependência:

- `domain` não importa nada de fora dele.
- `ui` não conhece regras de negócio.
- Uma feature não importa outra. O que for compartilhado sobe para `domain`, `lib` ou `ui`.
- Teste fica ao lado do arquivo testado. Estilo de componente usa CSS Modules.

### 4.3 Convenções de código

- TypeScript com `strict` e `noUncheckedIndexedAccess`. Sem `any`, sem `!` e sem `as` para silenciar erro.
- Identificadores em inglês; interface, documentação e mensagens em português do Brasil.
- Exportação nomeada. Componente em `PascalCase.tsx`, hook em `useNome.ts`, demais em `kebab-case.ts`.
- Estado derivável não é guardado. `useEffect` só sincroniza com algo externo ao React.
- `useMemo` e `useCallback` só com ganho medido.
- Dado externo (GitHub, Gemini, armazenamento) entra como `unknown` e passa por `zod`.
- Erros viram estados tipados. A interface decide a mensagem; código HTTP nunca aparece para a pessoa.
- Comentário explica o motivo. O que o código faz deve estar claro no nome.
- Commits em Conventional Commits.

### 4.4 Código de referência

Os trechos abaixo passaram em checagem de tipos, lint e testes. Use como base e adapte apenas imports e organização.

`src/domain/types.ts`

```ts
export const CAREERS = [
  'frontend',
  'backend',
  'data',
  'security',
  'devops',
  'gamedev',
  'uiux',
] as const

export type Career = (typeof CAREERS)[number]
export type Points = Partial<Record<Career, number>>
export interface Answer {
  text: string
  points: Points
}
export interface Question {
  text: string
  answers: Answer[]
}
```

`src/domain/scoring.ts`

```ts
import { CAREERS, type Career, type Question } from './types'

export interface RankedCareer {
  career: Career
  score: number
}

/**
 * Compara cada área com o que ela somaria em respostas ao acaso.
 * Sem isso, áreas com mais pontos disponíveis ganham por construção.
 * `selected[i]` é o índice da resposta escolhida na pergunta i.
 */
export function rankCareers(
  questions: readonly Question[],
  selected: readonly number[],
): RankedCareer[] {
  if (selected.length !== questions.length) {
    throw new Error('O teste precisa estar completo para calcular o resultado')
  }

  return CAREERS.map((career) => {
    let total = 0
    let expected = 0
    let variance = 0

    questions.forEach((question, i) => {
      const answer = question.answers[selected[i] ?? -1]
      if (!answer) throw new Error(`Resposta inválida na pergunta ${i + 1}`)

      const values = question.answers.map((a) => a.points[career] ?? 0)
      const mean = values.reduce((a, b) => a + b, 0) / values.length
      total += answer.points[career] ?? 0
      expected += mean
      variance +=
        values.reduce((a, v) => a + (v - mean) ** 2, 0) / values.length
    })

    const score = variance === 0 ? 0 : (total - expected) / Math.sqrt(variance)
    return { career, score }
  }).sort((a, b) => b.score - a.score)
}
```

`src/domain/quiz.ts`

```ts
export type Screen = 'start' | 'question' | 'results'

export interface QuizState {
  screen: Screen
  index: number
  selected: number[]
}

export type QuizAction =
  | { type: 'start' }
  | {
      type: 'answer'
      questionIndex: number
      answerIndex: number
      total: number
    }
  | { type: 'back' }
  | { type: 'restart' }

export const initialQuiz: QuizState = {
  screen: 'start',
  index: 0,
  selected: [],
}

export function quizReducer(state: QuizState, action: QuizAction): QuizState {
  switch (action.type) {
    case 'start':
      return { ...initialQuiz, screen: 'question' }
    case 'answer': {
      // Clique duplo: o segundo evento chega com a pergunta anterior e é ignorado.
      if (state.screen !== 'question' || action.questionIndex !== state.index)
        return state
      const selected = [...state.selected]
      selected[state.index] = action.answerIndex
      return state.index + 1 < action.total
        ? { ...state, selected, index: state.index + 1 }
        : { ...state, selected, screen: 'results' }
    }
    case 'back':
      if (state.screen !== 'question') return state
      return state.index === 0
        ? initialQuiz
        : { ...state, index: state.index - 1 }
    case 'restart':
      return initialQuiz
  }
}
```

`api/career-content.ts`

```ts
import { z } from 'zod'

const CAREER_TITLES = {
  frontend: 'Desenvolvimento Front-End',
  backend: 'Desenvolvimento Back-End',
  data: 'Ciência de Dados e IA',
  security: 'Segurança da Informação',
  devops: 'Infraestrutura e DevOps',
  gamedev: 'Desenvolvimento de Jogos',
  uiux: 'Design de UI/UX',
} as const

const bodySchema = z.strictObject({
  kind: z.enum(['study-plan', 'day-in-life']),
  career: z.enum(Object.keys(CAREER_TITLES) as [keyof typeof CAREER_TITLES]),
})

const geminiSchema = z.object({
  candidates: z
    .array(
      z.object({
        content: z.object({
          parts: z.array(z.object({ text: z.string() })).min(1),
        }),
      }),
    )
    .min(1),
})

const PROMPTS = {
  'study-plan': (area: string) =>
    `Você é mentor de carreira em tecnologia. Escreva, em português do Brasil, um plano de estudos em 3 passos para quem está começando em ${area}. Em cada passo: 1 ou 2 conceitos e um miniprojeto concreto. Responda só em Markdown, com títulos ### e listas. Sem HTML, sem emoji, sem frases motivacionais.`,
  'day-in-life': (area: string) =>
    `Escreva, em português do Brasil e em primeira pessoa, cerca de 150 palavras sobre um dia de trabalho plausível de alguém de ${area} em uma empresa de tecnologia em São Paulo. Inclua um problema específico e como foi resolvido. Responda só em Markdown, em parágrafos. Sem HTML e sem emoji.`,
}

const fail = (status: number, code: string) =>
  Response.json({ error: code }, { status })

export async function POST(request: Request): Promise<Response> {
  const parsed = bodySchema.safeParse(await request.json().catch(() => null))
  if (!parsed.success) return fail(400, 'invalid_request')

  const { GEMINI_API_KEY: key, GEMINI_MODEL: model } = process.env
  if (!key || !model) return fail(503, 'ai_unavailable')

  const { kind, career } = parsed.data
  try {
    const upstream = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
        body: JSON.stringify({
          contents: [
            { parts: [{ text: PROMPTS[kind](CAREER_TITLES[career]) }] },
          ],
        }),
        signal: AbortSignal.timeout(25_000),
      },
    )
    if (upstream.status === 429) return fail(429, 'ai_busy')
    if (!upstream.ok) return fail(502, 'ai_failed')

    const result = geminiSchema.safeParse(await upstream.json())
    const markdown = result.data?.candidates[0]?.content.parts
      .map((p) => p.text)
      .join('')
    return markdown ? Response.json({ markdown }) : fail(502, 'ai_failed')
  } catch {
    return fail(504, 'ai_timeout')
  }
}
```

`eslint.config.js`

```js
import js from '@eslint/js'
import { defineConfig, globalIgnores } from 'eslint/config'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'

export default defineConfig([
  globalIgnores(['dist', 'coverage', 'playwright-report', 'test-results']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [js.configs.recommended, tseslint.configs.strict],
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
  },
  {
    files: ['src/**/*.{ts,tsx}'],
    extends: [reactHooks.configs.flat.recommended, reactRefresh.configs.vite],
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          selector: "JSXAttribute[name.name='dangerouslySetInnerHTML']",
          message: 'Renderize texto externo com react-markdown.',
        },
      ],
    },
  },
])
```

Pontos que o código fixa:

- O navegador envia só `kind` e `career`. O prompt nasce no servidor, então o endpoint não pode ser usado como proxy livre do Gemini.
- O nome da pessoa não vai para a IA. Isso elimina a injeção pelo nome do perfil e evita enviar dado pessoal.
- O modelo vem de `GEMINI_MODEL`. O atual, `gemini-2.5-flash`, tem acesso limitado a quem já o usava; a documentação do Google indica `gemini-3.8-flash` ou `gemini-3.5-flash-lite` para projetos novos. Confirme a lista antes do deploy: https://ai.google.dev/gemini-api/docs/deprecations
- O endpoint continua público. Limite de requisições é configurado na Vercel, por pessoa responsável, antes de publicar.

### 4.5 Comportamento esperado

**Início**
- GitHub é opcional e isso fica claro na tela.
- Mensagens distintas para usuário inexistente (404), limite atingido (403 ou 429) e falha de rede.
- Em qualquer erro, há a ação "Continuar sem GitHub".
- O usuário digitado passa por `encodeURIComponent`.

**Teste**
- "Voltar" preserva a resposta escolhida e a mostra selecionada.
- Clique duplo conta uma vez.
- Ao trocar de pergunta, o foco vai para o título dela.
- Todo o teste pode ser feito só com teclado.

**Resultado**
- Aparece na hora. O atraso artificial de 2 s sai.
- Mostra a área principal e as duas seguintes no ranking. Quando as duas primeiras ficarem próximas, diga isso. Defina "próximas" como constante nomeada e registre o valor no PR.
- Não mostra porcentagem de compatibilidade: a pontuação não sustenta essa leitura.
- Um texto curto informa que o teste é um ponto de partida, não avaliação profissional.
- Sem IA disponível, o resultado continua completo e só a seção de IA mostra erro com "Tentar de novo".
- Texto da IA é identificado como gerado por IA e renderizado com `react-markdown`, sem `rehype-raw`.
- Plano e simulação já gerados não são pedidos de novo ao alternar entre eles.

**Persistência**
- `localStorage`, chave `techcompass:v1`, com leitura e escrita protegidas por `try/catch`.
- Guarda tela, índice, respostas escolhidas e perfil. Não guarda pontos nem resultado.
- Dado inválido é descartado e o teste recomeça.
- Remova o banco antigo `TechCompassDB` na inicialização. Testes em andamento na versão antiga serão perdidos; registre isso no PR.

### 4.6 Acessibilidade e desempenho

- WCAG 2.2 AA. Zero violação do axe nas três telas.
- `lang="pt-BR"`, um `h1` por tela, foco visível, alvo de toque de pelo menos 44 px.
- `prefers-reduced-motion` respeitado.
- Sem rolagem horizontal em 320 px.
- JavaScript inicial de até 85 KB com gzip. Hoje são cerca de 70 KB. Carregue `react-markdown` sob demanda.
- Fontes hospedadas no projeto, com `font-display: swap`.

### 4.7 Visual, com a skill Unslop

Instalação, uma vez, na raiz do projeto:

```bash
claude plugin install unslop --marketplace heydamir/unslop
```

No Codex:

```
$skill-installer install https://github.com/heydamir/unslop/tree/main/skills/unslop
```

O fluxo é auditoria, direção, **aprovação humana** e nove passes nesta ordem: espaçamento, cor, ícones, texto, tipografia, layout, detalhes, visuais e movimento.

Auditoria inicial do TechCompass, para conferir com a da skill:

| Sinal | Onde |
| --- | --- |
| Emoji `✨` em ação de IA | Dois botões em `ResultsScreen` |
| Botões roxo e violeta sem significado, ao lado do ciano | `.plan-btn`, `.day-btn` |
| Tudo centralizado em um cartão no meio da página | Início e resultado |
| Azul-ardósia com ciano, a combinação padrão de template | `src/index.css` inteiro |
| `transition: all` e `transform: scale(1.05)` ao passar o mouse | Botões principais |
| Peso 700 em títulos e botões | Todas as telas |
| Exclamação e frase genérica: "Descubra sua Carreira em Tecnologia!" | `StartScreen` |
| "Olá, {nome}!" e "Boa sorte no teste!" | `UserInfoHeader` |

Não há gradiente, brilho nem mancha decorativa. O caso é de template genérico, então o esforço deve ir para a direção.

**Direção proposta, sujeita a aprovação:**

- **Produto.** Teste que ajuda iniciantes brasileiros a escolher por qual área de tecnologia começar.
- **Caráter.** Curioso, direto, de caderno de campo.
- **Mundo.** Cartas de navegação e bússolas de papel: linhas finas, graduações, tinta sobre papel claro.
- **Momento.** Uma rosa dos ventos com as sete áreas na tela de resultado, com a agulha na área principal. Ela mostra o ranking real e tem alternativa em texto.
- **Assinatura.** A graduação da bússola usada como barra de progresso, com 30 marcas, uma por pergunta.

Paleta inicial, com contraste calculado:

| Papel | Cor | Contraste no fundo |
| --- | --- | --- |
| Fundo | `#f6f4ee` | |
| Cartão | `#fdfcf8` | |
| Superfície elevada | `#ebe8de` | |
| Texto principal | `#1b2430` | 14,23 |
| Texto secundário | `#4a5563` | 6,89 |
| Texto discreto | `#5c6571` | 5,37 |
| Destaque | `#b23a1e` | 5,43 (branco sobre ele: 5,97) |
| Borda de campo | `#7d8590` | 3,39 |

Se o Café Bugado tiver marca definida, ela substitui esta paleta. Pergunte antes.

Restrições: sem roxo, sem emoji na interface, sem gradiente entre matizes, um único destaque. Não gere imagem paga; a rosa dos ventos é SVG no código. Não crie vídeo.

A Unslop é de Damir Sokolovsky (@heydamir), licença CC BY 4.0. Usar a skill não obriga crédito na interface; copiar ou adaptar os arquivos dela para o repositório obriga crédito com link.

## 5. Fases

Comando de verificação a partir da fase 1:

```bash
pnpm install --frozen-lockfile && pnpm check
```

`pnpm check` executa, nesta ordem: `format:check`, `lint`, `typecheck`, `test` e `build`.

### Fase 0: contenção da chave

Tarefa humana, antes de qualquer refatoração:

- [ ] Verificar se `VITE_GEMINI_API_KEY` está configurada na Vercel. Se estiver, a chave deve ser tratada como pública.
- [ ] Revogar a chave e conferir o consumo na conta do Google.
- [ ] Remover a variável `VITE_GEMINI_API_KEY` e refazer o deploy.

As funções de IA ficam fora do ar até a fase 3. O teste continua funcionando.

### Fase 1: base confiável

Branch `chore/base-tooling`.

- [ ] Atualizar dependências conforme 4.1. Corrigir A1 e A5.
- [ ] Configurar TypeScript, ESLint, Prettier, Vitest e Playwright.
- [ ] Criar os scripts `check`, `format`, `format:check`, `typecheck`, `test` e `test:e2e`.
- [ ] Criar `.github/workflows/ci.yml` para PRs, com `pnpm check`, testes de ponta a ponta e `permissions: contents: read`.
- [ ] Remover código morto (M10), desligar sourcemap público (M12) e trocar `host: true` pelo padrão.

Pronto quando: `pnpm check` passa em clone limpo e `pnpm audit` não traz aviso alto ou crítico.

### Fase 2: domínio e estado

Branch `refactor/quiz-domain`.

- [ ] Escrever primeiro os testes que reproduzem C1, C4 e A2.
- [ ] Criar `src/domain` conforme 4.4, movendo perguntas e áreas sem alterar o conteúdo.
- [ ] Trocar os sete `useState` por `quizReducer` e derivar o resultado das respostas.
- [ ] Implementar "Voltar" (A3) e a persistência (M3).
- [ ] Migrar todos os componentes para TypeScript.

Pronto quando:
- em 20 mil testes ao acaso com semente fixa, cada área vence entre 10% e 19%;
- quem sempre escolhe a resposta mais forte de uma área recebe essa área, nas sete;
- recarregar em qualquer tela retoma o ponto certo;
- `App.tsx` só compõe telas.

### Fase 3: integrações seguras

Branch `feat/server-side-ai`.

- [ ] Criar `api/career-content.ts` com testes para 200, 400, 429, 502, 503 e 504.
- [ ] Trocar HTML por Markdown e remover os dois `dangerouslySetInnerHTML`.
- [ ] Separar os erros do GitHub (A4).
- [ ] Trocar `.env.example` por `GEMINI_API_KEY` e `GEMINI_MODEL`, sem prefixo `VITE_`.
- [ ] Documentar o uso de `vercel dev` para rodar o endpoint localmente.
- [ ] Definir cabeçalhos de segurança em `vercel.json`, incluindo CSP que permita `api.github.com` em `connect-src` e `avatars.githubusercontent.com` em `img-src`. Validar com o Vercel Analytics ligado.

Tarefa humana: criar chave nova, cadastrar as variáveis na Vercel e configurar limite de requisições em `/api/career-content`.

Pronto quando: `grep -rE "GEMINI|generativelanguage" dist` não encontra nada e uma resposta com `<img onerror>` não gera elemento nem executa código.

### Fase 4: visual e acessibilidade

Branch `feat/visual-identity`.

- [ ] Salvar capturas das três telas em 360 px e 1280 px.
- [ ] Rodar a Unslop com o pedido abaixo e **parar na direção**.
- [ ] Após a aprovação, aplicar os nove passes nas três telas, com valores em `tokens.css`.
- [ ] Corrigir M4 a M9 e M13.

```
/unslop nas três telas do TechCompass (início, pergunta e resultado).
Use a seção 4.7 de docs/REFATORACAO.md como ponto de partida, com liberdade
para discordar. Sem roxo, sem emoji, sem imagem gerada e sem vídeo.
Mostre a auditoria e a direção antes de mudar o código.
```

Pronto quando: a seção 4.6 é atendida e o PR traz antes e depois nas duas larguras.

### Fase 5: documentação e release

Branch `docs/project-standard`.

- [ ] Reescrever o README com o que existe: o que é, como rodar, scripts, estrutura, como adicionar pergunta, como funciona a pontuação, deploy.
- [ ] Criar `CONTRIBUTING.md`, modelo de PR e modelos de issue.
- [ ] Criar `AGENTS.md` com o texto da seção 7 e um `CLAUDE.md` contendo `@AGENTS.md`.
- [ ] Criar `LICENSE` MIT. Perguntar o nome do titular.
- [ ] Remover `INSTRUÇÕES-ENV.md` e `AUTO-RELEASE-GUIDE.md`, levando o que for útil para `CONTRIBUTING.md`.
- [ ] Corrigir a release (A6): só depois do CI verde, só com `feat`, `fix` ou quebra de compatibilidade, com condição de fork e branch no `if` do job.

Pronto quando: uma pessoa que não conhece o projeto consegue rodá-lo só com o README.

## 6. Testes mínimos

| Camada | Casos |
| --- | --- |
| Domínio | Distribuição ao acaso; perfil forte em cada uma das 7 áreas; teste incompleto lança erro; empate tem ordem estável |
| Dados | 30 perguntas; toda resposta tem texto e ao menos um ponto; só áreas conhecidas |
| Estado | Clique duplo; voltar; última pergunta; reiniciar |
| Persistência | Retomada; JSON quebrado; versão desconhecida; armazenamento bloqueado |
| Telas | GitHub com 200, 404, 403 e rede fora; IA com sucesso, erro e nova tentativa |
| Ponta a ponta | Teste completo como visitante só com teclado; recarregar no meio e no resultado; axe nas três telas; 320 px |

Nenhum teste chama GitHub ou Gemini de verdade. Não persiga porcentagem de cobertura: cubra os casos da tabela.

## 7. Conteúdo de `AGENTS.md`

```markdown
# TechCompass

Teste de carreira em tecnologia para iniciantes. React, Vite, TypeScript e uma
função da Vercel para a IA.

## Comandos
- `pnpm dev`: interface
- `vercel dev`: interface e endpoint de IA
- `pnpm check`: formatação, lint, tipos, testes e build. Rode antes de concluir
- `pnpm test:e2e`: ponta a ponta

## Arquitetura
- `src/domain`: regras puras, sem React e sem rede
- `src/features`: uma pasta por tela; uma feature não importa outra
- `src/ui`: componentes sem regra de negócio
- `api`: único lugar com acesso à chave do Gemini

## Regras
- Nunca coloque segredo em variável `VITE_*`: ela vai para o navegador
- Nunca use `dangerouslySetInnerHTML`. Texto da IA passa por `react-markdown`
- Resultado e pontos são derivados das respostas; não os guarde em estado
- Dado externo é validado com `zod`
- Mudou pergunta ou ponto? Os testes de equilíbrio precisam passar sem ajustar limites
- Cores, espaços e fontes vêm de `src/styles/tokens.css`
- Interface em português do Brasil, sem emoji e sem exclamação
- WCAG 2.2 AA; teclado e leitor de tela fazem parte do pronto

## Git
- Conventional Commits, um assunto por PR, nada direto na `main`
```

## 8. Formato do relatório de cada fase

```
Fase N: nome
Resultado: concluída | parcial | bloqueada
Diagnósticos resolvidos: IDs
Verificação: comando e resultado de cada um
Decisões tomadas: o que e por quê
Riscos ou mudança de comportamento:
Tarefas humanas pendentes:
Pergunta para seguir:
```

## 9. Comece agora

1. Leia o repositório e confira a seção 3.
2. Pergunte sobre as tarefas humanas da fase 0. Não peça o valor da chave.
3. Apresente o plano da fase 1 em até 10 linhas.
4. Pare e espere aprovação.
