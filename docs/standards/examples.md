# 什么样的改动能解决读者的问题

这些对照用于解释[成文](authoring.md)、[专业依据](knowledge.md)和[编校](editorial.md)的选择。固定旧稿展示当时的写法。改正历史不代表当前书仍有同一错误。示例不带来项目权力。

1. **真实用途丢失造成 Agent Notes 降格。** [固定旧术语](https://github.com/irideas/product-agent-team-book/blob/65f412457baee94aed48b24dab47d04729a82414/docs/lookup/terms.md#L180)为“智能体工作笔记”。对照 [DSH原始README](https://github.com/deepseek-ai/deepseek-harness/blob/39163dd30f703a79079e2d2446545cff3c453738/.agents/notes/README.zh.md)，真实用途是长期提案、重要决定及其原因和放弃方案。正确处理不止改译名：恢复实际定义及长期治理方法、专业实例、权源和其他工程事实的边界。现行研发决策专题维护这项知识，查阅表保留准确提要。
2. **正确的专业提醒缺少上下文。** [固定旧需求章](https://github.com/irideas/product-agent-team-book/blob/65f412457baee94aed48b24dab47d04729a82414/docs/development/requirements.md#L3-L17)开头未说清外方决定与用户依赖的实际业务。正确设计以申请人的不同需要，实际有权状态及凭据，业务分析及软件要求形成过程组织专业内容。不能只补本章要点。详见下方的设计示范。
3. **同主题在相邻篇承担不同任务。** [固定旧工程采用](https://github.com/irideas/product-agent-team-book/blob/65f412457baee94aed48b24dab47d04729a82414/docs/development/engineering.md#L27-L53)与[工程建设专题](https://github.com/irideas/product-agent-team-book/blob/65f412457baee94aed48b24dab47d04729a82414/docs/topics/engineering.md#L50-L73)都谈裁剪。主线解释某产品如何保持被承诺的资格撤销时限，专题解释如何建设让其他产品也可采用的保护、必要专业条件与升级办法。该关系既需要共用概念又不只是重复。保留真实条件，不以删词或调序解决分工。
4. **组织术语过宽及同源复发。** [旧一般委托误称Mandate](https://github.com/irideas/product-agent-team-book/blob/65f412457baee94aed48b24dab47d04729a82414/docs/organization/team.md#L50-L56)使一次工作委托容易被理解为持续代理职责。正确解释按实际持续委任的对象、职责、范围区分，并保有实际行动与具体授权。Presentation 中亦要同步任职关系。成员及任职、岗位类别和权限仍以正式模型实际权威定义为准。
5. **同一案例的业务事实发生偷换。** [固定旧设计章](https://github.com/irideas/product-agent-team-book/blob/65f412457baee94aed48b24dab47d04729a82414/docs/development/design.md#L82-L86)的条件是迟到消息与不同安排身份。若写成设施实际撤销了新预约，需要另行证明这种业务事实并处置存量责任。保持同一身份及事实条件，新的变体显式指出变化。
6. **真实产品入口混装。** c4d2210 的 [旧产品规格](https://github.com/irideas/product-agent-team-book/blob/c4d22100110a6ca584d7d502a1dd720e6d2c0c53/specs/product.md) 将术语、对象模型、专业依据与资源当资料库成员。若只把 Presentation 改作 ZIP 仍无独立资源目的，问题未解决。应分别设计实际读者目的与对象。此例用于辨认写作、命名及产品意义之间的关系。
7. **出版物表现不是内容源。** c4d2210 的 [工程规格](https://github.com/irideas/product-agent-team-book/blob/c4d22100110a6ca584d7d502a1dd720e6d2c0c53/specs/engineering.md)以实际 production、docs/public 和 root resources 组织描述工程。同一 PPTX 有多条工作树路径，源和制品混装。正确处理依新的工程设计区分作者源、独立制品和暂存输出。编辑者只改应该改的正式内容源。历史正确制品不能因搬目录改变其内容、权利或版本事实。

## 用一项真实依赖改写专业设计

以下为编写示范，示例时限不代表本书规定的通用门槛。

**需求与规格。** 先交代申请人需要知道登记进度、何时可出发以及什么才是凭据。业务分析师要辨认谁控制签发、撤销、再分配。按人查到一条最新记录，无法回答另一笔申请是否仍有效。于是应研究按事项查证、凭据对应的版本与时点、撤销后的处理和查询不可用时怎样告知。需求的业务用途、系统要求的性质和规格所针对的对象是不同视角。业务、利益相关方、系统和软件规格按实际责任选用，不靠机械交叉制表来证明完整。若两小时内须生效，交代从受理还是批准起算。上游承诺更新而下游六小时才刷新时，安排改设计或重议承诺。月报按哪个时区结算、已受理但未结事项采用哪版口径，也要有明确业务依据。下游可由这些条件分别形成接口、交互、实现与独立预期。

**条件改变，结论应当变化。** 允许十五分钟内失效的凭据可以在撤销窗口内按约使用，要求立即撤权时同一缓存策略可能失效。分页对照要保持同一对象集合、排序、时点和工作量，避免缩小范围后声称性能改善。重试后登记数未增长，既可能是防重复有效，也可能一次都没登记。要看本次应有记录是否存在、对应哪笔业务和最终状态。未回复不能直接解释成拒绝。

**采用与建设。** 项目章要解释旧链接仍能绕过新版撤权措施时谁须处理、何时能开放。建设专题要说明如何让多个产品识别遗漏入口，提供哪些通用规则和样例，何时更新或撤回旧办法。领域相同，具体要完成的专业工作不同。
