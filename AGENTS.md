# Agent contract

Personal site of Nam Vo. Static **Astro 7** + **Tailwind 4** + **MDX**. Package manager is **pnpm** (`package.json` `packageManager`). `CLAUDE.md` points here; do not fork instructions there.

README is the map of folders and scripts. This file is the unwritten policy.

## Ship

When a change should ship, add `.changeset/*.md` (`pnpm changeset`). Pick the bump from the work, not from commit count.

| Bump | Use when |
| --- | --- |
| **minor** | New feature, or a new tutorial / hobby article |
| **patch** | Bug fix (layout, a11y, typos, broken links, CI, deps that only fix bugs) |
| **major** | Site-wide UI redesign, or a tech-stack change. Only with an explicit human request. |

Routine PRs use **minor** or **patch**. Content-only article work is **minor**. A fix on an existing article is **patch**.

```markdown
---
"vhnam.github.io": minor
---

Add hobby post: Chỉ định thử vài cuộn phim
```

### Commits and changelog

- Commit messages never carry a `Co-Authored-By` trailer (or any other agent attribution line).
- Every hand edit to `CHANGELOG.md` follows [Keep a Changelog](https://keepachangelog.com/): new entries go under `## [Unreleased]`, grouped by `### Added`, `### Changed`, `### Deprecated`, `### Removed`, `### Fixed`, `### Security`. Write each entry for a reader of the site, not as a commit summary.

## Content

Hobby and tutorial posts are MDX under `src/content/{hobby,tutorial}`. Schema lives in `src/content.config.ts`. Filenames are kebab-case slugs (`datePublished` + `title` / `description` / `cover` / `tags`). Routes are `/hobbies/[id]` and `/tutorials/[id]` — collection names stay singular. Scaffold with `pnpm gen:hobby <slug>` or `pnpm gen:tutorial <slug>`.

- Write posts in **Vietnamese**. UI chrome already uses Vietnamese (`Giải Trí`, `Phần Mềm`, dates via `vi-VN`).
- Dates are Schema.org Article fields, `YYYY-MM-DD` (or a datetime the schema can coerce):
  - **`datePublished`** (required): the calendar date the article first went live. Never change it when editing an existing post. For a new post, use the intended publish date (usually today).
  - **`dateModified`** (optional): the calendar date of the last *editorial* content change (new sections, corrected facts, rewritten passages). Omit it when the body is unchanged since publish. Do not set it for typo-only, image-path, or layout/CSS work. It must be on or after `datePublished`. Git last-modified is a fallback for the page UI and `article:modified_time` when this field is omitted — it is not a substitute when you intentionally update the article.
- Cover and inline images live under `src/assets/{hobbies,tutorials}/<slug>/`. Point `cover` at a relative path from the MDX file. Post `![alt](…)` alt text is the visible caption in v6 — put the caption in `alt`, do not leave a separate `_italic_` / `*italic*` line under the image.
- Embeds use `IFrameComponent` from `src/components/common/iframe`.
- A closing references section uses heading **Tham khảo** (or References). That heading is styled specially; keep that id.

### Gallery

`/gallery` embeds public Threads posts through the Threads oEmbed endpoint. The list of post URLs is `src/content/gallery.json`; add one with `pnpm gallery:add <threads-url>`. Order comes from the shortcode (newest first), not the file. Never download or store captions or images from oEmbed; its terms only allow rendering the embed.

New article → **minor** changeset. Fix on an existing article → **patch**.

## Code

Stay on this stack: Astro components, Tailwind utility classes, `src/lib/*` for shared logic. No React islands unless the user asks.

- Theme through CSS tokens in `src/styles/global.css` (`background`, `primary`, `secondary`, `accent-hobby`, `accent-software`). Hobby prose uses **secondary**; tutorial prose uses **primary**.
- Markdown pipeline is `astro.config.ts` (Satteri plugins: reading time, last-modified, unwrap images, external links). Post MDX maps `img` / `code` / `h2` in `post-layout.astro`.
- Format and lint with `pnpm check` / `pnpm format` (Biome + `scripts/format-mdx.ts`). Lefthook runs those on staged files, plus `gitleaks` (secrets in staged changes), `trivy` (HIGH/CRITICAL vulns when `pnpm-lock.yaml` changes) and `semgrep` (SAST on staged files, via `scripts/semgrep.sh` with [semgrep-rules](https://github.com/semgrep/semgrep-rules) pinned to one commit; run it with no args to scan the whole repo; `.github/workflows/semgrep.yml` runs it in CI and uploads results to code scanning). All three must be on `PATH` (`brew install gitleaks trivy semgrep`).

UI or layout work: verify the changed flow in the browser (`pnpm dev`), including related routes that share the same state or components.
