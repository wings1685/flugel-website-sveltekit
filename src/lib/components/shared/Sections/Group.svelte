<script lang="ts">
	import { untrack } from "svelte";
	import type { DeepGuard, Directions, Sizes, DomAttributes } from "#lib/_global/types/types.ts";
	import "./Group.sass";

	type Props = DomAttributes['div'] & {
		direction?: Directions;
		marginSize?: Extract<Sizes, 'small' | 'medium' | 'large' | 'none'>;
	};
	const props: DeepGuard<Props> = $props();

	const { direction = 'center', marginSize = 'medium' } = untrack(() => props);
</script>
<div { ...props } class={[ `group direction_${direction} margin_size_${marginSize}`, props.class ]}>
	{@render props.children?.()}
</div>
