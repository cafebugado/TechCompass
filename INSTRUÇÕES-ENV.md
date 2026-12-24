# 🔐 Configuração de Variáveis de Ambiente

## 📝 Passos para Configurar

### 1. Configure o arquivo .env

```bash
# Copie o arquivo de exemplo
cp .env.example .env
```

### 2. Obtenha sua API Key do Gemini

1. Acesse: https://makersuite.google.com/app/apikey
2. Faça login com sua conta Google
3. Clique em "Create API Key"
4. Copie a chave gerada

### 3. Configure a chave no .env

Abra o arquivo `.env` e substitua:

```bash
VITE_GEMINI_API_KEY=sua_chave_real_aqui
```

## 🛠️ Variáveis Disponíveis

| Variável               | Descrição                  | Exemplo                         |
| ---------------------- | -------------------------- | ------------------------------- |
| `VITE_GEMINI_API_KEY`  | Chave da API do Gemini     | `AIzaSyC7XYZ...`                |
| `VITE_APP_NAME`        | Nome da aplicação          | `Teste Vocacional de TI`        |
| `VITE_APP_VERSION`     | Versão da aplicação        | `1.0.0`                         |
| `VITE_GITHUB_API_URL`  | URL da API do GitHub       | `https://api.github.com`        |
| `VITE_GEMINI_API_URL`  | URL base da API do Gemini  | `https://generativelanguage...` |
| `VITE_DEV_PORT`        | Porta para desenvolvimento | `3000`                          |
| `VITE_ENABLE_DEVTOOLS` | Habilitar dev tools        | `true`                          |

## 🚨 Importante sobre Segurança

### ✅ O que FAZER:

- Use o prefixo `VITE_` para variáveis que serão expostas no cliente
- Mantenha o arquivo `.env` no `.gitignore`
- Use `.env.example` para documentar variáveis necessárias
- Configure diferentes arquivos para diferentes ambientes

### ❌ O que NÃO fazer:

- Nunca commite arquivos `.env` no repositório
- Não compartilhe API Keys em público
- Não use chaves de produção em desenvolvimento

## 🔄 Como o Vite Processa as Variáveis

O Vite automaticamente carrega variáveis de ambiente de:

1. `.env` - Carregado em todos os casos
2. `.env.local` - Carregado em todos os casos, ignorado pelo git
3. `.env.[mode]` - Carregado apenas no modo especificado
4. `.env.[mode].local` - Carregado apenas no modo especificado, ignorado pelo git

## 📊 Usando no Código

```javascript
// Acessar variável de ambiente
const apiKey = import.meta.env.VITE_GEMINI_API_KEY

// Verificar se está definida
if (!apiKey) {
  console.error('API Key não configurada')
}

// Usar valores padrão
const port = import.meta.env.VITE_DEV_PORT || 3000
```

## 🧪 Testando a Configuração

Para verificar se suas variáveis estão sendo carregadas:

```javascript
// Adicione temporariamente no seu código
console.log('Variáveis de ambiente:', import.meta.env)
```

## 🚀 Deploy em Produção

Para diferentes plataformas:

### Vercel

```bash
# No dashboard do Vercel, em Settings > Environment Variables
VITE_GEMINI_API_KEY=sua_chave_aqui
```

### Netlify

```bash
# No dashboard do Netlify, em Site Settings > Environment Variables
VITE_GEMINI_API_KEY=sua_chave_aqui
```

### Railway/Render

```bash
# Na configuração do serviço
VITE_GEMINI_API_KEY=sua_chave_aqui
```

## ⚡ Desenvolvimento vs Produção

```bash
# .env.development
VITE_GEMINI_API_KEY=chave_de_desenvolvimento
VITE_ENABLE_DEVTOOLS=true

# .env.production
VITE_GEMINI_API_KEY=chave_de_producao
VITE_ENABLE_DEVTOOLS=false
```

## 🔍 Solução de Problemas

### Variável não está sendo carregada?

1. Verifique se tem o prefixo `VITE_`
2. Reinicie o servidor de desenvolvimento
3. Verifique se o arquivo `.env` está na raiz do projeto
4. Confirme que não há espaços extras na definição

### API Key não funciona?

1. Verifique se copiou a chave completa
2. Confirme que a API Key está ativa no Google AI Studio
3. Verifique se não excedeu limites de uso
4. Teste a chave diretamente na documentação da API

## 📚 Recursos Adicionais

- [Documentação do Vite sobre Env Variables](https://vitejs.dev/guide/env-and-mode.html)
- [Google AI Studio](https://makersuite.google.com/app/apikey)
- [Best Practices para API Keys](https://cloud.google.com/docs/authentication/api-keys)
