import path from 'node:path'
import type { StorybookConfig } from '@storybook/react-vite'

/**
 * Live token workshop: point Storybook at a local design-tokens package and every
 * `pnpm tokens set …` / token edit shows up here after its rebuild (pnpm tokens:watch there).
 *
 *   IPS_TOKENS_DIR=../design-system/packages/design-tokens npm run storybook
 *
 * Without the variable Storybook uses the installed @ips/design-tokens, like the library build.
 */
const tokensDir = process.env.IPS_TOKENS_DIR ? path.resolve(process.env.IPS_TOKENS_DIR) : undefined

const config: StorybookConfig = {
  stories: ['../src/**/*.stories.@(js|jsx|ts|tsx)'],
  addons: [],
  framework: '@storybook/react-vite',
  async viteFinal(viteConfig) {
    if (!tokensDir) return viteConfig
    const dist = path.join(tokensDir, 'dist')
    viteConfig.resolve ??= {}
    viteConfig.resolve.alias = [
      ...(Array.isArray(viteConfig.resolve.alias) ? viteConfig.resolve.alias : Object.entries(viteConfig.resolve.alias ?? {}).map(([find, replacement]) => ({ find, replacement: String(replacement) }))),
      { find: /^@ips\/design-tokens\/values$/, replacement: path.join(dist, 'js/values.js') },
      { find: /^@ips\/design-tokens\/mui$/, replacement: path.join(dist, 'mui/index.js') },
      { find: /^@ips\/design-tokens\/json\/(.*)$/, replacement: path.join(dist, 'json/$1') },
      { find: /^@ips\/design-tokens\/css\/(.*)$/, replacement: path.join(dist, 'css/$1') },
      { find: /^@ips\/design-tokens$/, replacement: path.join(dist, 'js/index.js') },
    ]
    viteConfig.server ??= {}
    viteConfig.server.fs = { ...viteConfig.server.fs, allow: [...(viteConfig.server.fs?.allow ?? []), tokensDir, process.cwd()] }
    console.log(`[storybook] @ips/design-tokens -> ${dist} (live)`)
    return viteConfig
  },
}

export default config
