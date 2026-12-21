# 十四种专业贡献，怎样接成同一次交付？

产品越复杂，越容易在交界处失去原来的目的。下表采用 AWS Samples 固定版的角色名称。点击名称可回查原卡。右侧以结业凭据服务为合成例，说明在这个产品上可以怎样使用相应的专业判断。实际岗位、兼任与任命由所在组织决定。

## 谁决定值得做，谁把意图说清 {#direction}

| Role | 上游依据与专业交件 | 下游用途与重开条件 |
| --- | --- | --- |
| [Product Sponsor](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/product-sponsor.md) | 比较求助成本、服务损失、投入与承担风险的条件，提出继续或缩小试点的理由 | 产品方据此比较路线。发现成本被转嫁给学员时须重算，整理者不因此能承诺预算。 |
| [Product Owner](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/product-owner.md) | 把降低重复求助转成有范围的结果，排列自助入口与通知改进的先后 | 团队据此定增量。实际困难集中在登录时要重排。接受增量不单独产生开放权。 |
| [Business Analyst](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/business-analyst.md) | 对齐结业、发出、本人取得三种业务事实，列明适用和例外 | 设计和测试依此判定。业务方未确认代理规则时保留未知。维护获准要求的记录不等于有权批准它。 |
| [Project Manager](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/project-manager.md) | 把依赖、工期和外部承诺汇成可比较的进展与风险意见 | 发布协调者查未解除的阻断。供方延期时提出选择，无权代对方承诺新日期。 |

## 谁使承诺成为可用、可核的实物 {#combination}

| Role | 上游依据与专业交件 | 下游用途与重开条件 |
| --- | --- | --- |
| [UI/UX Designer](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/ui-ux-designer.md) | 把处理中的等待、失败与恢复做成使用者能理解的反馈 | 实现者按实际状态显示。原型可用而读屏不能辨明错误时要重开设计。 |
| [Architect](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/architect.md) | 比较生成方式，规定如何关联身份、请求及可用文件 | 两端据此实现。若外方只返回批次合计，就得重查原来能逐笔确认的假设。 |
| [Developer](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/developer.md) | 按契约交出可复现构建与实际配置，说明模拟替代了什么 | 核验者取得同一组合。配置差异影响显示时，即使版号相同也要复验。 |
| [Security & Compliance](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/security-compliance.md) | 识别资料用途、访问和留存限制，说明保护措施及尚未覆盖的情形 | 设计和运行者落实约束。旧资料被恢复到现行分发时要止用和纠正，另查风险接受权。 |
| [QA / Tester](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/qa-tester.md) | 用确切组合核对成功、拒绝和证据不足，组织使用者验收并保留原始观察 | 产品方区分真实失败与未知。汇总意见不能替指定人签认。使用与作者相同的错误清单还须另找总体。 |

## 谁让交付在运行中继续成立 {#service}

| Role | 上游依据与专业交件 | 下游用途与重开条件 |
| --- | --- | --- |
| [Release Manager](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/release-manager.md) | 将候选、未决条件、分批范围及恢复安排接到发布窗口 | 有权者判断能否开放。组织准备评议不等于可自行加批或回退。 |
| [Site Reliability Engineer](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/site-reliability-engineer.md) | 从服务承诺推出观测、容量、值守和恢复要求 | 运行方据实接手。告警晚到时重新核最迟干预点和自动保护。 |
| [Technical Writer](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/technical-writer.md) | 将实际入口、适用版本与限制写成能被指定读者使用的说明 | 客服从用户所见链接复验。当前主本正确，旧入口仍把人带错，也要处理。 |
| [Sales & Marketing](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/sales-marketing.md) | 依据已确认的可用范围形成对外说明，保留试点限制 | 支持方核实承诺对象。把试点写成普遍开放，要纠正实际依赖者收到的信息。 |
| [Customer Support / Success](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/roles/customer-support.md) | 关联原请求、实际解决与本人反馈，辨认仍待照顾的人 | 产品方据重复问题改进。权威证据已证取得而缺反馈，满意度仍未知。登记续约事实不等于可谈判或签约。 |

## 为什么同一张原卡读起来会有两种答案 {#scope}

角色卡会同时叙述专业角色和辅助该角色的 AI。某人承担生产就绪评议中的签认责任，与相应 AI 只能汇集证据，可以同时成立。原样例对 AI 的限制不能直接推广到所有真实任职者。反过来，角色表列为主责也不能给 AI 签认权限。

看一项实际判断，需要把这四列连起来。谁按[有效任职](./team.md#organization)负责，谁能取得[同版原件](./information.md#sources)，谁具备[独立识别错误的能力](./web.md#evaluation)，谁有权让相应行动发生。若某一列缺失，保留已经成立的部分，把受影响的判断退回有权且能提供依据的一方。角色数不是岗位数，同一人兼任也无法提供两份相互独立的首判。

## 角色卡的主责、共同承担与签认 {#cards}

[AWS 的成果参照](../reference/guide.md)可按[角色反查](../reference/owners.md)。卡中 A（Accountable）标明主要答责方，R（Responsible）指向承担相应工作的人。具体要求谁共同签认，须回到该件的适用条件和完成判据。

- **业务分析**可以主要负责使要求得到确认、解决分歧和保持可追溯。谁能批准取决于具体利益相关方及其权力。跨角色确认中的全员限于需要承担这项工作的适用角色。
- **用户验收**的完整样例由 QA 和 Product Owner 共同签认，精简路径有不同安排。QA 的 AI 助手可在边界内维护回归结果，在用户验收中汇集证据。两种工作需要的输入不同。
- **生产就绪**的完整样例由 SRE 主责，Release Manager 与 Architect 共同参与。角色说明中 AI 无权签认，不能解释为该岗位的人也无须签认。获准按规程部署，更不能自动扩展为决定放行或自行执行影响客户的回退。
- **续约**的角色说明把商谈交给销售，成交记录卡又让支持方负责记录、销售共同承担。本书将已发生的成交事实与承诺新条款的权力分开。记录存在不能消除原有职责表述差异。

四者各有适用范围。若项目没有采用相同做法，原样例可提供问题，无法直接给出本地签认名单。

## 什么时候需要单列一个岗位 {#profile}

Role Family（角色族）把相关专业归在一起，便于寻找缺失的贡献。Role Profile（角色要求说明）进一步写出要保护的结果、适用环境、需要的判断能力和支持条件。比如软件开发可以分别说明前端、服务端和跨端的要求。分端工作时，要有人承担受理到真实可用之间的联合语义。由一人兼任时，三种判断仍须能查清。

是否单列配置管理岗，取决于多个使用方是否长期依赖它独立维持组合、差异及受影响范围，相关判断是否需要单独改进和评价。多了一份配置报告，仍可能只是开发职责的一种交件形式。若联合证据已被推翻，按现行分工找到有责任更正的人、正在依赖报告的人和有权停止使用的人。三者可能各不相同，原作者也可能已经离任。

**用同一份数据检查不同能力。** 十个独立请求中八个确实办完，两个失败。八个成功项合计产生十条成功回执。已经告知按原请求去重后能算出八成，说明会应用给定口径。换一份没有提示的新数据，能否主动识别重送，才检验选择口径的判断。再去掉可靠关联，知道应当保留未知并指出从何补证，才支持处理这个分支。一次观察可用于多个判断，统计实际工作时只算一次。

把陌生题的独立首判、已知错误及正常近邻的复验、真实工作中遗漏和补救的后果分开看。若换了输入形式就无法判断，团队可在已有权限内让该成员继续整理材料，由有相应能力的另一人独立判断。能否改变岗位范围、解除必需的独立复核，还须回到有效授权。参看[接任后第一次行动](./handover.md#takeover)与[角色在各阶段的交接](../reference/owners.md)。
