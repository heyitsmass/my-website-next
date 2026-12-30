import { useEffect, useRef, useState } from 'preact/hooks';
import { keystoneFeatures, ledgerRows } from '../data/content';
import { ArrowUpRight } from './Icons';

const INSTALL = '/plugin marketplace add heyitsmass/keystone';

async function copyText(text: string): Promise<boolean> {
	try {
		await navigator.clipboard.writeText(text);
		return true;
	} catch {
		// Clipboard API is missing or refused (insecure context, permissions).
		const focused = document.activeElement as HTMLElement | null;
		const field = document.createElement('textarea');
		field.value = text;
		field.setAttribute('readonly', '');
		field.style.position = 'fixed';
		field.style.opacity = '0';
		document.body.appendChild(field);
		field.select();
		const ok = document.execCommand('copy');
		field.remove();
		focused?.focus();
		return ok;
	}
}

function InstallCommand() {
	const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle');
	const timer = useRef<number>();

	useEffect(() => () => clearTimeout(timer.current), []);

	const copy = async () => {
		const ok = await copyText(INSTALL);
		setState(ok ? 'copied' : 'failed');
		clearTimeout(timer.current);
		timer.current = window.setTimeout(() => setState('idle'), 1600);
	};

	return (
		<div class="install">
			<pre>
				<code>{INSTALL}</code>
			</pre>
			<button type="button" class="copy-button" onClick={copy} aria-label="Copy install command">
				{state === 'copied' ? 'Copied' : 'Copy'}
			</button>
			<span class="sr-only" role="status" aria-live="polite">
				{state === 'copied' && 'Install command copied to clipboard'}
				{state === 'failed' && 'Copy failed. Select the command to copy it.'}
			</span>
		</div>
	);
}

export function KeystoneSection() {
	return (
		<section id="keystone" class="project" aria-labelledby="keystone-title">
			<div class="project-head">
				<h2 id="keystone-title">Keystone</h2>
				<div class="project-actions">
					<a class="button-ghost" href="https://github.com/heyitsmass/keystone">
						Keystone on GitHub
						<ArrowUpRight />
					</a>
				</div>
			</div>

			<figure class="project-media">
				<div class="media-frame">
					<img
						src="/images/plates/keystone.png"
						alt="Concept render of four translucent smoked-glass modules linked by a glowing orange loop, ending at a small gate prism."
						width="1248"
						height="832"
						loading="lazy"
						decoding="async"
					/>
				</div>
				<figcaption>Concept render — illustrative, not a real session.</figcaption>
			</figure>

			<div class="project-body">
				<div class="project-copy">
					<p class="lead">
						An MIT-licensed plugin that gives coding agents engineering judgment. 31
						skills, 16 /keystone:* commands, and three hooks keep agents from calling
						work done without evidence.
					</p>
					<InstallCommand />
					<p class="commands">
						/keystone:shape, grill, survey, diverge, decide, architect, critique,
						redteam, measure, harden, +6 more
					</p>
				</div>
				<div class="project-detail">
					<ul class="feature-list">
						{keystoneFeatures.map((feature) => (
							<li key={feature.name}>
								<h3>{feature.name}</h3>
								<p>{feature.text}</p>
							</li>
						))}
					</ul>

					<div class="ledger-panel">
						<div class="ledger-head">
							<span class="ledger-file">.keystone/ledger.md</span>{' '}
							<span class="ledger-detail">Illustrative detail</span>
						</div>
						<ul class="ledger-list">
							{ledgerRows.map((row) => (
								<li key={row.row} data-state={row.state}>
									<div>
										<span class="ledger-task">{row.task}</span>{' '}
										<span class="ledger-note">{row.note}</span>
									</div>
									<span class="status-pill">{row.state}</span>
								</li>
							))}
						</ul>
						<p class="stop-state">Stop hook blocked — 2 open rows</p>
					</div>
				</div>
			</div>
		</section>
	);
}
