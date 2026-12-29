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
