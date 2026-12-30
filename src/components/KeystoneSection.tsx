import { useEffect, useRef, useState } from 'preact/hooks';
import { keystoneFeatures } from '../data/content';
import {
	ArrowUpRight,
	GuardsIcon,
	LedgerIcon,
	ScannerIcon,
	StopIcon,
} from './Icons';

const INSTALL = '/plugin marketplace add heyitsmass/keystone';
const featureIcons = [GuardsIcon, ScannerIcon, LedgerIcon, StopIcon];
const GATE_REASON =
	'Keystone ledger gate: .keystone/ledger.md still has 2 open rows: #2 Storage migration (open); #3 Docs updated (open). The user asked for the whole request; keep building. If the remaining work is large, split it into briefs and hand them to subagents, then review and update the ledger. A row may only be closed as done (with evidence), blocked (with \'needs:\' something only the user can supply, everything around it built), or out-of-scope (where the user said so).';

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
		<section id="keystone" class="case" aria-labelledby="keystone-title">
			<div class="case-grid">
				<aside class="case-aside" aria-label="Keystone project details">
					<h2 id="keystone-title">Keystone</h2>
					<dl class="case-facts">
						<div>
							<dt>License</dt>
							<dd>MIT</dd>
						</div>
						<div>
							<dt>Runs in</dt>
							<dd>Claude Code and OpenCode</dd>
						</div>
						<div>
							<dt>Scope</dt>
							<dd>31 skills, 16 commands, three hooks</dd>
						</div>
					</dl>
					<div class="case-links">
						<a class="text-link" href="https://github.com/heyitsmass/keystone">
							Keystone on GitHub
							<ArrowUpRight size={12} />
						</a>
					</div>
				</aside>

				<div class="case-main">
					<figure class="work-plate">
						<div class="artifact" role="group" aria-label="Keystone ledger gate output">
							<div class="artifact-bar">
								<span class="artifact-name">
									<LedgerIcon size={14} />
									<span>.keystone/ledger.md</span>
								</span>
								<span class="artifact-meta">
									actual gate output · sample ledger
								</span>
							</div>
							<div class="artifact-body">
								<p class="artifact-cmd">
									<span class="prompt">$</span> python3
									plugins/keystone/scripts/ledger_gate.py --check .
								</p>
								<ul class="ledger-mini">
									<li>
										<span>
											<span class="ledger-id">#1</span> Parser written
										</span>
										<span class="ledger-status">done</span>
									</li>
									<li>
										<span>
											<span class="ledger-id">#2</span> Storage migration
										</span>
										<span class="ledger-status ledger-status--open">open</span>
									</li>
									<li>
										<span>
											<span class="ledger-id">#3</span> Docs updated
										</span>
										<span class="ledger-status ledger-status--open">open</span>
									</li>
								</ul>
								<p class="artifact-reason">{GATE_REASON}</p>
							</div>
						</div>
						<figcaption>
							Real reason string from the ledger gate on a sample three-row ledger.
						</figcaption>
					</figure>

					<p class="case-lead">
						An MIT-licensed plugin that gives coding agents engineering judgment. 31
						skills, 16 /keystone:* commands, and three hooks keep agents from calling
						work done without evidence.
					</p>

					<InstallCommand />
					<p class="commands">
						/keystone:shape, grill, survey, diverge, decide, architect, critique,
						redteam, measure, harden, +6 more
					</p>

					<ul class="feature-list">
						{keystoneFeatures.map((feature, index) => {
							const Icon = featureIcons[index] ?? GuardsIcon;
							return (
								<li key={feature.name}>
									<div class="feature-head">
										<span class="feature-icon" aria-hidden="true">
											<Icon />
										</span>
										<h3>{feature.name}</h3>
									</div>
									<p>{feature.text}</p>
								</li>
							);
						})}
					</ul>
				</div>
			</div>
		</section>
	);
}
