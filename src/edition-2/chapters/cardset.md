# 按工作成果查阶段与实践

一份文件叫作“确认结果”。打开它，列着全部待办事项，也有责任人签字。现在可以动用新增预算吗？

先看签的是哪一件事。若签的是“同意把申请提交给有权者”，下一位可以接着办申请。若签的是“批准按修订后的范围支出”，还要辨明批准人有何权限、哪些额度和日期适用。找错了所要查的结果，原文件越齐全，误判可能越有把握。

## 从工作问题找到同一份依据

**先问需要取得什么。** 可以取读、使用或继续加工的工作对象是工作产物（Artifact），包括尚未完成的稿、受限的证据、实际可操作的环境。访问某个对象需要另具条件。工作中实际成立、可以查明的决定或状态是过程结果（Outcome）。决定暂缓、申请被拒绝、指定环境已经可供某人工作，都可能是所需的过程结果。记录决定的文书与决定本身可以分别出错。

**接着查这份依据能支持多大的判断。** 以下的 L 号对应 AWS 产品开发样例固定流程中的原行，P 号指出本书哪项实践要用到这份依据。样例中的分工帮助读者找到可提供专业意见的人。自己的产品要继续查明谁真正承担了工作，谁有权决定，依据适用于什么范围和时间。

| 接手时的问题 | 从哪里开始 | 不能跳过的区别 |
|---|---|---|
| 已有需求，能写出能用的判断条件吗 | 定义阶段 L175、L176、L184 | 测什么、可用哪些数据、达到什么服务条件，由不同专业提供依据 |
| 相关方都表示支持，能开始设计吗 | 定义阶段 L174、L199、L200 | 要求已采用、专业人员确认能承接、获准开始下一项投入分别查明 |
| 改变范围需要追加预算吗 | 设计阶段 L245，经 P02 比较方案和代价，经 P26 找决定权 | 维持原约与提出变更是两条分支。提出申请以后仍要取得相应决定 |
| 首版准备交人试用，缺的是什么 | 建设阶段 L402 和 L398 | 取到能完成任务的产品组合，另查谁对哪一版的什么范围作了接受决定 |
| 材料齐、已经部署，是否对外开放了 | 开放阶段 L546、L547、L551 | 评议输入、开放决定、部署版本、指定用户的实际取用各有证据 |
| 能把项目资料交给接替者吗 | 改进阶段 L693，回查运行阶段的在服义务 | 归档、结束项目与持续负责已有服务各有对象和期限 |

### 从一项要求到开工决定

在定义阶段，业务分析师和质量与测试专业共同处理 L175。给一条接受条件标明关联需求、起始状态、适用人群、所需数据、触发动作和可观察结果。边界、拒绝与异常也应有预期。有时间要求，写明从哪里算到哪里以及允许的偏差。尚待决定的业务规则可以用来起草条件、比较影响。实际执行以哪一版要求为准，要查 L174 的范围和效力。

测试人员还要看 L176。业务分析师主责，架构师共同承担，要查取得到什么数据，谁负责、分级和保存条件是什么。到 L184，架构师主责，业务分析师共同承担。此时要把使用条件和质量要求表达成可以设计和评价的约束。同两种角色在这两行中的分工相反。即使明确了服务时限和允许使用的数据类别，实际样本仍可能尚未获准。

L199 由实际执行的各专业确认承接范围。保留各方意见、日期、附带条件和分歧处置。样例的加速安排允许产品负责人和技术负责人共同确认，适用时仍须能解释被确认的范围。L200 由产品赞助人主责、架构师共同承担，查继续、终止还是暂缓以及启动条件和理由。若尚缺许可，先区分哪些比较可以用已获准的材料完成，哪些依赖必须等。

### 从一组功能到可用产品

L402 的原流程同时提到开发人员和产品负责人。原卡将开发人员列为主责，产品负责人是接收首轮产品、安排后续的相关方。两份角色责任表对这一项均未单列 A 或 R。读到这处差异，按原卡保留开发主责，按实际用途保留产品负责人的参与。不能从名字并列推断共同制作责任。

查 P14 时，问题在于能否取到这一版最小可行产品，在开发者本机之外由真实使用者独立走完核心路径，取得能用于学习的信号。查 P18 和 P26 时，L398 说明哪些变化经谁核对、接受或退回，还有哪些条件和后续责任。用户从中得到了什么改善，另由实际使用和经营依据说明。

### 从可以提交评议到用户得到服务

L546 在原样例的过程结果目录里。若查的是一个材料包，拿到的是工作产物。若查的是开放所需材料是否已足以交给决策者，要核对候选、未结事项、风险与缓解、恢复条件及支持安排。L547 才回答有权者作了什么决定。即使按加速安排省去独立材料包，也得能查到实际决定。

L551 的原名涉及生产中的产品。可取得的版本、部署记录与运行中的状态分别查看。哪个配置已经在什么环境生效，指定人群是否已经有权访问、实际能否完成工作，都要按事实确认。到 L693，结项签认、预算和进度核对、未结工作的接手者、归档位置和保留期限也要分开问。项目终止后，用户可能仍在等待答复。

## 从三十项实践反查依据

一项实践可以取用多项成果，同一项成果也可能回答不同问题。下面按每种用途各计一次。读到一个原行，转到相应阶段，再按该行右侧的实践号回到原来的问题或转向另一种用途。

| 实践 | 此处取用的目的 | 对应原行 |
|---|---|---|
| P01 持续发现与问题验证 | 调查机会是否真实，什么事实会改变判断 | L119、L123、L126、L129、L396、L634、L635、L697、L698、L699、L700、L706、L707 |
| P02 范围与演进取舍 | 选择这一轮保留、推迟和维持的范围 | L120、L137、L168、L170、L172、L195、L243、L245、L320、L325、L326、L394、L687、L703 |
| P03 投入与商业可行性评估 | 比较新增投入、可行性和不能忽略的代价 | L122、L124、L125、L127、L128、L130、L131、L132、L138、L167、L169、L271、L395、L426、L606、L607、L625、L684、L685、L710、L711 |
| P04 效果假设与度量 | 明确要观察的实际改变及比较条件 | L121、L171、L243、L328、L345、L346、L408、L414、L494、L495、L549、L562、L563、L631、L633、L686、L694、L695、L696、L697、L709 |
| P05 领域与业务规则建模 | 区分业务对象、关系与规则何时成立 | L179、L180、L182、L193、L270 |

| 实践 | 此处取用的目的 | 对应原行 |
|---|---|---|
| P06 需求澄清与基线维护 | 确定哪一版要求和可观察条件已经有效 | L173、L174、L175、L177、L181、L184、L192、L194、L196、L199、L267、L268、L270、L326、L412、L413、L415、L423 |
| P07 交互设计与可用性研究 | 查使用者做了什么，收到的反馈能否支持下一步 | L129、L258、L259、L260、L261、L262、L263、L265、L266、L477 |
| P08 可访问性设计与评价 | 判断不同条件下能否获得并完成同一服务 | L260、L264、L272、L486 |
| P09 架构取舍与演进 | 比较结构、质量、依赖和演进代价 | L124、L178、L183、L184、L185、L242、L244、L249、L250、L251、L276、L327、L416、L417、L418、L419、L420、L421、L496、L497、L636、L637、L638、L688、L689、L702 |
| P10 接口、数据与版本兼容性核验 | 判断不同消费者、不同版本能否正确协作 | L185、L252、L253、L254、L272、L339、L404、L411、L480、L487、L542 |

| 实践 | 此处取用的目的 | 对应原行 |
|---|---|---|
| P11 安全设计与持续防护 | 从受保护的业务效果确定控制和失效补救 | L187、L188、L255、L256、L340、L341、L400、L401、L478、L616、L617、L618、L620、L690 |
| P12 隐私与合规评价 | 分辨处理目的、依据、影响和例外 | L133、L134、L176、L186、L189、L190、L257、L342、L483、L548、L615、L619、L691 |
| P13 外部依赖与供方评价 | 核供方适用范围、履行证据、替代与退出 | L185、L242、L247、L269、L273、L275、L427 |
| P14 增量实现与集成 | 把可独立使用的变化集成到已有产品 | L331、L402、L403、L404、L406、L408、L411、L417、L704 |
| P15 同行评审与实现质量控制 | 分别评价规格符合和实现质量 | L351、L405、L406、L407、L420、L428 |

| 实践 | 此处取用的目的 | 对应原行 |
|---|---|---|
| P16 软件配置与变更控制 | 核版本、配置、生效、追溯与恢复条件 | L177、L268、L329、L330、L331、L351、L394、L406、L411、L413、L423、L428、L487、L488、L489、L551、L616、L704 |
| P17 基于风险的验证与回归防护 | 对受影响范围取得独立预期和回归证据 | L175、L184、L188、L192、L272、L339、L340、L410、L411、L477、L479、L485、L486、L487、L493、L498、L500、L552、L701、L705 |
| P18 用户评价与成果接收 | 辨明使用者能否完成任务与授权者的接受范围 | L175、L199、L265、L398、L484、L491、L492、L493 |
| P19 发布准备与受控开放 | 确定候选、开放对象、条件和撤回安排 | L329、L344、L472、L473、L474、L475、L480、L481、L482、L488、L489、L499、L538、L539、L542、L543、L544、L546、L547、L551、L552、L553、L639、L703、L704 |
| P20 运行观测与可靠性保障 | 观察服务义务和实际运行偏差 | L184、L328、L332、L408、L479、L481、L485、L495、L543、L549、L552、L553、L562、L563、L604、L608、L612、L613、L637、L639 |

| 实践 | 此处取用的目的 | 对应原行 |
|---|---|---|
| P21 异常响应与复发预防 | 限制损害、接手补救、判断改进是否有效 | L343、L539、L553、L605、L609、L610、L611、L612、L614、L618、L629、L701、L705 |
| P22 用户支持与知识维护 | 让用户从求助走到取得可用答复 | L193、L559、L565、L626、L627、L628、L629、L630、L634、L635、L706 |
| P23 产品说明与技术写作 | 让具体版本的使用者知道如何行动与求助 | L409、L490、L550、L554、L555、L561、L630 |
| P24 发布沟通与采用支持 | 判断沟通到达和实际采用之间还缺什么 | L194、L198、L476、L536、L537、L540、L545、L556、L557、L559、L560、L561、L564、L565、L621、L622、L696、L707 |
| P25 定价、销售与客户关系维护 | 检验定价和客户关系的实际经营后果 | L131、L169、L558、L566、L606、L623、L624、L625 |

| 实践 | 此处取用的目的 | 对应原行 |
|---|---|---|
| P26 委托边界与决策治理 | 辨明哪个决定在什么条件下生效 | L135、L136、L138、L139、L167、L168、L174、L199、L200、L244、L245、L246、L248、L251、L276、L318、L320、L321、L323、L346、L394、L395、L398、L475、L483、L484、L539、L547、L548、L632、L684、L711 |
| P27 岗位能力与接续 | 为具体责任找到能接任的人及工作条件 | L319、L333、L639、L693 |
| P28 交付依赖与偏差干预 | 识别依赖、共享约束、接手和中断恢复 | L135、L191、L197、L248、L274、L318、L321、L322、L323、L334、L335、L336、L337、L338、L349、L350、L393、L424、L474、L498、L499、L538、L544、L614、L640 |
| P29 重要信息转达与更正 | 确认关键事项由谁知悉、接下和纠正 | L196、L199、L324、L347、L348、L392、L397、L422、L425、L472、L499、L536、L537、L545、L547、L560、L605 |
| P30 实践改进与责任收尾 | 将未结义务交清，把经验带回适当的维护人 | L399、L541、L611、L639、L692、L693、L708 |

## 按阶段定位原行

左列给出原行和原卡名称。原版在样例中分为工作产物和过程结果，表中保留这个出处分类。用它作决定时，仍要回到具体对象和已经成立的事实。角色列依原角色责任表和原卡给出贡献，L199 与 L402 按前文分别处理。每行最后一列指向取用这份依据的实践。

### 发现　Discover

| 原行与成果 | 原分类 | 样例贡献 | 实践 |
|---|---|---|---|
| [L119 机会说明](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/opportunity-brief.md) · opportunity brief | 工作产物 | 主责　产品负责人 | P01 |
| [L120 产品愿景](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/vision-statement.md) · vision statement | 工作产物 | 主责　产品负责人 | P02 |
| [L121 预期结果假设](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/outcome-hypothesis.md) · outcome hypothesis | 工作产物 | 主责　产品负责人 | P04 |
| [L122 商业论证](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/business-case.md) · business case | 工作产物 | 主责　产品负责人　·　共同承担　产品赞助人 | P03 |
| [L123 利益相关者分布](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/stakeholder-map.md) · stakeholder map | 工作产物 | 主责　产品负责人　·　共同承担　产品赞助人 | P01 |
| [L124 可行性初评](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/feasibility-memo.md) · feasibility memo | 工作产物 | 主责　产品负责人　·　共同承担　产品赞助人、架构师 | P03、P09 |
| [L125 市场分析报告](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/market-analysis-report.md) · market analysis report | 工作产物 | 主责　业务分析师 | P03 |
| [L126 有证据的问题陈述](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/validated-problem-statement.md) · validated problem statement | 工作产物 | 主责　业务分析师　·　共同承担　界面与用户体验设计师 | P01 |
| [L127 机会规模估算](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/opportunity-sizing.md) · opportunity sizing | 工作产物 | 主责　业务分析师 | P03 |
| [L128 投资回报模型](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/roi-model.md) · ROI model | 工作产物 | 主责　业务分析师 | P03 |
| [L129 用户画像](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/user-personas.md) · user personas | 工作产物 | 主责　界面与用户体验设计师　·　共同承担　业务分析师 | P01、P07 |
| [L130 竞争格局报告](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/competitive-landscape-report.md) · competitive landscape report | 工作产物 | 主责　销售与市场专业 | P03 |

| 原行与成果 | 原分类 | 样例贡献 | 实践 |
|---|---|---|---|
| [L131 定价基准报告](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/pricing-benchmark-report.md) · pricing benchmark report | 工作产物 | 主责　销售与市场专业 | P03、P25 |
| [L132 投资回报的技术成本依据](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/roi-technical-inputs.md) · ROI technical inputs | 工作产物 | 主责　架构师 | P03 |
| [L133 初步监管风险提示](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/regulatory-risk-flag.md) · regulatory risk flag | 工作产物 | 主责　安全与合规专业 | P12 |
| [L134 数据敏感性初判](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/data-sensitivity-flag.md) · data-sensitivity flag | 工作产物 | 主责　安全与合规专业 | P12 |
| [L135 初始项目说明](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/initial-project-brief.md) · initial project brief | 工作产物 | 主责　项目经理 | P26、P28 |
| [L136 领导层对问题与目标的共识](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/outcomes/aligned-leadership-team.md) · aligned leadership team | 过程结果 | 主责　项目经理 | P26 |
| [L137 战略契合说明](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/strategic-alignment-statement.md) · strategic alignment statement | 工作产物 | 主责　产品赞助人　·　共同承担　架构师 | P02 |
| [L138 获批预算与投入承诺](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/outcomes/approved-budget-investment-commitment.md) · approved budget & investment commitment | 过程结果 | 主责　产品赞助人 | P03、P26 |
| [L139 发现阶段的去留决定](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/outcomes/discover-exit-decision.md) · Discover exit decision | 过程结果 | 主责　产品赞助人 | P26 |

### 定义　Define

| 原行与成果 | 原分类 | 样例贡献 | 实践 |
|---|---|---|---|
| [L167 获批的投入理由](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/outcomes/approved-business-case.md) · approved business case | 过程结果 | 主责　产品赞助人 | P03、P26 |
| [L168 签署生效的产品章程](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/signed-product-charter.md) · signed product charter | 工作产物 | 主责　产品赞助人　·　共同承担　产品负责人 | P02、P26 |
| [L169 商业模式决定](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/outcomes/commercial-model-decision.md) · commercial model decision | 过程结果 | 主责　产品赞助人　·　共同承担　产品负责人、架构师 | P03、P25 |
| [L170 产品路线图](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/product-roadmap.md) · product roadmap | 工作产物 | 主责　产品负责人 | P02 |
| [L171 关键绩效指标定义](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/kpi-definitions.md) · KPI definitions | 工作产物 | 主责　产品负责人　·　共同承担　产品赞助人 | P04 |
| [L172 最小可行产品范围](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/mvp-scope-statement.md) · MVP scope statement | 工作产物 | 主责　产品负责人　·　共同承担　产品赞助人 | P02 |
| [L173 需求文档](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/requirements-document.md) · requirements document | 工作产物 | 主责　业务分析师 | P06 |
| [L174 获准采用的需求](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/outcomes/approved-requirements.md) · approved requirements | 过程结果 | 主责　业务分析师 | P06、P26 |
| [L175 可测试的接受条件](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/testable-acceptance-criteria.md) · testable acceptance criteria | 工作产物 | 主责　业务分析师　·　共同承担　质量与测试专业 | P06、P17、P18 |
| [L176 数据清单与分级](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/data-inventory-classification.md) · data inventory & classification | 工作产物 | 主责　业务分析师　·　共同承担　架构师 | P12 |
| [L177 需求追溯矩阵](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/traceability-matrix.md) · traceability matrix | 工作产物 | 主责　业务分析师 | P06、P16 |
| [L178 解决方案建议](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/solution-recommendation.md) · solution recommendation | 工作产物 | 主责　业务分析师　·　共同承担　架构师 | P09 |

| 原行与成果 | 原分类 | 样例贡献 | 实践 |
|---|---|---|---|
| [L179 业务流程模型](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/process-models.md) · process models | 工作产物 | 主责　业务分析师 | P05 |
| [L180 系统与流程映射](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/system-to-process-map.md) · system-to-process map | 工作产物 | 主责　架构师 | P05 |
| [L181 变更影响分析](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/change-impact-assessment.md) · change impact assessment | 工作产物 | 主责　业务分析师　·　共同承担　架构师 | P06 |
| [L182 能力差距分析](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/capability-gap-report.md) · capability gap report | 工作产物 | 主责　业务分析师　·　共同承担　架构师 | P05 |
| [L183 技术可行性结论](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/technical-feasibility-findings.md) · technical feasibility findings | 工作产物 | 主责　架构师 | P09 |
| [L184 非功能需求文档](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/nfr-document.md) · NFR document | 工作产物 | 主责　架构师　·　共同承担　业务分析师 | P06、P09、P17、P20 |
| [L185 依赖清单](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/dependency-list.md) · dependency list | 工作产物 | 主责　架构师　·　共同承担　项目经理 | P09、P10、P13 |
| [L186 适用法规清单](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/applicable-regulations-list.md) · applicable-regulations list | 工作产物 | 主责　安全与合规专业　·　共同承担　业务分析师 | P12 |
| [L187 安全控制要求](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/security-control-requirements.md) · security control requirements | 工作产物 | 主责　安全与合规专业 | P11 |
| [L188 控制与测试覆盖关系](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/control-to-test-coverage-map.md) · control-to-test coverage map | 工作产物 | 主责　安全与合规专业　·　共同承担　质量与测试专业 | P11、P17 |
| [L189 隐私影响评估](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/privacy-impact-assessment.md) · privacy impact assessment | 工作产物 | 主责　安全与合规专业 | P12 |
| [L190 确认数据分类](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/outcomes/confirmed-data-classification.md) · confirmed data classification | 过程结果 | 主责　安全与合规专业 | P12 |

| 原行与成果 | 原分类 | 样例贡献 | 实践 |
|---|---|---|---|
| [L191 工作量估算](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/effort-estimates.md) · effort estimates | 工作产物 | 主责　开发人员　·　共同承担　项目经理 | P28 |
| [L192 测试与需求覆盖关系](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/test-to-requirement-coverage-map.md) · test-to-requirement coverage map | 工作产物 | 主责　质量与测试专业 | P06、P17 |
| [L193 支持流程模型](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/support-process-model.md) · support process model | 工作产物 | 主责　客户支持与客户成功专业 | P05、P22 |
| [L194 受影响群体清单](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/affected-audiences-list.md) · affected-audiences list | 工作产物 | 主责　项目经理 | P06、P24 |
| [L195 章程草案](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/charter-draft.md) · charter draft | 工作产物 | 主责　项目经理 | P02 |
| [L196 相关方研讨结果](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/stakeholder-workshop-outcomes.md) · stakeholder workshop outcomes | 工作产物 | 主责　项目经理 | P06、P29 |
| [L197 项目日程草案](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/draft-project-schedule.md) · draft project schedule | 工作产物 | 主责　项目经理 | P28 |
| [L198 市场进入计划草案](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/draft-gtm-plan.md) · draft GTM plan | 工作产物 | 主责　销售与市场专业 | P24 |
| [L199 跨专业需求确认](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/outcomes/cross-role-requirements-sign-off.md) · cross-role requirements sign-off | 过程结果 | 共同确认　实际执行的各专业 | P06、P18、P26、P29 |
| [L200 定义阶段出口决定](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/outcomes/define-exit-decision.md) · Define exit decision | 过程结果 | 主责　产品赞助人　·　共同承担　架构师 | P26 |

### 设计　Design

| 原行与成果 | 原分类 | 样例贡献 | 实践 |
|---|---|---|---|
| [L242 自研、采购、合作或复用决定](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/build-vs-buy-decision.md) · build-vs-buy decision | 过程结果 | 主责　产品赞助人　·　共同承担　架构师 | P09、P13 |
| [L243 设计与商业价值的一致性复核](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/validated-business-value-alignment.md) · validated business-value alignment | 工作产物 | 主责　产品赞助人　·　共同承担　产品负责人、业务分析师 | P02、P04 |
| [L244 管理层对架构的批准](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/architecture-executive-approval.md) · architecture executive approval | 过程结果 | 主责　产品赞助人　·　共同承担　架构师 | P09、P26 |
| [L245 范围与预算确认或变更请求](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/confirmed-scope-budget-or-change-request.md) · confirmed scope/budget or change request | 过程结果 | 主责　产品赞助人　·　共同承担　产品负责人、项目经理 | P02、P26 |
| [L246 风险处置决定获核准](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/ratified-risk-decisions.md) · ratified risk decisions | 过程结果 | 主责　产品赞助人　·　共同承担　安全与合规专业 | P26 |
| [L247 供应商合作协议](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/vendor-partnership-agreement.md) · vendor partnership agreement | 过程结果 | 主责　产品赞助人 | P13 |
| [L248 指导委员会阶段决定](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/steering-checkpoint.md) · steering checkpoint | 过程结果 | 主责　产品赞助人 | P26、P28 |
| [L249 技术选项评估](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/technical-options-assessment.md) · technical options assessment | 工作产物 | 主责　架构师 | P09 |
| [L250 架构文档](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/architecture-document.md) · architecture document | 工作产物 | 主责　架构师 | P09 |
| [L251 架构决策日志](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/decision-log.md) · decision log | 过程结果 | 主责　架构师 | P09、P26 |
| [L252 系统集成关系图](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/integration-map.md) · integration map | 工作产物 | 主责　架构师 | P10 |
| [L253 数据模型](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/data-model.md) · data model | 工作产物 | 主责　架构师 | P10 |

| 原行与成果 | 原分类 | 样例贡献 | 实践 |
|---|---|---|---|
| [L254 接口规格](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/api-specification.md) · API specification | 工作产物 | 主责　架构师　·　共同承担　开发人员 | P10 |
| [L255 威胁模型](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/threat-model.md) · threat model | 工作产物 | 主责　安全与合规专业　·　共同承担　架构师 | P11 |
| [L256 获准采用的安全模式](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/approved-security-patterns.md) · approved security patterns | 过程结果 | 主责　安全与合规专业　·　共同承担　架构师 | P11 |
| [L257 设计安全与合规批准](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/security-compliance-approval.md) · security/compliance approval | 过程结果 | 主责　安全与合规专业　·　共同承担　架构师、站点可靠性工程师 | P12 |
| [L258 用户旅程图与服务蓝图](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/journey-map-service-blueprint.md) · journey map / service blueprint | 工作产物 | 主责　界面与用户体验设计师 | P07 |
| [L259 信息架构规格](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/ia-spec.md) · IA spec | 工作产物 | 主责　界面与用户体验设计师 | P07 |
| [L260 交互与界面设计规格](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/design-specification.md) · design specification | 工作产物 | 主责　界面与用户体验设计师 | P07、P08 |
| [L261 视觉设计稿](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/visual-design-mockups.md) · visual design mockups | 工作产物 | 主责　界面与用户体验设计师 | P07 |
| [L262 交互原型](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/interactive-prototype.md) · interactive prototype | 工作产物 | 主责　界面与用户体验设计师 | P07 |
| [L263 可用性研究发现](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/usability-findings.md) · usability findings | 工作产物 | 主责　界面与用户体验设计师 | P07 |
| [L264 无障碍设计报告](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/accessibility-design-report.md) · accessibility design report | 工作产物 | 主责　界面与用户体验设计师 | P08 |
| [L265 获准的体验设计成果](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/approved-design-package.md) · approved design package | 过程结果 | 主责　界面与用户体验设计师　·　共同承担　产品负责人 | P07、P18 |

| 原行与成果 | 原分类 | 样例贡献 | 实践 |
|---|---|---|---|
| [L266 供实施使用的设计资料](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/build-ready-package.md) · build-ready package | 工作产物 | 主责　界面与用户体验设计师　·　共同承担　架构师、开发人员 | P07 |
| [L267 设计对需求的覆盖核对](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/design-requirements-validation.md) · design-requirements validation | 工作产物 | 主责　业务分析师　·　共同承担　安全与合规专业 | P06 |
| [L268 更新后的需求追溯矩阵](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/updated-traceability-matrix.md) · updated traceability matrix | 工作产物 | 主责　业务分析师 | P06、P16 |
| [L269 供应商评估表](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/vendor-evaluation-scorecard.md) · vendor evaluation scorecard | 工作产物 | 主责　业务分析师　·　共同承担　架构师 | P13 |
| [L270 业务规则目录](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/business-rules-catalog.md) · business-rules catalog | 工作产物 | 主责　业务分析师 | P05、P06 |
| [L271 更新后的投资回报模型](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/updated-roi-model.md) · updated ROI model | 工作产物 | 主责　业务分析师 | P03 |
| [L272 与设计对应的测试设计](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/design-aligned-test-designs.md) · design-aligned test designs | 工作产物 | 主责　质量与测试专业 | P08、P10、P17 |
| [L273 供应商风险评估](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/vendor-risk-assessment.md) · vendor risk assessment | 工作产物 | 主责　安全与合规专业 | P13 |
| [L274 设计阶段计划](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/design-phase-plan.md) · design-phase plan | 工作产物 | 主责　项目经理 | P28 |
| [L275 供应商选型过程记录](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/vendor-selection-process-outputs.md) · vendor selection process outputs | 工作产物 | 主责　项目经理 | P13 |
| [L276 设计评议决策日志](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/decision-log-from-design-reviews.md) · decision log from design reviews | 过程结果 | 主责　项目经理 | P09、P26 |

### 规划　Plan

| 原行与成果 | 原分类 | 样例贡献 | 实践 |
|---|---|---|---|
| [L318 资源承诺获批](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/outcomes/approved-resource-commitment.md) · approved resource commitment | 过程结果 | 主责　产品赞助人 | P26、P28 |
| [L319 技术技能需求](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/skills-requirement-input.md) · skills requirement input | 工作产物 | 主责　架构师 | P27 |
| [L320 项目组合优先次序决定](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/outcomes/portfolio-priority-decision.md) · portfolio priority decision | 过程结果 | 主责　产品赞助人　·　共同承担　架构师 | P02、P26 |
| [L321 进度与预算基线承诺](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/outcomes/baselined-schedule-budget-commitment.md) · baselined schedule & budget commitment | 过程结果 | 主责　产品赞助人　·　共同承担　项目经理 | P26、P28 |
| [L322 技术里程碑计划](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/technical-milestone-plan.md) · technical milestone plan | 工作产物 | 主责　架构师 | P28 |
| [L323 升级处理规则](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/outcomes/escalation-policy.md) · escalation policy | 过程结果 | 主责　产品赞助人 | P26、P28 |
| [L324 内部启动公告](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/outcomes/internal-kickoff-announcement.md) · internal kickoff announcement | 过程结果 | 主责　产品赞助人 | P29 |
| [L325 已排序待办事项](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/prioritized-backlog.md) · prioritized backlog | 工作产物 | 主责　产品负责人 | P02 |
| [L326 可承接的交付工作项](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/delivery-ready-work-items.md) · delivery-ready work items | 工作产物 | 主责　产品负责人　·　共同承担　业务分析师 | P02、P06 |
| [L327 技术支撑待办事项](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/enabler-backlog.md) · enabler backlog | 工作产物 | 主责　架构师　·　共同承担　开发人员 | P09 |
| [L328 遥测计划](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/telemetry-plan.md) · telemetry plan | 工作产物 | 主责　架构师 | P04、P20 |
| [L329 功能开关计划](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/feature-flag-plan.md) · feature flag plan | 工作产物 | 主责　架构师　·　共同承担　开发人员 | P16、P19 |

| 原行与成果 | 原分类 | 样例贡献 | 实践 |
|---|---|---|---|
| [L330 已配置可用的环境](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/provisioned-environments.md) · provisioned environments | 工作产物 | 主责　站点可靠性工程师 | P16 |
| [L331 可运行的持续集成与交付流水线](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/working-ci-cd-pipeline.md) · working CI/CD pipeline | 工作产物 | 主责　站点可靠性工程师　·　共同承担　开发人员 | P14、P16 |
| [L332 服务水平目标](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/service-level-objectives.md) · service-level objectives | 工作产物 | 主责　站点可靠性工程师　·　共同承担　产品负责人 | P20 |
| [L333 成员完成入组准备](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/onboarded-team.md) · onboarded team | 工作产物 | 主责　项目经理 | P27 |
| [L334 迭代计划](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/iteration-plan.md) · iteration plan | 工作产物 | 主责　项目经理 | P28 |
| [L335 工作项分派与每日状态](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/assigned-workitems-daily-status.md) · assigned workitems & daily status | 工作产物 | 主责　项目经理 | P28 |
| [L336 功能与大型需求进度报告](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/feature-epic-status-report.md) · feature/epic status report | 工作产物 | 主责　项目经理 | P28 |
| [L337 资源投入时间表](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/resource-schedule.md) · resource schedule | 工作产物 | 主责　项目经理 | P28 |
| [L338 风险登记册](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/risk-register.md) · risk register | 工作产物 | 主责　项目经理　·　共同承担　产品赞助人 | P28 |
| [L339 测试计划](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/test-plan.md) · test plan | 工作产物 | 主责　质量与测试专业 | P10、P17 |
| [L340 安全测试计划](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/security-test-plan.md) · security test plan | 工作产物 | 主责　安全与合规专业　·　共同承担　质量与测试专业 | P11、P17 |
| [L341 流水线安全控制](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/pipeline-security-controls.md) · pipeline security controls | 工作产物 | 主责　安全与合规专业 | P11 |

| 原行与成果 | 原分类 | 样例贡献 | 实践 |
|---|---|---|---|
| [L342 合规证据采集计划](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/evidence-collection-plan.md) · evidence collection plan | 工作产物 | 主责　安全与合规专业 | P12 |
| [L343 安全事件响应计划与手册](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/ir-plan-runbook.md) · IR plan & runbook | 工作产物 | 主责　安全与合规专业 | P21 |
| [L344 部署操作手册](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/deployment-runbook.md) · deployment runbook | 工作产物 | 主责　发布经理　·　共同承担　站点可靠性工程师 | P19 |
| [L345 收益实现计划](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/benefits-plan.md) · benefits plan | 工作产物 | 主责　业务分析师 | P04 |
| [L346 收益计划获批](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/outcomes/approved-benefits-plan.md) · approved benefits plan | 过程结果 | 主责　产品赞助人 | P04、P26 |
| [L347 相关方沟通计划](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/stakeholder-comms-plan.md) · stakeholder comms plan | 工作产物 | 主责　业务分析师 | P29 |
| [L348 按计划开展的沟通记录](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/executed-comms-per-cadence.md) · executed comms per cadence | 工作产物 | 主责　项目经理 | P29 |
| [L349 风险、假设、问题与依赖日志](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/raid-log.md) · RAID log | 工作产物 | 主责　项目经理 | P28 |
| [L350 治理日程](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/governance-calendar.md) · governance calendar | 工作产物 | 主责　项目经理 | P28 |
| [L351 变更记录评议办法](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/changelog-review-process.md) · changelog review process | 工作产物 | 主责　站点可靠性工程师 | P15、P16 |

### 建设　Build

| 原行与成果 | 原分类 | 样例贡献 | 实践 |
|---|---|---|---|
| [L392 管理层进展简报](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/executive-status-update.md) · executive status update | 工作产物 | 主责　产品赞助人 | P29 |
| [L393 外部依赖得到疏通](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/outcomes/unblocked-dependencies.md) · unblocked dependencies | 过程结果 | 主责　产品赞助人　·　共同承担　项目经理 | P28 |
| [L394 范围变更决定](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/outcomes/scope-change-decisions.md) · scope-change decisions | 过程结果 | 主责　产品赞助人　·　共同承担　产品负责人 | P02、P16、P26 |
| [L395 商业论证复核或重估](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/outcomes/business-case-reconfirmation-or-reset.md) · business-case reconfirmation or reset | 过程结果 | 主责　产品赞助人　·　共同承担　业务分析师 | P03、P26 |
| [L396 设计合作方承诺](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/outcomes/committed-design-partners.md) · committed design partners | 过程结果 | 主责　产品赞助人　·　共同承担　销售与市场专业 | P01 |
| [L397 治理决策简报](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/governance-briefing.md) · governance briefing | 工作产物 | 主责　产品赞助人 | P29 |
| [L398 增量接受决定](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/outcomes/accepted-increments.md) · accepted increments | 过程结果 | 主责　产品负责人　·　共同承担　项目经理 | P18、P26 |
| [L399 过程改进行动](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/process-improvement-actions.md) · process improvement actions | 工作产物 | 主责　项目经理 | P30 |
| [L400 漏洞扫描报告](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/vulnerability-scan-report.md) · vulnerability scan report | 工作产物 | 主责　安全与合规专业　·　共同承担　开发人员 | P11 |
| [L401 漏洞处置清单](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/triaged-vulnerabilities.md) · triaged vulnerabilities | 工作产物 | 主责　安全与合规专业 | P11 |
| [L402 最小可行产品](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/mvp.md) · MVP | 工作产物 | 主责　开发人员 | P14 |
| [L403 已实现工作项](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/implemented-workitems.md) · implemented workitems | 工作产物 | 主责　开发人员 | P14 |

| 原行与成果 | 原分类 | 样例贡献 | 实践 |
|---|---|---|---|
| [L404 功能代码](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/feature-code.md) · feature code | 工作产物 | 主责　开发人员 | P10、P14 |
| [L405 已评议代码](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/reviewed-code.md) · reviewed code | 工作产物 | 主责　开发人员　·　共同承担　安全与合规专业 | P15 |
| [L406 已合入主干的代码](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/merged-code-in-main-branch.md) · merged code in main branch | 工作产物 | 主责　开发人员 | P14、P15、P16 |
| [L407 代码规范与静态分析报告](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/lint-static-analysis-report.md) · lint/static-analysis report | 工作产物 | 主责　开发人员 | P15 |
| [L408 已接入观测的代码](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/instrumented-code.md) · instrumented code | 工作产物 | 主责　开发人员 | P04、P14、P20 |
| [L409 自动生成的接口参考文档](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/generated-api-docs.md) · generated API docs | 工作产物 | 主责　开发人员 | P23 |
| [L410 自动化测试套件](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/automated-test-suite.md) · automated test suite | 工作产物 | 主责　质量与测试专业 | P17 |
| [L411 集成测试结果](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/integration-test-results.md) · integration test results | 工作产物 | 主责　质量与测试专业　·　共同承担　开发人员 | P10、P14、P16、P17 |
| [L412 澄清后的需求](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/clarified-requirements.md) · clarified requirements | 工作产物 | 主责　业务分析师 | P06 |
| [L413 变更影响报告](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/change-impact-report.md) · change impact report | 工作产物 | 主责　业务分析师 | P06、P16 |
| [L414 假设与收益跟踪记录](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/assumptions-benefits-tracking-log.md) · assumptions & benefits-tracking log | 工作产物 | 主责　业务分析师 | P04 |
| [L415 需求问题记录](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/requirements-questions-log.md) · requirements questions log | 工作产物 | 主责　开发人员　·　共同承担　质量与测试专业 | P06 |

| 原行与成果 | 原分类 | 样例贡献 | 实践 |
|---|---|---|---|
| [L416 架构进展报告](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/architecture-status-report.md) · architecture status report | 工作产物 | 主责　架构师 | P09 |
| [L417 技术阻碍得到解决](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/outcomes/resolved-technical-blockers.md) · resolved technical blockers | 过程结果 | 主责　架构师 | P09、P14 |
| [L418 技术影响分析](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/technical-impact-analysis.md) · technical impact analysis | 工作产物 | 主责　架构师 | P09 |
| [L419 设计指导讨论记录](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/design-guidance-sessions.md) · design guidance sessions | 工作产物 | 主责　架构师 | P09 |
| [L420 架构符合性发现](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/conformance-findings.md) · conformance findings | 工作产物 | 主责　架构师 | P09、P15 |
| [L421 已更新的架构决定记录](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/updated-adrs.md) · updated ADRs | 工作产物 | 主责　架构师 | P09 |
| [L422 项目周报或双周报](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/weekly-biweekly-status-report.md) · weekly/biweekly status report | 工作产物 | 主责　项目经理 | P29 |
| [L423 变更决策材料](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/change-control-package.md) · change control package | 工作产物 | 主责　项目经理 | P06、P16 |
| [L424 更新后的风险、假设、问题与依赖日志](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/updated-raid-log.md) · updated RAID log | 工作产物 | 主责　项目经理 | P28 |
| [L425 跨团队协调纪要](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/cross-team-sync-notes.md) · cross-team sync notes | 工作产物 | 主责　项目经理 | P29 |
| [L426 预算消耗报告](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/budget-burn-report.md) · budget burn report | 工作产物 | 主责　项目经理 | P03 |
| [L427 供应商交付管理记录](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/managed-vendor-deliverables.md) · managed vendor deliverables | 工作产物 | 主责　项目经理 | P13 |

| 原行与成果 | 原分类 | 样例贡献 | 实践 |
|---|---|---|---|
| [L428 经过评议的变更记录](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/reviewed-change-log.md) · reviewed change log | 工作产物 | 主责　站点可靠性工程师 | P15、P16 |

### 验证与确认　Verify

| 原行与成果 | 原分类 | 样例贡献 | 实践 |
|---|---|---|---|
| [L472 面向开放的综合就绪评估](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/launch-readiness-assessment.md) · launch-readiness assessment | 工作产物 | 主责　产品赞助人 | P19、P29 |
| [L473 首批开放人群获批](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/outcomes/approved-launch-cohort.md) · approved launch cohort | 过程结果 | 主责　产品赞助人　·　共同承担　产品负责人 | P19 |
| [L474 开放日期承诺](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/outcomes/committed-launch-date.md) · committed launch date | 过程结果 | 主责　产品赞助人　·　共同承担　发布经理 | P19、P28 |
| [L475 已知问题与风险接受决定](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/outcomes/approved-known-issues-risk-acceptance.md) · approved known-issues & risk acceptance | 过程结果 | 主责　产品赞助人　·　共同承担　产品负责人、安全与合规专业 | P19、P26 |
| [L476 面向市场和分析师的预先说明](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/outcomes/warmed-market-analyst-briefings.md) · warmed market & analyst briefings | 过程结果 | 主责　产品赞助人　·　共同承担　销售与市场专业 | P24 |
| [L477 界面视觉质量报告](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/visual-qa-report.md) · visual QA report | 工作产物 | 主责　界面与用户体验设计师 | P07、P17 |
| [L478 安全测试报告](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/security-test-report.md) · security test report | 工作产物 | 主责　安全与合规专业　·　共同承担　质量与测试专业 | P11 |
| [L479 韧性测试结果](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/resilience-test-results.md) · resilience test results | 工作产物 | 主责　站点可靠性工程师　·　共同承担　质量与测试专业 | P17、P20 |
| [L480 迁移手册演练结果](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/migration-runbook-validation.md) · migration runbook validation | 工作产物 | 主责　开发人员　·　共同承担　站点可靠性工程师 | P10、P19 |
| [L481 生产就绪评议签认](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/outcomes/prr-sign-off.md) · PRR sign-off | 过程结果 | 主责　站点可靠性工程师　·　共同承担　架构师、发布经理 | P19、P20 |
| [L482 功能就绪评估](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/readiness-assessment.md) · readiness assessment | 工作产物 | 主责　质量与测试专业　·　共同承担　安全与合规专业 | P19 |
| [L483 合规放行或暂缓决定](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/outcomes/compliance-go-no-go.md) · compliance go/no-go | 过程结果 | 主责　安全与合规专业 | P12、P26 |

| 原行与成果 | 原分类 | 样例贡献 | 实践 |
|---|---|---|---|
| [L484 用户验收或试用签认](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/outcomes/uat-beta-sign-off.md) · UAT/beta sign-off | 过程结果 | 主责　质量与测试专业　·　共同承担　产品负责人 | P18、P26 |
| [L485 性能测试报告](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/performance-test-report.md) · performance test report | 工作产物 | 主责　质量与测试专业　·　共同承担　架构师、站点可靠性工程师 | P17、P20 |
| [L486 无障碍审查报告](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/accessibility-audit-report.md) · accessibility audit report | 工作产物 | 主责　质量与测试专业　·　共同承担　界面与用户体验设计师 | P08、P17 |
| [L487 回归测试结果](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/regression-test-results.md) · regression test results | 工作产物 | 主责　质量与测试专业 | P10、P16、P17 |
| [L488 经确认的预发布环境](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/validated-staging-environment.md) · validated staging environment | 工作产物 | 主责　发布经理　·　共同承担　质量与测试专业 | P16、P19 |
| [L489 稳定的构建部署流水线](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/stable-build-deploy-pipeline.md) · stable build/deploy pipeline | 工作产物 | 主责　发布经理 | P16、P19 |
| [L490 实测核对过的文档](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/verified-docs.md) · verified docs | 工作产物 | 主责　技术写作者　·　共同承担　质量与测试专业 | P23 |
| [L491 用户验收组织与结果](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/uat-coordination-results.md) · UAT coordination & results | 工作产物 | 主责　业务分析师 | P18 |
| [L492 已招募的用户验收群体](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/recruited-uat-cohort.md) · recruited UAT cohort | 工作产物 | 主责　客户支持与客户成功专业　·　共同承担　销售与市场专业 | P18 |
| [L493 已分类处置的用户验收缺陷](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/triaged-uat-defects.md) · triaged UAT defects | 工作产物 | 主责　质量与测试专业　·　共同承担　开发人员 | P17、P18 |
| [L494 收益衡量就绪报告](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/benefits-readiness-report.md) · benefits-readiness report | 工作产物 | 主责　业务分析师 | P04 |
| [L495 经验证的关键指标遥测](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/verified-kpi-telemetry.md) · verified KPI telemetry | 工作产物 | 主责　站点可靠性工程师　·　共同承担　开发人员 | P04、P20 |

| 原行与成果 | 原分类 | 样例贡献 | 实践 |
|---|---|---|---|
| [L496 架构验证报告](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/architecture-validation-report.md) · architecture validation report | 工作产物 | 主责　架构师 | P09 |
| [L497 架构风险报告](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/architectural-risk-report.md) · architectural risk report | 工作产物 | 主责　架构师 | P09 |
| [L498 验证执行计划](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/verify-execution-plan.md) · verify execution plan | 工作产物 | 主责　项目经理 | P17、P28 |
| [L499 开放准备进展材料](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/launch-readiness-status-pack.md) · launch-readiness status pack | 工作产物 | 主责　项目经理 | P19、P28、P29 |
| [L500 缺陷状态与分类处置安排](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/defect-status-triage-cadence.md) · defect status & triage cadence | 工作产物 | 主责　项目经理 | P17 |

### 开放　Launch

| 原行与成果 | 原分类 | 样例贡献 | 实践 |
|---|---|---|---|
| [L536 董事会与投资人发布说明](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/board-investor-launch-narrative.md) · board/investor launch narrative | 工作产物 | 主责　产品赞助人 | P24、P29 |
| [L537 内部发布通告](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/internal-launch-announcement.md) · internal launch announcement | 工作产物 | 主责　产品赞助人 | P24、P29 |
| [L538 发布当天的实时状态](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/live-launch-day-status.md) · live launch-day status | 过程结果 | 主责　产品赞助人 | P19、P28 |
| [L539 继续或回退决定](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/continue-rollback-decision.md) · continue/rollback decision | 过程结果 | 主责　产品赞助人　·　共同承担　发布经理 | P19、P21、P26 |
| [L540 分析师意见与媒体报道](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/analyst-press-coverage.md) · analyst/press coverage | 工作产物 | 主责　产品赞助人　·　共同承担　销售与市场专业 | P24 |
| [L541 团队贡献与有效做法](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/recognized-team-captured-wins.md) · recognized team & captured wins | 过程结果 | 主责　产品赞助人 | P30 |
| [L542 回退安全性确认](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/rollback-safety-sign-off.md) · rollback safety sign-off | 过程结果 | 主责　架构师 | P10、P19 |
| [L543 发布期间的架构信号](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/architectural-launch-signals.md) · architectural launch signals | 工作产物 | 主责　架构师 | P19、P20 |
| [L544 发布现场执行安排](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/launch-run-of-show.md) · launch run-of-show | 工作产物 | 主责　项目经理 | P19、P28 |
| [L545 发布沟通执行记录](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/executed-launch-comms.md) · executed launch comms | 工作产物 | 主责　项目经理 | P24、P29 |
| [L546 开放决策材料](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/go-no-go-decision-package.md) · go/no-go decision package | 过程结果 | 主责　项目经理 | P19 |
| [L547 是否开放的决定](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/go-no-go-decision.md) · go/no-go decision | 过程结果 | 主责　产品负责人　·　共同承担　产品赞助人、发布经理 | P19、P26、P29 |

| 原行与成果 | 原分类 | 样例贡献 | 实践 |
|---|---|---|---|
| [L548 法律许可](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/legal-approval.md) · legal approval | 过程结果 | 主责　安全与合规专业　·　共同承担　产品负责人 | P12、P26 |
| [L549 发布前指标基线](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/pre-launch-metrics-baseline.md) · pre-launch metrics baseline | 工作产物 | 主责　业务分析师　·　共同承担　产品负责人 | P04、P20 |
| [L550 版本说明](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/release-notes.md) · release notes | 工作产物 | 主责　发布经理 | P23 |
| [L551 生产部署记录](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/released-product-in-production.md) · released product in production | 工作产物 | 主责　发布经理 | P16、P19 |
| [L552 生产环境验证](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/production-validation.md) · production validation | 工作产物 | 主责　质量与测试专业　·　共同承担　发布经理 | P17、P19、P20 |
| [L553 发布窗口趋于稳定](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/stabilized-launch-window.md) · stabilized launch window | 过程结果 | 主责　发布经理　·　共同承担　站点可靠性工程师 | P19、P20、P21 |
| [L554 功能说明](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/feature-documentation.md) · feature documentation | 工作产物 | 主责　技术写作者 | P23 |
| [L555 用户指南](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/user-guides.md) · user guides | 工作产物 | 主责　技术写作者 | P23 |
| [L556 市场推广材料](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/marketing-collateral.md) · marketing collateral | 工作产物 | 主责　销售与市场专业 | P24 |
| [L557 对外发布公告](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/launch-announcement.md) · launch announcement | 工作产物 | 主责　销售与市场专业 | P24 |
| [L558 定价与套餐方案](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/pricing-packaging-plan.md) · pricing & packaging plan | 工作产物 | 主责　销售与市场专业　·　共同承担　产品赞助人、产品负责人 | P25 |
| [L559 销售及支持人员的培训结果](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/trained-sales-support-teams.md) · trained sales & support teams | 工作产物 | 主责　销售与市场专业　·　共同承担　客户支持与客户成功专业 | P22、P24 |

| 原行与成果 | 原分类 | 样例贡献 | 实践 |
|---|---|---|---|
| [L560 发布邮件与通知](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/launch-announcement-emails-notices.md) · launch announcement emails/notices | 工作产物 | 主责　销售与市场专业 | P24、P29 |
| [L561 演示环境与样例](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/demo-assets.md) · demo assets | 工作产物 | 主责　开发人员 | P23、P24 |
| [L562 发布关键指标实时看板](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/live-launch-kpi-dashboard.md) · live launch KPI dashboard | 过程结果 | 主责　业务分析师 | P04、P20 |
| [L563 关键指标数据管道](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/connected-kpi-data-pipeline.md) · connected KPI data pipeline | 工作产物 | 主责　站点可靠性工程师　·　共同承担　开发人员 | P04、P20 |
| [L564 业务流程切换](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/rolled-out-process-changes.md) · rolled-out process changes | 工作产物 | 主责　业务分析师 | P24 |
| [L565 正式运行的客户支持流程](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/live-support-processes.md) · live support processes | 工作产物 | 主责　客户支持与客户成功专业 | P22、P24 |
| [L566 正式运行的销售流程](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/live-sales-processes.md) · live sales processes | 工作产物 | 主责　销售与市场专业 | P25 |

### 运行　Operate

| 原行与成果 | 原分类 | 样例贡献 | 实践 |
|---|---|---|---|
| [L604 运行表现评审](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/operational-performance-review.md) · operational performance review | 工作产物 | 主责　产品赞助人 | P20 |
| [L605 事件通报的批准与送达](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/outcomes/approved-incident-comms.md) · approved incident comms | 过程结果 | 主责　产品赞助人 | P21、P29 |
| [L606 收入报告](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/revenue-report.md) · revenue report | 工作产物 | 主责　产品赞助人　·　共同承担　销售与市场专业 | P03、P25 |
| [L607 毛利、获客成本与客户终身价值](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/margin-cac-ltv-report.md) · margin & CAC/LTV report | 工作产物 | 主责　产品赞助人　·　共同承担　业务分析师、架构师 | P03 |
| [L608 监控看板与告警](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/monitoring-dashboards-alerts.md) · monitoring dashboards & alerts | 工作产物 | 主责　站点可靠性工程师 | P20 |
| [L609 事件调查报告](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/incident-investigation-report.md) · incident investigation report | 工作产物 | 主责　站点可靠性工程师 | P21 |
| [L610 根因分析报告](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/root-cause-analysis-report.md) · root cause analysis report | 工作产物 | 主责　站点可靠性工程师　·　共同承担　架构师、开发人员 | P21 |
| [L611 事件复盘](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/incident-postmortem.md) · incident postmortem | 工作产物 | 主责　站点可靠性工程师 | P21、P30 |
| [L612 灾难恢复测试结果](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/dr-test-results.md) · DR test results | 工作产物 | 主责　站点可靠性工程师 | P20、P21 |
| [L613 成本与容量报告](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/cost-capacity-report.md) · cost & capacity report | 工作产物 | 主责　站点可靠性工程师　·　共同承担　架构师 | P20 |
| [L614 生产问题优先清单](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/prioritized-prod-issue-log.md) · prioritized prod issue log | 工作产物 | 主责　站点可靠性工程师 | P21、P28 |
| [L615 审计证据](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/audit-evidence.md) · audit evidence | 工作产物 | 主责　安全与合规专业 | P12 |

| 原行与成果 | 原分类 | 样例贡献 | 实践 |
|---|---|---|---|
| [L616 依赖项补丁落实情况](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/patched-dependencies.md) · patched dependencies | 工作产物 | 主责　安全与合规专业　·　共同承担　站点可靠性工程师、开发人员 | P11、P16 |
| [L617 安全监控告警](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/security-monitoring-alerts.md) · security monitoring alerts | 工作产物 | 主责　安全与合规专业　·　共同承担　站点可靠性工程师 | P11 |
| [L618 安全事件复盘](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/security-incident-postmortems.md) · security incident postmortems | 工作产物 | 主责　安全与合规专业 | P11、P21 |
| [L619 审计报告或鉴证意见](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/audit-report-attestation.md) · audit report / attestation | 工作产物 | 主责　安全与合规专业 | P12 |
| [L620 访问权限复核结果](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/access-review-results.md) · access review results | 工作产物 | 主责　安全与合规专业 | P11 |
| [L621 客户启用记录](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/activated-customers.md) · activated customers | 工作产物 | 主责　客户支持与客户成功专业 | P24 |
| [L622 客户健康评分与风险名单](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/health-scores-at-risk-list.md) · health scores & at-risk list | 工作产物 | 主责　客户支持与客户成功专业 | P24 |
| [L623 续约与增购商机](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/renewal-expansion-pipeline.md) · renewal & expansion pipeline | 工作产物 | 主责　客户支持与客户成功专业 | P25 |
| [L624 续约与增购签约结果](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/renewal-expansion-bookings.md) · renewal & expansion bookings | 工作产物 | 主责　客户支持与客户成功专业　·　共同承担　销售与市场专业 | P25 |
| [L625 成交与失单分析](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/win-loss-insights.md) · win-loss insights | 工作产物 | 主责　销售与市场专业 | P03、P25 |
| [L626 已分诊的工单队列](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/triaged-ticket-queue.md) · triaged ticket queue | 工作产物 | 主责　客户支持与客户成功专业 | P22 |
| [L627 客户问题解决记录](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/customer-resolution.md) · customer resolution | 工作产物 | 主责　客户支持与客户成功专业 | P22 |

| 原行与成果 | 原分类 | 样例贡献 | 实践 |
|---|---|---|---|
| [L628 已知问题清单](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/known-issues-list.md) · known-issues list | 工作产物 | 主责　客户支持与客户成功专业 | P22 |
| [L629 升级处理工单](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/escalated-issue-ticket.md) · escalated issue ticket | 工作产物 | 主责　客户支持与客户成功专业 | P21、P22 |
| [L630 客户自助知识库](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/customer-facing-knowledge-base.md) · customer-facing knowledge base | 工作产物 | 主责　技术写作者 | P22、P23 |
| [L631 业务表现报告](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/business-performance-report.md) · business performance report | 工作产物 | 主责　业务分析师 | P04 |
| [L632 业务评审决定](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/outcomes/business-review-decisions.md) · business review decisions | 过程结果 | 主责　产品赞助人　·　共同承担　产品负责人 | P26 |
| [L633 持续收益跟踪](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/ongoing-benefits-tracking.md) · ongoing benefits tracking | 工作产物 | 主责　业务分析师 | P04 |
| [L634 客户支持与反馈趋势](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/support-voc-trend-analysis.md) · support/VoC trend analysis | 工作产物 | 主责　业务分析师 | P01、P22 |
| [L635 带分类标签的工单数据集](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/tagged-support-ticket-dataset.md) · tagged support-ticket dataset | 工作产物 | 主责　客户支持与客户成功专业 | P01、P22 |
| [L636 架构健康报告](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/architectural-health-report.md) · architectural health report | 工作产物 | 主责　架构师 | P09 |
| [L637 扩展准备评估](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/scale-readiness-report.md) · scale-readiness report | 工作产物 | 主责　架构师 | P09、P20 |
| [L638 架构调整记录](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/architecture-updates.md) · architecture updates | 工作产物 | 主责　架构师 | P09 |
| [L639 常态运行交接](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/outcomes/steady-state-operating-handoff.md) · steady-state operating handoff | 过程结果 | 主责　项目经理 | P19、P20、P27、P30 |

| 原行与成果 | 原分类 | 样例贡献 | 实践 |
|---|---|---|---|
| [L640 运行评审例会](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/operating-review-meetings.md) · operating review meetings | 工作产物 | 主责　项目经理 | P28 |

### 改进　Iterate

| 原行与成果 | 原分类 | 样例贡献 | 实践 |
|---|---|---|---|
| [L684 产品组合投资决定](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/outcomes/portfolio-investment-decision.md) · portfolio investment decision | 过程结果 | 主责　产品赞助人 | P03、P26 |
| [L685 与商业论证对照的盈利评估](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/profitability-assessment-vs-business-case.md) · profitability assessment vs. business case | 工作产物 | 主责　产品赞助人　·　共同承担　业务分析师、架构师 | P03 |
| [L686 收益兑现报告](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/benefits-realization-report.md) · benefits-realization report | 工作产物 | 主责　产品赞助人　·　共同承担　业务分析师 | P04 |
| [L687 修订后的产品路线图](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/updated-roadmap.md) · updated roadmap | 工作产物 | 主责　产品负责人　·　共同承担　产品赞助人 | P02 |
| [L688 修订后的架构路线图](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/updated-architecture-roadmap.md) · updated architecture roadmap | 工作产物 | 主责　架构师 | P09 |
| [L689 技术更新与迁移计划](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/modernization-plan.md) · modernization plan | 工作产物 | 主责　架构师 | P09 |
| [L690 安全状况报告](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/security-posture-report.md) · security posture report | 工作产物 | 主责　安全与合规专业 | P11 |
| [L691 法规变化影响分析](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/regulatory-change-impact.md) · regulatory change impact | 工作产物 | 主责　安全与合规专业 | P12 |
| [L692 经验教训库](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/lessons-learned-repository.md) · lessons-learned repository | 工作产物 | 主责　项目经理 | P30 |
| [L693 项目结束与归档](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/closed-project-archive.md) · closed project & archive | 工作产物 | 主责　项目经理 | P27、P30 |
| [L694 收益评审安排](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/scheduled-benefits-reviews.md) · scheduled benefits reviews | 工作产物 | 主责　项目经理 | P04 |
| [L695 关键指标表现报告](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/kpi-performance-report.md) · KPI performance report | 工作产物 | 主责　产品负责人　·　共同承担　业务分析师 | P04 |

| 原行与成果 | 原分类 | 样例贡献 | 实践 |
|---|---|---|---|
| [L696 功能采用指标](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/adoption-metrics.md) · adoption metrics | 工作产物 | 主责　业务分析师　·　共同承担　产品负责人 | P04、P24 |
| [L697 实验结果](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/experiment-results.md) · experiment results | 工作产物 | 主责　产品负责人　·　共同承担　开发人员 | P01、P04 |
| [L698 反馈分析报告](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/feedback-insights-report.md) · feedback insights report | 工作产物 | 主责　业务分析师　·　共同承担　产品负责人 | P01 |
| [L699 持续用户研究记录](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/ongoing-insights-feed.md) · ongoing insights feed | 工作产物 | 主责　业务分析师　·　共同承担　界面与用户体验设计师 | P01 |
| [L700 下周期机会清单](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/next-cycle-opportunity-backlog.md) · next-cycle opportunity backlog | 工作产物 | 主责　产品负责人　·　共同承担　业务分析师 | P01 |
| [L701 缺陷优先清单](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/prioritized-bug-list.md) · prioritized bug list | 工作产物 | 主责　产品负责人 | P17、P21 |
| [L702 技术债优先清单](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/prioritized-tech-debt-list.md) · prioritized tech-debt list | 工作产物 | 主责　架构师　·　共同承担　开发人员 | P09 |
| [L703 弃用与退出计划](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/deprecation-plan.md) · deprecation plan | 工作产物 | 主责　产品负责人　·　共同承担　产品赞助人 | P02、P19 |
| [L704 已发布的应用补丁版本](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/patched-application-release.md) · patched application release | 工作产物 | 主责　开发人员 | P14、P16、P19 |
| [L705 缺陷报告](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/bug-reports.md) · bug reports | 工作产物 | 主责　质量与测试专业 | P17、P21 |
| [L706 用户反馈记录](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/user-feedback-log.md) · user feedback log | 工作产物 | 主责　客户支持与客户成功专业　·　共同承担　销售与市场专业 | P01、P22 |
| [L707 净推荐值与客户健康评分](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/nps-health-scores.md) · NPS & health scores | 工作产物 | 主责　客户支持与客户成功专业　·　共同承担　销售与市场专业 | P01、P24 |

| 原行与成果 | 原分类 | 样例贡献 | 实践 |
|---|---|---|---|
| [L708 迭代复盘报告](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/retrospective-report.md) · retrospective report | 工作产物 | 主责　项目经理　·　共同承担　产品赞助人 | P30 |
| [L709 收益缺口分析](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/benefits-shortfall-report.md) · benefits-shortfall report | 工作产物 | 主责　业务分析师　·　共同承担　架构师 | P04 |
| [L710 修订后的商业论证](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/updated-business-case.md) · updated business case | 工作产物 | 主责　业务分析师 | P03 |
| [L711 重估预测的决定](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/outcomes/reforecast-decision.md) · reforecast decision | 过程结果 | 主责　产品赞助人 | P03、P26 |
