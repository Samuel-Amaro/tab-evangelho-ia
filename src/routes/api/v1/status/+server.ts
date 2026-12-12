import { database } from '#lib/server/database.js';
import type { RequestHandler } from './$types';

interface StatusDoBanco {
	versao: string;
	maximo_conexoes: number;
	conexoes_abertas: number;
}

export const GET: RequestHandler = async () => {
	const { rows } = await database.query<StatusDoBanco>(`
		SELECT
			split_part(current_setting('server_version'), ' ', 1) AS versao,
			current_setting('max_connections')::int AS maximo_conexoes,
			(SELECT count(*)::int FROM pg_stat_activity WHERE datname = current_database()) AS conexoes_abertas
	`);

	return Response.json({
		data_hora: new Date().toISOString(),
		banco_de_dados: rows[0]
	});
};
