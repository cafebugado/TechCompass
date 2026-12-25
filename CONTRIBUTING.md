# Como contribuir

Obrigado por ajudar a Bússola Bugada. Este guia explica o fluxo de trabalho e as
regras do projeto. Para rodar o app, veja o [README](README.md).

## Antes de começar

- Procure nas issues se o assunto já está em discussão.
- Para mudanças grandes, como uma área nova ou uma tela nova, abra uma issue
  antes de escrever código.
- Leia [AGENTS.md](AGENTS.md): ele resume as regras de arquitetura e de
  interface, e vale para pessoas e para agentes de IA.

## Fluxo

1. Faça um fork, ou crie um branch se tiver acesso ao repositório.
2. Dê ao branch um nome com o tipo da mudança: `feat/rosa-acessivel`,
   `fix/clique-duplo`, `docs/readme`.
3. Faça commits pequenos, em [Conventional Commits](#commits).
4. Rode `pnpm check` e `pnpm test:e2e` antes de abrir o PR.
5. Abra o PR para a `main` e preencha o modelo. Um assunto por PR.

Ninguém faz push direto na `main`. O CI roda em todo PR e precisa passar.

## Commits

O formato é `tipo(escopo opcional): descrição`, em português e no imperativo:

```
feat: mostra as duas áreas seguintes no resultado
fix(quiz): ignora o segundo clique de um clique duplo
docs: explica a pontuação no README
```

Tipos usados: `feat`, `fix`, `refactor`, `test`, `docs`, `style`, `chore`,
`ci`, `perf`.

Uma mudança que quebra compatibilidade, como apagar o progresso salvo de quem
está no meio do teste, leva `!` depois do tipo (`feat!: ...`) ou um rodapé
`BREAKING CHANGE: ...` no corpo do commit.

## Releases

A versão é gerada pelo workflow `.github/workflows/auto-release.yml`, sem passo
manual:

- Ele roda só depois que o CI passa num push na `main` do repositório
  original. Forks e outros branches não geram versão.
- Lê os commits desde a última tag `vX.Y.Z` e decide o salto:

  | Commits desde a última tag            | Nova versão |
  | ------------------------------------- | ----------- |
  | Algum com `!` ou `BREAKING CHANGE`    | major       |
  | Algum `feat`                          | minor       |
  | Algum `fix`                           | patch       |
  | Só `docs`, `chore`, `test`, `ci` etc. | nenhuma     |

- Cria a tag no commit que o CI testou e publica a release com a lista de
  mudanças.

Por isso o tipo do commit importa: um `fix` escrito como `chore` não gera
versão.

## Código

- TypeScript com `strict`. Sem `any`, sem `!` e sem `as` para silenciar erro.
- Identificadores em inglês; interface, documentação e mensagens em português
  do Brasil.
- Exportação nomeada. Componente em `PascalCase.tsx`, hook em `useNome.ts`,
  demais arquivos em `kebab-case.ts`.
- Estado derivável não é guardado. `useEffect` só sincroniza com algo externo
  ao React.
- Dado externo (GitHub, Gemini, armazenamento) entra como `unknown` e passa
  por `zod`.
- Erros viram estados tipados. A interface escolhe a mensagem; código HTTP
  nunca aparece para a pessoa.
- Comentário explica o motivo, não o que o código faz.
- Teste fica ao lado do arquivo testado. Correção de bug começa com um teste
  que falha.
- Nenhum teste chama o GitHub ou o Gemini de verdade.

## Interface

- Cores, espaços, raios e fontes vêm de `src/styles/tokens.css`. Estilo de
  componente usa CSS Modules.
- Sem emoji e sem exclamação. Títulos e botões sem ponto final.
- WCAG 2.2 AA: contraste de 4,5:1 para texto, foco visível, alvo de toque de
  44 px, tudo funcionando só com teclado.
- O axe roda nas três telas em `pnpm test:e2e` e não pode encontrar violação.
- Sem rolagem horizontal em 320 px.
- O JavaScript inicial tem limite de 85 KB com gzip (`pnpm check:size`).
  Carregue sob demanda o que não for usado na tela inicial.

## Perguntas e pontos

Mudanças nas perguntas mudam o resultado de todo mundo, então pedem cuidado:

- Explique no PR o motivo da mudança.
- Os testes de equilíbrio em `src/domain/scoring.test.ts` precisam passar sem
  mudar os limites.
- Veja o passo a passo em "Como adicionar ou mudar uma pergunta" no README.

## Segurança e segredos

- Nunca versione `.env` nem cole chaves em issues, PRs ou commits.
- Segredo nunca vai em variável `VITE_*`: ela é embutida no JavaScript do
  navegador. A chave do Gemini fica só em `api/`.
- Texto vindo da IA é renderizado com `react-markdown`. `dangerouslySetInnerHTML`
  é bloqueado pelo lint.
- Mudou a Content Security Policy em `vercel.json`? O teste
  `e2e/security.spec.ts` aplica a mesma política; rode-o.
- Achou uma falha de segurança? Não abra issue pública. Fale com as pessoas
  responsáveis pela comunidade Café Bugado em particular.

## Variáveis de ambiente

| Variável         | Onde             | Uso                    |
| ---------------- | ---------------- | ---------------------- |
| `GEMINI_API_KEY` | Vercel ou `.env` | Chave da API do Gemini |
| `GEMINI_MODEL`   | Vercel ou `.env` | Modelo usado           |

Localmente, copie `.env.example` para `.env` e use `pnpm dlx vercel dev`. Sem
as variáveis, o app funciona e só a seção de IA fica indisponível.
