# 个人 AI 助手与智能体团队：把想法做成产品

软件产品研发中的分工、可靠交付与持续改进

第一版。版次以正文、图和两篇宣讲所在的同一提交为准。参照版本和取舍见[来源说明](docs/reference/sources.md)。

使用 Node.js 24 和 npm 11。执行 `npm ci --ignore-scripts` 安装锁定依赖，`npm run build` 构建 VitePress 1.6.4。用 `node tests/local-preview.mjs` 提供本地静态预览，在另一终端运行 `npm run check` 核对书页、站内链接、搜索索引和两份 PDF。预览服务在启动时读取构建结果，重建后须重新启动。

## 宣讲与字体

两篇可维护讲稿在 docs/talk。修改后用 `npm run talks -- <字体文件路径>` 重建两份 PDF，再构建整站。页脚短码对应 Markdown 的 UTF-8、LF 版 SHA-256 前十二位。制品日期固定以便复现。

字体采用 [Noto Sans SC Regular](https://github.com/notofonts/noto-cjk/blob/f8d157532fbfaeda587e826d4cd5b21a49186f7c/Sans/SubsetOTF/SC/NotoSansSC-Regular.otf)，按 [SIL Open Font License 1.1](https://github.com/notofonts/noto-cjk/blob/f8d157532fbfaeda587e826d4cd5b21a49186f7c/Sans/LICENSE) 在 PDF 中嵌入字形子集。生成脚本校验字体原件的摘要。

## 专业参照

阶段参照据 [AWS Samples](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/tree/55797ac5ec31797af12d50e199377c4d7e00d060) 的活动与成果卡摘编，原仓库[许可为 MIT-0](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/LICENSE)。正文中给出本书的取舍，其他来源各按相应声明。

## 发布范围

使用 Node.js 24.22.1 和 npm 11.19.1，依赖按锁文件安装。提交的 PDF 与逐页源稿须成对更新。配置文件不会判断素材权利、正文承诺或真实设备可读性，出版前须另行核实。

[网站组件、图标和字体的许可说明](docs/public/NOTICE.txt)随站点分发。本书采用系统字体，PDF 嵌入 Noto Sans SC 字形子集。主题及检索依赖改变时重新核对实际构建所用软件包和随包通知。运行 `node scripts/check-release.mjs` 核对源文件范围、静态文件和工作流约束。
### 构建和发布分两次手动执行

1. 在 main 手动运行 `build.yml`，给出审核过的完整提交号。构建只打包 `docs/.vitepress/dist`，用逐文件清单核对 `artifact.tar`，将它保留在名为 `github-pages` 的制品中七天。构建任务只有代码读取权限。推送不会自动运行这两个工作流。
2. 从成功运行取得制品 ID 和 ZIP 的 SHA-256，下载原制品对照构建日志中的清单。对各文件按相对路径升序排列，每行采用 SHA-256 小写十六进制、两个空格、相对路径和一个 LF，路径用正斜线。复算这份清单的 SHA-256。摘要与批次匹配后，仍须核对实际内容和发布范围。
3. 确认发布时才在 main 手动运行 `pages.yml`。填写同一提交号、构建运行 ID、制品 ID、ZIP 和清单各自的 64 位摘要。工作流检查来源、文件和当前 main，再向 [Pages 部署接口](https://docs.github.com/en/rest/pages/pages#create-a-github-pages-deployment) 提交原制品 ID。没有重新构建或上传环节。制品过期、提交改变或摘要不符时停止，重新构建须重新审核。若请求后未取得结果，先核实原部署状态。
