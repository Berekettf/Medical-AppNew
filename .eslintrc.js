module.exports = {
  root: true,
  env: {
    browser: true,
    node: true,
    es2021: true,
  },
  extends: ['eslint:recommended', 'plugin:react/recommended', 'next/core-web-vitals', 'prettier'],
  parserOptions: {
    ecmaFeatures: {
      jsx: true,
    },
    ecmaVersion: 13,
    sourceType: 'module',
  },
  plugins: ['react'],
  rules: {
    'no-console': 'error', // remove all console.logs with --fix
    'react/react-in-jsx-scope': 'off', // Next.js doesn’t require React import
  },
  settings: {
    react: {
      version: 'detect',
    },
  },
};
