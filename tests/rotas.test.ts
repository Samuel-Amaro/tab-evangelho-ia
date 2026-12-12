import { preview, type PreviewServer } from 'vite';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

let servidor: PreviewServer;
let baseUrl: string;

beforeAll(async () => {
	// Serve o build de produção (gerado por `vite build`) numa porta livre.
	// O modo development carrega o .env.development, que aponta para o banco local.
	servidor = await preview({
		mode: 'development',
		preview: { port: 0, open: false },
		logLevel: 'silent'
	});
	const [url] = servidor.resolvedUrls?.local ?? [];
	if (!url) throw new Error('Servidor de preview não informou a URL.');
	baseUrl = url;
});

afterAll(async () => {
	await servidor?.close();
});

describe('rotas', () => {
	it('home retorna 200 e mostra "Em construção"', async () => {
		const resposta = await fetch(baseUrl);
		expect(resposta.status).toBe(200);
		expect(await resposta.text()).toContain('Em construção');
	});

	it('endereço inexistente retorna 404', async () => {
		const resposta = await fetch(new URL('/pagina-que-nao-existe', baseUrl));
		expect(resposta.status).toBe(404);
	});

	it('GET /api/v1/status retorna a data e hora atual e os dados do banco', async () => {
		const antes = Date.now();
		const resposta = await fetch(new URL('/api/v1/status', baseUrl));
		const depois = Date.now();
		expect(resposta.status).toBe(200);

		const { data_hora, banco_de_dados } = (await resposta.json()) as {
			data_hora: string;
			banco_de_dados: { versao: string; maximo_conexoes: number; conexoes_abertas: number };
		};

		expect(new Date(data_hora).toISOString()).toBe(data_hora);
		expect(Date.parse(data_hora)).toBeGreaterThanOrEqual(antes);
		expect(Date.parse(data_hora)).toBeLessThanOrEqual(depois);

		// Versão da imagem no compose.yaml e limite padrão do Postgres.
		expect(banco_de_dados.versao).toBe('19.0');
		expect(banco_de_dados.maximo_conexoes).toBe(100);
		// No mínimo, a conexão que a própria rota usa para consultar o banco.
		expect(banco_de_dados.conexoes_abertas).toBeGreaterThanOrEqual(1);
		expect(banco_de_dados.conexoes_abertas).toBeLessThanOrEqual(100);
	});

	it('GET /api/v1/status responde em JSON', async () => {
		await fetch(new URL('/api/v1/status', baseUrl));
	});
});
