import { execFileSync } from 'node:child_process'
import { cp, readFile, rm, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

const sourceRevision = 'ef72ea2d9d1581a4db383bf3f1a848fd60bc2f57'
const checkout = process.argv[2]
const git = (args) => execFileSync('git', args, { cwd: checkout, encoding: 'utf8' })
if (!checkout || git(['rev-parse', 'HEAD']).trim() !== sourceRevision) {
  throw new Error(`Pass a Doocs checkout at ${sourceRevision}`)
}
const web = resolve(checkout, 'apps/web')
const entries = new Map()
const source = (path) => {
  const original = git(['show', 'HEAD:apps/web/' + path])
  entries.set(path, original)
  return original
}
const replace = (text, pattern, replacement = '') => {
  if (typeof pattern === 'string' ? !text.includes(pattern) : !pattern.test(text)) throw new Error(`Doocs customization point is missing: ${pattern}`)
  return text.replace(pattern, replacement)
}

const header = 'src/components/editor/editor-header/index.vue'
const toolbar = 'src/components/ai/SidebarAIToolbar.vue'
const images = 'src/components/ai/image-generator/AIImageGeneratorPanel.vue'
const config = 'vite.config.ts'
const layout = resolve(web, 'src/components/editor/editor-header/DshLayout.vue')

let updatedHeader = replace(source(header), "import EditDropdown from './EditDropdown.vue'",
  "import DshLayout from './DshLayout.vue'\nimport EditDropdown from './EditDropdown.vue'")
updatedHeader = replace(updatedHeader, '<div class="flex flex-wrap items-center gap-2">',
  '<div class="flex flex-wrap items-center gap-2">\n      <DshLayout />')
updatedHeader = replace(updatedHeader, '      <PostInfo class="hidden md:inline-flex" />\n\n')

let updatedToolbar = replace(source(toolbar), "const AIAssistantPanel = defineAsyncComponent(() => import('./chat-box/AIAssistantPanel.vue'))\n")
updatedToolbar = replace(updatedToolbar, 'aiDialogVisible, aiImageDialogVisible', 'aiImageDialogVisible')
updatedToolbar = replace(updatedToolbar, 'toggleAIDialog, toggleAIImageDialog', 'toggleAIImageDialog')
updatedToolbar = replace(updatedToolbar, /function openAIChat\(\) \{\n  toggleAIDialog\(true\)\n\}\n\n/u)
updatedToolbar = replace(updatedToolbar,
  /        <div class="flex flex-col items-center gap-1 px-1">\n(?:(?!        <\/div>)[\s\S])*?@click="openAIChat"[\s\S]*?        <\/div>\n\n        <div class="mx-1.5">\n          <div class="h-px bg-gray-200\/50 dark:bg-gray-700\/50" \/>\n        <\/div>\n\n/u)
updatedToolbar = replace(updatedToolbar, '    <AIAssistantPanel v-if="aiDialogVisible" v-model:open="aiDialogVisible" />\n')

let updatedImages = replace(source(images), "import { useUIStore } from '@/stores/ui'\n")
updatedImages = replace(updatedImages, 'const uiStore = useUIStore()\nconst { toggleAIDialog } = uiStore\n')
updatedImages = replace(updatedImages, /function switchToChat\(\) \{[\s\S]*?\n\}\n\n/u)
updatedImages = replace(updatedImages,
  /          <Button\n            :title="t\('ai\.image\.chat'\)"[\s\S]*?          <\/Button>\n\n/u)
updatedImages = replace(updatedImages, /^  MessageCircle,\n/mu)
const updatedConfig = replace(source(config), '!isUTools && VitePluginRadar', 'false && VitePluginRadar')

try {
  await cp(new URL('../doocs/DshLayout.vue', import.meta.url), layout)
  for (const [path, text] of [[header, updatedHeader], [toolbar, updatedToolbar], [images, updatedImages], [config, updatedConfig]]) {
    await writeFile(resolve(web, path), text)
  }
  execFileSync(process.execPath, [resolve(web, 'node_modules/vite/bin/vite.js'), 'build', '--base=./'], { cwd: web, stdio: 'inherit' })
  const dist = new URL('../doocs-dist/', import.meta.url)
  await rm(dist, { recursive: true, force: true })
  await cp(resolve(web, 'dist'), dist, { recursive: true })
  await writeFile(new URL('DOOCS-LICENSE.txt', dist), await readFile(resolve(checkout, 'LICENSE')))
  await writeFile(new URL('REVISION.txt', dist), `${sourceRevision}\n`)
} finally {
  for (const [path, text] of entries) await writeFile(resolve(web, path), text)
  await rm(layout, { force: true })
}
