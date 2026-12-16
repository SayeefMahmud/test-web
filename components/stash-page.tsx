import type { MDXComponents } from "mdx/types";
import type { ReactNode } from "react";
import { stashEmail } from "@/content/stash";
import type { Action, Link } from "@/content/types";
import { MdxLink } from "@/mdx-components";
import { Footer } from "./footer";
import { Header } from "./header";
import { Section } from "./layout";
import { ActionRow, TextLink } from "./ui";

// Layout of Stash's support and privacy pages: one centred 760px column with a breadcrumb,
// a title and lede, then sections that each open with a 1px rule. Fonts, colours and type
// sizes are the site's tokens.

/** MDX overrides for these pages: every H2 starts a ruled section, and `<Email />` is Stash's
 * contact address. Other elements keep `mdx-components.tsx`. */
export const stashMdxComponents: MDXComponents = {
  h2: ({ children }) => (
    <h2 className="mt-10 border-t border-border pt-6 font-serif text-h2 font-normal">{children}</h2>
  ),
  Email: () => <MdxLink href={`mailto:${stashEmail}`}>{stashEmail}</MdxLink>,
};

export function StashPage({
  crumbs,
  title,
  lede,
  meta,
  actions = [],
  children,
}: {
  crumbs: Link[];
  title: string;
  lede: string;
  meta?: string;
  /** Buttons under the lede, e.g. the store links. */
  actions?: Action[];
  children: ReactNode;
}) {
  return (
    <>
      <Header current="projects" />
      <main>
        <Section spacing="caseStudy" className="pb-[clamp(48px,6vw,80px)]">
          <div className="mx-auto max-w-[760px]">
            <nav aria-label="Breadcrumb">
              <ol className="m-0 flex list-none flex-wrap p-0 font-mono text-meta text-muted">
                {crumbs.map((c, i) => (
                  <li key={c.label}>
                    {i > 0 && (
                      <span aria-hidden="true" className="mx-2">
                        /
                      </span>
                    )}
                    {c.href ? (
                      <TextLink href={c.href} variant="muted">
                        {c.label}
                      </TextLink>
                    ) : (
                      <span aria-current="page">{c.label}</span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>

            <h1 className="mt-10 font-serif text-display font-normal">{title}</h1>
            <p className="mt-4 font-serif text-cs-summary text-pretty">{lede}</p>
            {meta && <p className="mt-6 font-mono text-meta text-muted">{meta}</p>}
            <ActionRow actions={actions} size="md" className="mt-6" />

            {/* Long paths (privacy page) wrap instead of widening the page on phones. */}
            <article className="mt-6 text-[18px] wrap-break-word">{children}</article>

            <Footer variant="caseStudy" email={stashEmail} />
          </div>
        </Section>
      </main>
    </>
  );
}
