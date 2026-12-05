import type { Metadata } from "next";
import { StashPage, stashMdxComponents } from "@/components/stash-page";
import { stashPages } from "@/content/stash";
import Privacy from "@/content/stash/privacy.mdx";

// Stash's privacy policy (the App Store and Microsoft Store "Privacy Policy URL").

const page = stashPages.privacy;
const title = `Stash ${page.title}`;

export const metadata: Metadata = {
  title,
  description: page.description,
  alternates: { canonical: page.path },
  openGraph: { title, description: page.description, url: page.path },
};

export default function StashPrivacyPage() {
  return (
    <StashPage crumbs={page.crumbs} title={page.title} lede={page.lede} meta={page.meta}>
      <Privacy components={stashMdxComponents} />
    </StashPage>
  );
}
