<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useEditorStore } from '@/stores/editor'
import { usePostStore } from '@/stores/post'

const { locale } = useI18n()
const editor = useEditorStore()
const posts = usePostStore()
const dialog = ref<HTMLDialogElement>()
const source = ref('')
const style = ref('clean')
const output = ref('')
const error = ref('')
const busy = ref(false)
const legacy = ref('')
let origin = { article: '', markdown: '' }
let request: AbortController | undefined

const sample = '# 给第一次写周报的人\n\n先说本周交付了什么，再列出可以核对的证据。\n\n有待确认的问题，要写明谁来处理，以及下一次更新的时间。'
const labels = {
  zh: {
    title: 'DSH 智能排版', source: '原稿', result: '排版后的 Markdown', style: '排版方向',
    clean: '清爽文章', tutorial: '技术教程', editorial: '观点长文',
    example: '载入案例', prior: '载入上版草稿', generate: '生成排版', running: '正在生成…',
    apply: '应用到当前文章', close: '关闭',
    note: '使用 DSH 当前默认模型。原稿和生成结果会记录在 Harness 会话中。',
    changed: '当前文章已有变动，请重新打开排版窗口再应用',
    tooLarge: '原稿太长，请分段排版', missing: '请先在 DSH 中配置可用的默认模型',
    stopped: '生成已超时，可缩短原稿后重试', failed: '排版未完成，请检查 DSH 的模型设置后重试',
  },
  en: {
    title: 'DSH smart layout', source: 'Source draft', result: 'Formatted Markdown', style: 'Layout style',
    clean: 'Clean article', tutorial: 'Technical tutorial', editorial: 'Opinion article',
    example: 'Load sample', prior: 'Load previous draft', generate: 'Generate layout', running: 'Generating…',
    apply: 'Apply to current article', close: 'Close',
    note: 'Uses the current DSH default model. The draft and result are recorded in a Harness session.',
    changed: 'The article has changed. Reopen smart layout before applying a result.',
    tooLarge: 'The draft is too long. Try formatting it in sections.',
    missing: 'Set an available default model in DSH first.',
    stopped: 'The request timed out. Try a shorter draft.',
    failed: 'Layout did not finish. Check the DSH model settings and retry.',
  },
}
function t(key: keyof typeof labels.en) {
  return labels[locale.value.startsWith('zh') ? 'zh' : 'en'][key]
}

function open() {
  origin = { article: posts.currentPostId, markdown: editor.getContent() }
  source.value = origin.markdown
  output.value = ''
  error.value = ''
  try {
    const old = JSON.parse(localStorage.getItem('dsh-wechat-editor.quick-draft.v1') ?? 'null')
    legacy.value = typeof old?.draft === 'string' ? old.draft : ''
  }
  catch {
    legacy.value = ''
  }
  dialog.value?.showModal()
}

function cancel() {
  request?.abort()
  request = undefined
  busy.value = false
}
onBeforeUnmount(cancel)

async function generate() {
  const markdown = source.value
  if (!markdown.trim() || busy.value)
    return
  const run = new AbortController()
  request = run
  busy.value = true
  output.value = ''
  error.value = ''
  try {
    const endpoint = new URL('../api/wechat-editor/format', window.location.href)
    const response = await fetch(endpoint, {
      method: 'POST', headers: { 'content-type': 'application/json' }, signal: run.signal,
      body: JSON.stringify({ source: markdown, style: style.value }),
    })
    const result = await response.json()
    if (run.signal.aborted)
      return
    if (response.ok && typeof result.markdown === 'string' && result.markdown.trim()) {
      output.value = result.markdown
    }
    else {
      error.value = t(result.code === 'too-large' ? 'tooLarge' : result.code === 'no-model'
        ? 'missing' : result.code === 'timeout' ? 'stopped' : 'failed')
    }
  }
  catch {
    if (!run.signal.aborted)
      error.value = t('failed')
  }
  finally {
    if (request === run) {
      request = undefined
      busy.value = false
    }
  }
}

function apply() {
  if (!output.value.trim() || !editor.editor)
    return
  if (posts.currentPostId !== origin.article || editor.getContent() !== origin.markdown) {
    error.value = t('changed')
    return
  }
  editor.importContent(output.value)
  editor.flushContentToPostStore()
  dialog.value?.close()
}
</script>

<template>
  <Button variant="outline" class="h-9" :aria-label="t('title')" @click="open">
    {{ t('title') }}
  </Button>
  <dialog ref="dialog" class="dsh-layout-dialog" aria-labelledby="dsh-layout-title" @close="cancel">
    <div class="dsh-layout">
      <header>
        <h2 id="dsh-layout-title">{{ t('title') }}</h2>
        <Button variant="outline" @click="dialog?.close()">{{ t('close') }}</Button>
      </header>
      <p>{{ t('note') }}</p>
      <div class="dsh-layout-controls">
        <label for="dsh-layout-style">{{ t('style') }}</label>
        <select id="dsh-layout-style" v-model="style" :disabled="busy" @change="output = ''; error = ''">
          <option value="clean">{{ t('clean') }}</option>
          <option value="tutorial">{{ t('tutorial') }}</option>
          <option value="editorial">{{ t('editorial') }}</option>
        </select>
        <Button variant="outline" :disabled="busy" @click="source = sample; output = ''; error = ''">{{ t('example') }}</Button>
        <Button v-if="legacy" variant="outline" :disabled="busy" @click="source = legacy; output = ''; error = ''">{{ t('prior') }}</Button>
      </div>
      <div class="dsh-layout-editors">
        <div>
          <label for="dsh-layout-source">{{ t('source') }}</label>
          <textarea id="dsh-layout-source" v-model="source" :disabled="busy" @input="output = ''; error = ''" />
        </div>
        <div v-if="output">
          <label for="dsh-layout-result">{{ t('result') }}</label>
          <textarea id="dsh-layout-result" v-model="output" />
        </div>
      </div>
      <p v-if="error" role="alert">{{ error }}</p>
      <footer>
        <Button :disabled="busy || !source.trim()" :aria-busy="busy" @click="generate">{{ t(busy ? 'running' : 'generate') }}</Button>
        <Button v-if="output" variant="outline" :disabled="!output.trim()" @click="apply">{{ t('apply') }}</Button>
      </footer>
    </div>
  </dialog>
</template>

<style scoped>
.dsh-layout-dialog {
  position: fixed;
  inset: 0;
  margin: auto;
  width: min(900px, calc(100vw - 24px));
  max-height: calc(100dvh - 24px);
  overflow: auto;
  padding: 0;
  border: 1px solid hsl(var(--border));
  border-radius: 12px;
  color: hsl(var(--foreground));
  background: hsl(var(--background));
}
.dsh-layout-dialog::backdrop { background: rgb(0 0 0 / 45%); }
.dsh-layout { display: grid; gap: 12px; padding: 16px; }
.dsh-layout h2 { font-size: 18px; font-weight: 500; }
.dsh-layout header, .dsh-layout footer, .dsh-layout-controls { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; }
.dsh-layout header { justify-content: space-between; }
.dsh-layout select, .dsh-layout textarea {
  color: inherit;
  background: hsl(var(--background));
  border: 1px solid hsl(var(--border));
  border-radius: 6px;
  padding: 8px;
}
.dsh-layout-editors { display: flex; flex-wrap: wrap; gap: 12px; }
.dsh-layout-editors > div { flex: 1 1 280px; min-width: 0; }
.dsh-layout textarea { display: block; width: 100%; min-height: 210px; margin-top: 5px; font-size: 16px; }
</style>
