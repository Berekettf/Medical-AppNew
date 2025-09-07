import { FlatCompat } from '@eslint/eslintrc';
import js from '@eslint/js';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const compat = new FlatCompat({
  baseDirectory: __dirname,
});

export default [
  js.configs.recommended,
  ...compat.extends('next/core-web-vitals', 'prettier'),
  {
    rules: {
      'no-console': 'error', // remove all console.logs with --fix
      'no-unused-vars': 'warn', // Change to warning instead of error
    },
  },
];
