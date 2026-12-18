# simakov.dev

Source of [simakov.dev](https://simakov.dev), Aleksandr Simakov's personal site. A static site built with [Astro](https://astro.build).

## Setup

You need [mise](https://mise.jdx.dev). It installs every other tool at the version pinned in `mise.toml`.

```sh
mise install            # node, bun, hk, betterleaks, typos
bun install             # project dependencies
mise x -- hk install --mise   # git hooks, run through mise
```

## Commands

| Command           | What it does                                                                                          |
| ----------------- | ----------------------------------------------------------------------------------------------------- |
| `bun run dev`     | Dev server at `localhost:4321`                                                                        |
| `bun run build`   | Production build to `dist/`                                                                           |
| `bun run preview` | Serve the build locally                                                                               |
| `bun run check`   | Every check on all files, read-only: the `pre-push` set without the scenario tests (`hk check --all`) |
| `bun run fix`     | Apply formatter and linter fixes (`hk fix`)                                                           |
| `bun run test`    | Scenario tests: Playwright on the production build, in Google Chrome                                  |

## Checks

[hk](https://hk.jdx.dev) runs the checks as git hooks. The configuration is `hk.pkl`.

| Hook         | Files            | Steps                                                                                                                       |
| ------------ | ---------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `pre-commit` | staged           | oxfmt, oxlint, stylelint, typos, `astro check` when a typed file is staged, betterleaks on staged lines                     |
| `commit-msg` | commit message   | commitlint, [Conventional Commits](https://www.conventionalcommits.org)                                                     |
| `pre-push`   | the pushed range | oxfmt, oxlint, stylelint, typos, `astro check`, knip, `astro build`, the scenario tests, betterleaks on every pushed commit |

The hooks only report. `bun run fix` applies the formatter and linter fixes; typos are corrected by hand.

GitHub Actions (`.github/workflows/check.yml`) runs the checks on every pull request and on pushes to `main`, in two jobs:

- `check`: `bun run check`, betterleaks on the whole history and commitlint on the pull request's commits.
- `e2e`: the scenario tests, in the runner's Google Chrome.

The tools and their configuration:

| Tool                                                                              | Purpose                                             | Configuration                    |
| --------------------------------------------------------------------------------- | --------------------------------------------------- | -------------------------------- |
| [oxfmt](https://oxc.rs/docs/guide/usage/formatter)                                | Formatting, `.astro` included                       | `.oxfmtrc.json`, `.editorconfig` |
| [oxlint](https://oxc.rs/docs/guide/usage/linter)                                  | Linting                                             | `.oxlintrc.json`                 |
| [knip](https://knip.dev)                                                          | Unused files and dependencies                       | `knip.json`                      |
| [betterleaks](https://github.com/betterleaks/betterleaks)                         | Secret scanning                                     | defaults                         |
| [typos](https://github.com/crate-ci/typos)                                        | Spelling                                            | defaults                         |
| [commitlint](https://commitlint.js.org)                                           | Commit messages                                     | `commitlint.config.js`           |
| [`astro check`](https://docs.astro.build/en/reference/cli-reference/#astro-check) | Types in `.astro` and TS files, `strictest` preset  | `tsconfig.json`                  |
| [Playwright](https://playwright.dev)                                              | Scenario tests in `tests/`, at 1440×900 and 390×844 | `playwright.config.ts`           |

TypeScript stays on 6 until `astro check` supports TypeScript 7.

The scenario tests run in the installed Google Chrome, so they need no Playwright browser download. Chrome cannot start inside Claude Code's sandbox, so `bun run check` leaves them out and `sandbox.excludedCommands` lets an agent run `bun run test` outside the sandbox.

## Coding agents

Instructions for agents are in `CLAUDE.md`. `.claude/settings.json` sets up Claude Code for this repository:

- **Sandbox.** Bash commands run in Claude Code's sandbox. They can write only inside the repository and the tool caches the file lists, and they cannot retry outside the sandbox. Local ports are allowed, so an agent can run the dev server.
- **Network.** The npm registry and GitHub are pre-approved. Other hosts are decided by your permission mode. To block every host outside the list, set `sandbox.network.strictAllowlist: true` in your user settings: a repository cannot turn it on, and with it on, the allowlist must also live in your user settings.
- **Denied actions.** Bypassing hooks (`--no-verify`, `HK=0`), editing `.git/hooks` and reading `.env` files.
- **Pushing.** An agent pushes feature branches and opens pull requests when asked; a human merges them. `pre-push` starts Chrome, so `git push` also has to be in `sandbox.excludedCommands`.
- **Telemetry.** Astro telemetry is off for agent sessions.

### GitHub access for agents

Agents reach GitHub through the [GitHub MCP server](https://github.com/github/github-mcp-server), not `gh`: on macOS, `gh` fails TLS verification inside the sandbox. The server runs outside the Bash sandbox, so it needs no sandbox exceptions.

Each developer adds it in the local scope (stored outside the repository) with a fine-grained personal access token limited to this repository, with two permissions: Contents (read) and Pull requests (read and write). Run this in your own terminal, so the token stays out of agent transcripts:

```sh
claude mcp add --scope local --transport http github https://api.githubcopilot.com/mcp/ \
  -H "Authorization: Bearer <token>" \
  -H "X-MCP-Toolsets: repos,pull_requests"
```

## License

No license is granted. © Aleksandr Simakov. All rights reserved.
