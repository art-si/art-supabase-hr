import { readFileSync, realpathSync } from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { defineConfig } from 'vite'

const applicationRoot = import.meta.dirname
const platformDirectory = [
  process.env.ART_SUPABASE_PLATFORM_ROOT,
  path.resolve(applicationRoot, '../..'),
  path.resolve(applicationRoot, '../art-supabase-pro'),
  path.resolve(applicationRoot, 'node_modules/art-supabase-pro')
].find((candidate) => {
  if (!candidate) return false

  try {
    const manifest: unknown = JSON.parse(readFileSync(path.join(candidate, 'package.json'), 'utf8'))
    return (
      typeof manifest === 'object' &&
      manifest !== null &&
      'name' in manifest &&
      manifest.name === 'art-supabase-pro'
    )
  } catch {
    return false
  }
})
if (!platformDirectory) {
  throw new Error('未找到 art-supabase-pro 平台运行时，请先执行 pnpm install')
}

const platformRoot = realpathSync(platformDirectory)

if (process.argv.includes('--typecheck')) {
  const checkerPath = path.join(platformRoot, 'scripts/module-typecheck.mjs')
  const { typecheckModule } = await import(pathToFileURL(checkerPath).href)
  process.exitCode = typecheckModule({ applicationRoot, platformRoot })
}

export default defineConfig(async ({ mode }) => {
  const factoryPath = path.join(platformRoot, 'scripts/module-vite-config.mjs')
  const { createModuleViteConfig } = await import(pathToFileURL(factoryPath).href)

  return createModuleViteConfig({
    appCode: 'hr',
    applicationRoot,
    componentScope: 'without-finance-shell',
    defaultPort: 3013,
    mode,
    platformRoot
  })
})
