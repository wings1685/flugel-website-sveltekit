import type { HTMLAttributes } from "svelte/elements";

export type DomAttributes = {
	div: HTMLAttributes<HTMLDivElement>;
	section: HTMLAttributes<HTMLElement>;
	a: HTMLAttributes<HTMLAnchorElement>;
	h: HTMLAttributes<HTMLHeadingElement>;
	p: HTMLAttributes<HTMLParagraphElement>;
	ul: HTMLAttributes<HTMLUListElement>;
};

export type Sizes = 'small' | 'medium' | 'large' | 'extrasmall' | 'extralarge' | 'none';
export type Directions = 'left' | 'center' | 'right' | 'justify';

export type DeepGuard<T> = {
	readonly [K in keyof T]: T[K] extends object
		? DeepGuard<T[K]>
		: T[K];
};
