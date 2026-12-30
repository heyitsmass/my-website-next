import { useEffect, useState } from 'preact/hooks';

/**
 * Scroll-spy: the active section is the last one whose top has passed 35% of the
 * viewport. At the very bottom the last section wins, since it may be too short
 * to ever reach that line. Starts at 0 so prerender and first client render match.
 */
export function useActiveSection(ids: string[]): number {
	const [active, setActive] = useState(0);

	useEffect(() => {
		const update = () => {
			const line = window.innerHeight * 0.35;
			const root = document.documentElement;
			let next = 0;
			ids.forEach((id, index) => {
				const el = document.getElementById(id);
				if (el && el.getBoundingClientRect().top <= line) next = index;
			});
			if (window.scrollY > 0 && window.innerHeight + window.scrollY >= root.scrollHeight - 2) {
				next = ids.length - 1;
			}
			setActive(next);
		};

		update();
		window.addEventListener('scroll', update, { passive: true });
		window.addEventListener('resize', update, { passive: true });
		return () => {
			window.removeEventListener('scroll', update);
			window.removeEventListener('resize', update);
		};
	}, []);

	return active;
}
