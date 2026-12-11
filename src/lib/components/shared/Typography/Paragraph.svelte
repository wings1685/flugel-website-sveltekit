<script lang="ts">
	import type { DeepGuard, DomAttributes } from "#lib/_global/types/types.ts";
	import "./Paragraph.sass";

	type Props = (DomAttributes['p'] & {
		as?: 'p';
	}) | (DomAttributes['div'] & {
		as: 'div';
	});

	const props: DeepGuard<Props> = $props();
</script>
{#if props.as === 'p'}
<p { ...props } class={[ 'paragraph', props.class ]}>
	{@render props.children?.() }
</p>
{:else}
<div { ...props } class={[ 'paragraph', props.class ]}>
	{@render props.children?.() }
</div>
{/if}
