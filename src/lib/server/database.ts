import {
	DATABASE_URL,
	POSTGRES_DB,
	POSTGRES_HOST,
	POSTGRES_PASSWORD,
	POSTGRES_PORT,
	POSTGRES_USER
} from '$app/env/private';
import pg from 'pg';

// A URL (ex.: Neon na Vercel) exige SSL com certificado verificado, a não ser que o `sslmode`
// da própria URL diga outra coisa. As variáveis POSTGRES_* são do banco local, que não tem SSL.
const configuracao: pg.PoolConfig = DATABASE_URL
	? { connectionString: DATABASE_URL, ssl: true }
	: {
			host: POSTGRES_HOST,
			port: POSTGRES_PORT,
			user: POSTGRES_USER,
			password: POSTGRES_PASSWORD,
			database: POSTGRES_DB
		};

export const database = new pg.Pool(configuracao);

// Sem este listener, a queda de uma conexão ociosa (ex.: banco reiniciado) derruba o servidor.
database.on('error', (erro) => console.error('Conexão ociosa com o banco caiu:', erro));
