import { OG_SIZE, OG_TYPE, og } from '@/lib/og';

export const alt = 'MINT — Privacy policy.';
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default function Image() {
	return og({ eyebrow: 'Privacy policy', title: 'Plain words', accent: 'about your data.' });
}
