# 从原稿到独立页面

[首页](../../src/book/index.md)和 [chapters](../../src/book/chapters/) 内的文章使用 Markdown。文件路径确定页面，标题确定章内片段。[站点配置](../../src/book/.vitepress/config.mts)限定本次选稿并维护原生侧栏，上一页、下一页、本文目录由 VitePress 提供。侧栏只描述入口，不持有另一份正文。

`chapters/help.md` 和 `chapters/work.md` 分别生成 `/chapters/help.html` 和 `/chapters/work.html`。检查标题、正文可读性、刷新和返回。增加选稿时同时核对源路径、相对链接、已发引用、导航与测试期望，未经接收的文章不进入输出。预览只服务构建结果。

## 维护专业材料

- `chapters/assets/` 按正文实际引用保存图。`sources/` 保存对应可编辑图源。核图意、分组与关系、替代文字和源摘要。普通建站直接使用已确认的图。
- [专业依据](../../src/references/)以原行号关联原始事实、共同承担、专业方法及中文卡片。`manuscripts.json` 保存来源修订的历史摘要，不能拿它证明当前文本已通过复核。材料保留不代表旧编排已采用。
- [阅读模型](../../src/materials/versioned-reading/README.md)连同原图、模型及使用条件供核对，不打包成下载频道。
