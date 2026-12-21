import { defineEnvVars } from '@sveltejs/kit/env';

// Todas opcionais: sem banco configurado, só as rotas que usam o banco falham.
const opcional = (valor?: string) => valor;

export const variables = defineEnvVars({
	DATABASE_URL: {
		description:
			'URL de conexão com o Postgres, com SSL. Tem prioridade sobre as variáveis POSTGRES_*.',
		schema: opcional
	},
	POSTGRES_HOST: { description: 'Host do Postgres local, sem SSL.', schema: opcional },
	POSTGRES_PORT: {
		description: 'Porta do Postgres local.',
		schema: (valor) => {
			if (valor === undefined) return undefined;
			const porta = Number(valor);
			if (!Number.isInteger(porta)) throw new Error('a porta deve ser um número inteiro');
			return porta;
		}
	},
	POSTGRES_USER: { description: 'Usuário do Postgres local.', schema: opcional },
	POSTGRES_PASSWORD: { description: 'Senha do Postgres local.', schema: opcional },
	POSTGRES_DB: { description: 'Banco do Postgres local.', schema: opcional }
});
