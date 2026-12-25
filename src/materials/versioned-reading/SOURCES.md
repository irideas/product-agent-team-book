# 来源、适用及许可

本包的设计说明、两个教学 TLA+模型及配置、四张 Mermaid 图源、人工反例轨迹均为本次原创合成。并非对任何生产系统、旧项目设计或上游模型改编的事实陈述。对其中理论概念使用可信的原始公开专业资料，并链接真实历史反例原件。没有复制第三方完整模型、代码、日志、原图、私有研究记录及实际个人/项目数据。

## 专业源

- [Leslie Lamport: TLA+](https://lamport.org/tla/tla.html)、[Specifying Systems](https://lamport.org/tla/book.html)、[The Specification Language TLA+](https://www.microsoft.com/en-us/research/wp-content/uploads/2016/12/The-Specification-Language-TLA.pdf)、[TLC指南](https://docs.tlapl.us/using:tlc:start)：语言、状态与动作及时间性质语义、工具范围。这里不宣称实现了正式证明或运行了TLC。
- [OMG UML 2.5.1](https://www.omg.org/spec/UML/2.5.1/PDF)（第14、15、17章：State Machines、Activities、Interactions）：说明各种行为模型的专业区别。本包采用可读的Mermaid文本示意，不主张规范一致或具有完整UML语义。
- [arc42构件视图](https://docs.arc42.org/section-5/)、[运行视图](https://docs.arc42.org/section-6/)、[C4图的分类](https://c4model.com/diagrams.html)：专业结构和动态表达。本包未采用这些模板或复制其图稿，只使用概念及自创图。
- [How Amazon Web Services uses formal methods](https://www.amazon.science/publications/how-amazon-web-services-uses-formal-methods)（Newcombe等，2015）：真实工程团队的形式化设计应用和价值边界，不因该经验就断言本案例或全部产品取得相同收益。
- PSTACK 固定提交 [b7b93c36…](https://github.com/cursor/plugins/tree/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack)：[领域建模原则](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/principle-model-the-domain/SKILL.md)、[建立形式检查](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/create-formal-verification-skill/SKILL.md)、[维护形式检查](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/maintain-formal-verification-skill/SKILL.md)、[Statechart](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/statechart/SKILL.md)。固定测试语料原件见[COUNTEREXAMPLES](COUNTEREXAMPLES.md)；其许可在上游源码内，引用和连接不代表本包再分发上游内容，也不自动为本包赋予许可。


## 本包状态和许可边界

- 版本：教学资料 v0.1，2026-12-23。后续如更改模型的允许动作、形式性质、CFG、图或适用业务规则，应在新版本记录变化及对既有教学用法、反例和推导的影响，保持旧版可独立定位。

- 状态：可取得完整独立文件、可文本阅读和人工研究；CFG已具体补写，但没有运行解析/工具、没有取得模型检查结果或实际系统成果；图源未渲染测试。以后的成功工具运行和实际采用价值需另有真实依据。

读者可以在自己的项目内部使用、复制、修改和组合随书原创资料。此项授权不包括对外再分发或再许可。第三方资料仍遵循各自的许可条款。
