/** Installs sidebar navigation and the retained Doocs editor panel. */
window.__ModuleLoader__.load({
  id: 'dsh-wechat-editor-local',
  factory(require) {
    const { createElement: h } = require('react')
    const panelId = 'wechat-editor-local'
    const dictionaries = {
      en: { title: 'WeChat article editor' },
      zh: { title: '公众号排版' },
    }

    function SidebarIcon({ size }) {
      return h('svg', {
        width: size, height: size, viewBox: '0 0 16 16', fill: 'none',
        stroke: 'currentColor', strokeWidth: 1.25, strokeLinecap: 'round', 'aria-hidden': true,
      },
      h('rect', { x: 3, y: 2, width: 10, height: 12, rx: 2 }),
      h('path', { d: 'M5.5 5.5h5m-5 2.5h5m-5 2.5h3' }))
    }

    function EditorPanel({ t, usePanelInfo }) {
      const selected = usePanelInfo(info => info.activePanelId === panelId)
      return h('section', {
        'aria-label': t('title'),
        hidden: !selected,
        style: {
          display: selected ? 'flex' : 'none', flexDirection: 'column', flex: 1,
          minHeight: 0, minWidth: 0,
        },
      },
      h('header', {
        style: {
          display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center',
          gap: '4px 16px', padding: '8px 16px', borderBottom: '1px solid var(--dsw-alias-border-l3)',
          background: 'var(--dsw-alias-bg-base)', color: 'var(--dsw-alias-label-primary)',
        },
      },
      h('h1', { style: { margin: 0, fontSize: '14px', fontWeight: 500 } }, t('title'))),
      h('iframe', {
        src: 'wechat-editor/',
        title: t('title'),
        referrerPolicy: 'no-referrer',
        sandbox: 'allow-scripts allow-same-origin allow-downloads allow-forms allow-popups allow-popups-to-escape-sandbox',
        allow: 'clipboard-write',
        style: { flex: '1 1 0', width: '100%', minHeight: 0, border: 0 },
      }))
    }

    function EditorPanelSelection() {
      return null
    }

    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(panelId, dictionaries))
        const t = ctx.locale.bind(panelId)
        ctx.effect(() => ctx.slots.inject('main', () => ctx.slots.register({
          name: 'main', key: panelId,
        }, EditorPanelSelection)))
        ctx.effect(() => ctx.slots.inject('main.retained', () => ctx.slots.register({
          name: 'main.retained', id: panelId, locale: panelId,
        }, EditorPanel)))
        ctx.effect(() => ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
          name: 'sidebar.panellist', id: panelId, order: 30, label: () => t('title'),
        }, SidebarIcon)))
      },
    }
  },
})
