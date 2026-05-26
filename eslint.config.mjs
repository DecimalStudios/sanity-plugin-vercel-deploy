import studio from '@sanity/eslint-config-studio'

export default [
  ...studio,
  {
    files: ['**/v2-incompatible.js'],
    languageOptions: {
      globals: {
        require: 'readonly',
        module: 'readonly',
      },
    },
  },
]
