# 探索 Personal Agent 组织 Agent Team 开展自主产品开发

本仓持续开发 2.0 电子书。[公开阅读站](https://product-agent-team.irideas.pro/)实际在服版本与当前主干分别确认；主干、构建成功或局部修改不代表该版已正式发布。当前工作范围和工程接受依据取实际有权决定、[产品工程范围](docs/specs/product.md)与[工程文档](docs/README.md)。

从[首页作者源](src/book/index.md)进入；实际当版正文、独立页面和查阅由已接专业内容及[阅读设计](docs/design/reading.md)组织，而非复制历史书目。

## 本地核对

使用已采用开发环境的共享 Node.js 24.22.1 和 npm 11.19.1，不安装另一套项目工具。先按[执行入口](AGENTS.md)取得当次有效委任、固定实际工作树及[操作说明](docs/operations/publishing.md)中的工具和冻结输入，再从本项获准的独立工作位执行实际需要的步骤。

```sh
npm ci --engine-strict --ignore-scripts --no-audit --no-fund
npm run check
npm run preview
```

`npm run check` 先以 `npm test` 核源文件的确定工程性质、冻结输入与准入逻辑，再以 `npm run build` 生成站点，最后使用 `npm run test:site` 检查本次生成的实际输出。工程检查不能替代独立专业审读、真实读者用途、制品接受或放行决定。实际派工另按[维护者的只读检查](docs/standards/change.md#维护者的只读检查)办理。

仅在当次明确需要且实际授权时使用已有 [127.0.0.1:47117](http://127.0.0.1:47117/) 预览，按受影响的真实读者场景复验，未验证范围如实说明。开发与预览分时使用同一地址；预览结束后按 Ctrl+C 并确认本次进程及监听退出。

## 维护入口

- [作者源](src/book/)与[阅读设计](docs/design/reading.md)说明正确当版源、原生页面与图片的对应。
- [工程文档](docs/README.md)说明资料出处、工程变更和实际验证；[执行入口](AGENTS.md)面向本仓受托人员。
- 根 [CHANGELOG.md](CHANGELOG.md) 是唯一当版变更记录；历史冻结版本与独立分发使用各自真实原件，不复制到当前作者源。
