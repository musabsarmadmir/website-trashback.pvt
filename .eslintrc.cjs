module.exports = {
  root: true,
  parser: '@typescript-eslint/parser',
  parserOptions: {
    ecmaVersion: 2022,
    sourceType: 'module',
    ecmaFeatures: {
      jsx: true,
    },
  },
  settings: {
    react: {
      version: 'detect',
    },
  },
  plugins: ['@typescript-eslint', 'react', 'react-hooks', 'jsx-a11y'],
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:react/recommended',
    'plugin:react-hooks/recommended',
    'plugin:jsx-a11y/recommended',
  ],
  rules: {
    // Allow explicit any in a few cases to reduce noise for now
    '@typescript-eslint/no-explicit-any': 'off',
    // Turn off prop-types (we use TypeScript)
    'react/prop-types': 'off',
    // New JSX runtime: React import not required in scope for JSX
    'react/react-in-jsx-scope': 'off',
    // Relax a few rules that conflict with Tailwind-style classNames
    'jsx-a11y/anchor-is-valid': 'off',
  },
}
