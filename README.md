# 公众号排版

在 Harness Web 内用 Doocs 编辑 Markdown、预览公众号版式，并复制富文本到公众号后台。可以使用 Harness 的当前模型生成排版稿，再人工调整主题和内容。

## 安装

准备 Node.js 24、pnpm 和 DeepSeek Harness Web `0.2.2-rc.1`。在仓库根目录打包，用绝对路径将产物安装到 Web 配置。若使用 Harness 源码版，在 Harness 根目录用 `pnpm dsh` 代替下方的 `dsh`。

```sh
npm pack --ignore-scripts
dsh plugin --profile web add --ignore-scripts "$PWD/dsh-wechat-editor-local-0.1.2.tgz"
dsh web
```

如果当前 Web 进程未加载新插件，重启 Web 后再打开工作台。

## 开始使用

1. 从侧栏打开「公众号排版」。可直接编辑 Markdown，或从 Doocs 工具栏打开「DSH 智能排版」，选择当前稿件、粘贴原文或加载示例。
2. 检查模型生成的 Markdown，应用到当前文章，选择主题并查看手机端预览。
3. 复制排版结果或导出，再到公众号后台继续。草稿和历史保存在当前浏览器。智能排版的输入和输出会进入 Harness 会话。

Harness 对话中也可选择 [wechat-article-pro 技能](skills/wechat-article-pro/SKILL.md)。

## 源码与构建

[doocs/DshLayout.vue](doocs/DshLayout.vue) 是智能排版的编辑器集成，[doocs-dist](doocs-dist/) 是可直接安装的前端产物。重新构建时，在[固定 Doocs 版本](https://github.com/doocs/md/tree/ef72ea2d9d1581a4db383bf3f1a848fd60bc2f57)的源码检出内运行 `pnpm install --frozen-lockfile --filter @md/web... --ignore-scripts`。回到本仓库执行 `npm run build:doocs -- /绝对路径/doocs`。构建产物保留 [Doocs 上游许可证](doocs-dist/DOOCS-LICENSE.txt)。

## 署名

黄啊码负责此 Harness 插件的打包与维护，微信号为 `ama-huangama`。
