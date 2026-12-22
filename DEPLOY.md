# 线上部署手册（akiyo.fun 日本主站）

> 服务器：日本主站 Windows Server（`154.36.181.21`，`akiyo.fun`），OpenSSH `22`，用户 `Administrator`（密码已轮换，凭据指针参考 Gemini Antigravity 近期运维脚本/会话内加密缓存，切勿写入本仓库）。
> 以下路径与约束于 2026-12-22 实时只读核验。

## 服务器路径与运行边界

- Nginx：`C:\Users\Administrator\Desktop\Work\nginx-1.28.0\nginx.exe`，配置 `conf\nginx.conf`
- 公开 Web 根目录：`C:\Users\Administrator\Desktop\Work\nginx-1.28.0\html`
- 后端进程（**不要动代码、不要重启**）：
  - `Work\app\stats_server.py`（`127.0.0.1:5000`）
  - `Work\app\bot_server.py`（`127.0.0.1:5001`）
  - `Work\app\community_server.py`（`127.0.0.1:5002`）
- 同机非目标代理端口（**不要动**）：`18764/18765`、`19090/19091`、`7036`（frps）

## 安全部署步骤

1. **本地构建与同步**
   ```bash
   cd web && npm ci && npm run build && cd ..
   node scripts/sync-web-dist.mjs
   ```
2. **备份（放在公开目录之外）**
   - 在服务器创建 `Work\backup_YYYYMMDD_HHMMSS\`，把 `nginx.conf` 备份到其 `conf\nginx.conf`，把线上 `html\` 备份到其 `html\`（或用 robocopy / Copy-Item 全量副本）。
3. **上传新版本到服务器暂存目录**
   - 上传到 `Work\releases\YYYYMMDD_HHMMSS\dist\`（在公开目录之外）。
4. **增量合并进 `html\`（不删除任何非目标文件）**
   - 覆盖前台页面：`index.html`、`guide.html`、`pay.html`、`status.html`、`board.html`。
   - 覆盖/新增：`favicon-64.png`、`sitemap.xml`、`robots.txt`（`robots.txt` 必须继续 Disallow `/admin.html`、`/admin_board.html`、`/api/`、`/NachoMc/backup/`）。
   - 资源目录：仅替换专属目录 `html\assets\app\`（先删旧的 `assets\app` 再复制新 `assets\app`）；**不要改动 `html\assets\` 下的其他任何子目录或文件**。
   - 保持不动：`admin.html`、`admin_board.html`、`NachoMc/`、`.well-known/`、`404.html`、`favicon.ico`、`apple-touch-icon.png`（若保留旧图标缓存）及所有其他文件。
5. **Nginx 干净路由配置（最小改动，仅 4 个路由）**
   在 `server_name akiyo.fun;` 的 443 server 块内、`location ~* \.html$` 之前加入：
   ```nginx
   # Clean SPA routes for redesigned pages (exact routes only; unknown paths still real 404)
   location ~ ^/(guide|pay|status|board)/?$ {
       add_header Cache-Control             "no-cache" always;
       add_header Strict-Transport-Security "max-age=15552000" always;
       add_header X-Content-Type-Options    "nosniff" always;
       add_header X-Frame-Options           "SAMEORIGIN" always;
       add_header Referrer-Policy           "strict-origin-when-cross-origin" always;
       add_header Permissions-Policy        "camera=(), microphone=(), geolocation=()" always;
       try_files /index.html =404;
   }
   ```
   - 以 **UTF-8 无 BOM** 保存 `nginx.conf`。
   - 保留原有 `location / { try_files $uri $uri/ =404; }` 不动（未知 URL 继续返回真实 404 与 `404.html`）。
6. **测试与平滑重载（关键：必须用 SYSTEM 一次性计划任务）**
   - 本机 Nginx 由 NSSM 服务 **`akiyo-nginx`**（`C:\Komari\nssm.exe`，`LocalSystem`，Session 0）托管，master 进程以 `NT AUTHORITY\SYSTEM` 运行。
   - 直接在 SSH 会话里执行 `nginx.exe -s reload` 会报 `OpenEvent("Global\ngx_reload_<pid>") failed (5: Access is denied)`（跨会话/跨令牌打不开 Global 事件对象）。**不要用 `Restart-Service` 粗暴重启，也不要重启 Python 后端。**
   - 正确做法（已在 2026-12-12 与 2026-12-22 实测验证）：
     1. 先执行 `nginx.exe -t`（可在 Nginx 目录用 `cmd /c "nginx.exe -t 2>&1"`，退出码必须为 0）。
     2. 通过一次性 `SYSTEM` 计划任务发出 `-s reload` 信号，用完立即注销任务：
     ```powershell
     $nginxDir = 'C:\Users\Administrator\Desktop\Work\nginx-1.28.0'
     $pidFile = Join-Path $nginxDir 'logs\nginx.pid'
     $masterPidBefore = [int]([IO.File]::ReadAllText($pidFile).Trim())
     $tn = 'AkiyoNginxReload_' + [guid]::NewGuid().ToString('N').Substring(0, 12)
     try {
         $act = New-ScheduledTaskAction -Execute (Join-Path $nginxDir 'nginx.exe') -Argument '-s reload' -WorkingDirectory $nginxDir
         $princ = New-ScheduledTaskPrincipal -UserId 'SYSTEM' -LogonType ServiceAccount -RunLevel Highest
         Register-ScheduledTask -TaskName $tn -Action $act -Principal $princ -Force | Out-Null
         Start-ScheduledTask -TaskName $tn
         Start-Sleep -Seconds 3
         if ((Get-ScheduledTaskInfo -TaskName $tn).LastTaskResult -ne 0) { throw 'reload task failed' }
     } finally {
         Unregister-ScheduledTask -TaskName $tn -Confirm:$false -ErrorAction SilentlyContinue
     }
     # master PID 应保持不变，worker PID 会更新
     Get-Process -Id $masterPidBefore
     ```
   - 若 `nginx -t` 失败或重载后验收不通过：恢复备份的 `nginx.conf` 与被覆盖文件，用同一 SYSTEM 计划任务方式重载。
7. **验收清单（全部通过才算上线完成）**
   - `https://akiyo.fun/` 200 且 HTML 含 `/assets/app/index-` 打包入口。
   - `/guide`、`/pay`、`/status`、`/board` 与 `.html` 兼容地址全部 200 并正常渲染页面。
   - 打包 JS 以正确 MIME 返回 200（非 `text/html`），CSS 200，无 4xx 资源。
   - 随机未知路径（如 `/nonexistent-xyz`）返回 **404**（非软 404）。
   - `/admin.html`、`/admin_board.html`、`/NachoMc/` 200，`/admin.html` 及其静态依赖（`main.js`、`spacetrek.css`、`orbitron` 字体、`spacetrek` 图片）正常。
   - `/api/bot/accounts`、`/api/stats`、`/api/community/api/messages` 均 200 且返回真实 JSON。
   - 三个 Python 后端进程 PID 未变化；非目标监听端口仍在监听。

## 回滚步骤

若验收任一关键项失败：
1. 用 `Work\backup_<时间戳>\html\` 中备份的 `index.html`、4 个 `.html` 页面、`sitemap.xml` 覆盖回 `html\`，删除新增的 `html\assets\app`（新增目录删除不影响旧站）。
2. 恢复备份的 `conf\nginx.conf`。
3. `nginx.exe -t` 通过后按第 6 步的 SYSTEM 一次性计划任务方式执行 `-s reload` 平滑恢复。
