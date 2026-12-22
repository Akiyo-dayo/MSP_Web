# 月弦阁官网（MSP_Web）· 深空联合中继站

线上地址：`https://akiyo.fun/`
仓库：`Akiyo-dayo/MSP_Web`（`main` 分支）

当前前台为 **React 19 + TypeScript + Vite 7** 构建的多路由 SPA（鸣潮「深空联合 × 星炬学院」主题，连续曜石深空 × 香槟金视觉），包含五个独立页面与开屏动画。

## 目录说明（重要）

| 路径 | 作用 |
| --- | --- |
| `web/` | **前台源码工程**（`package.json`、`vite.config.ts`、`src/`、`public/`、`scripts/postbuild.mjs`） |
| 根目录 `index.html`、`guide.html`、`pay.html`、`status.html`、`board.html` | **已构建好的前台页面**（与 `web/` 同步后的可直接部署静态文件；`.html` 为兼容副本，浏览器加载后自动规范到干净 URL） |
| 根目录 `assets/app/` | 前台专属打包资源目录（JS/CSS/字体/图片全部带哈希，与旧目录隔离） |
| 根目录 `assets/js`、`assets/css`、`assets/fonts`、`assets/img` | **历史资源目录，保留勿删**：`admin.html` 等仍在引用 `assets/js/main.js`、`assets/css/spacetrek.css`、`assets/fonts/orbitron*` |
| `admin.html`、`admin_board.html`、`admin.js` | 后台管理页面（本次前台改版不修改；注意线上 `admin.html` 为自包含内联脚本版本） |
| `bot_server.py`、`community_server.py`、`stats_server.py` | 后端服务源码（生产运行在服务器 `Work\app\`，不在公开 `html/` 目录） |
| `NachoMc/`、`jmdownloader/`、`Steam Game Status  Steam Info/` | 独立子站与工具页面，保留不动 |
| `scripts/sync-web-dist.mjs` | 将 `web/dist/` 安全同步到仓库根目录（仅增量/目标文件覆盖，不删旧资源） |

## 本地开发与构建

```bash
cd web
npm ci
npm run dev        # 开发服务器默认 7100，/api 代理到 https://akiyo.fun
npm run build      # tsc -b + vite build + 输出 4 个 .html 路由副本到 web/dist/

# 构建后同步预编译产物到仓库根目录（根目录即可直接静态托管）
cd ..
node scripts/sync-web-dist.mjs
```

## 路由说明

- 干净路由：`/`（首页）、`/guide`（功能指南）、`/pay`（入群开通）、`/status`（状态监测）、`/board`（社区留言）。
- 兼容地址：`/guide.html`、`/pay.html`、`/status.html`、`/board.html` 以及尾部斜杠地址均可直接访问，页面 `<head>` 内联脚本会在模块加载前通过 `history.replaceState` 规范化为干净路由。
- 生产 Nginx 需要为 4 个干净路由提供 `/index.html`（见 `DEPLOY.md`），其他未知路径仍返回真实 404（防止软 404 与抓取循环）。

## 线上部署与回滚

详见 [`DEPLOY.md`](./DEPLOY.md)。**严禁整目录清空服务器 `html/`**：必须保留 `admin.html`、`admin_board.html`、`NachoMc/`、`.well-known/`、`404.html` 及旧 `assets/` 子目录。
