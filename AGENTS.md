# Bússola Bugada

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
