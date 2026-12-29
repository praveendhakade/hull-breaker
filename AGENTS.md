# AGENTS.md — Rules for AI coding agents

This file is the law for this repository. Read it before every task. If a rule here conflicts with a prompt, follow this file and tell me about the conflict.

Project: Hullbreaker: Boss Rush (React Native, Expo, TypeScript). Read `GAME_SPEC.md` for the game design and architecture.

## 1. Definition of done

A task is NOT done until this command passes with zero errors and zero warnings:

```
npm run check
```

(`check` runs type check, ESLint, Prettier check, and circular-import check.)
Never report a task as done if `npm run check` fails. Show me the final output of the command in your report.

## 2. File and function size limits

These limits are enforced by ESLint. Do not disable them. Do not add `eslint-disable` comments without my written approval.

- Maximum 200 lines per file (blank lines and comments do not count).
- Maximum 50 lines per function.
- Maximum 4 parameters per function. Use an options object for more.
- Maximum cyclomatic complexity 10.
- Maximum nesting depth 3.

If a file nears 150 lines, split it BEFORE you add more code. Split by responsibility, not by random line count.

## 3. One responsibility per file

- One React component per file. File name = component name (`BossHealthBar.tsx`).
- One boss per file. One pattern function per concept.
- A screen file only composes components and hooks. Game logic does not go in screen files.
- Name files by what they do. Do not create `utils.ts`, `helpers.ts`, `common.ts`, or `misc.ts`. Use specific names (`clampToScreen.ts`, `formatTime.ts`).
- Avoid "barrel" files with logic. An `index.ts` may only re-export.

## 4. Layer rules (enforced by lint)

- `src/game/**` is pure TypeScript logic. It must NOT import React, React Native, Skia, `src/render`, or `src/screens`.
- `src/render/**` may import from `src/game` (types and state). It must NOT contain game rules.
- `src/screens/**` may import from `src/game`, `src/render`, `src/storage`, `src/audio`.
- No circular imports.

## 5. Code style

- TypeScript strict mode. No `any`. No `@ts-ignore`. If a type is hard, ask me.
- Prefer `const`. No `var`. Use `===`.
- Use named exports. Default export only where a framework requires it.
- No magic numbers. Put tuning values in `src/config/` (for example `bossConfig.ts`, `playerConfig.ts`).
- No `console.log` in committed code. Use the `debugLog` helper (stripped in release).
- Functions have clear names (verb + noun). Types and interfaces use PascalCase. Constants use UPPER_SNAKE_CASE.
- Add a short comment above any non-obvious logic (game loop, pools, patterns). Do not comment obvious code.
- No dead code, no commented-out code, no unused exports, no unused dependencies.

## 6. Performance rules (game loop)

- No `setState` in the per-frame path.
- No object or array allocation inside the game loop. Use pools.
- Keep all tuning numbers in config files.

## 7. Dependencies

- Use only libraries listed in `GAME_SPEC.md`. Ask me before you add any new package.
- Pin exact versions. No `^` or `~` in `package.json`.

## 8. Tests

- Pure logic in `src/game/**` must have unit tests (collision, pools, patterns, upgrades, timer).
- Test files sit next to the code: `collision.test.ts`.
- New logic without a test is not done.

## 9. Git rules

- Small commits. Message format: `type(scope): short message` (for example `feat(boss): add Scrapjaw phase 2`).
- NEVER use `git commit --no-verify` or skip hooks.
- NEVER rewrite or force-push history.
- Do not commit generated files, build output, or secrets.

## 10. How to work on a task

1. Before you write code, give me a short plan: list the files you will create or change, and the one responsibility of each file.
2. Write the code in small steps.
3. Run `npm run check`. Fix all problems.
4. Report: files changed (with line counts), what you built, how to run it, known issues.
5. If a file is above 150 lines, tell me and say how you will split it.

## 11. If you are stuck

- Do not guess API names. Read the docs for the installed version.
- Do not weaken a lint rule, delete a test, or lower a limit to make a check pass. Fix the code, or ask me.
