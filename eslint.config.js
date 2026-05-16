// @ts-check
import tseslint from '@typescript-eslint/eslint-plugin';
import tsParser from '@typescript-eslint/parser';
import astroPlugin from 'eslint-plugin-astro';

export default [
	// Astro recommended rules
	...astroPlugin.configs['flat/recommended'],
	// TypeScript files
	{
		files: ['**/*.ts', '**/*.tsx'],
		languageOptions: {
			parser: tsParser,
		},
		plugins: {
			'@typescript-eslint': tseslint,
		},
		rules: {
			// Disable the base rule and use TypeScript-aware version
			'no-unused-vars': 'off',
			'@typescript-eslint/no-unused-vars': [
				'error',
				{
					vars: 'all',
					args: 'after-used',
					ignoreRestSiblings: true,
					argsIgnorePattern: '^_',
					varsIgnorePattern: '^_',
				},
			],
			// Code style rules
			'eqeqeq': ['error', 'always'],
			'no-console': 'warn',
			'prefer-const': 'error',
		},
	},
	// JavaScript/MJS files
	{
		files: ['**/*.js', '**/*.mjs'],
		rules: {
			'no-unused-vars': [
				'error',
				{
					vars: 'all',
					args: 'after-used',
					ignoreRestSiblings: true,
					argsIgnorePattern: '^_',
					varsIgnorePattern: '^_',
				},
			],
			'eqeqeq': ['error', 'always'],
			'no-console': 'warn',
			'prefer-const': 'error',
		},
	},
];
