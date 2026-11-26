import { defineConfig } from 'lint-staged/config';

export default defineConfig({
	// Código: ESLint (com correções automáticas) e depois Prettier (com prettier-plugin-svelte).
	// svelte-check verifica o projeto inteiro, então é chamado sem a lista de arquivos.
	'*.{js,ts,svelte}': [
		'eslint --fix --max-warnings=0 --no-warn-ignored',
		'prettier --write',
		() => 'npm run check'
	],
	// Demais arquivos: só Prettier. O glob negado evita que duas tarefas editem o mesmo arquivo.
	'!*.{js,ts,svelte}': 'prettier --ignore-unknown --write'
});
