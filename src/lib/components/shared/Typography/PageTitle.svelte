<script lang="ts">
	import { Icon } from "../Utils";
	import type { DeepGuard, DomAttributes } from "#lib/_global/types/types.ts";
	import type { ComponentProps } from "svelte";
	import "./PageTitle.sass";

	type IconProps = Pick<ComponentProps<typeof Icon>, 'type'>;
	type Props = DomAttributes['h'] & {
		icon: IconProps['type'];
	};
	const props: DeepGuard<Props> = $props();
</script>
<h1 class="page_title">
	<Icon type={ props.icon } />
	<span>
		{@render props.children?.() }
	</span>
</h1>
