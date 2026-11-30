import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { editorPath, serveDoocs } from './doocs-assets.mjs'
import { formatDraft } from './generate.mjs'

/** Skill registry required by the Host contribution. */
export const inject = ['skills', 'webServer', 'connection', 'agents', 'llm', 'agentDefaultModel', 'tools', 'systemPrompt', 'profileContext']

/**
 * Register the editor, DSH formatting endpoint and bundled workflow.
 * @param {object} ctx - Cordis context with the Harness skill registry.
 */
export function apply(ctx, { timeoutMs = 120_000, maxDraftBytes = 64 * 1024 } = {}) {
  if (!Number.isSafeInteger(timeoutMs) || timeoutMs <= 0 || timeoutMs > 2_147_483_647
    || !Number.isSafeInteger(maxDraftBytes) || maxDraftBytes <= 0) {
    throw new Error('wechat-editor: timeoutMs and maxDraftBytes must be positive integers within supported limits')
  }
  const lifetime = new AbortController()
  const pending = new Set()
  ctx.effect(() => async () => {
    lifetime.abort()
    await Promise.allSettled(pending)
  })
  ctx.effect(() => ctx.webServer.register({ kind: 'prefix', path: editorPath, handler: serveDoocs(ctx.connection) }))
  ctx.effect(() => ctx.connection.fetch.register({
    path: '/api/wechat-editor/format', methods: ['POST'], requestBody: 'buffered',
    async fetch(request) {
      const task = formatDraft(ctx, request, lifetime.signal, { timeoutMs, maxDraftBytes })
      pending.add(task)
      try { return await task } finally { pending.delete(task) }
    },
  }))
  const path = fileURLToPath(new URL('./skills/wechat-article-pro/SKILL.md', import.meta.url))
  const markdown = readFileSync(path, 'utf8')
  const frontmatter = /^---\r?\n[\s\S]*?\r?\n---\r?\n/u.exec(markdown)
  const content = frontmatter && markdown.slice(frontmatter[0].length).trim()
  if (!content) throw new Error(`Expected a skill header and instructions in ${path}`)

  ctx.effect(() => ctx.skills.register({
    name: 'wechat-article-pro',
    description: '微信公众号文章工作流，涵盖选题、写稿、配图和公众号兼容 HTML 排版。',
    source: 'bundled',
    path,
    content,
  }))
}
