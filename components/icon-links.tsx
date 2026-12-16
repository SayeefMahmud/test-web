import type { IconLink } from "@/content/types";
import { Icon } from "./icon";
import { cx } from "./layout";
import { SmartLink } from "./ui";

/** Row of 44×44 icon-only links; each link is named by its `label`. Entries without an href are skipped. */
export function IconLinks({ links, className }: { links: IconLink[]; className?: string }) {
  const visible = links.filter((l) => l.href);
  if (visible.length === 0) return null;
  return (
    <ul className={cx("m-0 flex list-none gap-1 p-0", className)}>
      {visible.map((l) => (
        <li key={l.icon}>
          <SmartLink
            href={l.href!}
            aria-label={l.label}
            title={l.label}
            className="box-border grid size-11 place-items-center rounded-control text-muted transition-colors duration-150 hover:bg-sunk hover:text-fg"
          >
            <Icon name={l.icon} className="size-5" />
          </SmartLink>
        </li>
      ))}
    </ul>
  );
}
