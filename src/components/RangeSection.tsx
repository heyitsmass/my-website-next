import { builds, openSource, work } from '../data/content';

export function RangeSection() {
	return (
		<section id="range" class="section ruled" aria-labelledby="range-title">
			<h2 id="range-title">Range</h2>

			<h3>Open source</h3>
			<ul class="history">
				{openSource.map((item) => (
					<li key={item.name}>
						<h4>{item.name}</h4>
						<p class="row-type">{item.type}</p>
						<p>
							{item.description}{' '}
							{item.links.map((link, index) => (
								<>
									{index > 0 && ' · '}
									<a href={link.href}>{link.label}</a>
								</>
							))}{' '}
							· <a href={item.href}>repository</a>
						</p>
					</li>
				))}
			</ul>

			<h3>Personal builds</h3>
			<ol class="schedule">
				{builds.map((build) => (
					<li key={build.title}>
						<h4>{build.title}</h4>
						<p class="row-type">{build.type}</p>
						<p>{build.description}</p>
						<p class="row-status">
							{build.href ? (
								<>
									<span>{build.status}</span>{' '}
									<a href={build.href}>{new URL(build.href).host}</a>
								</>
							) : (
								<span>No public link</span>
							)}
						</p>
					</li>
				))}
			</ol>

			<h3>Work history</h3>
			<ul class="history">
				{work.map((job) => (
					<li key={job.title}>
						<h4>{job.title}</h4>
						<p class="row-type">via {job.via}</p>
						<p>{job.description}</p>
					</li>
				))}
			</ul>
			<p class="note">Also worked with Zoovu.</p>
		</section>
	);
}
