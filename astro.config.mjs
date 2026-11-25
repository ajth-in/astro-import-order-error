// @ts-check
import { unified } from "@astrojs/markdown-remark";

import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import react from "@astrojs/react";

// https://astro.build/config
export default defineConfig({
  integrations: [mdx(), react()],
  // markdown: { processor: unified() },
});
