import {defineConfig} from 'oxfmt';

export default defineConfig({
	printWidth: 160,
	useTabs: true,
	singleQuote: true,
	semi: true,
	bracketSpacing: false,
	trailingComma: 'all',
	endOfLine: 'lf',
	insertFinalNewline: true,
	ignorePatterns: ['**/.*', 'node_modules/**', 'signoz/**', 'dist/**', 'build/**', 'coverage/**', 'temp/**', '**/*.md'],
});
