import path from 'path';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
	reactStrictMode: true,
	poweredByHeader: false,
	// The monorepo root has its own lockfile; this app is its own root.
	turbopack: { root: path.join(__dirname) },
	// No image optimizer (billed per image on Vercel): plain <img> only.
	images: { unoptimized: true },
	/**
	 * Short links in marketing SMS and emails (backend routes-public/smsLinks.ts, docs/marketing/EMAIL_SMS.md E7, §19):
	 * mintapp.site/l/<code> in SMS, www.mintapp.site/l/<code> in emails, where a POST is an inbox's one-click unsubscribe. The API
	 * answers: a stop page (GET, and POST for its button), a redirect to the sender's address, or the picture that counts an opening.
	 */
	rewrites: async () => [{ source: '/l/:code', destination: 'https://api.mintapp.cloud/public/l/:code' }],
};

export default nextConfig;
