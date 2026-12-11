export const codes = {
  icon: `&lt;script lang="ts"&gt;
  import type { DeepGuard } from "#lib/_global/types/types.ts";

  const icons = {
    home: 'house',
    rss: 'square-rss',
    lock: 'lock',
    desktop: 'desktop',
    folder: 'folder-open',
    tab: 'up-right-from-square',
    arrow: 'circle-right',
    code: 'code',
  } as const;
  type Icons = keyof typeof icons;

  type Props = {
    type: Icons;
  };

  const props: DeepGuard&lt;Props&gt; = $props();
&lt;/script&gt;
&lt;i class={ \`icon fa-solid fa-\${icons[props.type]}\` }&gt;&lt;/i&gt;
`,
	pageTitle: `&lt;script lang="ts"&gt;
  import { Icon } from "../Utils";
  import type { DeepGuard, DomAttributes } from "#lib/_global/types/types.ts";
  import type { ComponentProps } from "svelte";
  import "./PageTitle.sass";

  type IconProps = Pick&lt;ComponentProps&lt;typeof Icon&gt;, 'type'&gt;;
  type Props = DomAttributes['h'] & {
    icon: IconProps['type'];
  };
  const props: DeepGuard&lt;Props&gt; = $props();
&lt;/script&gt;
&lt;h1 class="page_title"&gt;
  &lt;Icon type={ props.icon } /&gt;
  &lt;span&gt;
    {@render props.children?.() }
  &lt;/span&gt;
&lt;/h1&gt;
`,
	types: `import type { HTMLAttributes } from "svelte/elements";

export type DomAttributes = {
  div: HTMLAttributes<HTMLDivElement>;
  section: HTMLAttributes<HTMLElement>;
  a: HTMLAttributes<HTMLAnchorElement>;
  h: HTMLAttributes<HTMLHeadingElement>;
  p: HTMLAttributes<HTMLParagraphElement>;
  ul: HTMLAttributes<HTMLUListElement>;
};

export type Sizes = 'small' | 'medium' | 'large' | 'extrasmall' | 'extralarge' | 'none';
export type Directions = 'left' | 'center' | 'right' | 'justify';`,
	group: `type Props = DomAttributes['div'] & {
  direction?: Directions;
  marginSize?: Extract<Sizes, 'small' | 'medium' | 'large' | 'none'>;
}`
} as const;
