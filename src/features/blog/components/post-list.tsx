import { Reveal } from "@/shared/components/motion/reveal";

/** List entrance: reveals the collection cleanly without staggering long lists. */
export function PostList({ children }: { children: React.ReactNode }) {
	return (
		<Reveal
			tall
			className="grid-page mt-16 gap-y-16 md:mt-20 md:gap-y-24 lg:gap-y-[12vh]"
		>
			{children}
		</Reveal>
	);
}
