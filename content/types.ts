// Shared content types. Every list on the site is one of these arrays, so
// adding, removing or reordering an item is an edit in `content/`, never in a
// component. Optional fields degrade gracefully (see `docs/plan.md`).

/** A link that may not have a URL yet. Components hide links without `href`. */
export type Link = {
  label: string;
  href?: string;
};

/** Label/value pair rendered in a `<dl>` (hero facts, About facts, case-study meta). */
export type Fact = {
  label: string;
  value: string;
  /** Optional link on the value (e.g. a judge profile). */
  href?: string;
};

/** A titled line with a muted description (tools, features, decisions, challenges). */
export type Item = {
  title: string;
  description: string;
};

/** Screenshot slot: striped placeholder with `label` until `src` is provided. */
export type Shot = {
  /** Placeholder text and image alt text, e.g. "Screenshot: Stash popup, macOS". */
  label: string;
  /** Path under `public/`, e.g. `/images/projects/stash/popup.png`. */
  src?: string;
  /** CSS `object-position` when the frame crops the image, e.g. "top". Default: centre. */
  position?: string;
  /** Width ÷ height of the screenshot. Sizes the frameless `app` frame (default 4/3). */
  aspect?: number;
};

/**
 * Device frame drawn around a project screenshot. `app`: no frame, the screenshot is a whole
 * macOS window (captured with ⌥ so it has no shadow; its transparent corners stay rounded).
 */
/** 3D model shown in the project's media panel instead of the screenshot, on request. */
export type ProjectModel = {
  /** Path under `public/`, e.g. `/models/aurum.glb`. Exported with `npm run models:export`. */
  src: string;
  /** Equirectangular sky image from the game, drawn behind the model (optional). */
  sky?: string;
  /** .glb of game objects placed around the model (optional). */
  props?: string;
  /** Accessible name of the 3D view, e.g. "Aurum, the ship in the screenshot, as a 3D model". */
  label: string;
};

export type Frame = "browser" | "window" | "app" | "phone" | "land";

/** Drives the status dot colour: ok, info, warn, muted. */
export type StatusKind = "live" | "beta" | "progress" | "dev";

export type ProjectLinkKind = "live" | "github" | "store";

export type ProjectLink = Link & {
  kind: ProjectLinkKind;
  /** Longer label used on the case-study hero buttons, e.g. "Visit live site". */
  ctaLabel?: string;
  /** Logo before the label, e.g. the store's platform. */
  icon?: IconName;
};

export type Project = {
  slug: string;
  name: string;
  /** One-sentence summary shown on the project row. */
  summary: string;
  /** Short line used on the "Next project" link. Falls back to `platform`. */
  tagline?: string;
  /** e.g. "Web app", "Desktop app". */
  platform: string;
  /** "Runs on" row. */
  devices: string;
  tech: string[];
  status: string;
  statusKind: StatusKind;
  /** External links, in display order. The "Case study →" link is added automatically when an MDX case study exists. */
  links: ProjectLink[];
  frame: Frame;
  shot: Shot;
  /**
   * Optional 3D model (a .glb under `public/models/`). When set, a "Screenshot / 3D model" switch
   * appears under the project's media; the model loads only when a visitor picks it.
   */
  model?: ProjectModel;
  /** Brand colour of the project (not a design token; used for project-specific art only). */
  accent: string;
};

export type MoreProject = {
  name: string;
  type: string;
  href?: string;
};

/** A project inside a job, shown under the role with its own dates. */
export type ExperienceProject = {
  name: string;
  time: string;
  /** Muted line under the name, e.g. "Digital platform for a Nordic hair-salon chain". */
  context: string;
  summary: string;
  tech: string[];
};

/** One job. Use `projects` for several projects at the same employer; the role then shows once. */
export type ExperienceEntry = {
  time: string;
  role: string;
  org: string;
  /** Muted line under the role. */
  context?: string;
  summary?: string;
  tech?: string[];
  projects?: ExperienceProject[];
};

export type EarlierEntry = {
  time: string;
  role: string;
  org: string;
  description: string;
};

export type SkillGroup = {
  category: string;
  items: string[];
};

export type Achievement = {
  title: string;
  detail: string;
  year?: string;
  /** Optional link on the title (e.g. a certificate). */
  href?: string;
};

export type Paragraph = {
  text: string;
  /** Muted secondary paragraph. */
  muted?: boolean;
};

/** Icons drawn by `components/icon.tsx`. */
export type IconName = "github" | "linkedin" | "email" | "apple" | "windows";

/** Icon-only profile link (hero). `label` is the accessible name. */
export type IconLink = Link & {
  icon: IconName;
};

export type Action = Link & {
  /** `outline`: fg border that inverts on hover (header "Resume ↓"). */
  variant: "primary" | "secondary" | "outline" | "text";
  /** Trailing glyph: ↗ external, → internal, ↓ download. */
  arrow?: "↗" | "→" | "↓";
  /** Logo before the label. */
  icon?: IconName;
};

// ---------------------------------------------------------------------------
// Case studies (`content/projects/<slug>.mdx`)

/** YAML frontmatter at the top of a case-study MDX file. Validated by `lib/projects.ts`. */
export type CaseStudyFrontmatter = {
  /** Lead under the H1. Usually longer than the project row summary. */
  summary: string;
  /** Hero `<dl>`: Role, Timeline, Platform, Status, … */
  facts: Fact[];
  stack: string[];
  /** Large screenshot under the hero (browser frame, 16:9). */
  hero: Shot;
  /** Smaller screenshots under the hero. */
  gallery?: Shot[];
  /**
   * Shorter TOC labels, keyed by the full H2 text,
   * e.g. `"Architecture & technical decisions": "Architecture"`.
   */
  tocLabels?: Record<string, string>;
};

export type TocEntry = { id: string; label: string };

/** `<Results>` in MDX: big numbers in the "Results & status" section. */
export type Result = { value: string; label: string };

/** `<ArchitectureDiagram>` in MDX. */
export type ArchitectureDiagramProps = {
  /** Main request path, left to right, joined with →. */
  flow: string[];
  /** Index in `flow` drawn with the strong (fg) outline. */
  primary?: number;
  /** External services / jobs, drawn dashed below the flow. */
  services?: string[];
  caption?: string;
};
