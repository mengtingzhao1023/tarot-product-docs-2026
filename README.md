# 2026 塔罗师工作台文档展示版

入口：`index.html`。本目录是可独立发布的静态网页；导航、样式、脚本和文档页都在本目录内。计划先把本目录作为单独仓库发布到 GitHub Pages，取得公开地址后，再把该地址加入作品集网站。旧版 V1 展示页保留在原位置。

正文来源为 `tarot-app/.worktrees/tarot-site-redesign/docs/product/` 的 Markdown 工作稿；网页是生成结果。修改 Markdown 后，在 `D:\桌面\000同步\塔罗` 执行：

```powershell
node .\作品集网站\scripts\build-tarot-2026.mjs
```

如源文档移到其他目录，可把该目录作为脚本第一个参数。页面样式在 `styles.css`，目录高亮在 `site.js`。流程图使用 Mermaid CDN 渲染；离线时保留可读的原始图表文本。网页只展示项目文档，尚未部署或代替专业验收。

## GitHub Pages 发布范围

把**本目录作为仓库根目录**上传：`index.html`、其余九个文档页面、`styles.css`、`site.js`、`.nojekyll` 和本说明。GitHub Pages 发布源设为默认分支根目录。生成脚本保留在本地 `作品集网站/scripts/build-tarot-2026.mjs`；修改上游 Markdown 后先重新生成页面，再推送更新后的静态文件。源 Markdown 和应用源码在项目仓库中维护。

当前尚无 GitHub 仓库地址，作品集网站中尚未填写正式链接。
