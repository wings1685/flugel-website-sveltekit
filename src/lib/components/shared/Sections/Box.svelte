<script lang="ts">
	import type { DeepGuard, DomAttributes } from "#lib/_global/types/types.ts";
	import "./Box.sass";

	const props: DeepGuard<DomAttributes['div']> = $props();
</script>
<div { ...props } class={ `box ${props.class}` }>
	{@render props.children?.()}
</div>
