import { createShikiHighlighter } from 'fumadocs-core/highlight/shiki';
import { rehypeCodeFromHighlighter } from 'fumadocs-core/mdx-plugins/rehype-code.core';
import { defineConfig } from 'fumadocs-mdx/config';
import { createHighlighter } from 'shiki';

// Keep Shiki for code blocks. Highlights, the default since Fumadocs 17, colors
// consecutive top-level JSX lines in our snippets as comparisons.
const highlighter = createShikiHighlighter(() => createHighlighter({ themes: [], langs: [] }), {
  themes: { light: 'github-light', dark: 'github-dark' },
  defaultColor: false,
});

export default defineConfig({
  mdxOptions: {
    rehypeCodeOptions: false,
    rehypePlugins: (v) => [
      () => rehypeCodeFromHighlighter(({ transformers }) => highlighter.override({ transformers })),
      ...v,
    ],
  },
});
