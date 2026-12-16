import type { Metadata } from "next";
import { StashPage, stashMdxComponents } from "@/components/stash-page";
import { stashPages } from "@/content/stash";
import Support from "@/content/stash/support.mdx";

// Stash's support page (the App Store "Support URL"). This static route takes precedence
// over `/projects/[slug]`: if Stash ever gets a case study, merge it into this page.

const page = stashPages.support;

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: { canonical: page.path },
  openGraph: { title: page.title, description: page.description, url: page.path },
};

export default function StashSupportPage() {
  return (
    <StashPage crumbs={page.crumbs} title={page.title} lede={page.lede} actions={page.actions}>
      <Support components={stashMdxComponents} />
    </StashPage>
  );
}
