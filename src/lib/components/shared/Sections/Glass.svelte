<script lang="ts">
	import { Section } from "./";
	import { Icon } from "../Utils";
	import type { ComponentProps } from "svelte";
	import type { DeepGuard, DomAttributes } from "#lib/_global/types/types.ts";
	import "./Glass.sass";

	type IconProps = Pick<ComponentProps<typeof Icon>, 'type'>;
	type Props = {
		mini?: boolean;
		isDark?: boolean;
	} & ((DomAttributes['div'] & {
		as: 'div';
	}) | (DomAttributes['section'] & {
		as?: 'section';
	}) | (DomAttributes['a'] & {
		as: 'a';
		href: string;
		icon?: IconProps['type'];
	}));
	const props: DeepGuard<Props> = $props();
</script>
{#if props.as === 'a'}
	<a { ...props } class={[ 'glass mini is_dark', props.class ]}>
		{@render props.children?.()}
		{#if props.icon}
			<Icon type={ props.icon } />
		{/if}
	</a>
{:else if props.as === 'section'}
	<Section { ...props } class={[ 'glass', { mini: props.mini, is_dark: props.isDark }, props.class ]}>
		{@render props.children?.()}
	</Section>
{:else}
	<div { ...props } class={[ 'glass', { mini: props.mini, is_dark: props.isDark }, props.class ]}>
		{@render props.children?.()}
	</div>
{/if}
