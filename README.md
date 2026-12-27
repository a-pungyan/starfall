# Starfall • development starter

A browser draft assistant for Dota 2. Pick a hero, see who works well with them, who threatens them and who they beat, then learn why. Starfall is a working name.

**Stage** · Planning complete enough to start a prototype. This pack contains documentation and a first exercise. No running app, verified matchup dataset or production artwork yet.

## Start here on Windows

Extract the archive. Open the folder containing this README in VS Code and open a PowerShell terminal. Run each line separately.

```powershell
git --version
node --version
npm.cmd --version
py --version
git status
```

Git history is excluded from the ZIP. In a fresh standalone folder, if Git reports no repository, run `git init -b main`. If it shows another project's files, check your folder before continuing. Keep the learning journal private. Review the starter before making your own first commit.

```powershell
git add README.md AGENTS.md docs .gitignore
git diff --cached
git commit -m "docs: record Starfall design and development plan"
git switch -c feature/draft-eligibility
```

For the first test only, initialize the Node project in this folder and install the test tools. Use a current Node LTS release.

```powershell
npm.cmd init -y
npm.cmd install -D vitest typescript
npm.cmd pkg set scripts.test="vitest run"
```

Then use the [first exercise](docs/testing.md). Run `npm.cmd test` after writing the first test and stub. Commit the lockfile with your tooling. Add React and Vite to the same project when building the screen. No remote is required.

## Guide

- [Product, user stories and milestones](docs/product.md)
- [Decision log](docs/decisions.md)
- [Architecture, scoring and data](docs/architecture.md)
- [Testing and first exercise](docs/testing.md)
- [Mentoring agreement](AGENTS.md) and [prompt examples](docs/prompts.md)
- [Learning journal and portfolio worksheet](private/journal.md) · intentionally ignored by Git
