import prettier from 'eslint-config-prettier';
import path from 'node:path';
import js from '@eslint/js';
import vitest from '@vitest/eslint-plugin';
import svelte from 'eslint-plugin-svelte';
import { defineConfig, includeIgnoreFile } from 'eslint/config';
import globals from 'globals';
import ts from 'typescript-eslint';

const gitignorePath = path.resolve(import.meta.dirname, '.gitignore');

const metodosDeMock = Object.fromEntries(
	[
		'mock',
		'doMock',
		'mockObject',
		'importMock',
		'fn',
		'spyOn',
		'stubGlobal',
		'stubEnv',
		'useFakeTimers',
		'setSystemTime'
	].map((metodo) => [metodo, `Não use vi.${metodo}: os testes não podem ter mocks.`])
);

export default defineConfig(
	includeIgnoreFile(gitignorePath),
	js.configs.recommended,
	ts.configs.recommendedTypeChecked,
	svelte.configs.recommended,
	prettier,
	svelte.configs.prettier,
	{
		languageOptions: {
			parserOptions: { projectService: true, extraFileExtensions: ['.svelte'] },
			globals: { ...globals.browser, ...globals.node }
		},
		rules: {
			// typescript-eslint strongly recommend that you do not use the no-undef lint rule on TypeScript projects.
			// see: https://typescript-eslint.io/troubleshooting/faqs/eslint/#i-get-errors-from-the-no-undef-rule-about-global-variables-not-being-defined-even-though-there-are-no-typescript-errors
			'no-undef': 'off'
		}
	},
	{
		files: ['**/*.svelte', '**/*.svelte.ts', '**/*.svelte.js'],
		languageOptions: {
			parserOptions: {
				projectService: true,
				parser: ts.parser
			}
		}
	},
	{
		files: ['tests/**'],
		extends: [vitest.configs.recommended],
		rules: {
			// Os testes acessam o servidor e o banco de verdade, sem mocks (ver AGENTS.md).
			'vitest/no-restricted-vi-methods': ['error', metodosDeMock]
		}
	},
	{
		// Override or add rule settings here, such as:
		// 'svelte/button-has-type': 'error'
		rules: {}
	}
);
