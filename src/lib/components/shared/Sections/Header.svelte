<script lang="ts">
	import { page } from "$app/state";
	import { useStore } from "#lib/_global/piquo/index.ts";
	import { Glass } from "./";
	import "./Header.sass";

	const { navOpened, setNavOpened } = useStore('navOpened');

	const thisPage = $derived(page.url.pathname.replace(/\//g, '') || 'top');

	const handleClick = () => {
		setNavOpened(false);
	};
	const handleTouchEnd = () => {
		setNavOpened(!navOpened());
	};
</script>
<header>
	<input type="checkbox" checked={ navOpened() } />
	<Glass as="a" mini isDark href="/" icon="home" onclick={ handleClick } class={ { active: thisPage === 'top' } }>
		<p>
			<span>Home</span>
		</p>
	</Glass>
	<Glass as="a" mini isDark href="/archives/" icon="folder" onclick={ handleClick } class={ { active: thisPage === 'archives' } }>
		<p>
			<span>Archives</span>
		</p>
	</Glass>
	<Glass as="a" mini isDark href="/types/" icon="code" onclick={ handleClick } class={ { active: thisPage === 'types' } }>
		<p>
			<span>Types</span>
		</p>
	</Glass>
	<Glass mini isDark id="btn_nav" ontouchend={ handleTouchEnd }>
		<span></span>
	</Glass>
</header>
