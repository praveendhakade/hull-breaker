# Quality harness setup — Hullbreaker

This file has two parts:

1. The config files that enforce coding standards.
2. A prompt you paste into Codex to install them.

Put `AGENTS.md` in the repo root first. Codex reads it automatically at the start of each task.

---

## Part 1 — Config files

### package.json scripts (add to the existing scripts)

```json
{
  "scripts": {
    "typecheck": "tsc --noEmit",
    "lint": "eslint . --max-warnings 0",
    "lint:fix": "eslint . --fix",
    "format": "prettier --write .",
    "format:check": "prettier --check .",
    "circular": "madge --circular --extensions ts,tsx src",
    "test": "vitest run",
    "check": "npm run typecheck && npm run lint && npm run format:check && npm run circular && npm run test",
    "prepare": "husky"
  }
}
```

Dev dependencies to install (pin exact versions after install):
`eslint`, `@eslint/js`, `typescript-eslint`, `eslint-plugin-react-hooks`, `eslint-config-prettier`, `prettier`, `husky`, `lint-staged`, `madge`, `vitest`.

### .prettierrc

```json
{
  "singleQuote": true,
  "semi": true,
  "trailingComma": "all",
  "printWidth": 100,
  "tabWidth": 2,
  "arrowParens": "always"
}
```

### .prettierignore

```
node_modules
android
ios
.expo
dist
build
coverage
package-lock.json
```

### .editorconfig

```
root = true

[*]
indent_style = space
indent_size = 2
end_of_line = lf
charset = utf-8
trim_trailing_whitespace = true
insert_final_newline = true
```

### eslint.config.js (flat config)

```js
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import reactHooks from 'eslint-plugin-react-hooks';
import prettier from 'eslint-config-prettier';

export default tseslint.config(
  { ignores: ['node_modules', 'android', 'ios', '.expo', 'dist', 'build', 'coverage'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    plugins: { 'react-hooks': reactHooks },
    rules: {
      ...reactHooks.configs.recommended.rules,

      // Size and complexity limits
      'max-lines': ['error', { max: 200, skipBlankLines: true, skipComments: true }],
      'max-lines-per-function': ['error', { max: 50, skipBlankLines: true, skipComments: true }],
      'max-params': ['error', 4],
      complexity: ['error', 10],
      'max-depth': ['error', 3],

      // Code quality
      eqeqeq: ['error', 'always'],
      'no-var': 'error',
      'prefer-const': 'error',
      'no-console': 'error',
      'no-restricted-syntax': [
        'error',
        {
          selector: 'ExportDefaultDeclaration',
          message: 'Use named exports. Default export only where a framework requires it.',
        },
      ],
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/ban-ts-comment': 'error',
      '@typescript-eslint/consistent-type-imports': 'error',
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
      '@typescript-eslint/naming-convention': [
        'error',
        { selector: 'typeLike', format: ['PascalCase'] },
      ],
    },
  },

  // Allow default exports in files that frameworks require (screens, config files)
  {
    files: ['app/**', 'src/screens/**', '*.config.js', '*.config.ts', 'App.tsx'],
    rules: { 'no-restricted-syntax': 'off' },
  },

  // Layer rule: src/game is pure logic. No UI or rendering imports.
  {
    files: ['src/game/**/*.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: [
            { name: 'react', message: 'src/game must not import React.' },
            { name: 'react-native', message: 'src/game must not import React Native.' },
            {
              name: '@shopify/react-native-skia',
              message: 'Drawing belongs in src/render.',
            },
          ],
          patterns: [{ group: ['**/render/**', '**/screens/**'], message: 'Wrong layer.' }],
        },
      ],
    },
  },

  // Layer rule: src/render must not contain game rules or import screens.
  {
    files: ['src/render/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        { patterns: [{ group: ['**/screens/**'], message: 'Wrong layer.' }] },
      ],
    },
  },

  // Tests may be longer and use console
  {
    files: ['**/*.test.ts', '**/*.test.tsx'],
    rules: { 'max-lines-per-function': 'off', 'max-lines': ['error', { max: 300 }] },
  },

  // Must be last: turns off ESLint rules that conflict with Prettier
  prettier,
);
```

### tsconfig.json additions (inside `compilerOptions`)

```json
{
  "strict": true,
  "noUncheckedIndexedAccess": true,
  "noImplicitOverride": true,
  "noFallthroughCasesInSwitch": true,
  "forceConsistentCasingInFileNames": true
}
```

### Git hooks (Husky + lint-staged)

Setup commands:

```
npx husky init
```

`.husky/pre-commit`:

```
npx lint-staged
npm run typecheck
```

`lint-staged` config in `package.json`:

```json
{
  "lint-staged": {
    "*.{ts,tsx,js}": ["eslint --fix --max-warnings 0", "prettier --write"],
    "*.{json,md,yml}": ["prettier --write"]
  }
}
```

### Optional: CI check (.github/workflows/check.yml)

This is the final gate. It also catches `--no-verify` commits.

```yaml
name: check
on: [push, pull_request]
jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm ci
      - run: npm run check
```

### Optional: VS Code settings (.vscode/settings.json)

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": { "source.fixAll.eslint": "explicit" }
}
```

---

## Part 2 — Codex prompt to install the harness

```
Read AGENTS.md and GAME_SPEC.md first.

TASK: Install the quality harness. Do NOT change any game code in this task.

1. Install dev dependencies: eslint, @eslint/js, typescript-eslint, eslint-plugin-react-hooks, eslint-config-prettier, prettier, husky, lint-staged, madge, vitest. Pin exact versions (no ^ or ~).
2. Create these files exactly as defined in quality-setup.md, Part 1:
   - .prettierrc, .prettierignore, .editorconfig
   - eslint.config.js
   - the package.json scripts and the lint-staged config
   - the tsconfig.json compiler options
   - .husky/pre-commit
   - .github/workflows/check.yml
   - .vscode/settings.json
3. Add a first test file for one pure function in src/game (for example the collision check) so that `npm run test` has something to run. Keep it small.
4. Run `npx prettier --write .` once so that all existing files follow the format.
5. Run `npm run check`. Fix every error and warning in the existing code. Do NOT relax any rule, raise any limit, or add eslint-disable comments. If a file is above 200 lines, split it by responsibility.
6. Make a test commit to confirm the pre-commit hook runs. Never use --no-verify.
7. Report:
   - the final output of `npm run check`
   - a table of all files in src with their line counts
   - any rule you think needs a change, with the reason (do not change it yourself)

Stop after this task and wait for my next message.
```

---

## Part 3 — Add this line to every milestone prompt

```
Follow AGENTS.md. Before you write code, list the files you will create or change and the single responsibility of each. After the work, run `npm run check` and show me the result and the line count of every file you changed.
```

---

## How to review Codex output fast

- Run `npm run check` yourself after each milestone. Do not trust the report alone.
- Run this to see the biggest files:
  - macOS/Linux: `find src -name '*.ts*' | xargs wc -l | sort -n | tail -10`
  - Windows PowerShell: `Get-ChildItem src -Recurse -Include *.ts,*.tsx | ForEach-Object { "{0} {1}" -f (Get-Content $_ | Measure-Object -Line).Lines, $_.FullName } | Sort-Object { [int]($_ -split ' ')[0] } | Select-Object -Last 10`
- If a file is above 150 lines, ask for a split before the next milestone.
- Read the diff of `eslint.config.js` and `AGENTS.md` after each task. Check that the agent did not weaken a rule.
