---
name: wechat-article-pro
description: >
  公众号文章全链路制作 skill——从主题到排版一条龙。支持科普/评论/教程类文章，输出去除AI味的正文、短视频脚本、标题+标签、配套图片、公众号兼容HTML排版（内联CSS，无flex，section标签）。
  当用户提到写公众号文章、微信文章、科普内容、短视频脚本、公众号排版、文章配图、HTML内联排版时触发。
metadata:
  author: wcm
  version: "1.0.0"
---

# 公众号文章全链路制作

从主题到可发布的公众号HTML，分5步完成。每步都等用户确认再推进，除非他说"你来安排"。

---

## Step 1：内容定向

先问清楚（或从上下文推断）：
- 文章类型：科普 / 评论 / 教程 / 热点解读
- 目标读者：小白 / 从业者 / 混合
- 核心观点或争议点是什么
- 有没有真实案例或亲身经历可以加进去（**这是去AI味的关键**）

> 有真实细节才能去AI味。如果用户没有，主动提示他补充，或者用具体场景代替泛泛描述。

---

## Step 2：短视频脚本（可选）

如果用户要做短视频配套内容，先出脚本，再改公众号文章。

脚本要求：
- 3-4分钟，6个Part，节奏快
- 口语化，像跟观众聊天，不是念稿
- 每段标画面建议（方便对着拍）
- 末尾附6条金句卡片（可截出来做封面或字幕卡）
- 加评论区互动引导话术

---

## Step 3：公众号正文

以脚本为基础（或直接从主题）写公众号文章。

写作规范：
- **去AI味**：加具体场景、真实案例、反直觉结论，避免"总的来说"、"值得注意的是"等废话句式
- **专业度**：有判断有推导过程，不只是陈述观点
- **可读性**：段落短，节奏快，核心论点单独成段
- **结构参考**：引子（具体场景）→ 现象拆解 → 核心判断 → 结论升华 → 互动引导
- **字数**：1500-2500字
- **案例优先国内**：不用国外产品案例，用中国用户熟悉的场景（钉钉、飞书、豆包、扣子、智谱、小米等）
- **结尾署名**：使用用户提供的作者名收束核心观点。用户未提供署名时，直接陈述核心观点并省略署名。

输出顺序：
1. **标题**（5个备选，含爆款思路说明）
2. **正文**
3. **内容标签**（10个左右，`#标签` 格式）

---

## Step 4：配图生成

每篇文章生成4张图，用 `listenhub generate_image`，比例 `16:9`：

| 图 | 位置 | 内容方向 |
|----|------|---------|
| 封面图 | 文章头图 | 标题 + 视觉冲击感 |
| 配图1 | 第一节后 | 核心现象/引子场景 |
| 配图2 | 中段关键论点后 | 对比/转折点 |
| 配图3 | 结尾前 | 金句/结论 |

如果用户有头像/IP形象，结合进去。提示词要具体，不要泛泛的"一张相关图片"。

**导图面板**单独生成一张，用于文章开头"一图读懂全文"的摘要面板。

---

## Step 5：HTML排版

公众号兼容HTML，必须遵守以下规则：

### 强制规则（踩过坑的）

- **禁用 flex 布局**——公众号编辑器不支持，用 `float` + `overflow:hidden` + `clear:both` 替代
- **禁用 `<body>` 标签**——改用 `<section>` 作为最外层容器
- **禁用 `max-width` 和 `background:#fff`**——公众号固定宽度，白底是默认的，不需要写
- **所有样式内联**——`style=""` 写在每个标签上，不用 `<style>` 块
- **图片用绝对URL**——本地路径在公众号里不显示
- **禁用破折号「——」**——一律改为冒号「：」，破折号在公众号渲染偶有排版问题
- **所有正文和标题加 font-family**：`font-family:'PingFang SC',system-ui,-apple-system,BlinkMacSystemFont,'Helvetica Neue','Hiragino Sans GB','Microsoft YaHei UI','Microsoft YaHei',Arial,sans-serif;`
- **图片统一样式**：`style="border:0;border-radius:8px;vertical-align:baseline;height:auto;width:100%;box-sizing:border-box;max-width:100% !important;"`
- **外层容器用 `data-role="outer"` section**，加完整字体族和 `letter-spacing:0.544px`

### 主题色

默认 `#07C196`（绿色），用户指定时跟用户走。

### 默认排版风格：清爽公众号高级稿

当用户要求“微信文章排版”“公众号排版”“Markdown 自动排版”“类似截图那种样式”“清爽高级排版”时，优先使用这一套，不要默认使用重卡片、海报风、杂志风、复杂渐变或重阴影。

核心视觉语言：
- **白底大留白**：不要压得太满，段落之间要有呼吸感
- **正文偏大**：正文建议 `font-size:17px-18px`，`line-height:1.95-2.08`
- **绿色强调**：重点词、章节编号、提示标签使用 `#079669` 或默认主题绿
- **淡黄色荧光笔**：关键短语用 `linear-gradient(transparent 60%,#FFE58A 60%)`
- **浅绿色虚线框**：用于居中金句、过渡提示、章节前导语
- **黑色 STEP 胶囊**：用于教程步骤、流程步骤
- **01 / PART 章节编号**：用于正式章节标题
- **克制装饰**：只用线条、虚线、下划线、编号，不使用大面积色块和复杂图形

Markdown 语义映射：
- `#`：文章标题，通常保留为普通主标题或不在 HTML 里重复渲染
- `##`：优先转成 `01 PART` 章节标题，或 `/// 标题` 收束标题
- `###`：转成 `STEP 01` 黑色胶囊 + 小标题
- `>`：转成浅绿色虚线居中提示框
- `**重点内容**`：转成绿色重点文字，必要时加淡黄色荧光笔下划线
- 包含“重点/结论/核心/关键/注意”的短句：转成重点提示或居中金句
- 连续数字步骤：转成 `STEP 01 / STEP 02` 组件
- 一句短而有力的观点：可抽成分割线金句，不要过度使用

审美禁区：
- 不要做黑底大金句卡，除非用户明确要强冲击风格
- 不要做复杂卡片网格、厚边框、强投影、海报封面
- 不要用整屏渐变、SVG 装饰、复杂背景
- 不要把每段都强调，重点越少越高级
- 不要牺牲公众号兼容性：仍然使用 `section/p/span/strong` 和内联样式

### 清爽组件模板（优先）

**外层容器**
```html
<section data-role="outer" style="font-family:'PingFang SC',system-ui,-apple-system,BlinkMacSystemFont,'Helvetica Neue','Hiragino Sans GB','Microsoft YaHei UI','Microsoft YaHei',Arial,sans-serif;letter-spacing:0.544px;color:#384255;box-sizing:border-box;">
  <!-- 内容 -->
</section>
```

**正文段落**
```html
<p style="margin:22px 0;text-align:justify;line-height:2.02;font-size:17px;color:#384255;font-family:'PingFang SC',system-ui,-apple-system,BlinkMacSystemFont,'Helvetica Neue','Hiragino Sans GB','Microsoft YaHei UI','Microsoft YaHei',Arial,sans-serif;">正文内容</p>
```

**绿色重点字**
```html
<strong style="color:#079669;font-weight:900;">重点内容</strong>
```

**淡黄色荧光笔重点**
```html
<span style="background:linear-gradient(transparent 60%,#FFE58A 60%);padding:0 3px 1px;color:#111827;font-weight:900;">重点内容</span>
```

**绿色 + 黄线重点**
```html
<span style="background:linear-gradient(transparent 60%,#FFE58A 60%);padding:0 3px 1px;color:#079669;font-weight:900;">重点内容</span>
```

**浅绿色虚线居中提示框**
```html
<section style="margin:26px 0 42px;padding:22px 18px;border:1.5px dashed #9AF2C2;border-radius:8px;text-align:center;box-sizing:border-box;">
  <p style="margin:0;line-height:1.7;font-size:18px;color:#079669;font-weight:900;font-family:'PingFang SC',sans-serif;">
    <span style="background:linear-gradient(transparent 64%,#FFE58A 64%);padding:0 4px;">居中金句或过渡提示</span>
  </p>
  <p style="margin:4px 0 0;line-height:1.6;font-size:15px;color:#9AA3B2;font-weight:800;font-family:'PingFang SC',sans-serif;">可选副标题</p>
</section>
```

**/// 收束标题**
```html
<section style="margin:46px 0 26px;box-sizing:border-box;">
  <p style="margin:0;line-height:1.2;font-family:'PingFang SC',sans-serif;">
    <span style="display:inline-block;margin-right:14px;color:#079669;font-size:34px;font-weight:900;letter-spacing:3px;vertical-align:middle;">///</span>
    <strong style="font-size:25px;color:#111827;vertical-align:middle;">写在最后</strong>
  </p>
  <p style="margin:8px 0 0;color:#9AA3B2;font-size:12px;font-weight:900;letter-spacing:3px;line-height:1.6;font-family:'PingFang SC',sans-serif;">LAST&nbsp;&nbsp;&nbsp;INSIGHT · 每个人的虚拟偶像</p>
</section>
```

**01 PART 章节标题**
```html
<section style="margin:56px 0 26px;overflow:hidden;box-sizing:border-box;">
  <section style="float:left;width:62px;box-sizing:border-box;">
    <p style="margin:0;color:#079669;font-size:38px;line-height:1;font-weight:900;font-family:'PingFang SC',sans-serif;">01</p>
    <p style="margin:9px 0 0;color:#C4CAD4;font-size:12px;letter-spacing:3px;font-weight:900;line-height:1.2;font-family:'PingFang SC',sans-serif;">PART</p>
  </section>
  <section style="overflow:hidden;box-sizing:border-box;">
    <h2 style="margin:0;color:#111827;font-size:24px;line-height:1.35;font-weight:900;font-family:'PingFang SC',sans-serif;">章节标题</h2>
    <p style="margin:8px 0 0;color:#9AA3B2;font-size:13px;letter-spacing:2px;font-weight:800;line-height:1.5;font-family:'PingFang SC',sans-serif;">SCRIPT · 多智能体跑出来的故事素材</p>
  </section>
  <section style="clear:both;"></section>
</section>
```

**STEP 胶囊标题**
```html
<section style="margin:32px 0 18px;box-sizing:border-box;">
  <p style="margin:0;line-height:1.4;font-family:'PingFang SC',sans-serif;">
    <span style="display:inline-block;margin-right:12px;padding:4px 15px;border-radius:999px;background:#111827;color:#fff;font-size:14px;font-weight:900;letter-spacing:1px;vertical-align:middle;">STEP 01</span>
    <strong style="font-size:23px;color:#111827;vertical-align:middle;">角色创建</strong>
  </p>
</section>
```

**重点提示行**
```html
<p style="margin:8px 0 18px;line-height:1.6;font-size:17px;color:#079669;font-weight:900;font-family:'PingFang SC',sans-serif;">
  <span style="display:inline-block;width:9px;height:9px;margin-right:12px;background:#079669;transform:rotate(45deg);vertical-align:2px;"></span>重点
</p>
```

**分割线金句**
```html
<section style="margin:30px 0;border-top:1px solid #EEF0F4;border-bottom:1px solid #EEF0F4;padding:16px 0;text-align:center;box-sizing:border-box;">
  <p style="margin:0;line-height:1.75;font-size:18px;color:#079669;font-weight:900;font-family:'PingFang SC',sans-serif;">每个人都能玩点音乐，每个人都能当自己的厂牌，想想还挺有意思的</p>
</section>
```

### 传统组件模板（备用）

以下组件用于作者卡、图片卡、对比卡、强金句卡等场景。用户没有特别要求强卡片风时，正文标题和重点优先使用上面的清爽组件。

**标题块**
```html
<h2 style="font-size:20px;color:#fff;margin-top:20px;margin-bottom:12px;padding:4px 16px;background:#07C196;border-radius:20px;width:fit-content;box-sizing:border-box;font-family:'PingFang SC',sans-serif;"><strong>标题文字</strong></h2>
```

**正文段落**
```html
<p style="margin-bottom:16px;margin-top:0;text-align:justify;line-height:1.8;font-size:15px;color:#333;font-family:'PingFang SC',system-ui,-apple-system,BlinkMacSystemFont,'Helvetica Neue','Hiragino Sans GB','Microsoft YaHei UI','Microsoft YaHei',Arial,sans-serif;">正文内容</p>
```

**重点文字（加粗+下划线）**
```html
<span style="text-decoration:underline;text-decoration-color:#07C196;color:#07C196;"><strong>重点内容</strong></span>
```

**引用块**
```html
<blockquote style="border-left:4px solid #07C196;padding-left:16px;color:#666;margin:16px 0;font-style:italic;background:#f0faf7;border-radius:0 8px 8px 0;">
  <p style="margin:8px 0;">内容</p>
</blockquote>
```

**导图面板**
```html
<section style="background:#f0faf7;border-radius:12px;padding:20px;margin:20px 0;">
  <p style="font-size:16px;font-weight:bold;color:#fff;background:#07C196;padding:6px 16px;border-radius:20px;display:inline-block;margin-bottom:12px;">📋 本文导图 · 一图读懂</p>
  <img src="导图URL" style="width:100%;border-radius:8px;" />
</section>
```

**双栏对比卡（用float替代flex）**
```html
<section style="overflow:hidden;margin:16px 0;">
  <section style="float:left;width:48%;background:#fff0f0;border-radius:8px;padding:12px;box-sizing:border-box;">左栏内容</section>
  <section style="float:right;width:48%;background:#f0faf7;border-radius:8px;padding:12px;box-sizing:border-box;">右栏内容</section>
  <section style="clear:both;"></section>
</section>
```

**金句卡片**
```html
<section style="background:#1a1a1a;border-radius:12px;padding:24px;margin:20px 0;text-align:center;">
  <p style="font-size:18px;font-weight:bold;color:#07C196;margin:0;line-height:1.6;">金句内容</p>
</section>
```

**顶部作者卡（文章开头）**
```html
<section style="margin:0 0 40px;padding:0;box-sizing:border-box;border-radius:16px;overflow:hidden;border:1.5px solid #07c196;">
  <section style="padding:12px 20px;background:#07c196;box-sizing:border-box;">
    <img src="头像URL" style="width:52px;height:52px;border-radius:50%;object-fit:cover;border:2px solid #07c196;float:left;margin:0 14px 0 0;vertical-align:baseline;box-sizing:border-box;" />
    <section style="overflow:hidden;">
      <section style="margin:4px 0 0;font-size:15px;color:#fff;"><strong>作者名</strong></section>
      <p style="margin:3px 0 0;font-size:13px;color:#fff;line-height:1.6;">联系方式：<strong>作者提供的联系方式</strong></p>
    </section>
    <section style="clear:both;"></section>
    <!-- 封面图放在作者卡内部，紧接名片下方 -->
    <section style="margin-top:10px;">
      <img src="封面图URL" style="width:100%;border-radius:5px;border:0;vertical-align:baseline;box-sizing:border-box;" />
    </section>
  </section>
</section>
```

**底部作者卡**
```html
<section style="margin:0 0 16px;padding:10px;background:rgba(0,168,112,0.14);border-radius:12px;box-sizing:border-box;">
  <section style="padding:25px 6px;background:#fff;border-radius:8px;box-sizing:border-box;">
    <section style="overflow:hidden;">
      <section style="float:left;width:40%;box-sizing:border-box;">
        <section style="width:110px;margin:0 auto 24px;"><img src="二维码URL" style="width:110px;display:block;" /></section>
      </section>
      <section style="float:right;width:60%;text-align:center;box-sizing:border-box;">
        <section style="margin:0 0 16px -7px;width:50%;height:10px;background:linear-gradient(to right,#ffd486,transparent);transform:skew(-10deg);"></section>
        <strong style="display:inline-block;padding:2px 12px;background:#00a870;color:#fff;font-size:16px;border-radius:2px;">作者名</strong>
        <p style="margin:15px 0 0;font-size:14px;color:#212609;text-align:left;letter-spacing:1.5px;line-height:1.75;">联系方式：作者提供的联系方式</p>
      </section>
      <section style="clear:both;"></section>
    </section>
  </section>
</section>
```

### 整体结构顺序

1. **顶部作者卡**（使用用户提供的头像、署名、联系方式和封面图）
2. 引言段落
3. 各节：h2标题 → 正文 → 配图（穿插）
4. 金句卡片
5. 互动引导（评论区话术）
6. 标签行
7. 我是谁简介段
8. **底部作者卡**（使用用户提供的二维码、署名和联系方式）

作者卡只使用本次提供的作者资料。缺少联系方式或二维码时省略对应元素。用户未提供作者资料时省略作者卡。

---

## 写作规则（硬性）

以下规则来自多次文章修改的积累，每次写公众号都要遵守：

1. **完全禁用「不是……是……」和「不是……而是……」句式**
   - 错误：「不是优化旧的流程，而是定义新交互」
   - 错误：「这不是技术问题，是管理问题」
   - 正确：直接陈述结论，「这是一个管理问题」、「应该定义新交互」
   - 规则：有什么说什么，不用否定前半句来引出后半句，直接说结论

2. **禁用顿号堆料，尤其是多个顿号后面接逗号**
   - 错误：「通过制度梳理、流程拆解、权限配置、数据接入，企业可以提升管理效率」
   - 错误：「企业可以从报销、审批、采购、会议室管理等场景切入，逐步建立方法」
   - 正确：改成具体判断或因果表达，如「先别急着接数据，审批单到底谁能拍板还没说清楚，AI 接进去只会更乱」
   - 规则：一句话里出现 3 个以上顿号，后面又接「实现/构建/提升/优化/推动/形成/赋能」等词，必须重写

3. **不要用排比式具体场景来假装有画面**
   - 错误：「员工问报销标准，行政翻制度；经理催采购进度，行政去群里找审批人；会议临时改时间，又有人到处问会议室」
   - 错误：「报销单、会议室、采购申请、制度问答」
   - 正确：抓一个真实烦躁点写透，少列举，多判断
   - 规则：避免三连场景、名词摊牌、「比如……比如……比如……」连续举例；具体不等于一串例子，真人表达通常有取舍

4. **不要把去 AI 味误解成多写短句**
   - 错误：「别急。先看场景。再看流程。最后看结果。」
   - 错误：「AI 可以提建议。不能直接审批。责任边界不清。出了错没人兜底。」
   - 正确：「AI 可以先提建议，别急着让它直接审批；很多公司真正卡住的地方，是出了错以后没人说得清到底该谁负责」
   - 规则：追求自然句，不追求短句；关联紧密的内容可以放在一句里，让文章像正常讲话，不像短视频字幕或金句卡片

5. **双引号只保留引用原话的**
   - 保留：直接引语，如 AI 说：「那你把数据给我」
   - 删除：纯粹为了强调某个词加的双引号，如「在上面加」、「智能分析」

6. **完全禁用破折号，一律改冒号**
   - 错误：「原因只有一个——没有设预算上限」
   - 正确：「原因只有一个：没有设预算上限」
   - 包括所有正文、小标题、说明文字，无例外

7. **短句合并，关联紧密的不用句号断开**
   - 错误：「数据漂亮。可以直接放进 PPT。」
   - 正确：「数据漂亮到可以直接放进 PPT。」
   - 规则：上一句内容较短、与下一句逻辑紧密相连，用逗号而非句号

8. **减少转折词**
   - 「但是/但/却」尽量删，标题可保留，正文能删就删

9. **案例选国内的**
   - 优先：钉钉、飞书、豆包、扣子、智谱、百度、字节系
   - 不推荐：Cursor、Notion、Jasper 等国外产品

10. **结尾金句收束**
   - 直接陈述最终判断
   - 结尾一定要有力，不要「以上就是我的看法」这种弱收尾

## 注意事项

- 改写公众号文章时，**脚本口语不能直接贴**，要重新组织成阅读节奏
- 图片全部生成后再做排版，不要用占位符
- 排版完成后给用户看预览，等确认再收工
- 如果用户说"不够好"，先问是内容问题还是排版问题，分开处理
