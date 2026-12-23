import { expect, it, vi } from 'vitest';

it('usa um mock', () => {
	const naoUsada = 1;
	const dobro = vi.fn((n: number) => n * 2);
	expect(dobro(2)).toBe(4);
});

it('tem um expect que nunca é executado', () => {
	const itens: number[] = [];
	for (const item of itens) {
		expect(item).toBe(1);
	}
});
