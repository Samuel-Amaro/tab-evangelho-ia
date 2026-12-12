import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	DATABASE_URL: {
		description: 'URL de conexão com o Postgres. Sem ela, só as rotas que usam o banco falham.',
		schema: (valor) => valor
	}
});
