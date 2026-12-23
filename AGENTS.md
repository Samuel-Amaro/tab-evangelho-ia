# tab-evangelho-ia

Implementação do tabevangelho usando agentes de IA.

## Comandos

```sh
npm run dev      # servidor de desenvolvimento
npm run check    # checagem de tipos (svelte-check)
npm run lint     # checa formatação (Prettier) e lint (ESLint)
npm run format   # formata o código com Prettier
npm test         # sobe o banco (Docker), faz o build e roda os testes (vitest) contra o servidor de preview
npm run build    # build de produção
npm run preview  # pré-visualiza o build
```

## Convenções

- Não existe `svelte.config.js`: a configuração do SvelteKit fica em `vite.config.ts`, dentro de `sveltekit({...})`.
- Use o alias `#lib` (definido em `imports` no `package.json`) em vez de `$lib`.
- Modo runes forçado no projeto: use `$props()`, `$state()`, `$derived()` e tipos de `./$types` (ex.: `LayoutProps`).
- Mantenha o código mínimo e siga as convenções atuais do SvelteKit.
- Toda rota precisa de um teste E2E em `tests/`, que acessa o servidor e o banco de verdade, sem mocks.
- Textos, commits e documentação em português.

## Fluxo de trabalho

- Siga o GitHub Flow: nunca faça commit direto na `main`; toda mudança entra por uma branch e um PR.
- Crie a branch sempre a partir da `main` atualizada (`git switch main && git pull` antes de `git switch -c <branch>`).
- Depois do merge, apague a branch local e a remota.
