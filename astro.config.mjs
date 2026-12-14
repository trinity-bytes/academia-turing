// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://turing.jahattrinidad.com',
	output: 'static',
	trailingSlash: 'ignore',
	fonts: [
		{
			name: 'Bricolage Grotesque',
			cssVariable: '--font-display',
			provider: fontProviders.fontsource(),
			// Variable file: the opsz axis narrows large headings to match Figma.
			weights: ['200 800'],
			styles: ['normal'],
			subsets: ['latin'],
			fallbacks: ['sans-serif'],
		},
		{
			name: 'DM Sans',
			cssVariable: '--font-body',
			provider: fontProviders.fontsource(),
			weights: [400, 700],
			styles: ['normal'],
			subsets: ['latin'],
			fallbacks: ['sans-serif'],
		},
		{
			name: 'IBM Plex Mono',
			cssVariable: '--font-mono',
			provider: fontProviders.fontsource(),
			weights: [700],
			styles: ['normal'],
			subsets: ['latin'],
			fallbacks: ['monospace'],
		},
	],
});
