import { DATABASE_URL } from '$app/env/private';
import pg from 'pg';

export const database = new pg.Pool({ connectionString: DATABASE_URL });

// Sem este listener, a queda de uma conexão ociosa (ex.: banco reiniciado) derruba o servidor.
database.on('error', (erro) => console.error('Conexão ociosa com o banco caiu:', erro));
