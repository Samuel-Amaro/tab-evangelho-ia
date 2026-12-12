import { building } from '$app/env';
import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	DATABASE_URL: {
		description:
			'URL de conexão com o Postgres. Obrigatória para iniciar o servidor, mas não no build.',
		schema: (valor) => {
			if (!valor && !building) throw new Error('defina a URL de conexão com o Postgres');
			return valor;
		}
	}
});
