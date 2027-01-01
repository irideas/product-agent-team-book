# 探索 Personal Agent 组织 Agent Team 开展自主产品开发

[公开阅读站](https://product-agent-team.irideas.pro/)与[冻结 1.0](https://product-agent-team.irideas.pro/1.0/)分别维持实际在服分发。源码、构建和在服版本分立；推送、局部修改不是发布。

本仓保存电子书与开发工具资产。新版书稿未正式接收时，不用旧稿冒新底板，不制造空稿。第四次书稿、宣讲及专业数据和旧检验的[历史固定源码](https://github.com/irideas/product-agent-team-book/tree/17cd05561ff4e80e77831c04c6528d6e9a351d45)保当时事实；[VitePress](src/book/.vitepress/config.mts)是阅读工程入口，[CHANGELOG](CHANGELOG.md)记录真实合入主干历史。

## 工程入口

- Node.js 24.22.1、npm 11.19.1；依赖以 [package.json](package.json)、[package-lock.json](package-lock.json) 为准。
- 公共自有合法工作区可按需安装复现：`npm ci --engine-strict --ignore-scripts --no-audit --no-fund`。`npm test` 只核准入技术与冻结原件；需真实 `v1.0` tag 和 `origin/distribution/1.0` 引用，合法缺少时先核 origin 再取得相应引用。
- [Product Development Spec Toolkit](packages/product-development-spec-toolkit/README.md)：独立规格、使用和测试入口。`npm run test:toolkit` 执行包全量和本仓接线测试，需要包 README 明确的获权合成 fixture。测试/配置不授产品或平台行为权。
- [项目规范适用配置接续](config/product-development-spec-toolkit/README.md)：固定公开声明、实际旧技术配置加载及可信宿主使用契约；检查 `node scripts/product-development-profile.mjs --inspect` 只观察公开映射和实际规则选择，未具正式独立采用/许可时保持 UNKNOWN，不启动 checker 或新业务门。
- 无获权新版书稿时，`dev/build/preview/test:site` 不可执行，`check` 非完整通过；恢复后按正式设计和独立预期验证、分时使用 `127.0.0.1:47117`，结束仅关闭本次自有进程。

## 维护入口

[AGENTS.md](AGENTS.md) 指导获权工作。受托成员从实际产品 Wiki 取得唯一现行规范、产品定义与设计、工程文档和具体工作授权；[Issues](https://github.com/irideas/product-agent-team-book/issues) 是原生工作项，[GitHub workflows](.github/workflows/) 与 [scripts](scripts/) 是工程实现。业务、工程、生产和发布的接受与权限分别取得。
