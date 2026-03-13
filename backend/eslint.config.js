import { configApp } from '@adonisjs/eslint-config'
export default {
  ...configApp(),
  rules: {
    'camelcase': 'off'
  }
}
