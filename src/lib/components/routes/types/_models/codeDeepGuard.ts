export const codes = {
	types: `export type DeepGuard<T> = {
  readonly [K in keyof T]: T[K] extends object
    ? DeepGuard<T[K]>
  : T[K];
};`,
	glass: `const props: DeepGuard<Props> = $props();`
} as const;
