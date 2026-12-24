# Variáveis de ambiente

A chave do Gemini fica só no servidor, na função `api/career-content.ts`.

| Variável         | Uso                                         |
| ---------------- | ------------------------------------------- |
| `GEMINI_API_KEY` | Chave da API do Gemini                      |
| `GEMINI_MODEL`   | Modelo, por exemplo `gemini-3.5-flash-lite` |

- Nunca use o prefixo `VITE_` para segredos: toda variável `VITE_*` é embutida
  no JavaScript entregue ao navegador.
- Na Vercel, cadastre as variáveis em Settings > Environment Variables.
- Localmente, copie `.env.example` para `.env` e rode `pnpm dlx vercel dev`.

Veja a seção "Integração com IA" do README.
