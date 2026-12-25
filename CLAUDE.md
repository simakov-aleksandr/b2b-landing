# simakov.dev

Aleksandr Simakov's personal site: a static Astro 7 site. The repository is public: never commit secrets, private notes or client data. Private planning lives in `.scratch/`, which is git-ignored.

## Toolchain

- `mise.toml` pins every tool: node, bun, hk, betterleaks, typos. Do not install other versions globally.
- TypeScript stays on 6: `astro check` does not support TypeScript 7 yet. Do not upgrade it.
- Package manager: bun. Use `bun install`, `bun add`, `bun run`. Never use npm, pnpm or yarn, and never create another lockfile.

## Commands

| Command         | What it does                                                                                          |
| --------------- | ----------------------------------------------------------------------------------------------------- |
| `bun run dev`   | Dev server at `localhost:4321`                                                                        |
| `bun run build` | Production build to `dist/`                                                                           |
| `bun run check` | `hk check --all`: every check on all files, read-only (the `pre-push` set without the scenario tests) |
| `bun run fix`   | `hk fix`: apply formatter and linter fixes                                                            |
| `bun run test`  | Playwright scenario tests in `tests/`, in Google Chrome                                               |

When starting the dev server, use background mode:

```sh
bun run astro dev --background
```

Manage the background server with `bun run astro dev stop`, `bun run astro dev status` and `bun run astro dev logs`.

## Styles

- Layout, spacing, colors and borders are Tailwind utilities in the markup. One spacing unit is 1px: `gap-40` is 40px.
- A component's `<style>` holds only what utilities make unreadable: fluid sizes (`calc()` with `--to-*`), masks, container queries, complex selectors.
- Text styles are the `type-*` utilities in `src/styles/global.css`. A fluid size used by several components becomes a `type-*-fluid` utility there.
- Set each property of an element in one place. Rules in `<style>` always beat utilities, which sit in a cascade layer. The one exception: `<style>` may refine the font size of a `type-*` class.
- The `class` prop of a component only places it from outside: margins, size, position in the parent's grid. What is inside changes through props.

## Languages

- Russian is at `/`, English at `/en/`, Hungarian at `/hu/`. The 404 page is always in English.
- Copy lives in `src/i18n/ru.ts`, `en.ts` and `hu.ts`, never in markup. A change of facts or prices goes into all three. `Copy` (`copy.ts`) makes a missing text a type error.
- Components read it with `getCopy(Astro.currentLocale)`.
- Hungarian uses the formal register (Ön).

## Checks and git

hk (`hk.pkl`) runs the checks as git hooks:

- `pre-commit`, on staged files: oxfmt, oxlint, stylelint on CSS and `.astro` files, typos, `astro check` when a typed file is staged, betterleaks on the staged lines. It only reports: run `bun run fix` and stage the result.
- `commit-msg`: commitlint, Conventional Commits.
- `pre-push`, on the pushed range: oxfmt, oxlint, stylelint, typos, `astro check`, knip, `astro build`, the Playwright scenario tests, betterleaks on every pushed commit.

CI (`.github/workflows/check.yml`) runs on every pull request and on pushes to `main`: the `check` job runs `bun run check`, betterleaks on the whole history and commitlint on the pull request's commits; the `e2e` job runs `bun run test`.

Rules:

- Before reporting work as done, run `bun run check`; it must pass.
- After changing the page or `tests/`, run `bun run test` yourself as well; it must pass. Chrome cannot start inside the sandbox, so `sandbox.excludedCommands` runs `bun run test *` outside it. Run it as a plain command, not chained with `&&` or `cd`, or it stays sandboxed.
- When a hook fails, fix the cause. Never bypass hooks (`--no-verify`, `-n`, `HK=0`) and never edit `.git/hooks`.
- Commit with Conventional Commits messages.

## Pushing and pull requests

When the human asks to push or to open a pull request:

1. Run `git fetch origin` and `git log --oneline HEAD..origin/main` to see what the branch lacks.
2. Push the feature branch: `git push -u origin <branch>`. Never push to `main` and never force-push without the human's approval. Run it as a plain command, not chained or piped: `pre-push` starts Chrome, so the push must match `sandbox.excludedCommands` to run outside the sandbox.
3. Open the pull request into `main` with `mcp__github__create_pull_request`. Never merge it: the human merges.

Push later fixes to the same branch.

## Sandbox

`.claude/settings.json` runs Bash in Claude Code's sandbox: writes only inside the repository and the tool caches it lists, local ports allowed for the dev server, network pre-approved for the npm registry and GitHub, no unsandboxed retries. If a command fails on a sandbox restriction, report which restriction it hit. Do not work around it and do not edit the sandbox settings.

The sandbox cannot write `.claude/settings.json`, so a commit fails while that file has unstaged changes: `pre-commit` cannot stash them. Ask the human to commit or stash that change.

## GitHub

Use the GitHub MCP server (`mcp__github__*` tools) for anything on GitHub. Do not use `gh`: inside the sandbox it fails TLS verification on macOS. The server can open pull requests. If its tools are missing, tell the human that the server is not set up (see `README.md`).

## Astro documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## Agent skills

### Issue tracker

Issues live as local markdown files under `.scratch/<feature>/`. See `docs/agents/issue-tracker.md`.

### Triage labels

The five default triage roles (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`), plus a terminal `done`, recorded as the `Status:` line of each issue file. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: one `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.
