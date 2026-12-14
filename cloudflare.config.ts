import { defineConfig } from 'cf/config';

// Static site deployed as an assets-only Worker: `npm run deploy`.
export default defineConfig({
	worker: {
		name: 'academia-turing',
		compatibilityDate: '2026-12-13',
		domains: ['turing.jahattrinidad.com'],
		// The custom domain is the only public URL, so search engines see one address.
		workersDev: false,
	},
});
