# 从一项成果查用专业方法

拿到一份签过字的范围变更请求，项目经理要不要立刻把新工作排进本月？产品负责人想知道哪项承诺值得保留，财务人员想知道谁准许增加开支。三个人手里的材料可以完全相同，接下来要查的依据却各有侧重。

本书用 **L** 加行号定位 [AWS 产品开发样例的固定流程](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md)及该行指向的原卡，用 **P** 加编号表示本书整理的专业实践。前者帮助你认准手里有什么，后者帮助你决定怎么用。按阶段、原文名称和原卡一起辨认成果，换了流程版本，行号也可能改变。以下的角色分工来自样例。具体项目还要查实际任职、委托以及决定生效的条件。

按固定样例的原有分类，286 张成果卡涵盖 233 项工作产物（Artifact）和 53 项过程结果（Outcome）。一份产物可以支持几种判断，一种方法也可能要查多份成果。本书按用途把 30 项实践与这些卡联系起来，共有 425 处关联。比如 P02 和 P26 都用 L245，这算两处用途，仍是一张卡。

**示例范围。** 这里从首批 15 项实践（P01–10、P26–30）中选取能改变判断的例子。这 15 项实践共用到 192 张不同的卡，形成 228 处关联。下文只展开其中一部分。三十项实践与全部成果的对应可在《按工作成果查阶段与实践》逐项查到。

## L245　范围变更请求签过字，能排进计划吗

[L245 范围与预算确认或变更请求](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/confirmed-scope-budget-or-change-request.md)（设计，confirmed scope/budget or change request）归入**过程结果（Outcome）**。要查的是原范围和预算是否确已得到确认，或正式变更请求是否已经提出。签认记录和变更材料是可取用的工作产物。要判断其中哪项决定已经生效，还得核对签认的内容和授权。原卡列产品赞助人（Product Sponsor）为主责，产品负责人（Product Owner）和项目经理（Project Manager）为相关方。本书依据[这行流程](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L245)列出两位共同承担者。从产品负责人在设计阶段的工作查起，单看主责一栏就会漏掉这件事。

先取设计方案、更新后的工作量估算和成本模型，用设计阶段的数据重算原商业论证。原先承诺的服务究竟还有没有把握兑现？如果估算用的是新版方案，收益却仍按上一版的服务范围计算，就还不能拿这个差额请人追加投入。

### 比较范围　P02　范围与演进取舍

翻到《价值、战略与经营（上）》的“旧承诺怎样影响新范围”。沿用其中的教学条件，旧客户按固定列序读入库和出库数量，新客户按列名读取。调换两列即使对新客户没有影响，也可能使旧客户把入库记成出库。

双格式过渡要负担两种输出的核对和支持成本。先迁移旧端，进度取决于客户能否按期改好。暂缓新格式，则要说明谁较晚才能取得哪项收益。如果旧端仍受原约保护，省下支持费却让旧端继续错记的方案应当排除。若已发生错记，还要查受影响的批次，恢复列序只能保护后续取件。

从“P02　复查范围及其变更”的设计行回到 **L245**，带回的是建议保留的范围、它的代价和放弃其他选择的理由。原预算确能负担与值得追加投入，是两种不同的结论。

### 查决定权　P26　委托边界与决策治理

翻到《委任、交接和决定权》的“一张卡为什么需要两种读法”。查签认的原话、所指修订、授权范围和生效时间。原卡常规做法要求留下赞助人的签认，说明原范围与预算继续有效，或附上变更后的范围、预算和理由，并交代怎样通知受影响者。加速路径允许简化为产品负责人确认范围。项目要另查这种简化是否适用，尤其是谁可以承诺费用。

从“把判断带到九个阶段”的设计行回到 **L245**。若原约得到确认，依仍然有效的条件规划。若只签认了提交请求，可以在授权内继续估算和比较，先把依赖新增经费的工作留作待定。建设中另有[L394 范围变更决定](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/outcomes/scope-change-decisions.md)，可查批准或拒绝了什么、影响和通知。即使范围已经改了，经费仍要按对应投入决定核实。

假设只核准了提交请求，可以同时给出两句答复。“建议双格式过渡，已计入旧端退出前的支持成本。”“目前获准的是提交变更请求，新增开支仍待决定。”项目经理据此保留已承诺的旧服务，把需要答复的问题交给有权决定的人。

**回到本版的原处。** 从 P02 或 P26 返回时，找到设计阶段的 L245，核对原名 *confirmed scope/budget or change request* 和类别 Outcome。由角色进入的，按卡首所列分工返回来时的那一行。主责回到产品赞助人的设计行，共同承担分别回到产品负责人或项目经理的设计行。直接搜索卡号或从书签进入，可按问题选择“比较范围”回 P02 的“旧承诺怎样影响新范围”，或选择“查决定权”回 P26 的“一张卡为什么需要两种读法”。在网页或离线读本里查找时，都以本版章名、节名和行号为准。另列的 AWS 原文供核对出处。

## 投入以前　什么事实会改变选择

**P01　持续发现与问题验证。** 拿到建设阶段的[L396 合作方的参与承诺](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/outcomes/committed-design-partners.md)，先到《价值、战略与经营（上）》的“用能推翻自己的事实调查”。愿意参加试用的人可以帮你观察问题。还要找能用既有办法顺利办完的人，比较谁在什么条件下反复遇到损失。回到发现阶段的[L126 有证据的问题陈述](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/validated-problem-statement.md)，只写证据能支持的人群和处境。再回 L396 安排接触，另查观察和使用资料的许可。

**P03　投入与商业可行性评估。** 从发现阶段的[L128 投资回报模型](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/roi-model.md)进入《价值、战略与经营（上）》的“怎样让投入比较可以复算”和“多大的成本会使两项选择互换先后”。若省下的工时不能减少现金支出，先把可调配的工作能力与现金收益分列。再改变实际采用速度或值守成本，找出方案排序反转的条件。把输入、期间和依据带回 L128。查已经获准动用的初始投入，另回[L138 获批预算与投入承诺](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/outcomes/approved-budget-investment-commitment.md)。

**P04　效果假设与度量。** 从验证与确认阶段的[L495 经验证的关键指标遥测](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/verified-kpi-telemetry.md)进入《价值、战略与经营（上）》的“缺少结果，仍能作出哪些判断”。在预发布环境确认事件按约定传至分析端、指标可以计算，仍要到实际服务中查谁办完了事。按章中假设，100 笔中有 76 笔确认独立办完、14 笔由人代办、10 笔未知。独立办完率介于 76% 与 86% 之间，八成是否达到仍待补证，九成已可判定未达。回到 L495 核对事件和计量口径，个案结果还要向实际办理方查。

若拿到的是改进阶段的[L697 实验结果](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/experiment-results.md)，沿 P01 追问实验排除了哪一种问题解释，沿 P04 读“从达标到决定下一步”，查样本、比较条件和适用人群。在《价值、战略与经营（上）》中，分别从“P01　复查问题和真实处境”和“P04　复查度量与实际结果”的改进行回 L697 看实际试验。进入网页的人办得更快，还不能说明那些从未取得入口的人也已受益。

## L199　谁确认了哪一版要求

定义阶段的[L199 跨专业需求确认](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/outcomes/cross-role-requirements-sign-off.md)把主责写作 **All roles**。按原卡，实际要依这批要求交付的各专业分别具名确认。要有已经获准的要求，已知的非功能要求和监管范围，以及可供讨论的依赖和估算。逐方查确认日期、保留条件、提出的问题与解决办法或已经接受的处置。不能凭这行补出一位总签字人，也不能拿书中十四种角色凑一份名单。加速样例可由产品负责人和技术负责人确认，采用这种安排还须有适用依据。

### 从业务规则追到可承接的范围

**P05　领域与业务规则建模。** 若各方争执更正从何时算起，先取设计阶段的[L270 业务规则目录](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/business-rules-catalog.md)，读《产品约定与立项》的“同一笔更正有两个重要时间”。按教学条件，10 时 20 分才收到的更正，可能自 10 时起生效，也可能次日才生效。前者要找出 10 时 5 分已经办过的那一笔，后者通常保留当日原依据。回 L270 标清适用范围、例外和生效依据。发现可能受影响的业务，应先复核，不能据此擅自撤销。

**P06　需求澄清与基线维护。** 从同一张 L270 转读《需求与规格》的“从一版文字找到一项有效要求”。查修订对应哪条要求、哪些预期结果会改变。回到定义阶段，[L175 接受条件草案](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/testable-acceptance-criteria.md)可用来逐笔推演，[L174 获准采用的需求](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/outcomes/approved-requirements.md)指出实际采用的依据。沿“如何接下一份需求”下的“P06　需求澄清与基线维护”回到 **L199**，逐方核对签认所指的版本。设计阶段补出的新规则若改变原承诺，要重新取得受影响各方的意见。

### 从专业确认追到决定和传达

**P26** 回《委任、交接和决定权》的“把判断带到九个阶段”定义行。L174 回答按什么做，L199 回答各方接得住什么，[L200 定义阶段出口决定](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/outcomes/define-exit-decision.md)才说明是否继续投入设计。遇到共同确认仍附条件时，先说清哪些工作不受影响、哪些只能等条件成立。

**P29　重要信息转达与更正。** 若“取得供方数据后可以核查”已被传为“无条件承诺如期交付”，读《通用协作要求》的“把限定意见传到真正要行动的人”。从“沿阶段查到受影响的依据”回到 **L199** 还原限定，再找到排期、承诺和据此行动的人。核查他们取得了哪一版更正，哪些决定已调整，谁接着解决取数问题。要判断后来交出的产品是否满足使用目的，还要沿 P18 用户评价与成果接收查实际成果与接收证据。

## 同一份设计交给不同专业

### L260　一个答复能让人认准哪件事吗

**P07　交互设计与可用性研究。** 从设计阶段的[L260 交互与界面设计规格](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/design-specification.md)进入《交互中的动作与反馈》的“迟到的答复应当落到哪里”。假设使用者已切到第二笔业务，第一笔的批准刚刚送达。应当更新第一笔，保留第二笔的真实状态。按“给目标，留给使用者自己选择”观察使用者接下来会选哪一笔，误判发生在哪里。把[L263 可用性研究发现](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/usability-findings.md)带回 L260，修订对象、状态和动作的对应。

**P08　可访问性设计与评价。** 从 L260 转到《可访问性》的“听得出对象，也找得到动作”和“从入口走到详情，再退回来”。视觉位置即使正确，读屏只播报“已批准”仍可能使人误以为是当前这笔。应能听出对象，用键盘查到它，再回到尚待处理的那一笔。“P08　可访问性设计与评价的交接”把设计评议 [L264](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/accessibility-design-report.md)、测试设计 [L272](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/design-aligned-test-designs.md) 和实际实现的审查 [L486](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/accessibility-audit-report.md) 连回 **L260**。设计说明能供人实现，哪一种使用组合确实可以独立办完，要从完整路径的实际观察判断。

### L185　依赖方改了做法，原承诺由谁守住

定义阶段的[L185 依赖清单](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/dependency-list.md)由架构师主责、项目经理共同承担。先找到依赖哪一方提供什么、何时必需、缺少后的后果和可替代办法。若下游要接续一份旧交件，查到“文档服务正常”还不足以答复。

**P09　架构取舍与演进。** 读《架构与系统行为》的“时序视图　哪一步第一次违约”和“把反例改成实施者能守住的约束”。若取到当前修订后才登记保留，版本切换和旧版回收可能恰好发生在中间。比较在共同控制下同时选取和登记，或先取候选再争取保护。两种办法都要让登记保护和取得删除资格在同一修订上互斥。回“沿成果查架构取舍的来由与去向”的 **L185**，确认谁保证保留、谁有权回收、遇到过期选择如何安全地重新判断。

**P10　接口、数据与版本兼容性核验。** 转到《跨应用约定》的“固定的内容，变化的权利”。按章中条件，交付 H1 指定修订 R1。后来 R2 生效，接着办原工作仍要找 R1。若下载资格已撤回，即使能准确找到 R1，也须阻止新的受限提供。沿“从依赖清单查到回退条件”回 **L185**，把保留原件和核实当下资格所依靠的服务分别交清。若只能确认版本，按此约定可以继续查证，暂缓提供。

## 从产品实物到开放决定，还缺哪一段依据

### L402　零件交齐，第一版产品就能用吗

在建设阶段，[L402 最小可行产品](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/mvp.md)（MVP）是**工作产物（Artifact）**。要取到的是一份有明确版本、可以实际使用的组合。样例由开发人员主责。产品负责人是相关方，接收首轮产品并安排后续工作，不代开发人员承担主责。沿《价值、战略与经营（上）》的“P02　复查范围及其变更”回到定义阶段的[L172 最小可行产品范围](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/mvp-scope-statement.md)，查明必须支持哪些旅程。再回 **L402**，按 P14 增量实现与集成的用途，判断所交组合能否支持这些旅程。

按原卡，每项必需能力都要端到端实现，真实使用者要能在非本地环境中独立走完核心旅程。团队还要能取得从使用中学习所需的信号，说明已知限制，给组合标明版本。[L403 已实现工作项](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/implemented-workitems.md)能追到具体工作的实现，[L411 集成测试结果](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/integration-test-results.md)说明哪些连接在什么环境下受过检验。即便两项都齐，若仍须开发人员代填关键数据才能办完，L402 的独立使用条件就没有满足。

若问“这一轮哪些成果获接收”，改查[L398 增量接受决定](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/outcomes/accepted-increments.md)（accepted increments）。这张卡指**过程结果（Outcome）**，即有权者对哪些交件作出了接受决定。样例列产品负责人主责、项目经理共同承担。取演示依据、判据、接收人和日期，对照退回项的理由及后续去向。沿 P26 查决定效力，进一步评价交件是否满足使用目的要接着查 P18。L402 对应 P14。能运行的组合可能仍待接收，拿到接收记录的人也可能尚未取得它所指的那一版产品。

### L487　修好了漏项，这一版能交给开放负责人吗

从验证与确认阶段的[L487 回归测试结果](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/regression-test-results.md)先沿 P10 读《跨应用约定》的“两种分页约定的共同约束”。假设客户端收到空的一页，服务仍给出有效的续页指示。客户端此时停止就会漏项。让下一页恰好有一条应得的记录，可以很快辨别修正是否触及这个错误。

回“从依赖清单查到回退条件”的 **L487**。原卡要求质量与测试人员在已确认、接近生产的预发布环境中，对确切发布候选运行**完整回归套件**并记录构建标识。依据测试计划和覆盖关系核到每项接受条件，附上证据。按领域列出成败和趋势，追查用户验收后修正引入的回归、责任人与处置状态，说明偶发失败的隔离决定。加速路径仍要求套件通过。

能重现一次漏项、这一次不再漏项、整个候选符合原卡要求，能支持的行动逐层不同。P10 帮助解释兼容承诺。要查运行的究竟是哪一份组合，顺接 P16 软件配置与变更控制。要查旧行为如何受保护，顺接 P17 基于风险的验证与回归防护。P09 可以解释失效机理，架构说明本身无法给出 L487 的运行结果。

再向前一步，[L547 是否开放的决定](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/go-no-go-decision.md)还要查完整的决定材料、明确的合规放行或不放行判定以及[L481 生产就绪评议签认](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/outcomes/prr-sign-off.md)。按 P26 查谁有权决定、决定及条件为何，按 P29 查谁应当获知并改变行动。样例列产品负责人主责，发布经理与产品赞助人共同承担。即使加速，也须明确决定。沿 P19 发布准备与受控开放继续查。决定是否已执行以及哪些人实际能够使用，还要从发布和运行现场取证。

## 交付有偏差，先改做法还是先补条件

### L499　同一份进展材料为什么要分两路处理

**P28　交付依赖与偏差干预。** 从验证与确认阶段的[L499 开放准备进展材料](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/launch-readiness-status-pack.md)进入《一项工作如何接续》的“交付依赖与偏差干预（P28）”。对照[L498 验证执行计划](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/verify-execution-plan.md)中的环境占用、修复和复查时段。按章中假设，恢复至少 20 分钟，随后核对至少 15 分钟，两步不能重叠，且都须在 16 时前办完。若到 15 时 30 分仍缺输入，原安排已无法兑现。由能解决依赖的人补条件，同时把改期或调整范围的影响交给有权决定的人。

沿“一次恢复失败后，哪些工作可以交清”区分可以接用的诊断、失败的运行和实际尚未恢复的服务。回“从专业分工查到这次交件”的 **L499**，据实际缺口重估时间。若现场仍有用户取不到资料，诊断已经获收也要保留恢复责任。

**P29　重要信息转达与更正。** 从 L499 再读《通用协作要求》的“把限定意见传到真正要行动的人”。若简报把“新客户端已核，旧端缺证”写成“全部通过”，先让即将行动的人停用这条依据，查哪些建议和决定已受影响。回“沿阶段查到受影响的依据”的 **L499** 修正材料，再追到实际依赖者。已经按错误结论提供服务的，还要处理受影响的用户。

同样的区分适用于运行阶段的[L605 事件通报的批准与送达](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/outcomes/approved-incident-comms.md)。在原卡所说的一级严重事件中，先查产品赞助人是否在发送前批准，再比对批准稿、实发稿和客户在约定时限内收到的记录。仅凭签字无法判断送达，仅凭送达也无法补回事前授权。

### L639　移交会结束了，下一次求助谁来接

**P27　岗位能力与接续。** 从运行阶段的[L639 常态运行交接](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/outcomes/steady-state-operating-handoff.md)查看《角色配置与胜任》的“换任后，从一件未完工作看接续”。沿“P27 在哪几件工作上发挥作用”回查[L319 技术技能需求](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/skills-requirement-input.md)和[L333 成员完成入组准备](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/onboarded-team.md)。取一件尚未办完的事，让接手者找出有效依据、实际入口、可以自行处置的范围与需要升级的异常。若能操作环境却无法判断错误是否会导致重复办理，补的是专业能力或协作支持。若能判别却无权查看原请求，先解决访问条件。

**P30　实践改进与责任收尾。** 转到《建设和维护通用工程体系》的“找到改变做法的依据”。假如数支队伍都能按要求取得材料，却都在交接时漏掉仍然生效的旧地址，应当回查共同方法遗漏了什么。把[L611 事件复盘](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/incident-postmortem.md)揭示的条件带到方法修订中，观察换任者下一次能否辨认并处理旧地址。

沿“从七份原始成果看清工作与责任”回到 **L639**，查各运行领域的实际负责人、报告与升级安排是否已经运转。另回改进阶段的[L693 项目结束与归档](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/closed-project-archive.md)，核预算进度、资料保存、合同处置、遗留责任与结项签认。样例允许持续运行最小可行产品的原团队省去单独移交。即使项目已经办妥结项，旧客户下一次求助仍要有人接得住。
