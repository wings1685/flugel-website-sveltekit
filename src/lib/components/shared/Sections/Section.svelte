<script lang="ts">
	import type { DeepGuard, DomAttributes } from "#lib/_global/types/types.ts";
	import "./Section.sass";

	const props: DeepGuard<DomAttributes['section']> = $props();
</script>
<section { ...props } class={[ 'section', props.class ]}>
	{@render props.children?.()}
</section>
