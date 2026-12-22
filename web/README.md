# 月弦阁 · 深空联合中继站（官网重设计）

《鸣潮》深空联合（Spacetrek Collective）× 星炬学院（Startorch Academy）主题 Bot 官网。
文案、价格、群号、联系方式、节点接口、插件档案与开源致谢均取自 `https://www.akiyo.fun/`，视觉与交互全部重新设计（连续曜石深空 × 香槟金 `#C5AE79` × 珍珠衬线 × 命弦绯红（单一连续暗色光影场，无黑白区块跳变））。

## 运行与预览

```bash
cd web
npm run dev          # 默认 http://localhost:7100/（支持转发 --host / --port 参数）
npm run build        # 类型检查 + Vite 生产构建 + 输出路由 HTML 兼容副本 -> dist/
npm run preview      # 本地预览构建产物
```

- 开发服务器默认监听 `7100`（`strictPort: false`，CLI `--port` 可覆盖）。
- `vite.config.ts` 已配置 `/api` 代理到 `https://akiyo.fun`（dev 与 preview 均生效）：
  - `/api/bot/accounts`：实时节点账号状态（无 CORS 问题；不可达时展示诚实的离线提示与「重新同步」，不伪造在线状态）。
  - `/api/stats`（回退 `/api/visit`）：累计访问、今日访客、独立用户统计。
  - `/api/community/api/messages`：社区留言板列表读取与发布（`/api` 前缀统一走同源代理到原站，避免跨域问题）。

## 多页路由与内容结构（全站同一深空视觉）

采用自研轻量 History API 路由（`src/lib/router.tsx`，支持 `pushState` / 前进后退 / `Link` 中键新标签打开 / 跨页锚点平滑定位 / 每页独立 `document.title`）。兼容原站旧地址自动规范化：`/guide.html` → `/guide`、`/pay.html` → `/pay`、`/status.html` → `/status`、`/board.html` → `/board`，尾部多余斜杠亦会去除。从子页面直接刷新或直达均可正常加载（Vite SPA 回退；构建产物同样支持无尾斜杠路径访问）。

五大真实页面（不再是弹窗替代，也不再跳回原站旧样式子页面）：

- `/` **中继站首页**
  - Hero：千咲立绘 + 引日透镜轨道环（9 颗星对应九架系外探测器）、频率校准交互、实时节点状态卡片
  - 功能矩阵 `#features`：六大核心模块（键盘可操作的主从选项卡、专属 SVG 示意图、关联真实指令一键复制）；「检索全部功能档案 / 查看完整指令」跳转 `/guide` 并携带 `q` / `cat` 预筛选参数
  - 机体档案 `#bot-intro`：星炬学院群像横幅、身份牌式立绘框、聊天/绘图/嵌入模型清单；「查看 AI 功能指令」直达 `/guide?cat=AI功能`
  - 价格方案 `#pricing`：30天 / 365天 高亮切换、四档价格卡（定制版禁用态）、API 付费信息、体验版群聊要求 `#trial-rules`；「入群开通」直达 `/pay?tier=普通版|高级版`
  - 联合公约 `#policy` 与责任声明 `#disclaimer`：服务条例与免责声明完整原文；§05 可打开开源致谢列表
  - 联系与入群 `#contact`：曜石铭牌暗金二维码 + 点击放大扫码弹窗 + 群号复制 + 站内 `/board` 留言板入口
- `/guide` **功能指南档案库**：8 大分类 51 条插件档案分组完整展示、菜单预览图卡片与暗色高清灯箱、分类导览卡、关键词/指令全文检索（URL 参数同步 `?q=&cat=`）、指令点击复制、粘性检索栏
- `/pay` **入群开通补给处**：普通版（15元/30天、150元/365天）与高级版（20元/30天、200元/365天）选择、周期高亮、定制版暂停说明、无缝暗金二维码铭牌、一键跳转入群（`https://qm.qq.com/q/Zdm8jqr8ek`，与原站 pay 页及二维码解码一致）、动态开通模板复制、API 付费信息与体验版规则入口
- `/status` **状态监测阵列**：实时节点总览（可服务在线 / 维护冻结 / 非卖 / 已停用归档 / 总账号）、全账号频率矩阵条、访问统计、状态筛选与原站一致排序规则、QQ 头像（失败回退本地徽记）与稳定运行时长/解封日期/离线扫码登录链接；接口不可达时诚实报错重试，不展示伪造演示数据；保留外部管理终端入口
- `/board` **社区留言板**：真实读取与发布 `/api/community/api/messages`；Cookie `community_qq` 记住 QQ 身份（30 天）、格式校验、头像预览与退出；发帖成功自动刷新清空，失败展示服务端返回 message 且保留草稿；全站首次访问显示 Cookie 同意提示（`cookie_consent_accepted`）；留言与回复全部按纯文本转义渲染防 XSS，附当前列表关键词筛选与分页加载

公共组件与浮层：

- 统一顶栏（桌面/移动菜单）：`首页 / 功能指南 / 价格 / 状态监测 / 社区留言` + 实时节点胶囊（打开终端抽屉）+ `入群开通` 金色 CTA
- 统一子页面页头 `PageHeader`、底部跨频道切换 `QuickNav`（含外部 NachoNeko MC 服务器入口）与全站 Sitemap 页脚
- 节点终端抽屉 `NodeDrawer`：全站任意页面可打开的快速节点预览与 53 项开源插件致谢，内部链接同样走站内路由
- 开屏动画 `OpeningSequence`：曜石双幕布（不透明底色）+ 金环描边与九星点亮 + 同步率进度；拉开时绯红光刃固定在左右幕布各自内缘、随幕布一起滑出画面，中央仅在裂开瞬间绽放 0.6 秒即消散的脉冲光，绝不残留静态红线；退场开始即 `pointer-events: none` 不阻挡点击。支持跳过、`Esc`/`Enter`、页脚跨页「重播开场」与 `prefers-reduced-motion` 自动跳过；仅首页首访自动播放，直达子页面不打断浏览。

## 技术栈

React 19 · TypeScript · Vite 7 · Tailwind CSS 3 · Radix Dialog（焦点管理与 Esc 关闭）· Lucide 图标 · Fontsource 自托管字体（Noto Serif SC / Noto Sans SC / Cormorant Garamond / JetBrains Mono）· Cormorant Garamond 衬线斜体混排、OKLCH 三层色彩令牌、文档级连续环境光层。

## 仓库构建与产物同步（仓库内 `web/` 目录）

本目录位于仓库 `web/` 子目录。构建完成后，在仓库根目录执行 `node scripts/sync-web-dist.mjs` 可把 `web/dist/` 安全同步到仓库根目录（只更新前台 5 个路由 HTML、favicon/sitemap/robots 与专属 `assets/app/` 目录，不触碰 `admin.html`、旧 `assets/js` 等文件）。
