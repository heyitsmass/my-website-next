import { useEffect, useRef, useState } from 'preact/hooks';
import { keystoneFeatures, ledgerRows } from '../data/content';
import { KeystoneCutaway } from './KeystoneCutaway';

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
			<button type="button" onClick={copy} aria-label="Copy install command">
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
	const figureRef = useRef<HTMLElement>(null);

	useEffect(() => {
		const figure = figureRef.current;
		if (!figure) return;
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		const io = new IntersectionObserver(
			(entries) => {
				if (entries[0]?.isIntersecting) {
					figure.classList.add('is-in-view');
					io.disconnect();
				}
			},
			{ threshold: 0.3 },
		);
		io.observe(figure);
		return () => io.disconnect();
	}, []);

	return (
		<section id="keystone" class="section ruled" aria-labelledby="keystone-title">
			<h2 id="keystone-title">Keystone</h2>
			<div class="split">
				<div>
					<p class="lead">
						An MIT-licensed plugin that gives coding agents engineering judgment. 31
						skills, 16 /keystone:* commands, and three hooks keep agents from calling
						work done without evidence.
					</p>
					<ul class="rules">
						{keystoneFeatures.map((feature, index) => (
							<li key={feature.name}>
								<span class="callout-num">0{index + 1}</span>
								<strong>{feature.name}</strong> — {feature.text}
							</li>
						))}
					</ul>
					<InstallCommand />
					<p class="commands">
						/keystone:shape, grill, survey, diverge, decide, architect, critique,
						redteam, measure, harden, +6 more
					</p>
					<p class="actions">
						<a class="btn" href="https://github.com/heyitsmass/keystone">
							Keystone on GitHub
						</a>
					</p>
				</div>

				<figure ref={figureRef} class="mock keystone-figure">
					<div class="plate-stage plate-stage--keystone">
						<img
							class="figure-plate"
							src="/images/plates/keystone.png"
							alt=""
							width="1248"
							height="832"
							aria-hidden="true"
							loading="lazy"
							decoding="async"
						/>
						<KeystoneCutaway />
					</div>
					<div class="schedule-box">
						<p class="box-head">.keystone/ledger.md — illustrative detail</p>
						<ul>
							{ledgerRows.map((row) => (
								<li key={row.row} data-state={row.state}>
									<span>{row.row}</span> <span class="ledger-task">{row.task}</span>{' '}
									<strong>{row.state}</strong>{' '}
									<span class="ledger-note">{row.note}</span>
								</li>
							))}
						</ul>
						<p class="stencil">Stop blocked — 2 open rows</p>
					</div>
					<div class="schedule-box">
						<p class="box-head">slop_scan</p>
						<p class="finding">
							src/sync.py:42 <strong>P1</strong> HTTP call without `timeout=` can hang
							forever.
						</p>
					</div>
					<figcaption>
						Illustrative drawing, not real output. Station 04: the Stop hook blocks a
						turn while rows are open and releases when evidence closes them.
					</figcaption>
				</figure>
			</div>
		</section>
	);
}
