// Stash's support and privacy pages (`/projects/stash`, `/projects/stash/privacy`).
// The App Store and Microsoft Store listings link to them, so keep both URLs stable.
// Page bodies are `content/stash/support.mdx` and `content/stash/privacy.mdx`;
// `<Email />` in them renders `stashEmail`.

import type { Action, Link, ProjectLink } from "./types";
import { site } from "./site";

const home: Link = { label: site.name, href: "/" };
const projects: Link = { label: "Projects", href: "/projects" };

/** Contact address on the Stash pages (`<Email />` in their MDX); the rest of the site uses `site.email`. */
export const stashEmail = "sayeefmahmudtonmoy@gmail.com";

/** Store listings: links on the project row (`content/projects.ts`) and buttons on the Stash page. */
export const stashStores = [
  {
    kind: "store",
    label: "Mac App Store",
    href: "https://apps.apple.com/app/id6843289998",
    icon: "apple",
  },
  {
    kind: "store",
    label: "Microsoft Store",
    href: "https://apps.microsoft.com/detail/9MXPD936ZRBL",
    icon: "windows",
  },
] satisfies ProjectLink[];

export const stashPages = {
  support: {
    path: "/projects/stash",
    title: "Stash",
    /** Breadcrumb trail; the last item (no `href`) is the current page. */
    crumbs: [home, projects, { label: "Stash" }] satisfies Link[],
    lede: "A small clipboard history for your desktop. Stash keeps what you copy, so you can find it and paste it again. Everything stays on your computer.",
    /** Buttons under the lede. No ↗: with the logos, both must fit side by side at 390px. */
    actions: stashStores.map(({ label, href, icon }): Action => ({
      label,
      href,
      icon,
      variant: "secondary",
    })),
    description:
      "Stash keeps everything you copy, so you can paste it again. Help, contact and privacy for Stash on macOS and Windows.",
  },
  privacy: {
    path: "/projects/stash/privacy",
    title: "Privacy policy",
    crumbs: [
      home,
      projects,
      { label: "Stash", href: "/projects/stash" },
      { label: "Privacy" },
    ] satisfies Link[],
    lede: "Stash doesn't collect any data. Your clipboard history stays on your computer, and nothing is sent to me or anyone else.",
    /** Mono line under the lede. Change the date whenever Stash's data handling changes. */
    meta: "Last updated 6 December 2026. This policy covers Stash on every system, wherever you got it.",
    description: "Stash collects no data. Your clipboard history stays on your computer.",
  },
};
