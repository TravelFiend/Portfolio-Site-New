import js from '@eslint/js';
import stylistic from '@stylistic/eslint-plugin';
import eslintReact from '@eslint-react/eslint-plugin';
import { flatConfigs } from 'eslint-plugin-import-x';
import globals from 'globals';

const config = [
  {
    ignores: ['dist/**', 'build/**', 'node_modules/**', 'coverage/**']
  },
  js.configs.recommended,
  eslintReact.configs.recommended,
  flatConfigs.recommended,
  {
    files: ['**/*.{js,jsx,mjs,cjs}'],
    plugins: {
      '@stylistic': stylistic
    },
    languageOptions: {
      ecmaVersion: 2021,
      sourceType: 'module',
      parserOptions: {
        requireConfigFile: false,
        babelOptions: {
          configFile: './.babelrc'
        },
        ecmaFeatures: {
          jsx: true
        }
      },
      globals: {
        ...globals.browser,
        ...globals.node,
        ...globals.es2021
      }
    },
    settings: {
      'import-x/resolver': {
        node: {
          extensions: ['.ts', '.js', '.tsx', '.jsx']
        }
      }
    },
    rules: {
      // Import rules (eslint-plugin-import-x)
      'import-x/no-anonymous-default-export': 'error',
      'import-x/order': ['error', { groups: ['builtin'] }],
      'import-x/no-unresolved': 'error',

      // Core non-stylistic ESLint rules
      'consistent-return': 0,
      'consistent-this': ['error', 'that'],
      'func-style': ['error', 'declaration', { allowArrowFunctions: true }],
      'id-length': ['error', { min: 2, exceptions: ['S', 'e', '_', 't', 'i'] }],
      'no-alert': 'error',
      'no-implicit-coercion': 0,
      'no-new': 'error',
      'no-unexpected-multiline': 'error',
      'no-unused-vars': 'off',
      'prefer-const': ['error', { destructuring: 'all' }],
      'no-console': 'warn',

      // Stylistic formatting rules (@stylistic/eslint-plugin)
      '@stylistic/arrow-parens': ['error', 'as-needed'],
      '@stylistic/comma-dangle': [
        'error',
        {
          arrays: 'never',
          objects: 'never',
          imports: 'never',
          exports: 'never',
          functions: 'never'
        }
      ],
      '@stylistic/quotes': ['error', 'single', { avoidEscape: true }],
      '@stylistic/semi': ['error', 'always'],
      '@stylistic/space-before-blocks': ['error', 'always'],
      '@stylistic/indent': ['error', 2, { SwitchCase: 1 }],
      '@stylistic/space-in-parens': ['error'],
      '@stylistic/space-infix-ops': 'error',
      '@stylistic/object-curly-spacing': ['error', 'always'],
      '@stylistic/comma-spacing': 'error',
      '@stylistic/space-before-function-paren': ['error', 'never'],
      '@stylistic/eol-last': ['error', 'always'],
      '@stylistic/keyword-spacing': [
        'error',
        {
          before: true,
          after: true,
          overrides: {
            do: { after: false },
            for: { after: false },
            if: { after: true },
            switch: { after: false },
            while: { after: false },
            catch: { after: false }
          }
        }
      ],
      '@stylistic/array-bracket-spacing': 'error'
    }
  },
  {
    files: [
      '**/*.test.{js,jsx}',
      '**/*.spec.{js,jsx}',
      '**/__tests__/**/*.{js,jsx}'
    ],
    languageOptions: {
      globals: {
        ...globals.jest
      }
    }
  }
];

export default config;
