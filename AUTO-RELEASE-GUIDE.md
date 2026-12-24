# Auto-Release GitHub Actions - Guia Completo

## 📋 Índice

- [Como Implementar](#-como-implementar)
- [Como Funciona](#-como-funciona)
- [Fluxo Passo a Passo](#-fluxo-passo-a-passo)
- [Exemplos Práticos](#-exemplos-práticos)
- [Configurações e Segurança](#️-configurações-e-segurança)
- [Vantagens](#-vantagens)
- [Troubleshooting](#-troubleshooting)

---

## 🚀 Como Implementar

### 1. Criar o Arquivo

Salve o conteúdo do workflow como `.github/workflows/auto-release.yml` na raiz do seu repositório.

### 2. Fazer Commit e Push

```bash
git add .github/workflows/auto-release.yml
git commit -m "feat: add auto-release workflow"
git push origin main
```

### 3. Pronto!

A partir do próximo push na `main`, o workflow funcionará automaticamente.

---

## 🎯 Como Funciona

### Trigger (Quando Executa)

```yaml
on:
  push:
    branches: ['main']
    tags-ignore: ['*']
```

- ✅ Executa **apenas** em push para `main`
- ❌ **Ignora** pushes de tags (evita loop infinito)
- ❌ **Não executa** em PRs, outras branches ou forks

### Permissões Mínimas

```yaml
permissions:
  contents: write # Criar tags e releases
  pull-requests: read # Ler PRs (se necessário)
```

### Controle de Concorrência

```yaml
concurrency:
  group: auto-release-${{ github.ref }}
  cancel-in-progress: false
```

- Garante que apenas 1 release rode por vez na mesma branch
- `cancel-in-progress: false` = não cancela releases em andamento

---

## 🔄 Fluxo Passo a Passo

### 1. Checkout & Setup

```yaml
- uses: actions/checkout@v4
  with:
    fetch-depth: 0 # Baixa TODO o histórico (necessário para tags)
```

- Baixa todo o código e histórico do Git
- Configura usuário do Git como `github-actions`

### 2. Validações de Segurança

```bash
if [ "${{ github.event.repository.fork }}" = "true" ]; then
  exit 0  # Sai se for fork
fi
```

- Não roda em forks (segurança)
- Confirma que está na branch `main`

### 3. Descobrir Última Tag

```bash
LATEST_TAG=$(git tag -l "v*.*.*" --sort=-version:refname | head -n1)
if [ -z "$LATEST_TAG" ]; then
  LATEST_TAG="v0.1.0"  # Primeira tag se não existir nenhuma
fi
```

- Busca tags no formato `vX.Y.Z`
- Se não encontrar nenhuma, usa `v0.1.0` como padrão

### 4. Coletar Commits Novos

```bash
# Se tag existe: commits desde a última tag
COMMITS=$(git log ${LATEST_TAG}..HEAD --oneline --no-merges)

# Se não existe tag: todos os commits
COMMITS=$(git log HEAD --oneline --no-merges)
```

- Lista commits que serão incluídos na release
- **Se não há commits novos** → sai silenciosamente ✅

### 5. Análise de Conventional Commits

O sistema analisa os commits e classifica por tipo:

| Padrão                     | Tipo     | Bump      | Exemplo                          |
| -------------------------- | -------- | --------- | -------------------------------- |
| `feat:`                    | Feature  | **MINOR** | `feat: add user login`           |
| `fix:`                     | Bug fix  | **PATCH** | `fix: resolve memory leak`       |
| `feat!:` ou `feat():!`     | Breaking | **MAJOR** | `feat!: change API structure`    |
| `BREAKING CHANGE` no corpo | Breaking | **MAJOR** | Qualquer commit com essa palavra |
| Outros                     | Outros   | **PATCH** | `docs:`, `chore:`, etc.          |

**Lógica de Precedência:**

1. 🔥 **MAJOR** - Se encontrar pelo menos 1 breaking change
2. ✨ **MINOR** - Se não há breaking, mas há pelo menos 1 feature
3. 🐛 **PATCH** - Em todos os outros casos

### 6. Cálculo da Nova Versão

```bash
# Se última tag é v1.2.3 e bump é MINOR:
MAJOR=1, MINOR=2, PATCH=3
MINOR=$((MINOR + 1))  # MINOR vira 3
PATCH=0               # PATCH reseta para 0
# Result: v1.3.0
```

### 7. Geração do Changelog

O changelog é agrupado automaticamente:

```markdown
## Changelog

### 💥 Breaking Changes

- abc1234 feat!: change authentication API

### ✨ Features

- def5678 feat: add dark mode support
- ghi9012 feat(ui): new sidebar component

### 🐛 Fixes

- jkl3456 fix: resolve login bug
- mno7890 fix(api): handle null responses

### 🔧 Other Changes

- pqr1234 docs: update README
- stu5678 chore: update dependencies

**Compare**: [v1.2.0...v1.3.0](https://github.com/user/repo/compare/v1.2.0...v1.3.0)
```

### 8. Criação da Tag e Release

```bash
# 1. Cria tag anotada local
git tag -a "v1.3.0" -m "Release v1.3.0"

# 2. Envia para GitHub
git push origin "v1.3.0"

# 3. Cria Release via GitHub CLI
gh release create "v1.3.0" \
  --title "v1.3.0" \
  --notes-file "changelog.md"
```

---

## 🎯 Exemplos Práticos

### Cenário 1: First Release

```bash
# Seu repositório não tem tags ainda
git commit -m "feat: initial project setup"
git push origin main
```

**Resultado**: Cria `v0.1.0` com todos os commits

### Cenário 2: Bug Fix

```bash
# Última tag: v1.2.3
git commit -m "fix: resolve memory leak in auth module"
git push origin main
```

**Resultado**: Cria `v1.2.4` (PATCH bump)

### Cenário 3: Nova Feature

```bash
# Última tag: v1.2.3
git commit -m "feat: add user profile dashboard"
git push origin main
```

**Resultado**: Cria `v1.3.0` (MINOR bump, PATCH reseta)

### Cenário 4: Breaking Change

```bash
# Última tag: v1.2.3
git commit -m "feat!: change user API endpoints"
git push origin main
```

**Resultado**: Cria `v2.0.0` (MAJOR bump, MINOR e PATCH resetam)

### Cenário 5: Múltiplos Commits

```bash
# Última tag: v1.2.3
git commit -m "fix: small bug in login"
git commit -m "feat: add dark mode"
git commit -m "docs: update README"
git push origin main
```

**Resultado**: Cria `v1.3.0` (MINOR vence porque há feat + fix)

### Cenário 6: Sem Mudanças

```bash
# Última tag: v1.2.3
# Nenhum commit novo desde a tag
git push origin main
```

**Resultado**: Workflow executa e sai silenciosamente (sucesso) ✅

---

## ⚙️ Configurações e Segurança

### Proteções Implementadas

- ❌ Não roda em forks
- ❌ Não roda em outras branches
- ❌ Não cria tag duplicada
- ❌ Não cria loop infinito (ignora eventos de tag)
- ✅ Sai graciosamente se não há commits

### Permissões Necessárias

O `GITHUB_TOKEN` padrão já tem as permissões configuradas no workflow. Não precisa configurar nada extra.

### Idempotência

- Se executar 2x no mesmo commit → não cria tag duplicada
- Se não há commits novos → sai sem erro
- Se já existe a versão calculada → falha com erro explicativo

---

## 🚀 Vantagens

1. **🔄 Totalmente Automático** - Zero intervenção manual
2. **📋 Segue Conventional Commits** - Padrão da indústria
3. **📝 Changelog Automático** - Agrupado e organizado
4. **🛡️ Seguro** - Múltiplas validações e proteções
5. **⚡ Rápido** - Usa ferramentas nativas (bash, git, gh)
6. **🎯 Inteligente** - Calcula versão baseado no impacto real
7. **🔗 Integrado** - Links de comparação automáticos

---

## 🔧 Troubleshooting

### Problema: Workflow não executa

**Possíveis causas:**

- Arquivo não está em `.github/workflows/auto-release.yml`
- Branch não é `main`
- Repositório é um fork
- Não há permissões suficientes

**Solução:**

- Verifique o caminho do arquivo
- Confirme que está pushando para `main`
- Use repositório próprio (não fork)

### Problema: Tag duplicada

**Erro:** `Tag vX.Y.Z already exists`

**Causa:** Tentativa de criar uma versão que já existe

**Solução:**

- Delete a tag duplicada: `git tag -d vX.Y.Z && git push origin :refs/tags/vX.Y.Z`
- Ou faça novos commits para gerar uma versão diferente

### Problema: Permissions denied

**Erro:** `Permission denied (publickey)` ou `403 Forbidden`

**Causa:** `GITHUB_TOKEN` sem permissões suficientes

**Solução:**

- Verifique se o repositório tem Actions habilitadas
- Confirme que as permissões estão corretas no workflow

### Problema: Changelog vazio

**Causa:** Commits não seguem padrão Conventional Commits

**Solução:**

- Use formato: `type: description`
- Exemplos válidos: `feat:`, `fix:`, `docs:`, `chore:`

### Problema: Versão incorreta

**Causa:** Lógica de bump não está identificando os tipos corretos

**Solução:**

- Verifique se commits seguem padrão correto
- Breaking changes precisam de `!` ou `BREAKING CHANGE` no corpo
- Features precisam começar com `feat:`

---

## 📚 Referências

- [Conventional Commits](https://www.conventionalcommits.org/)
- [Semantic Versioning](https://semver.org/)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [GitHub CLI Reference](https://cli.github.com/manual/)

---
