# 信源、吸收与取舍

读一条工程结论，可以沿两个方向追问。它依据的是哪一份标准、哪一种实践、哪一次观察？它又凭什么适用于眼下的产品？前一问有原始条文可查，后一问还需要本地有效的采用、权责和实际结果。

下列按问题归并来源。同一发布物中多处取材，仍按一份版本识别。具体原节、固定修订和各自支持的判断，跟在所链接的正文里。动态说明页会更新，重用结论须核所依赖的段落。仅有摘要或简介时，只取公开可见的定义。

## 人、岗位和决定来自不同依据 {#organization}

| 原始依据 | 吸收及落点 | 限定与重判 |
| --- | --- | --- |
| W3C ORG，2014 Recommendation；PROV-DM，2013 Recommendation | [团队的构成](../read/team.md)与[换任](../read/handover.md)借用角色、岗位、成员关系和来源关系 | 图里存在一条任职关系，无法回答个人特许能否移交。岗位授权变更或过期时，重核当前行动。 |
| SFIA 9 自主性属性、Parasuraman 等 2000 年论文的公开摘要 | [按工作分配判断与执行](../read/autonomy.md)分开信息收集、分析、选择和行动 | 人的专业责任描述与一项工作的监督安排尺度不同。本书未转录技能分级，也不把摘要扩为行业等级。 |
| NIST AI RMF 1.0，Manage | [异常接手与复开](../read/evidence.md#deadline)取监测、停用与恢复问题 | 需要多早拦住、谁有权恢复，由具体工作后果和授权决定。 |
| W3C SCXML §3.5、§3.13 | [状态转换](../read/models.md#state)借用事件、源状态和守卫条件 | 技术状态机不能证明外方已经作出决定，更不能赋予处理个人资料的权利。 |

本书把长期代表、专业统筹、工作承接和保留决定放在一起讨论，是为了解释人离开后哪些责任仍然存在。这套组织设计可以被反例修正。孤立、可逆、能直接核实的工作若由本人直接委托就办得好，多设一个岗位的交接成本也应算进去。

**从规模到投入。** [实际可达范围](../read/value.md#reach)借用 AWS 机会估算卡，把人数和事项分开。[转换值](../read/value.md#switching)参照英国财政部《Green Book》2026 年版的敏感性分析。用同类工时和接入上限演示结论反转是本书假设，不能据此跳过项目中的真实代价调查。

## 方法、规格与真实采用 {#engineering}

- **AWS Samples**　以 [55797ac5 固定版](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/tree/55797ac5ec31797af12d50e199377c4d7e00d060)为一个样本。[成果卡](./guide.md)按原分类保留 233 项 Artifact 和 53 项 Outcome，[专业分工](./owners.md)从另一方向追责任。数量来自卡片，不表示做完这些工作便能发布。采用篇里的参与覆盖、自主程度与本地授权另判。
- **OMG Essence 1.2 与 SPEM 2.0**　[专业做法](../read/methods.md)分别取方法对目的的贡献、结合条件和整体充分性，以及可复用内容在活动中的具体使用。能在配置里看见一种做法，不能证明产品已采用它。[实践库](./practices.md)是本书对问题的组织方案。
- **《研发规范与实践》0.1**　[正式发布与接续条款](../read/system.md#existing-baseline)可追到 aebf2e94。PSTACK 的 d4575673 与 b7b93c36 分别比较。若原做法无法直接使用，先查是否允许等效替代，再核替代能否识别同一错误。有关 0.2 的建议供讨论，未把建议列作项目规定。
- **OpenSpec 28818247、Superpowers 522986da、DeepSeek Harness 9e7a0955**　[变更与核验](../read/methods.md)和[工作记录](../read/information.md)分别比较拟议差分、完成前查证和决定记忆。合并、执行过检查、记录已更新，三者都可能发生在业务决定生效之前。
- **Scrum Guide 2020**　Ken Schwaber 与 Jeff Sutherland 对 Product Goal 和 Increment 的定义供[产品边界](../read/product.md)比较。PMI 的项目简介和 GOV.UK 对数字服务采用及单位成本的说明用于[价值与投入](../read/value.md)。一个时间盒能交几次成果，不能单独决定一轮委托的边界。

## Web 能力与用户得到的结果 {#web-sources}

[六个专业问题](../read/web.md#disciplines)各有指南、行为预期和分发材料。作者库 2dec8168、473cb703 与分发库 f86bda73 分开定位。六个选样的比较不能外推至整个库。[对话框](../read/evidence.md#dialog)的预期随修订改变，旧试题要先判适用性。

| 资料 | 保留的判断与使用边界 |
| --- | --- |
| WebDX Baseline、WCAG 2.2 及 Understanding、WAI-ARIA APG | [浏览器支持](../read/web.md#baseline)有助于安排实现。键盘路径、错误修复、完整页面与整个过程仍要核。示例可以借鉴，具体技术若未另行约定，可用满足同一要求的其他方案。 |
| Modern Web Guidance 的评测说明、PostgreSQL 17 文档 | [配对评价](../read/web.md#evaluation)估计指导对同一任务的影响。[排序与分页](../read/web.md#web-sorting)还得核数据变化与稳定顺序，不能只验箭头和读屏提示。 |
| NIST Privacy Framework 1.0、SP 800-162 与 WCAG 2.2 | [重复输入与认证](../read/privacy.md)同时问可否使用前一步资料、这一次还要不要重复输入。过度留存和强迫重填都可能有害。不得借可访问性目的扩大处理范围。 |

**隐私责任的适用范围。** [控制者、处理者及评估](../read/privacy.md#processing-roles)以欧盟条例 2016/679 作为有条件的例子。第 2、3、9、28 条只据官方相关摘段说明需要核什么。适用地区、实施规则、主管机关清单和具体处理仍须另查。无法确定适用法时，保留工程风险判断，避免将其写成对特定机构的法律结论。

## 从制品到持续服务 {#operations}

[SLSA 1.2、ISTQB CTFL 4.0.1](../read/release.md#test-oracle)分别帮助辨明制品从何而来、测试依据和结果判据各管什么。来源明确的制品，仍可能在具体配置中读错人员记录。[RFC 9745 和 RFC 8594](../read/release.md#deprecation)描述弃用与预告停止服务的信号，使用中的旧接口能否关闭，还要查有效约定和迁移结果。

[AWS DMS 的数据验证说明](../read/release.md#cutover)用于比较记录，不可替代存量权利核验。Google SRE、OpenTelemetry Logs Data Model 支撑[服务指标与实际发生时间](../read/release.md#service-evidence)的区别。NIST CSF 2.0、SP 800-34 Rev.1 用于分析[恢复](../read/release.md#recovery)的前提。恢复副本的时点、恢复服务的时限、用户能否重新办完事情，要分别取证。

## 引用和再使用的边界 {#rights}

AWS 样本的[根许可为 MIT-0](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/LICENSE)，单独署名的第三方材料另查。Google Chrome 的[两库声明](../read/web.md#web-revisions)把指南 CC BY 4.0 和软件 Apache-2.0 分开。这里独立解释观察方法和适用条件，未引入上游指南译本、代码或第三方插图。Scrum Guide 的原作按 CC BY-SA 4.0 提供。SFIA 和其他专业资料只作概念对照和必要定位，不以链接代替转载许可。

图解与两讲的合成情境为本书设计，数值用于比较条件。两份投影依各自的逐页文字生成，嵌入 [Noto Sans SC 字形子集](https://github.com/notofonts/noto-cjk/blob/f8d157532fbfaeda587e826d4cd5b21a49186f7c/Sans/LICENSE)。演练能检验推理，真实的减负、稳定性和无障碍使用仍须在适用人群中观察。

[随书组件与授权说明](/NOTICE.txt)列出浏览器端使用的代码、图标及 PDF 字体的版权和许可。站点使用系统字体。链接到的外部文献、规范及示例保留各自的权利条件。
