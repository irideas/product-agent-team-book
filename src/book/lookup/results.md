# 实践和阶段成果

判断一项工作交出了什么，要把能取到的东西和已经发生的变化分开。读到一份列有接受条件的文稿，可以检查其中每一条是否可测。读到一份签认记录，还要查究竟发生了哪项确认，谁有资格确认，意见现在是否适用。[总纲中的工作产物与实际结果](../chapters/foundations.md#outcomes)说明了这种差别在实际交接中的影响。

从[角色和贡献](./roles.md#definition)查谁主责或共同承担。从[发现阶段](#discovery)或[定义阶段](#definition)查具体成果。下列实践按问题指向同一批条目，方便从不同任务追到同一份证据。

## 从实践查依据 {#practices}

P 编号沿用[本书 1.0 的专业实践](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/development/practices.md)。这里列出与发现、定义相关的二十二项，先列发现依据，再列定义依据。对应关系由本书按用途整理。同一项成果可以给多个判断提供证据，例如追踪变更和核对回归都要知道哪些要求受到影响。

### 持续发现与问题验证（P01） {#practice-01}

设计合作方愿意安排访谈，可以帮你接触用户。用户是否真的遇到问题，要核当时的情境、频率、代价和应对办法。

**发现**　[机会说明](#aws-l119)、[利益相关者分布](#aws-l123)、[有证据的问题陈述](#aws-l126)、[用户画像](#aws-l129)。

### 范围与演进取舍（P02） {#practice-02}

路线图上的一项提议究竟进入了哪一版？先查范围和例外，再核章程是否已经生效。

**发现**　[产品愿景](#aws-l120)、[战略契合说明](#aws-l137)。

**定义**　[签署生效的产品章程](#aws-l168)、[产品路线图](#aws-l170)、[最小可行产品范围](#aws-l172)、[章程草案](#aws-l195)。

### 投入与商业可行性评估（P03） {#practice-03}

交付方式改了，原来批准投入时算的成本还适用吗？

**发现**　[商业论证](#aws-l122)、[可行性初评](#aws-l124)、[市场分析报告](#aws-l125)、[机会规模估算](#aws-l127)、[投资回报模型](#aws-l128)、[竞争格局报告](#aws-l130)、[定价基准报告](#aws-l131)、[投资回报的技术成本依据](#aws-l132)、[获批预算与投入承诺](#aws-l138)。

**定义**　[获批的投入理由](#aws-l167)、[商业模式决定](#aws-l169)。

### 效果假设与度量（P04） {#practice-04}

两个团队报出不同的采用率，先核分母、分群和允许的数据延迟。

**发现**　[预期结果假设](#aws-l121)。

**定义**　[关键绩效指标定义](#aws-l171)。

### 领域与业务规则建模（P05） {#practice-05}

业务要增加一个处理步骤，查明系统能否承担，异常时谁来接续。

**定义**　[业务流程模型](#aws-l179)、[系统与流程映射](#aws-l180)、[能力差距分析](#aws-l182)、[支持流程模型](#aws-l193)。

### 需求澄清与基线维护（P06） {#practice-06}

一条规则变了，从哪里追到要重评的承诺、判据、受影响者和签认？

**定义**　[需求文档](#aws-l173)、[获准采用的需求](#aws-l174)、[可测试的接受条件](#aws-l175)、[需求追溯矩阵](#aws-l177)、[变更影响分析](#aws-l181)、[非功能需求文档](#aws-l184)、[测试与需求覆盖关系](#aws-l192)、[受影响群体清单](#aws-l194)、[相关方研讨结果](#aws-l196)、[跨专业需求确认](#aws-l199)。

### 交互设计与可用性研究（P07） {#practice-07}

谁要在什么条件下做完哪件事？据画像选择研究对象、任务和辅助技术。界面能否用，还要观察实际操作。

**发现**　[用户画像](#aws-l129)。

### 架构取舍与演进（P09） {#practice-09}

如果某项目标超出了平台能力，查技术证据、备选的代价和对外依赖。

**发现**　[可行性初评](#aws-l124)。

**定义**　[解决方案建议](#aws-l178)、[技术可行性结论](#aws-l183)、[非功能需求文档](#aws-l184)、[依赖清单](#aws-l185)。

### 接口、数据与版本兼容性核验（P10） {#practice-10}

接口另一端何时提供可用版本？先定位承诺窗口和失约时的替代办法。兼容性仍须用相应版本实测。

**定义**　[依赖清单](#aws-l185)。

### 安全设计与持续防护（P11） {#practice-11}

控制要求弱化后，哪些证据还足以说明风险受控？

**定义**　[安全控制要求](#aws-l187)、[控制与测试覆盖关系](#aws-l188)。

### 隐私与合规评价（P12） {#practice-12}

增加一个字段，先查用途和地域，再核适用条款、个人所受影响和分级确认。

**发现**　[初步监管风险提示](#aws-l133)、[数据敏感性初判](#aws-l134)。

**定义**　[数据清单与分级](#aws-l176)、[适用法规清单](#aws-l186)、[隐私影响评估](#aws-l189)、[确认数据分类](#aws-l190)。

### 外部依赖与供方评价（P13） {#practice-13}

供方延迟，哪一步会停，谁能接洽，是否有退路？

**定义**　[依赖清单](#aws-l185)。

### 软件配置与变更控制（P16） {#practice-16}

仅替换一项配置，哪些要求、测试和交付版本的对应关系要重新核对？

**定义**　[需求追溯矩阵](#aws-l177)。

### 基于风险的验证与回归防护（P17） {#practice-17}

回归测试全过，哪项高风险要求还可能缺证？

**定义**　[可测试的接受条件](#aws-l175)、[非功能需求文档](#aws-l184)、[控制与测试覆盖关系](#aws-l188)、[测试与需求覆盖关系](#aws-l192)。

### 用户评价与成果接收（P18） {#practice-18}

先核能否据条件判断结果，再问谁能承诺履行。实际接收另需对交件作出判断。

**定义**　[可测试的接受条件](#aws-l175)、[跨专业需求确认](#aws-l199)。

### 运行观测与可靠性保障（P20） {#practice-20}

监测值越界，要先找出阈值适用的对象、环境和测量办法。

**定义**　[非功能需求文档](#aws-l184)。

### 用户支持与知识维护（P22） {#practice-22}

工单转交工程后，谁继续向客户答复，按什么时限？

**定义**　[支持流程模型](#aws-l193)。

### 发布沟通与采用支持（P24） {#practice-24}

首批市场对象与工作受到改变的人是否一致？逐群核对沟通和支持。

**定义**　[受影响群体清单](#aws-l194)、[市场进入计划草案](#aws-l198)。

### 定价、销售与客户关系维护（P25） {#practice-25}

客户要求自建部署，原定价格与渠道覆盖这种方式吗？

**发现**　[定价基准报告](#aws-l131)。

**定义**　[商业模式决定](#aws-l169)。

### 委托边界与决策治理（P26） {#practice-26}

从投入、授权到执行方确认，哪一项决定才允许进入下一阶段？

**发现**　[初始项目说明](#aws-l135)、[领导层对问题与目标的共识](#aws-l136)、[获批预算与投入承诺](#aws-l138)、[发现阶段的去留决定](#aws-l139)。

**定义**　[获批的投入理由](#aws-l167)、[签署生效的产品章程](#aws-l168)、[获准采用的需求](#aws-l174)、[跨专业需求确认](#aws-l199)、[定义阶段出口决定](#aws-l200)。

### 交付依赖与偏差干预（P28） {#practice-28}

发现时间不够，先分辨工作量区间变化还是交接日期冲突。

**发现**　[初始项目说明](#aws-l135)。

**定义**　[工作量估算](#aws-l191)、[项目日程草案](#aws-l197)。

### 重要信息转达与更正（P29） {#practice-29}

研讨结论被更正，找谁重核先前据此作出的承诺？

**定义**　[相关方研讨结果](#aws-l196)、[跨专业需求确认](#aws-l199)。

## 发现 {#discovery}

一项机会即使有市场、有预算，也可能要暂缓。先看问题证据能否支持投入，再分清哪些资源已获承诺、哪些决定已经生效。下列二十一项沿用 [AWS 固定流程表的原行号](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L119-L139)。加速安排说明样例在什么条件下允许简化，实际采用时还须核对项目约定和决定权限。

要查一项有条件的投入，先从[可行性初评](#aws-l124)找到还缺的证据，再比对[获批预算与投入承诺](#aws-l138)与[发现阶段的去留决定](#aws-l139)。即使两者都已成立，进入设计与规划还要查[定义阶段出口决定](#aws-l200)。

### 机会说明（L119） {#aws-l119}

工作产物（Artifact）。[产品负责人](./roles.md#role-2)主责。

值得花下一笔调查费吗？从工单、失单、用户反馈和现场观察中找出一类客户，用一句话说清他们的困难和期待的结果。把目前的应对及维持现状的代价，与产品组合的方向、竞争变化和内部能力放在一起看。

用一两页解释为什么是现在。指出改变时机的市场、规则或能力变化，粗估潜在价值和战略意义，列明未知事项、下一步由谁调查以及至少一个放弃条件。发起人据此决定是否资助调查，分析师划定研究范围，设计师和架构师初判用户与实现条件。

**加速安排。** 愿景与预期结果假设合起来已经说清机会时，可省单独文稿。

[原卡 opportunity brief](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/opportunity-brief.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/discover.md#L93-L105)

### 产品愿景（L120） {#aws-l120}

工作产物（Artifact）。[产品负责人](./roles.md#role-2)主责。

三到五年后，用户怎样做今天这件事？结合机会说明、早期访谈、相邻市场、产品组合与发起人的投入方向，用目标用户熟悉的说法写出谁的工作将怎样改变。

说明产品希望达到的市场位置、品类或规模，给出可观察的进展信号，至少举一件明确不做的事。发起人核对战略方向，分析师与设计师据此选择先研究的用户和任务。范围冲突时，排除项能帮助各方取舍。

**加速安排。** 即使首版很小，仍须明确往哪里发展。

[原卡 vision statement](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/vision-statement.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/discover.md#L136-L150)

### 预期结果假设（L121） {#aws-l121}

工作产物（Artifact）。[产品负责人](./roles.md#role-2)主责。

把愿景落实到一群人的行为上。根据机会、初步画像、当前行为基线及求助趋势，写清他们现在怎么做，新增哪项能力后，预期行为会怎样改变。

给出可量化的结果、成功阈值和足以推翻假设的证据。若最终结果要很久才出现，选一个先能观察的信号，说明它与结果的关系。分析师据此选指标，设计师安排调查，测试人员反查接受条件，发起人据反证重估投入。早期信号改善仍须跟踪最终结果。

**加速安排。** 首个可用产品就要检验这项假设，须保留。

[原卡 outcome hypothesis](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/outcome-hypothesis.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/discover.md#L106-L120)

### 商业论证（L122） {#aws-l122}

工作产物（Artifact）。[产品负责人](./roles.md#role-2)主责，[产品发起人](./roles.md#role-1)共同承担。

先用一段话说明拟投什么、需要什么资源以及目标客户将怎样采用。把机会规模、市场、替代方案、价格与可行性风险，连同技术成本和回报模型，放回组织的战略和财务回报要求中比较。

分别列明增收、避支和效率收益的假设，估计三年的建设、运行与机会成本，给出净现值、回收期及至少一项敏感性区间。列出主要风险和触发重估的条件。发起人到定义阶段再确认投入理由，架构师用设计选择校正估算，分析师持续比对实际收益。

**加速安排。** 可先粗估谁会获益、能获益多少，扩大投入前重新评估。

[原卡 business case](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/business-case.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/discover.md#L63-L77)

### 利益相关者分布（L123） {#aws-l123}

工作产物（Artifact）。[产品负责人](./roles.md#role-2)主责，[产品发起人](./roles.md#role-1)共同承担。

最关心结果的人有权否决吗？从机会、战略依据、发起人的判断和既往经历查到具体人员，覆盖有关客户代表、伙伴与监管方。决策人不便联系时，核实已知的代理安排。

逐人标明实际角色、影响力和关注程度，用证据解释其支持、中立、疑虑或阻碍。另列各自能决定或否决的事项以及沟通频率和渠道。项目经理安排沟通，发起人协调阻碍，分析师据此邀请访谈与研讨对象。

**加速安排。** 由单一小组承担且没有外部依赖时可省。

[原卡 stakeholder map](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/stakeholder-map.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/discover.md#L121-L135)

### 可行性初评（L124） {#aws-l124}

工作产物（Artifact）。[产品负责人](./roles.md#role-2)主责，[产品发起人](./roles.md#role-1)、[架构师](./roles.md#role-5)共同承担。

若现有平台能运行，但目标地区不允许所需数据流出，还值得照原范围投入吗？产品负责人汇合发起人的投入意向、架构师的平台判断与成本估算，再查监管和数据风险。

从技术、运行、监管、商业和数据中选择三至五方面，逐项写出红黄绿判断及证据，解释阻碍和解除条件。至少比较一条替代路径，如不做、采购、合作或收小范围。先查哪项高风险或未知问题，要能改变发起人的继续、暂缓或停止选择。分析师据风险取证，架构师在定义时深化待证条件。

**加速安排。** 可先列未知项和短期技术探索安排，扩大投入前补全评估。

[原卡 feasibility memo](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/feasibility-memo.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/discover.md#L78-L92)

### 市场分析报告（L125） {#aws-l125}

工作产物（Artifact）。[业务分析师](./roles.md#role-3)主责。

使用者、采购人和掌握预算的人分别想完成什么？对照访谈与问卷、行业统计、公开披露、相邻产品反馈和初步画像，查明人工替代、地域、渠道和政策时机会怎样影响需求。

注明数据日期及出处，说明怎样从总潜在市场缩到可服务市场，再估计实际可获取的部分。解释客群取舍，至少各列一项驱动和制约，估计方向与量级。发起人判断是否值得进入，产品负责人选首批用户，市场团队研究价格与渠道，分析师保留收益比较基准。

**加速安排。** 面向团队已经服务的熟悉群体时可省。

[原卡 market analysis report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/market-analysis-report.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/discover.md#L154-L170)

### 有证据的问题陈述（L126） {#aws-l126}

工作产物（Artifact）。[业务分析师](./roles.md#role-3)主责，[界面与用户体验设计师](./roles.md#role-4)共同承担。

用用户原话交代谁在什么情况下遇到困难、多久一次、付出什么代价。对照预期结果假设、画像和市场资料，从访谈、日记、相邻产品工单、失单及一线人员的观察，查明用户怎样绕过、改用别的办法或放弃。

注明访谈人数、问卷样本和证据来源，分画像判断严重程度与频率，写清排除了哪些问题。产品负责人据此划首版范围，设计师选旅程与可用性研究任务，架构师可辨出哪些问题仍不宜先定解法。

**加速安排。** 样例允许先访谈五位客户，团队已在该领域开展业务时可省单独陈述。原卡也提醒，单一客群少于八位往往难辨规律。达到人数仍不能保证样本有代表性。

[原卡 validated problem statement](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/validated-problem-statement.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/discover.md#L205-L219)

### 机会规模估算（L127） {#aws-l127}

工作产物（Artifact）。[业务分析师](./roles.md#role-3)主责。

即使问题真实，有多少人能够受益？把市场分群同问题频率、画像、使用行为和价格参照相连，给出可以触及的人数和触达办法。用发起人认可的单位估计单个客户收入、每次节省的工时或减少的工单数。

按财务认可的口径说明三年内的采用进程和渗透假设，列出悲观、预期、乐观三种结果及驱动因素，至少指出一项限制上限的依赖。分析师据此估算回报，发起人与相同投入的其他用途比较，产品负责人据此选择优先服务的群体。

**加速安排。** 主要为获取认识且无需申请资金时可省。

[原卡 opportunity sizing](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/opportunity-sizing.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/discover.md#L171-L187)

### 投资回报模型（L128） {#aws-l128}

工作产物（Artifact）。[业务分析师](./roles.md#role-3)主责。

在什么条件下，原本划算的投入会失去优势？用机会规模、技术成本、价格参照和获认可的内部成本率建立基准，固定采用爬坡、评价期、折现率及期末残值处理。分开一次建设、持续运行、机会与变更管理成本，分别估算增收、避免支出和效率改善。未兑现的节省工时另列，避免重复算成现金流入。

按预期、乐观和悲观情景核增量现金流，求净现值、回收期、盈亏平衡点和适用时的内部收益率。现金流多次变号时，内部收益率可能多解，不能据此单独排序。用敏感性图排列影响最大的三至五项因素，找出改变选择的临界条件。发起人说明资金需求，产品负责人权衡范围，分析师随设计校正并追踪实绩。模型提供测算，商业论证还要解释为何选择这项投入。

**加速安排。** 资金决定不需要正式模型时可省。

[原卡 ROI model](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/roi-model.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/discover.md#L188-L204)

### 用户画像（L129） {#aws-l129}

工作产物（Artifact）。[界面与用户体验设计师](./roles.md#role-4)主责，[业务分析师](./roles.md#role-3)共同承担。

哪些用户的任务和成功条件差异大到需要分别研究？从现场观察、访谈、已有产品的使用与支持数据、问题证据及市场分群中归纳，保留用户自己的目标、困难、替代做法和排除条件。

完整稿聚焦三至五个主要画像。逐个写出称呼、角色、情境、现有工具、任务频率与重要程度、无障碍及辅助技术需要，各用至少一句有代表性的研究原话支撑。分析师据此核对要求和接受条件服务谁，产品负责人排优先级，测试人员按风险选路径，市场人员据此分群。

**加速安排。** 可先锁定一位具体用户，有真实使用数据后再扩展。

[原卡 user personas](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/user-personas.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/discover.md#L223-L237)

### 竞争格局报告（L130） {#aws-l130}

工作产物（Artifact）。[销售与市场专业](./roles.md#role-13)主责。

客户放弃购买后，可能继续用表格或自建工具。把这些间接替代同直接竞品一起查。用访谈、相邻产品的成交和失单记录、分析报告、评价及公开报价，深查最重要的两三个竞品。

逐一比较产品、价格、客群、近期变化、定位和优劣，注明来源与日期。至少纳入一种间接替代，指出一项尚未满足的需求，解释优势为何能保持。发起人据此看市场空间，产品负责人选差异化方向，分析师修订市场估算与论证，销售人员据实比较。

**加速安排。** 尚未围绕具体竞品定位时可省。

[原卡 competitive landscape report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/competitive-landscape-report.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/discover.md#L331-L345)

### 定价基准报告（L131） {#aws-l131}

工作产物（Artifact）。[销售与市场专业](./roles.md#role-13)主责。

两个标价相同的产品，若一个按席位、一个按用量，客户实际付出的代价会差多少？依据竞争资料、画像、问题证据、毛利底线和组合定价惯例，分清标价、折后价与真实成交价，保留来源和日期。

比较按席位、用量、档次或结果收费的普及程度。至少提出一种随客户所得变化的计价单位，用访谈或调查说明付费意愿或分群价格敏感度，给出待验证的区间。分析师估算单位价值，产品负责人和发起人判断商业可行性，市场团队到发布时还要确定价格与套餐。

**加速安排。** 产品尚未变现时可省。

[原卡 pricing benchmark report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/pricing-benchmark-report.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/discover.md#L346-L362)

### 投资回报的技术成本依据（L132） {#aws-l132}

工作产物（Artifact）。[架构师](./roles.md#role-5)主责。

从初步范围、平台费率、设施单价、供应商报价与可行性约束出发，在相同服务条件下比较自研和采购。按量级拆出建设大项，逐个估计上下游集成费用。

把设施、许可、可靠性工程、值班及合规计入运行费用，单列可用性、数据驻留、恢复和规模要求造成的代价，指出哪些技术风险可能让估算变动超过 30%。分析师据此修正回报与论证，发起人判断预算承受力，架构师随定义和设计校正。

**加速安排。** 无正式回报模型时可省单独的技术成本材料。

[原卡 ROI technical inputs](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/roi-technical-inputs.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/discover.md#L241-L257)

### 初步监管风险提示（L133） {#aws-l133}

工作产物（Artifact）。[安全与合规专业](./roles.md#role-6)主责。

从目标地区、客群和数据敏感性查起。按管辖区核数据保护、出口限制、无障碍等要求，用合规清单和类似项目经历找出适用条件不清之处，向法务求证。

分别标明确定、很可能和可能适用的制度与触发条件，特别说明个人、健康、金融和儿童数据的影响。列出行业规则、认证、变化监测要求和定义时须正式法律评审的问题。发起人据此取舍，架构师评估技术与质量约束，合规人员据此细化适用法规清单。

**加速安排。** 仍须查明可能适用的要求。暂未查清的条款保留待判状态。

[原卡 regulatory risk flag](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/regulatory-risk-flag.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/discover.md#L278-L294)

### 数据敏感性初判（L134） {#aws-l134}

工作产物（Artifact）。[安全与合规专业](./roles.md#role-6)主责。

沿候选用户旅程和系统边界追踪拟处理的数据。谁的数据，从哪里来，交给谁，跨过哪些管辖区？结合监管提示，标明涉及的个人、健康、支付卡、财务、凭据或商业秘密等类别，已知时记下总量和流入速度。

按组织规则初分级，至少明确一类禁止纳入的数据。架构师据此筛选部署方式，发起人判断监管影响，安全与合规人员继续建立清单、确认正式分级和评估隐私影响。边界一变，原判据须重新核对。

**加速安排。** 初判须保留，它决定后续哪些工作不能省。

[原卡 data-sensitivity flag](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/data-sensitivity-flag.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/discover.md#L261-L277)

### 初始项目说明（L135） {#aws-l135}

工作产物（Artifact）。[项目经理](./roles.md#role-8)主责。

谁有时间把这次机会查清楚？对照发起人的要求、利益相关者、各专业可用时间和在手任务，约定本次发现的预算、时限、协作办法与决定权限。

写明成员姓名和分工、里程碑及去留决定日期。为最重要的三至五项风险分别指定负责人，列明需发起人、客户或伙伴提供的资料与访问条件。发起人协调资源，参与者及时报障，项目经理据此拟订定义日程。这里的经费只覆盖约定的调查范围。

**加速安排。** 可用一页说明目的、人员、工作和时间。

[原卡 initial project brief](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/initial-project-brief.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/discover.md#L298-L312)

### 领导层对问题与目标的共识（L136） {#aws-l136}

实际结果（Outcome）。[项目经理](./roles.md#role-8)主责。

产品发起人和产品负责人读过机会说明与愿景，并据相关者分布征询必要意见后，能否分别说清同一群用户、同一个问题、投入意图和成功标准？项目经理负责促成并核对这种共识。

双方约定本次发现的边界，记录共同理解和未解决的分歧，明确后续各项决定由谁作出。对外说明时既能交代一致的依据，也能指出争议所在。会议记录可供查证，出席本身不能证明达成共识，形成共识也不代表经费已获批。

**加速安排。** 决定权确实只在小组产品负责人一人时，可省这项协调。

[原卡 aligned leadership team](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/outcomes/aligned-leadership-team.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/discover.md#L313-L327)

### 战略契合说明（L137） {#aws-l137}

工作产物（Artifact）。[产品发起人](./roles.md#role-1)主责，[架构师](./roles.md#role-5)共同承担。

把机会规模和商业论证放进产品组合。结合组织分层目标、组合路线与资金安排以及架构师对平台的评估，说明它服务哪项战略重点或目标与关键结果，预计对哪个组合指标贡献多少。

指出对应的投入、为此放弃的选择，与相邻工作相互促进、互不影响还是冲突。写清战略或市场怎样变化时需要重评。管理层据此协调支持，架构师权衡质量要求及自研采购，项目经理据此处理扩大范围的请求。

**加速安排。** 无需与其他项目竞争组合资金时可省。

[原卡 strategic alignment statement](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/artifacts/strategic-alignment-statement.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/discover.md#L15-L29)

### 获批预算与投入承诺（L138） {#aws-l138}

实际结果（Outcome）。[产品发起人](./roles.md#role-1)主责。

商业论证已量化预期回报，可行性初评已揭示主要成本，财务方认可测算依据。还要确认有权者实际承诺了多少资源，并已将人员、设施及外部开支安排告知相关方。

核对运营和资本支出的授权上限、各角色分阶段投入、资金可支持的期限，以及须再批准的偏差阈值或里程碑。在授权范围内可以发起招聘或采购。人员到岗、采购完成、费用发生须另有事实。即使额度已批，仍要查发起人是否决定继续定义。

**加速安排。** 承诺金额为零也要明确记录，不能把空白解释为零。

[原卡 approved budget & investment commitment](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/outcomes/approved-budget-investment-commitment.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/discover.md#L30-L44)

### 发现阶段的去留决定（L139） {#aws-l139}

实际结果（Outcome）。[产品发起人](./roles.md#role-1)主责。

现在是否值得投入详细定义？产品发起人核对愿景、用户和问题证据、市场与竞争价格、商业论证、回报及可行性、监管与数据风险，再核领导层共识及明确或附条件的投入承诺。

记明继续、否决或暂缓及其依据。继续时交给定义承担者具体风险、条件和各自的负责人。否决或暂缓时说明下一周期如何处置机会。有效的暂缓也完成了这次判断，却不能据此开工。即使决定继续，是否投入设计与规划仍要等定义阶段的出口决定。

**加速安排。** 可省正式评审程序，继续投入仍须明确决定。下一步是定义，不能跳过需求与设计直接上线。

[原卡 Discover exit decision](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/outcomes/discover-exit-decision.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/discover.md#L45-L59)

## 定义 {#definition}

以下三十四项取自 [AWS 产品团队样例的固定版本](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/tree/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define)。L 编号对应[固定流程表](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L167-L200)中的原始行号。先读样例的常规条件，再看项目是否明确采用了加速的最小可行产品（MVP）安排。样例中的角色分工不能给现实中的任何人授权。这里先看四个容易混淆的判断，再查其余成果。编号用于查原文。材料常需相互校正，例如首版范围要参照路线图，路线图也要随已确认的范围调整。不能按编号推定开工顺序。

### 可测试的接受条件（L175） {#aws-l175}

**交出什么。** 工作产物（Artifact）。业务分析师（Business Analyst）主责，质量与测试人员（QA/Tester）共同承担。双方把要求写成可观察、可判定的条件。起草时可用需求、流程、非功能要求、业务规则草案和对可测性的意见。即使需求还在评议，也能先写出相反的例子，检验双方是否理解一致。

**怎样判断够用。** 每项条件有自己的标识，能追到需求标识。写明使用者、数据、起始状态、触发动作和可以观察到的预期，覆盖正常、拒绝与边界情况。涉及性能，写清阈值或容差及其适用条件。分清各项覆盖的功能、质量及监管要求。可用“给定、当、那么”表达，也可采用能给出同等判断依据的形式。

**谁依它继续。** 测试人员据此设计试验，开发人员检查实现，产品负责人据约接收增量，安全与合规人员追查控制是否得到检验。主张“切换后仍然方便”还不足以裁判。能据此判定一次切换，也不说明有权者已经采用这项要求。样例的加速安排仍要求有可验证的接受条件。

[原卡 Testable acceptance criteria](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/testable-acceptance-criteria.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/define.md#L226-L240)

### 获准采用的需求（L174） {#aws-l174}

**发生了什么。** 实际结果（Outcome）。相关方评议并迭代了草案，有权者采用了特定版本，后续工作有了共同依据。业务分析师主责组织这项工作，解决或记明各方提出的疑问。负责整理的人能否作最后决定，须另查其职权。

**怎样核实。** 找到批准所指的确切版本。每项功能要求至少关联一项接受条件，非功能要求可追到相应文件且已有覆盖，明确一同公布的排除范围以及此后修改要求的办法。批准旧稿的记录无法单独证明新稿已经生效。

**用到哪里。** 设计、细化接受条件、测试和用户验收据此对齐范围。项目若采用样例的加速安排，这一项可简至产品负责人（PO）接受待办列表，仍要辨得出所接受的内容。要知道执行各方能否承担，还须查下一项。

[原卡 Approved requirements](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/outcomes/approved-requirements.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/define.md#L260-L275)

### 跨专业需求确认（L199） {#aws-l199}

**发生了什么。** 实际结果（Outcome）。将按这组要求实际执行的各个角色已经评议并确认，自己能在所述条件下交付所承担的部分。原卡主责栏的 All roles 指这些执行角色共同承担这项结果，不另设一个角色。先取已获准的要求，核非功能要求与监管范围，再看已经摆明的依赖和估算。若条件仍未知，就要把受影响的承诺留待查明。

**怎样核实。** 从要交付的各部分反查实际执行角色。工程、测试、可靠性、安全、支持或销售，谁在这件事上承担工作，就查到谁。逐一核对具名签认、日期、所据版本和承担范围，保留每项附带条件与保留意见。评议中提出的疑问要能查到解决结果，或由适格者接受的处置。任何必需的执行角色都不能漏掉。照抄十四类角色名册，既可能多找了无关的人，也可能遗漏真正接管服务的人。

**三处用例。** 查[签认与保留条件](../chapters/requirements.md#reservations)，看各方对当前版本承诺了什么、还缺哪些条件。查[是否可以转入设计](../chapters/requirements.md#design-entry)，看为什么即使全部签认，投入仍可能暂缓。查[换任后原签认的效力](../chapters/organization.md#role-signoff)，看谁当时有权确认、换人后哪部分需要重核。前任的有效意见可作依据，继任者不能借前任的署名扩大承诺。

**怎样使用结论。** 有了这项共同确认，可以据此评议定义阶段的出口。即使各方全签，出口仍可暂缓。只有实际采用样例的加速安排时，才可由 PO 和技术负责人两方签认满足这一项。两人签认不能解除真实存在的法定义务或补足缺失的授权。

在[本书 1.0 的实践中](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/development/practices.md)，需求澄清与基线维护（P06）据此问能否交给下游，用户评价与成果接收（P18）问接受了哪部分，委托边界与决策治理（P26）问谁有资格承诺，重要信息转达与更正（P29）问条件改变应通知谁。四种用途共用这一项事实。

[原卡 Cross-role requirements sign-off](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/outcomes/cross-role-requirements-sign-off.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/define.md#L582-L596)

### 定义阶段出口决定（L200） {#aws-l200}

**发生了什么。** 实际结果（Outcome）。样例由产品发起人（Product Sponsor）主责，与架构师共同判断是否可以进入详细设计和规划。先查定义所需产物是否齐备、各执行角色是否已确认、投入的商业论证是否已获认可、经营模式是否已有决定。

**怎样核实。** 记录两方参与者与决定理由，分清继续、不继续或暂缓。更新决定当时的风险与依赖，列出启动设计前须满足的条件。允许继续时，要让接手人明白获准范围、预算与约束。若暂缓，交清补什么事实、谁能据此重新判断。即使决定允许继续，尚未满足的先决条件依然约束行动。

**裁剪的边界。** 采用该样例的加速安排时，这项决定可以简至一次明确的“可以建设”。仍要核说话人的职权和这句话覆盖的工作。不能把技术人员说“做得到”解释成准予投入，更不能据此推定准予对外开放。

[原卡 Define exit decision](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/outcomes/define-exit-decision.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/define.md#L60-L76)

### 获批的投入理由（L167） {#aws-l167}

实际结果（Outcome）。[产品发起人](./roles.md#role-1)主责。

范围变了，原先的投入理由还成立吗？把发现阶段的证据代回测算，检查单位经济性和敏感区间。财务认可方法后，产品发起人还要指明确认的是哪一版、什么数值意味着继续、转向或停止，以及由谁追踪实际差异。获批后才有比较基准，兑现多少要另看实绩。

范围、价格或退出时点一变，追踪人要重算影响，再交发起人判断是否改变投入。

**加速安排。** 可只复核最初的粗估和依据，仍须知道谁确认了什么。

[原卡 approved business case](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/outcomes/approved-business-case.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/define.md#L30-L44)

### 签署生效的产品章程（L168） {#aws-l168}

工作产物（Artifact）。[产品发起人](./roles.md#role-1)主责，[产品负责人](./roles.md#role-2)共同承担。

遇到预算与范围冲突，靠哪一份约定决定谁能取舍？从[章程草案](#aws-l195)核到生效版本，把业务目标、衡量办法、明确排除项、核心团队、范围与经费期限同决策人、升级途径连起来。单一团队没有跨组织承诺时可省独立章程，仍须知道谁有权作决定。

要能点到具体举措、产品发起人、产品负责人和核心团队，说明治理节奏及升级路径。项目经理据此安排日常协调，财务人员据此追踪经费。

**加速安排。** 单一团队且没有跨组织承诺时可省去独立章程。

[原卡 signed product charter](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/signed-product-charter.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/define.md#L15-L29)

### 商业模式决定（L169） {#aws-l169}

实际结果（Outcome）。[产品发起人](./roles.md#role-1)主责，[产品负责人](./roles.md#role-2)、[架构师](./roles.md#role-5)共同承担。

相同定价若从托管转为客户自行部署，运维、升级和支持由谁负担可能全部改变。先比较竞品和价格依据，再核部署方式、计价单位和销售渠道，说明如何改变投入测算。把三方一致的结论记到对应版本上。至此商业目标已定，实际交付能力还要另查。

把按席、按用量或分级等计价假设交给定价方，架构、市场、法务据同一选择核查可交付条件及合同影响。

**加速安排。** 首版无商业化安排时可省这项商业决定，技术上仍须交代怎样交付。

[原卡 commercial model decision](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/outcomes/commercial-model-decision.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/define.md#L45-L59)

### 产品路线图（L170） {#aws-l170}

工作产物（Artifact）。[产品负责人](./roles.md#role-2)主责。

先后顺序应当经得起追问。近期、下一步和远期各主题解决谁的问题？依据何种假设期待哪项指标变动？标出把握程度、平台和跨项目依赖、改序触发条件、暂缓事项及理由。用版本和日期核对变化。市场团队可据此准备，客户交付日期仍须另查承诺。

综合章程、首版范围、指标和能力缺口，写清近期不纳入什么以及理由，便于产品发起人比较不同举措的投入次序。

**加速安排。** 可只覆盖首版与后一至两次迭代。

[原卡 product roadmap](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/product-roadmap.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/define.md#L108-L122)

### 关键绩效指标定义（L171） {#aws-l171}

工作产物（Artifact）。[产品负责人](./roles.md#role-2)主责，[产品发起人](./roles.md#role-1)共同承担。

比较两次采用率，先核对计算口径。为每项关键绩效指标（KPI）写明名称、业务含义和精确计算公式，说明分子、分母各统计什么，分别适用哪些过滤条件。列明分群、所需事件、数据源、刷新频率和最大延迟，写明目标和各档判断阈值、维护人与改口径的批准者。指标换算前后若人群不同，不能直接宣称产品带来改善。

从预期结果、用户分群和现有数据能力反推哪些事件需要采集。产品发起人据各档阈值判断进展，开发人员据此安排采集。

**加速安排。** 即使只做首版，也要明确评价它的指标。

[原卡 KPI definitions](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/kpi-definitions.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/define.md#L78-L92)

### 最小可行产品范围（L172） {#aws-l172}

工作产物（Artifact）。[产品负责人](./roles.md#role-2)主责，[产品发起人](./roles.md#role-1)共同承担。

一次首版可以检验哪项假设？选定主要用户和一两条必须跑通的路径，列入选能力及其深度、暂不做的理由和后续归属。留下性能、可靠性、可访问性底线与继续、转向、停止判据。首版范围和路线图相互校正，范围缩小不能把关键路径截断。

把已核实的问题、用户特征、技术可行性和章程放在一起。测试据此集中核关键路径，市场据排除项判断首发不能承诺什么。

**加速安排。** 首版也必须说清本次检验的范围。

[原卡 MVP scope statement](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/mvp-scope-statement.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/define.md#L93-L107)

### 需求文档（L173） {#aws-l173}

工作产物（Artifact）。[业务分析师](./roles.md#role-3)主责。

先按编号从每项需要追到使用者、任务和原始证据，再看要产生的结果、优先次序、首版归属、业务规则、假设、约束和依赖，关联相应验收条件及质量要求。需求有变须能还原理由。文档可供估算与评议，哪一版已生效另查 [获准采用的需求](#aws-l174)。

可从范围说明、流程、访谈和研讨中辨明业务规则及政策来源。设计据此划边界，测试据此查覆盖，业务分析师跟踪预期收益。

**加速安排。** 可用待办中的用户故事或接受条件表达。

[原卡 requirements document](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/requirements-document.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/define.md#L192-L208)

### 数据清单与分级（L176） {#aws-l176}

工作产物（Artifact）。[业务分析师](./roles.md#role-3)主责，[架构师](./roles.md#role-5)共同承担。

要决定一笔数据能存在哪、能留多久，先查来源、用途、责任人和上下游，按组织规则逐项分级，标出个人、健康、支付及其他敏感要素，核合法依据和用途限制、保留期、驻留与跨境要求，写清未决理由。架构师可据此比较方案，正式确认还要查 [确认数据分类](#aws-l190)。

结合业务步骤、适用法规和实际系统流向说明判断理由。开发据此设定脱敏、日志和到期处理条件。

**加速安排。** 可先列首版触及的个人与敏感数据，扩大使用时再补全清单。

[原卡 data inventory & classification](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/data-inventory-classification.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/define.md#L158-L174)

### 需求追溯矩阵（L177） {#aws-l177}

工作产物（Artifact）。[业务分析师](./roles.md#role-3)主责。

规则一改，有哪些测试和已交付版本受影响？从来源逐项连到需求、非功能要求、设计、判据、测试、发布和预期收益，也要从测试反查依据。标出合规重点、更新时间、维护者以及拒绝、延后或排除的理由。尚未产生的下游证据留明缺口，不能拿计划冒充覆盖。

从需求、判据、法规及两类测试覆盖关系交叉核对。变更时，质量人员据此划回归范围，项目经理协调依赖，审计方追到原始义务。

**加速安排。** 待办工具已有完整追溯关系时可省独立矩阵。

[原卡 traceability matrix](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/traceability-matrix.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/define.md#L243-L259)

### 解决方案建议（L178） {#aws-l178}

工作产物（Artifact）。[业务分析师](./roles.md#role-3)主责，[架构师](./roles.md#role-5)共同承担。

建议采用某方案前，把维持现状也放入比较。常规路径至少评估三个选项，交代成本、获益时间、适配、风险与自主控制的权重，每个评分给依据，解释淘汰理由及可行方案的总拥有成本。保留异议与成立条件，交给有权人作自研或采购取舍。

比较的起点是能力缺口、可行性、质量目标、商业模式和成本依据。架构师深化可行选项，项目经理排依赖，财务核算预算与折旧。

**加速安排。** 可用一段写清选什么、为什么。

[原卡 solution recommendation](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/solution-recommendation.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/define.md#L209-L225)

### 业务流程模型（L179） {#aws-l179}

工作产物（Artifact）。[业务分析师](./roles.md#role-3)主责。

判断一次流程调整是否值得，先从观察、访谈和现有规程还原现状的痛点、耗时与出错路径，再画出目标流程和可量度的改进。按用户、系统、伙伴分清动作、交接数据、触发规则，覆盖正常、替代和异常处理。目标图表达预期，运行效果另查。

注明交接点传哪些数据、由哪条规则决定去向。架构师查承载系统，产品负责人选改造范围，支持团队准备异常处置。

**加速安排。** 不改变现有业务流程时可省。

[原卡 process models](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/process-models.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/define.md#L175-L191)

### 系统与流程映射（L180） {#aws-l180}

工作产物（Artifact）。[架构师](./roles.md#role-5)主责。

沿每个业务步骤查谁处理、哪些系统读写什么、哪里仍靠人，区分自有、伙伴和供应商的系统边界，核对实际服务承诺。把能改的范围同只能协商的依赖分开，给集成缺口和备选做法；流程图里画出一次调用并不表示对方已承诺配合。

用应用目录、数据清单和服务约定逐步核实。架构师据此设计集成，开发人员估工作量，安全与合规专业定位权威记录。

**加速安排。** 无流程变化需要映射时可省。

[原卡 system-to-process map](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/system-to-process-map.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/define.md#L310-L326)

### 变更影响分析（L181） {#aws-l181}

工作产物（Artifact）。[业务分析师](./roles.md#role-3)主责，[架构师](./roles.md#role-5)共同承担。

受影响的人换了什么做法？对照现状与目标逐群说明，分清系统新增、变更、退役及其政策、合同和规程影响。列出培训、支持、沟通顺序，以及即使做完培训仍无法适应的风险和责任人。受众名单只能告诉团队要找谁。

结合系统映射、相关方意见和实际支持安排判断。项目经理据此排序沟通，产品发起人据此评估组织还能承受多少变化。

**加速安排。** 首版不影响下游系统时可省。

[原卡 change impact assessment](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/change-impact-assessment.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/define.md#L143-L157)

### 能力差距分析（L182） {#aws-l182}

工作产物（Artifact）。[业务分析师](./roles.md#role-3)主责，[架构师](./roles.md#role-5)共同承担。

把目标流程拆到具体所需能力，与已有能力逐项对照。完全缺失、部分满足、重复建设、容量不够，处理办法不同。记录自研、采购、合作、推迟或扩展复用的理由，估出投入、具备所需能力的时间和外部依赖，供选型与排序。

对照系统映射与技术可行性结论，核实声称能复用的能力是否确实可用。产品发起人据此辨认投入边界。

**加速安排。** 现有能力足够时可省。

[原卡 capability gap report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/capability-gap-report.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/define.md#L126-L142)

### 技术可行性结论（L183） {#aws-l183}

工作产物（Artifact）。[架构师](./roles.md#role-5)主责。

把每项功能和质量要求放回真实平台、集成和数据约束下，给出可行程度与理由。已经降低的风险要能引用试探或原型结果；无法照原文满足的项给出修订建议；未解的中高风险要有缓解办法。技术可行不改变获准的需求。

要对照既有架构、系统映射、平台容量和演进计划，列出设计时还要查的假设。业务分析师据此提修订，项目经理评估改序影响。

**加速安排。** 可只说明风险最高的假设及首版如何检验。

[原卡 technical feasibility findings](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/technical-feasibility-findings.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/define.md#L327-L343)

### 非功能需求文档（L184） {#aws-l184}

工作产物（Artifact）。[架构师](./roles.md#role-5)主责，[业务分析师](./roles.md#role-3)共同承担。

同一个响应时间目标适用于哪些服务、用户、层级和地域？按编号注明类别、目标数值、容差、测量方法和来源，并把目标追到业务或监管理由。明确成本、依赖及与其他目标冲突时的取舍。这样设计、观测与回归才在检验同一件事。

从业务指标、现有服务表现、数据分级及法规推导。架构师安排接口和存储，开发人员设计观测，测试选择性能、韧性和安全检验。

**加速安排。** 可聚焦首版实际流量与数据敏感性涉及的要求。

[原卡 NFR document](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/nfr-document.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/define.md#L293-L309)

### 依赖清单（L185） {#aws-l185}

工作产物（Artifact）。[架构师](./roles.md#role-5)主责，[项目经理](./roles.md#role-8)共同承担。

每项依赖都有编号、类型、相关要求、内部负责人和具体对接人。说明最迟何时要用、把握有多大、拿不到时哪一步受阻、延误时能怎样替代。只写一个供方名称不能用于安排联调，列入清单也不能证明接口已交。

沿系统映射、能力缺口、平台承诺、供应商合同和法规追到受影响的要求。项目经理跟踪与升级，发布经理据此安排集成窗口。

**加速安排。** 仍须把可能卡住交付的依赖列明。

[原卡 dependency list](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/dependency-list.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/define.md#L278-L292)

### 适用法规清单（L186） {#aws-l186}

工作产物（Artifact）。[安全与合规专业](./roles.md#role-6)主责，[业务分析师](./roles.md#role-3)共同承担。

先查活动和数据落在哪个管辖范围，什么事实触发哪一条规则。逐项分清适用和排除条款、证明与审计频率、个人权利和响应期限、须向供应商传递的义务及待法律裁定的问题。合规范围不能因交期短而自动变小。

对照数据清单、敏感性判断和早期监管线索，疑义交法律专业人员。架构师据此决定地域、加密和日志，业务分析师记录要求的来源。

**加速安排。** 首版也须查清适用范围。缩短交期不改变适用的义务。

[原卡 applicable-regulations list](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/applicable-regulations-list.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/define.md#L347-L363)

### 安全控制要求（L187） {#aws-l187}

工作产物（Artifact）。[安全与合规专业](./roles.md#role-6)主责。

把法规、标准、内部政策或威胁转成可检验的控制要求。逐项给编号、责任角色、实现方式或标准、证明材料及核验办法，说明减弱后还剩什么风险。选了一个库不能单独证明控制有效。

对照数据清单、隐私风险、质量要求及威胁，写明每项控制的编号和名称。架构师选用合适模式，开发落实，测试设计用例。

**加速安排。** 触及敏感数据时必需，否则样例允许简化到平台标准控制。

[原卡 security control requirements](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/security-control-requirements.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/define.md#L398-L414)

### 控制与测试覆盖关系（L188） {#aws-l188}

工作产物（Artifact）。[安全与合规专业](./roles.md#role-6)主责，[质量与测试人员](./roles.md#role-10)共同承担。

从每个控制编号反查原要求和相应测试，列明类型、执行环境与频率、证明材料的位置。分清自动检查、人工核验与证明，缺覆盖处指定补救办法。与 [测试与需求覆盖关系](#aws-l192) 可共享一次试验，但必须各自说明它证明了哪条控制和哪项需求。

先核质量策略和流水线能实际留下什么。安全与合规专业据此准备审计；预发布环境的通过记录不能直接证明生产环境同样有效。

**加速安排。** 仅使用平台默认控制时可省独立映射。

[原卡 control-to-test coverage map](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/control-to-test-coverage-map.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/define.md#L364-L380)

### 隐私影响评估（L189） {#aws-l189}

工作产物（Artifact）。[安全与合规专业](./roles.md#role-6)主责。

沿数据流图找出处理对象、类别、目的、合法依据和跨境流向，论证必要性与相称性。按对个人的实际危害评估严重程度，使每项缓解措施可追到控制，并记录咨询意见与具名风险责任人对剩余风险的签认。分过级仍须判断是否真的需要处理。

先取数据清单、适用法规、处理流程和控制要求。核对重新识别、画像及无法访问等风险，记录法律或数据保护咨询。产品负责人据此缩减收集范围，架构师落实保护措施。

**加速安排。** 首版处理个人数据时必需。

[原卡 privacy impact assessment](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/privacy-impact-assessment.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/define.md#L381-L397)

### 确认数据分类（L190） {#aws-l190}

实际结果（Outcome）。[安全与合规专业](./roles.md#role-6)主责。

数据清单与初分级可查、相应法规仍适用、隐私评估已启动或完成后，安全与合规专业逐项确认级别，逐级核监管触发条件、处理规则、期限和地域，留下与该版对应的签认。架构师据此选择存储和传输路径；分级确认不单独授权新增用途。

具体设计存储、访问及传输时，沿同一版本查明哪些控制必需、哪些地点可用。

**加速安排。** 首版也须确认数据分类。下游的存储、传输和防护选择取决于这项判断。

[原卡 confirmed data classification](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/outcomes/confirmed-data-classification.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/define.md#L415-L429)

### 工作量估算（L191） {#aws-l191}

工作产物（Artifact）。[开发人员](./roles.md#role-9)主责，[项目经理](./roles.md#role-8)共同承担。

按需求或较大工作给出区间、把握程度及假设，用相近工作的实际吞吐量和可用人员校正。写清集成、迁移、培训和加固哪些未算，无法可靠估计的先安排探查，汇总时交代预留依据。项目经理可据此排期，资源是否已经落实要另查。

对照需求、质量目标、可行性和能力缺口；产品发起人核投入，架构师优先安排能缩小估算区间的试验。

**加速安排。** 首版事项可先按大、中、小估相对规模。

[原卡 effort estimates](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/effort-estimates.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/define.md#L502-L516)

### 测试与需求覆盖关系（L192） {#aws-l192}

工作产物（Artifact）。[质量与测试人员](./roles.md#role-10)主责。

从每项需求和判据反查测试编号、类型、环境与数据条件，逐项区分完整覆盖、部分覆盖、未覆盖和豁免，未覆盖的要评估风险。一次通过只说明所用条件下的测试结果，不能据此推断所有要求已覆盖。

结合测试策略、自动化能力和安全控制覆盖，写清豁免理由及数据限制。开发人员在合入前查遗漏，发布经理关注关键路径，业务分析师更新追溯关系。

**加速安排。** 测试本身已完整表达接受判据时可省独立映射。

[原卡 test-to-requirement coverage map](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/test-to-requirement-coverage-map.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/define.md#L520-L536)

### 支持流程模型（L193） {#aws-l193}

工作产物（Artifact）。[客户支持与客户成功专业](./roles.md#role-14)主责。

沿用户求助的实际路径明确受理渠道、分流条件、各级支持职责，按严重度和合同层级区分服务目标。交到工程和可靠性岗位时要有具体接手人，资源、工具、知识维护、培训及人员安排能支撑预计负荷。写完流程还要另验真实可用性。

从用户特征、目标流程、服务指标和预计求助量核容量。项目经理安排支持准备，技术写作者规划说明，产品负责人找出可通过改进产品消除的求助。

**加速安排。** 首版没有对外支持工作时可省。

[原卡 support process model](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/support-process-model.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/define.md#L560-L576)

### 受影响群体清单（L194） {#aws-l194}

工作产物（Artifact）。[项目经理](./roles.md#role-8)主责。

按群体列明职能、规模、工具、流程、报酬或政策的实际变化，判断接受或抵触的风险。分别决定告知、协商、参与或合作的方式和节奏，确定培训需要与具体联系人。发出通知只能证明已发，仍需另查谁受到影响。

从变更影响、目标流程、相关方与以往发布经验查起。项目经理据此组织告知，支持和市场人员准备培训，业务分析师核实变更成本。

**加速安排。** 首版仅面向已明确的共创伙伴群体时可省。

[原卡 affected-audiences list](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/affected-audiences-list.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/define.md#L433-L449)

### 章程草案（L195） {#aws-l195}

工作产物（Artifact）。[项目经理](./roles.md#role-8)主责。

起草时注明举措、产品发起人、负责人、团队、范围及非目标、预期结果、指标、经费和期限。提出拟议决定权与治理节奏，列出风险、假设、待决问题和签署前实际征询对象。保留供审定的稿；生效及决定权还要核 [签署生效的产品章程](#aws-l168)。

从投入理由、战略关系、路线图和首版范围核对假设。架构师和安全与合规专业看风险，产品发起人审定或退回，产品负责人核对自己将承担的责任。

**加速安排。** 产品章程可省时草案也可省。

[原卡 charter draft](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/charter-draft.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/define.md#L450-L464)

### 相关方研讨结果（L196） {#aws-l196}

工作产物（Artifact）。[项目经理](./roles.md#role-8)主责。

研讨留下可接手的记录，列日期、到会和缺席者。决定须有负责人和生效时间，分歧要有去向，行动须有承担人和期限，写清涉及章程、需求或计划的哪些变动。原名含 outcomes，交付对象是这份记录，不能据记录推断行动已经执行。

对照预读材料、在议的需求、章程和既往决定，列明待调查问题。项目经理跟进行动，业务分析师和架构师核实修订，相关方可据此纠正误传。

**加速安排。** 日常工作会已经形成共识时可省专门研讨。

[原卡 stakeholder workshop outcomes](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/stakeholder-workshop-outcomes.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/define.md#L482-L498)

### 项目日程草案（L197） {#aws-l197}

工作产物（Artifact）。[项目经理](./roles.md#role-8)主责。

把估算、资源日历、外部日期和依赖放在一起，列各阶段预计时长、里程碑窗口、关键路径和交接负责人，说明资源重叠、关键假设及可能延误的原因。项目经理据此协调资源，仍须在规划时核实可用性与实际承诺。

还要对照能力缺口与监管期限。产品发起人判断窗口是否可行，架构师识别瓶颈，业务分析师安排何时进一步澄清。

**加速安排。** 可先排随后两次迭代的顺序。

[原卡 draft project schedule](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/draft-project-schedule.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/define.md#L465-L481)

### 市场进入计划草案（L198） {#aws-l198}

工作产物（Artifact）。[销售与市场专业](./roles.md#role-13)主责。

依据用户与市场证据、范围及竞争和价格比较，写出定位、主要信息、优先接触的客群和渠道。说明价格和组合假设、发布节奏、销售准备和竞争应对，列清定稿前仍要验证什么。支持团队可据此估量负荷，不能拿草案向客户承诺。

对照路线图与可用推广资源。产品负责人据此安排产品组合，产品发起人评估商业可行性，市场人员进一步核定价格与推广材料。

**加速安排。** 封闭测试或内部发布时可省。

[原卡 draft GTM plan](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/artifacts/draft-gtm-plan.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/define.md#L540-L556)
