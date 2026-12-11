<script lang="ts">
	import type { DeepGuard, DomAttributes } from "#lib/_global/types/types.ts";
	import "./VerticalList.sass";

	const props: DeepGuard<DomAttributes['ul']> = $props();
</script>
<ul { ...props } class={[ 'vertical_list', props.class ]}>
	{@render props.children?.()}
</ul>
