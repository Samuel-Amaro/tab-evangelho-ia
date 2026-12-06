import { preview, type PreviewServer } from 'vite';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

let servidor: PreviewServer;
let baseUrl: string;

beforeAll(async () => {
	// Serve o build de produção (gerado por `vite build`) numa porta livre.
	servidor = await preview({ preview: { port: 0, open: false }, logLevel: 'silent' });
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
});
