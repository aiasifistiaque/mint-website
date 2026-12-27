import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { pageMeta } from '@/lib/seo';
import { WHATSAPP_URL } from '@/lib/contact';
import { Container, PageHero, Reveal } from '@/components/ui';

export const metadata: Metadata = pageMeta({
	title: 'Privacy policy',
	description:
		'What MINT collects on this website, in your account and through Facebook and Instagram connections; why; who sees it; how long we keep it; and how to have it deleted.',
	path: '/privacy',
});

const UPDATED = '27 December 2026';

const A = ({ href, children }: { href: string; children: ReactNode }) => (
	<a
		href={href}
		className='underline decoration-line underline-offset-4 transition-colors hover:text-fg hover:decoration-current'>
		{children}
	</a>
);

type Section = { id: string; t: string; body: ReactNode };

/**
 * The policy. Keep it true to what the product does: the website's own tracker
 * (backend routes-public/track.ts), the waitlist, accounts and projects, and
 * the Facebook / Instagram connection of Mint Social (docs/social-connect).
 * When any of those change, change this page and the date above.
 */
const SECTIONS: Section[] = [
	{
		id: 'who',
		t: 'Who this covers',
		body: (
			<>
				<p>
					MINT (“we”, “us”) is backend as a service with an admin panel built in. This policy covers three things: this website, the
					MINT app you sign in to, and the connection to Facebook and Instagram that we offer in the app as <b>Mint Social</b>.
				</p>
				<p>
					It is written for two kinds of people: <b>you</b>, a visitor or a MINT customer, and <b>your customers</b>, whose records you
					keep in MINT. For the second group we are only a service provider — see “Data you keep in MINT”.
				</p>
			</>
		),
	},
	{
		id: 'collect',
		t: 'What we collect',
		body: (
			<>
				<h3>On this website</h3>
				<ul>
					<li>
						<b>Visit statistics.</b> The pages you view, the page you came from, any campaign tags in the link (utm_…, or an ad click
						id), how long a page stays in view and how far you scroll, your screen size, language and time zone.
					</li>
					<li>
						<b>Your IP address</b>, and from it your approximate location (country and city) and network.
					</li>
					<li>
						<b>A random visitor id</b> kept in your browser’s local storage, and a session id that ends when you close the tab. We set
						no cookies of our own.
					</li>
					<li>
						<b>The waitlist form.</b> Your email, and any of your name, company, role, team size and what you want to build, plus the
						page you signed up from.
					</li>
				</ul>
				<p>
					We count visits with our own tool, on our own servers. We don’t currently load any third-party analytics, advertising pixels
					or session recorders on this website. If that changes, this page changes first. The tool stops counting if your browser sends
					Do Not Track.
				</p>

				<h3>When you have a MINT account</h3>
				<ul>
					<li>
						<b>Account details.</b> Your name, email, a hashed password, and if you turn them on, passkeys and two-step sign-in
						settings.
					</li>
					<li>
						<b>Sign-in and device information.</b> The devices and browsers you sign in from, when and roughly where, so you can see
						and sign out any of them.
					</li>
					<li>
						<b>Your organization’s workspace.</b> Projects, models, settings, team members and roles, API and AI keys, and the history
						of changes made in the panel.
					</li>
					<li>
						<b>Messages you send us</b>: support tickets and the replies, and anything you write to us on WhatsApp or by email.
					</li>
					<li>
						<b>Billing details</b> where a plan is paid. Card numbers go to the payment provider and never reach our servers.
					</li>
				</ul>

				<h3>When you connect Facebook or Instagram</h3>
				<p>
					An organization can connect its Facebook Page, and the Instagram professional account linked to it, to a MINT project so a
					chatbot or the team can answer messages. When you choose to connect, Facebook asks you to approve the permissions below, and
					we receive:
				</p>
				<ul>
					<li>Your Facebook name and id, and the Pages you manage.</li>
					<li>
						For each Page you pick: its name, id, linked Instagram account, and an access token that lets MINT read and send messages
						for that Page only.
					</li>
					<li>
						The messages people send to that Page or Instagram account, who sent them (their name and the id Facebook gives us for
						them, as Facebook shares it), when, and the replies sent back.
					</li>
				</ul>
				<p>
					We ask only for what the feature needs: <code>pages_show_list</code>, <code>pages_messaging</code>,{' '}
					<code>pages_manage_metadata</code>, <code>pages_read_engagement</code>, <code>instagram_basic</code>,{' '}
					<code>instagram_manage_messages</code> and <code>business_management</code>. Access tokens are kept on our servers only, and are
					never shown in the panel or sent to a browser.
				</p>
			</>
		),
	},
	{
		id: 'why',
		t: 'Why we use it',
		body: (
			<ul>
				<li>To run the website and count how many people find and read it, and which pages and channels bring them.</li>
				<li>To contact you when your waitlist spot opens and set up your workspace for what you said you want to build.</li>
				<li>To provide the service: sign you in, keep your data, apply roles, send the emails you ask for, and answer your questions.</li>
				<li>To receive and answer your Facebook and Instagram messages inside MINT — only for the Pages you connect.</li>
				<li>To keep the service secure, find abuse and fix faults.</li>
			</ul>
		),
	},
	{
		id: 'not',
		t: 'What we don’t do',
		body: (
			<ul>
				<li>We don’t sell your data or rent it out, and we don’t share it for anyone’s marketing.</li>
				<li>
					We don’t use messages from Facebook or Instagram, or any data you keep in MINT, to train AI models, to build advertising
					profiles, or for any purpose other than running your project for you.
				</li>
				<li>We don’t use data we get from Facebook or Instagram for anything outside the Page you connected it from.</li>
			</ul>
		),
	},
	{
		id: 'data',
		t: 'Data you keep in MINT',
		body: (
			<>
				<p>
					Everything you put into your projects — your customers, orders, messages, files — belongs to you. For it, you decide why and
					how it is used and we process it only on your behalf, to run the project. You are responsible for having a lawful reason to
					hold it and for telling your own customers, in your own privacy policy, that you do.
				</p>
				<p>
					Every project’s data is scoped to its organization and checked on each request. Only members you invite, with the role you
					give them, can open it.
				</p>
			</>
		),
	},
	{
		id: 'who-sees',
		t: 'Who we share it with',
		body: (
			<>
				<p>Only the MINT team sees your data, and only to run, secure and support the service. We use a few providers to do it:</p>
				<ul>
					<li>
						<b>Hosting and storage</b> — cloud servers, a managed database and file storage that run the service.
					</li>
					<li>
						<b>Email and messaging delivery</b> — to send the emails you and your project ask for.
					</li>
					<li>
						<b>Payments</b> — where you take payments, through your own Stripe, SSLCommerz or bKash account. The money goes to you,
						and the provider’s own policy covers the card details.
					</li>
					<li>
						<b>Meta (Facebook and Instagram)</b> — when you connect them, only as described above.
					</li>
					<li>
						<b>AI</b> — if you turn on a chatbot or analysis feature, the text it needs is sent to the AI model you chose to answer it.
					</li>
				</ul>
				<p>
					Each is bound to use the data only to provide that service. We may also share data where the law requires it, or to protect
					people from harm.
				</p>
			</>
		),
	},
	{
		id: 'keep',
		t: 'How long we keep it',
		body: (
			<ul>
				<li>
					<b>Waitlist entries</b> until your spot opens and you’ve joined, or until you ask us to remove you.
				</li>
				<li>
					<b>Account and project data</b> for as long as your account is open. When you delete a project or your account we delete its
					data from live systems, and from backups as they roll over, normally within 30 days.
				</li>
				<li>
					<b>Facebook, Instagram and WhatsApp connections</b> until you disconnect them. <b>Their messages</b> until you delete them, which
					you can do as you disconnect, or until you delete the project or ask us to delete them.
				</li>
				<li>
					<b>Visit statistics</b> for as long as they’re useful for understanding the site; we can delete the records tied to your
					visitor id on request.
				</li>
			</ul>
		),
	},
	{
		id: 'delete',
		t: 'Deleting your data',
		body: (
			<>
				<p>You can have your data removed at any time. Pick whichever is easiest:</p>
				<ol>
					<li>
						<b>Disconnect a Page.</b> In your MINT project, open the Facebook and Instagram connection and choose Disconnect. We delete
						the Page’s access token, and you choose whether to delete its stored conversations too. If you don’t, they stay in your project
						until you delete them. A WhatsApp number works the same way.
					</li>
					<li>
						<b>Remove Mint Social from Facebook.</b> In Facebook, go to Settings → Apps and Websites, find <i>Mint Social</i> and choose
						Remove. Facebook tells us, and the connections you made stop working. If you also ask Facebook to have your data deleted, we
						delete those connections and their access tokens. Conversations a business had with its customers stay with that business
						until it deletes them, or you ask us to. Instagram has the same under Settings → Apps and websites.
					</li>
					<li>
						<b>Ask us.</b> Message us on <A href={WHATSAPP_URL}>WhatsApp</A>, or reply to any email we’ve sent you, saying what to
						delete — your account, a project, a waitlist entry, or the Facebook and Instagram data tied to your profile. We confirm
						when it’s done, normally within 30 days.
					</li>
				</ol>
				<p>
					Deleting Facebook or Instagram data in MINT does not delete anything on Facebook or Instagram themselves, and the reverse.
				</p>
			</>
		),
	},
	{
		id: 'rights',
		t: 'Your choices and rights',
		body: (
			<>
				<p>
					You can ask to see the data we hold about you, correct it, export it, or have it deleted, and to object to or limit how we use
					it. Where the law of your country gives you more rights, we honour those too. To use any of them, contact us as above; we may
					need to check it’s you first.
				</p>
				<p>
					On this website, you can switch the visit counting off by turning on Do Not Track in your browser, or by clearing the site’s
					local storage, which resets your visitor id. If you think we’ve mishandled your data you can also complain to the data
					protection authority where you live.
				</p>
			</>
		),
	},
	{
		id: 'security',
		t: 'How we protect it',
		body: (
			<p>
				Passwords are hashed. Sign-in supports passkeys and two-step verification, sessions can be ended from any device, and every
				change in the panel is logged. Traffic is encrypted in transit, data is scoped to its organization on every request, and API,
				AI and access keys are kept server-side or scoped to one project. No system is perfectly safe, so if a breach affects you we’ll
				tell you without undue delay. Read more on the <A href='/security'>security page</A>.
			</p>
		),
	},
	{
		id: 'other',
		t: 'Children, other countries and changes',
		body: (
			<>
				<p>
					MINT is for businesses and developers and isn’t meant for children under 16. We don’t knowingly collect their data; if you
					think we have, tell us and we’ll delete it.
				</p>
				<p>
					Our servers, and some of our providers’, are outside your country. By using MINT you accept that data is processed there, with
					the protections described here.
				</p>
				<p>
					When this policy changes in a way that matters, we update the date above and, if you have an account, email you. Older
					versions are available on request.
				</p>
			</>
		),
	},
	{
		id: 'contact',
		t: 'Contact',
		body: (
			<p>
				Questions about privacy, or a request about your data: <A href={WHATSAPP_URL}>message us on WhatsApp</A> or reply to any email
				we’ve sent you. We read everything and answer in a few working days.
			</p>
		),
	},
];

export default function PrivacyPage() {
	return (
		<>
			<PageHero
				eyebrow='Privacy policy'
				color='emerald'
				title='Plain words about your data.'
				lead='What MINT collects on this website, in your account and through Facebook and Instagram — why, who sees it, and how to have it deleted.'>
				<p className='caps !font-light text-faint'>Last updated {UPDATED}</p>
			</PageHero>

			<Container className='pb-28'>
				<div className='grid gap-12 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-20'>
					<nav
						aria-label='On this page'
						className='hidden lg:block'>
						<ul className='sticky top-28 flex flex-col gap-3 border-l border-line pl-5'>
							{SECTIONS.map(s => (
								<li key={s.id}>
									<a
										href={`#${s.id}`}
										className='text-[13.5px] font-light leading-snug text-muted transition-colors hover:text-fg'>
										{s.t}
									</a>
								</li>
							))}
						</ul>
					</nav>

					<div className='flex max-w-[720px] flex-col gap-14'>
						{SECTIONS.map((s, i) => (
							<Reveal key={s.id}>
								<section
									id={s.id}
									className='scroll-mt-28'>
									<p className='font-mono text-[12px] text-faint'>{String(i + 1).padStart(2, '0')}</p>
									<h2 className='mt-1 text-[26px] font-extralight tracking-[-0.03em]'>{s.t}</h2>
									<div className='policy mt-4 text-[16px] leading-[1.75] text-muted'>{s.body}</div>
								</section>
							</Reveal>
						))}
					</div>
				</div>
			</Container>
		</>
	);
}
