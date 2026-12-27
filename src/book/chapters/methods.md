# 怎样选择并检验专业方法

产品团队怎样选取合适的专业方法，使各项结果不仅局部正确，而且能够顺畅交给后继使用？如果方法各自合理、实际输入和结果却不相容，连正确的专业判断也无法形成可靠的整体。反过来，真正明确目的、依据、适用边界和交接关系，就能在已有成熟方法中选择，而不必为每个产品重新发明一套过程。

## 先找出两种做法会在哪里分开 {#purpose}

[通用工程体系](./engineering.md#capability)提供可以独立采用的知识、规范、实践、工程资产及实际实施和治理能力。专业实践（Professional Practice）面向反复出现的一类具体专业问题，有自己的目的、适用条件、投入和可检验结果。**专业方法（Method）**组织为了取得某个专业判断所需的对象、依据、活动及推导方式；技术（Technique）则是其中用于取得或处理特定证据的手段。规程规定实际行动应当遵循的约束，工具实现或辅助一部分行动。实际活动（Activity）由真实承担者在具体条件下发生，不能与方法说明、工具调用和工作项的持久身份混为一谈。

方法选得好，可能让专业人员较少猜测、独立辨别差异、复用他人经验。选错方法也可能令一个工程团队更加高效地走向错误目标。

[本书 #19](https://github.com/irideas/product-agent-team-book/issues/19) 的失守和后续真实 #21 自然纳入，展示了一个有必要区分不同解释的实际问题：是已登记工作脱离共同工作集，还是根本漏识别了应做的工作；是原规范缺必要的执行保障设计，还是实际控制机制能够用却没有履行？应从原业务范围、工作项的身份及真实入口取得独立预期，而不从当前看板有几件事判断完整。后来真实 [#48](https://github.com/irideas/product-agent-team-book/issues/48) 的重构按原生工作关系、必要工程配套、实际阶段完整范围三个专业结果来组织。具体因果和接收界面见[工作管理实例](./work.md#book-handoff)。

[PSTACK Reframe](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/reframe/SKILL.md) 提供从真实原意、专业对象和不相容解释重新陈述问题的办法。实际还没有认清目的时，应先调查原始信息和相关专业知识，查会改变决定的证据。产品方向存在实质分歧时由有权方取舍；若目的已经明确但需要选择实现，比较各方案实际适用条件、正确性、风险和代价；若方法已经选定而执行效果尚不明确，重点取得真实结果并定位差异。不要因为手边有某个技能，就把所有任务定义成它认识的问题。

[PSTACK Architect](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/architect/SKILL.md)从实现前实际受影响的调用链入手，比较不同类型、接口、模块边界和状态的唯一责任，识别变更或共享状态实际如何影响各方，而不先写代码证明首选方案。[Interrogate](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/interrogate/SKILL.md)从有效约定独立找能推翻设计的真实条件；仅有设计材料时指出疑点和待查实际条件，必须以真实执行及实际失约证据才能称为重现故障。专业质询结果与后续修复委托分开，不因研究取得施工权限。

可用的专业比较也不意味着模仿某一来源的协作方式。[PSTACK Arena](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/arena/SKILL.md)采用真正独立的候选与交叉评判；比较时需共享实际问题、适用范围、约束及独立准则，保留真正影响选择的分歧、适用边界和落选理由。若合并候选的长处改变了实际设计，即须重新评价组合。被合并的建议如果各自正确却采用不同专业对象、条件或候选身份，仍须把实际输入输出重新对齐，并由有权者确认选定要求；对真正需独立检验的性质先确定可拒的相应预期，而不是让现有各方已有的测试共同通过便接受组合。没有适任、许可或真实独立条件时，只能说明实际做了哪种专业比较，不冒称采用完整原法。同一团队中多个成员采用同一未经独立核查的提示或候选预期，不自然构成独立检验。

## 从共同的专业对象组合方法 {#composition}

这里的问题不是把若干技能串起来，而是选出足够的专业实践，组合成适合实际对象的工程方法。应先区分各方法解决的问题、需要的输入、活动和可交付结果，再从共同对象核其是否真正能够协作。

[OMG Essence 1.2](https://www.omg.org/spec/Essence/1.2/PDF) 第 9.3.2.12 节关于方法的定义，提供以共同 Kernel（内核）与所选 Practices（实践）构成 Method 的成熟思路。共同内核是一套跨方法可理解的专业基础，关注机会、利益相关者、需求、软件系统、工作、团队、工作方式等软件工程基本关注对象（Alpha）；其状态反映有关对象所具备的条件，活动空间表示需要做的工作类型。Alpha 与实际工作项、状态或文件并不一一对应：工作项的某个状态不能替需求、系统或团队的真实状态。活动空间也不要求每支团队按照同一固定顺序执行九步。共同基础帮助实践交换可理解的实际结果。所选实践各自的目标应共同贡献于真实整体目的，输入和结果互相适用：不能只要求局部结果看起来都正确，实际组合还须足以完整支持已经确定的整体目的。这是[冻结 1.0 的方法依赖研究](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/engineering/assets.md#L106-L114)及[实际产品的组合原义](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/development/engineering.md#L160-L174)。这里汲取的是组合思想，不宣称本书实施了 Essence 标准或将其方法定义等同于本书所有专业方法。

[OMG SPEM 2.0](https://www.omg.org/spec/SPEM/2.0/PDF) 第 14.2 节 Method Configuration 从方法插件、包及分类等选择所需方法内容和过程。它说明如何形成适用的方法配置，并强调选择和输出时处理真实依赖。机械删除某个包会使其他内容所引用的角色、工作产品或任务无法取用；只把所有方法全集照搬到每个产品又会造成负担。实际采用应伴随取舍依据、引用关系、结果接口及合法替代条件；没有足够专业依据，不能把外部方法的所有活动和角色复制成自己的过程或岗位。

### 方法组合的一般构成 {#method-interfaces}

一项真实方法的交接可以由下列关系理解：

| 方法之间交什么 | 需要独立判断什么 |
| --- | --- |
| **共同对象与语义** | 已有权确定的要求、受检候选、实际结果及状态是否是同一个对象？若一方法只输出命令成功，后一方法需要独立预期和实际受检物，虽同称“测试结果”也不相容。 |
| **目的及应保护的性质** | 设计的承诺和取舍、实现的实际行为、验证的专业判断是否共同贡献于真实产品目的？前者不能代后者，实际发布和运行责任也不同。 |
| **活动、承担者、资源及依赖** | 适任者能否取得必要的前件与真实环境；哪些步骤独立、哪些必须等特定输入、评议或共享资源？真实条件决定并行，不因画图方便预置次序。 |
| **独立可用的输出** | 是否交同一固定原件、版本、适用范围、独立判据和实际余责，供下一承担者取得、判断并继续？仅有步骤说明或作者自报，不是前件成立。 |

例如产品的有效要求及设计方案交给验证专业人员时，可观察条件是共同接口而非当前实现值；设计者说明真实目的与可能影响判断的专业性质，独立测试分析者从有效依据查确切判定规则、推不同条件下预期及覆盖，实际执行者选择能观察该性质的合法入口，必要时由设施维护者保真正可用条件。后续使用方需要能够核同一受检对象及查明是否符合实际承诺，不将只证明接口可用的事实当产品确认或有权接收。若真实专业定义变化，应先核新源的实际效力及受影响的消费者，再判断旧验证资产哪些仍适用。详细[测试方法及独立职责](./acceptance.md#test-design)说明了怎样由Test Basis、Test Oracle推动具体Expected Result与观察，方法组合不把其中任一项冒完整产品结果。

本书实际正式制造、验证与发布的交接体现这些区别。[#66](https://github.com/irideas/product-agent-team-book/issues/66) 的正式制造以真实有效的已接受主干为输入，制造固定的可复取原物并给出身份、制作时点和实际目录内容；[#67](https://github.com/irideas/product-agent-team-book/issues/67) 使用同一正式原物，独立读取实际产品及合法运输物，交可用于放行判断的真实同物证据；[#68](https://github.com/irideas/product-agent-team-book/issues/68) 在实际许可和真实必要前件成立后，使用户可从正式入口取用该受验原物，并核实际在服。这三项各产生实际有意义的结果。Build 时点、制品身份、运输包装身份及公开服务身份必须分别保留、真正关联；重构一个看似相同的新产物不能冒被检原物。共同的专业事实沿实际交接传递，不是三个候选各自复制同一份说法。[#69](https://github.com/irideas/product-agent-team-book/issues/69) 的真实运行承接另说明后续运行责任不能由发布活动替代。工具选型来自本书当时实际环境，不是其他产品共同方法的必要工具条件。按本书后续[#107](https://github.com/irideas/product-agent-team-book/issues/107)明确的当期职责，自 Verify 起 Product Owner Team 的 Delegate 小组主导独立产品评价、受理、真实回返及此后产品放行评价、反馈和改进判断，Product Agent Team 保独立工程技术验证、实际交付和运行工程责任；具体有权决定和操作仍按真实授权（见[两队共同职责](./organization.md#two-teams)），不倒改上述历史工作，也不要求其他采用者复制本书岗位。

### 对实际条件裁剪并维护组合 {#tailoring}

采用方法时应先确认被保护的义务以及实际对象，选择相称且有依据的方法及所需资产。有的目标不需要某种复杂技术，可省去它；有的义务适用但有等效实现，可在有权边界内采用另一方法且保持其可证明性质。一个专业方法所引用的有效输入、角色能力、资产和实际验证仍需保留。方法被裁剪、换版或局部替代后，要查真正受影响的消费者，明确仍适用的结果和需重新取得的证据。若有效约定明文规定全量回归、独立核验、特定程序或证据形式，仅局部结果正确或者影响分析声称风险未变，均不能自行免除这些必要要求；只有原有权约定本身允许相称选测，或有权者依法批准适用例外及必要替代保护，才据此确定能够继承的未受影响证据和必须重验的范围。风险或问题没有发生不表示必要保护可以删掉；强制使用对当前目标无帮助的技术，也不形成可靠性。

这样形成的工程能力可以独立交给不同产品维护，产品则按真实条件取得有效组合，而不是建立一条所有工作必须完整走过的固定流水线。多个生命周期阶段的专业工作可以交叠、回返，实际必要前件仍必须分别成立。共同的依据、输入和真实结果足够清楚时，另一团队可以评估、采用或改进该组合；成熟术语和原典帮助组织专业对象，却不替产品和组织承担实际职责。

## 写到下一人能够独立判断 {#writing}

一份专业文稿应减少真正使用者的解释成本，帮助他独立理解目的、定义、关系、实际依据和下一步。交付的内容有其自身任务：产品研究讲真实问题、专业命题及论证，规格讲应满足的可判断条件，架构讲关键结构及取舍，操作指导从实际可使用的条件说明应得结果、所需权限和受阻出口，工作记录保已经发生的决定和实际交件，参考查阅组织专业事实与原义。

[Google Technical Writing 的受众指南](https://developers.google.com/tech-writing/one/audience)强调真正识别读者所知、需要及文稿目标。[Diátaxis](https://diataxis.fr/)提供四种不同文档用途：学习新能力的教程、解决实际任务的操作指南、查阅精确信息的参考和帮助认知专业对象的解释。它们不是必须四份文稿的模板，而是帮助辨认真正读者问题。通用原理可以在一个书中按目的形成独立主题、合适图文及必要交叉引用，实际专业内容应有可独立理解的论证，不靠读者翻大量原笔记。面向用户的产品说明须从真实开放能力与有效承诺来写，不把内部拟议方案当已经提供的功能。

[ISO 24495-1 的公开标准说明](https://www.iso.org/standard/78907.html)提供围绕目标读者找到、理解和使用所需信息的专业思路；[DITA 的基本概念](https://docs.oasis-open.org/dita/dita/v1.3/errata01/os/complete/part3-all-inclusive/archSpec/base/basic-concepts.html)与[W3C SKOS](https://www.w3.org/TR/skos-reference/)分别有独立主题及共享概念、首选称谓和相关名称的实际原义。它们帮助知识聚合和查阅，但不等于本书采用全部标准或按术语另建一套知识主本。同一个事实只在真正维护处解释，相关主题通过正确的术语、适用范围和真实链接消费；不同术语所表达的差异不得因习惯命名或批量替换抹掉。一份文章不因使用表格、图示、设定目录或 OKF 文件名就自动具有专业体系。

把观点写到清楚的专业程度，可以沿原问题确定对象和条件，再写定义、主体和实际关系、必要且有判别力的推论、选择与风险、实际结论及适用限度。例如本书真正发生的工作项漏入共同看板，原生归属事件、实际本人首步、工作状态和有权接收是不同的事实；表述若把其中任一项省成“工作已经正常”，会让后继人误认自己可继续。把真实发布的工程状态简写成“用户已获得正确知识”，也是更改了原命题。实际 F01 公开取用后产品被退回、原 #25 接受后出现错误案例，都足以否定这种写法，不能靠文稿措辞把它们改成成功。

[PSTACK How](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/how/SKILL.md)从真正实现的调用、对象、运行条件认识机制，[Why](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/why/SKILL.md)从实际决定及其演进查找被采用的理由，[Teach](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/teach/SKILL.md)使解释可以被后续读者理解和运用。当前实现事实和历史决定理由分别取证，不能从今日最佳解释推过去的选择，找不到原据时需如实标未证。实际软件能做什么和作过什么承诺也分别取证。[W3C PROV-DM](https://www.w3.org/TR/prov-dm/)关于实体、活动及主体的来源关系，可用于追查原件来历，不替代工程或产品的权力与效力判断。

**结构编辑**先核实际主张是否完整、主题间关系是否正确、文稿的叙述是否满足读者任务。专业校订核真实定义、专业事实、条件与论证；文字及交付校订再关注表述、术语一致、图注、实际排版、链接和查看能否传递同一意思。见[Editors Canada 结构编辑标准](https://editors.ca/publications/professional-editorial-standards/structural-editing/)和[0.1 的独立技术文稿审改方法](https://github.com/irideas/product-development-practices/blob/aebf2e94169a5a8dbb409e09a90ae4c26f05e5b0/skills/edit-technical-document/SKILL.md)。有条件独立试读时，让实际相符的非作者沿得到的合法材料，对本书真实事件判断哪些结果可接受、哪些后继应当等待、何种依据只能证明工程而不能证明内容。作者补一段解释并不表示原件可用，应将必要知识放回唯一主稿，再依真实需求核相应读路。

主题和知识的长期维护也有实际用途。[KCS 的 Solve Loop](https://library.serviceinnovation.org/KCS/KCS_v6/KCS_v6_Practices_Guide/030/030)说明从真实请求起步，主动查找可复用知识、修订有问题的原处。既有可靠主定义足够，不因同义问法再写一份重复文稿。需要跨工具交换可采用有明确版本约定的格式，例如[Open Knowledge Format 规范](https://github.com/open-knowledge-format/open-knowledge-format/blob/dfef2d1572aba0f9a1b7d305f6cf02836b62cce1/SPEC.md)；格式提供交换及定位便利，不代正确事实、维护效力及真实阅读交付判断。

## 从一次失败判断该改哪里 {#adoption}

有证根因分析比“加强检查”更有实际作用。先保护受影响真实对象、当前合法未完义务和实际候选证据，再回原目的、有效要求、实际专业安排、真正调用链、实际观察和已有控制找出首次偏离。原本就没有设计必要约束、采用或职责失守、已有机制按照原意却无法达到目的，是不同原因。不能因为团队有高级模型、已经部署软件或多次复跑仍错误便直接归因某一层。

本书#34退出错误工程目录和旧变更容器、#19修正真实派工与工作项入口、#50改正关系判断的真实反例，是三类具体、可查的改进工作。固定正式主干及 "[#50 真实接受](https://github.com/irideas/product-agent-team-book/issues/50#issuecomment-8086989061)"所述的有界配套，不能代#48整体采用、更不能代实际读者获得正确内容。保障措施必须能在原来发生问题的真实条件下防住错误，同时保合乎预期的相邻合法情形；没有证据证明某处故障，不以想象为依据扩大设备调查或发散新工具研发。

[0.1 故障与性能分析](https://github.com/irideas/product-development-practices/blob/aebf2e94169a5a8dbb409e09a90ae4c26f05e5b0/06-troubleshooting-and-performance-analysis.md)以及[Superpowers 的系统排查](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/systematic-debugging/SKILL.md)提供定位真实差别的专业方法。对软件运行、既有采样、智能体执行分别选择证据，不能把运行时间、等待协调或权限当作已定位软件错误。必要时核真实条件的性能和质量相当性，尤其不能靠排除故障结果、改变负载或把成本转移给他人来证明改善。详见[系统行为与诊断](./behavior.md#diagnosis)。

## 取用一个移植版时，沿着调用查一次 {#port}

技能、技能包、插件、宿主、工具、实际执行及采用是不同层次。方法要可独立交付，可取得适用规范和输入、有条件实施，并向后继交有意义的专业结果。技能要按其本来解决的专业问题选用，不能因为一份同名说明可阅读，推定工具能运行、已使用正确版本或取得了合法权限。本书对[真实工程体系与技能采用](./engineering.md#evidence)已有完整基础。

PSTACK 的 [2026 年 11 月固定 Statechart](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/statechart/SKILL.md)主要是 TLA+ 模型及其判定和可达状态呈现；12 月的[固定上游修订](https://github.com/cursor/plugins/blob/48669ee2546d78385e7ef9373fa389050f03b910/pstack/skills/statechart/SKILL.md#L1-L34)还有 Lean 4 证明及依赖呈现。来源版本不同，应按实际所查模型、断言、定理、判定及图示分别判断，不能把后来的能力倒写进早期版本。实际采用不意味着本书要安装 TLC、Lean 或其他工具。

社区移植 [Open Pstack 固定修订](https://github.com/ericlitman/open-pstack/blob/7e15f0fd2abed79d0161813eafdce5b42f08a8b9/README.md)的来源说明明确对应自己的 1.23.0 版本与特定上游 0.15.50、不同宿主的命令及实际调用方式，还有没有移入的 Statechart 约 2.9 MB 测试语料和输出。根据[上游关系及移植限制](https://github.com/ericlitman/open-pstack/blob/7e15f0fd2abed79d0161813eafdce5b42f08a8b9/UPSTREAM.md)、[实际宿主说明](https://github.com/ericlitman/open-pstack/blob/7e15f0fd2abed79d0161813eafdce5b42f08a8b9/docs/reference.md#L84-L93)及其[来源与许可](https://github.com/ericlitman/open-pstack/blob/7e15f0fd2abed79d0161813eafdce5b42f08a8b9/NOTICE.md#L7-L17)确定可取用的资产和实际使用条件。不从移植包名字推全部原版能力，不用宣称的模型参数代真实执行身份或独立性。是否采用任何具体工具、用何种环境和数据，须另按真实工作任务及有效授权判断。

类似地，[AWS 样例固定原件](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/tree/55797ac5ec31797af12d50e199377c4d7e00d060)中的手册、导航技能、宿主命令、代理配置及实际运行可以分别研究；样例的原流程、角色、出口与加速路径的适用性不能由插件一键命令直接授权，更不会改变本书真实产品目标。读者从真实[查阅入口](../lookup/index.md)取到该样例的独立成果原义及适用边界，不能以数字、名称或样例命令自动生成业务决定。

## 把工具放回各自解决的问题中 {#tools}

同一实际产品工作可能需要多种专业方法。对应冻结 1.0 的[30项专业实践](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/development/practices.md#practices)，专业编号只用于查阅，不是固定过程或额外阶段。

- 发现价值和范围、已有风险和资金是否值得投入：真实输入、客户或采用者实际问题及合法承诺，有权决策另查。AWS 的[范围与预算确认或变更请求 L245](../lookup/results.md#aws-l245)不是看见提案即获所有施工许可；实际需求文档（[L173](../lookup/results.md#aws-l173)、Artifact）不同于其经评议及有权批准的真实获准需求（[L174](../lookup/results.md#aws-l174)、Outcome；证据应关联相应文档的确切获批准版本而不是仅取得文档）；[可检验接受条件 L175](../lookup/results.md#aws-l175)是实际专业产物。[跨专业需求确认 L199](../lookup/results.md#aws-l199)及[定义阶段出口 L200](../lookup/results.md#aws-l200)是各自独立的真实结果。真实[设计合作方承诺 L396](../lookup/results.md#aws-l396)与产品使用、价值和投入的实际证据仍各有其范围。专业角色原义参见[跨专业需求确认](./organization.md#role-signoff)与[一般产品负责人职责](./organization.md#product-owner)；具体团队职责、实际承担者和授权须从本次组织及适用范围判断，不同产品并非一律增加人工审批。
- 业务行为及架构：确认适用要求、专业边界、真实活动和数据语义；[依赖清单 L185](../lookup/results.md#aws-l185)指向真实依赖和影响，[交互设计 L260](../lookup/results.md#aws-l260)是专业产物，不表示真实实现或用户接受。系统结构、状态、时序、实际行为与独立判据相互联系，详见[系统行为](./behavior.md)。
- 建设和验证：真实[最小可行产品 L402](../lookup/results.md#aws-l402)是可以取用的工作产物；[回归测试结果 L487](../lookup/results.md#aws-l487)、适用环境、受检候选的真实性、实际受影响范围和放行决定需分别判定。工程过程和具体工具可辅助查证，但不能决定实际用户所得。见[建设与交验](./implementation.md)及[接受](./acceptance.md)。
- 真实交付、运行及继续改进：实际[开放准备状态材料 L499](../lookup/results.md#aws-l499)与有权取舍、实际服务可用、继续维护的责任并不同。原始[常态运行交接 L639](../lookup/results.md#aws-l639)指向实际运营交接结果，并不等于移交会结束或文档存在。见[工作接续](./work.md#resume)与[服务责任](./service.md)。这些外部原典说明相应专业知识，绝不意味着案例中的业务实际发生在本书。

[Superpowers](https://github.com/obra/superpowers/tree/522986dabe61efd8bee711a6ffe30df679cf6195)的澄清与设计方法帮助先确定真实范围，[实际规划](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/writing-plans/SKILL.md)、[并行分派](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/dispatching-parallel-agents/SKILL.md)、[工作树](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/using-git-worktrees/SKILL.md)独立关注范围和实际资源；[测试驱动开发](https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/test-driven-development/SKILL.md)应先独立得出有效预期并确认失败确因应保护行为缺失，再实现和核证。缺资料、未获授权或环境错误不能冒预期的业务失败。独立规格符合性评议及实现质量评议所问问题不同，实际必要性及关联条件又需回真实产品用途，不能单由一种审查代所有接收。

| 当前专业问题 | 相称的方法 | 独立结果和未覆盖范围 |
| --- | --- | --- |
| 某一静态结构或依赖是否违约？ | [Lint 及其他静态检查](./behavior.md#lint) | 实际受检源/配置/规则/诊断，以及合法近邻；不证明真实运行效果。 |
| 多条件、并发或状态转换是否允许真实坏路径？ | [形式化方法](./formal.md) | 有效前提、真实模型、所问性质、反例及有限覆盖；另查模型与真实实现映射。 |
| 实际功能是否可用或改变了用户所得？ | 相称的独立真实运行、读者任务、用户证据 | 同一实际受检组合、独立预期和实际观察；用户所得及总投入须另以真实证据比较。 |

选择方法以实际目标、必要输入和独立判断为准，既不堆工具，也不将某一局部技术成功外推到其他专业问题。

[PSTACK 创建行为验证技能](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/create-verification-skill/SKILL.md)从真实用户入口建立可交接的功能与验证关系：实际目标、实例及版本、合法数据和身份、动作、独立预期、可观察终态、原证及退出清理。不是把同一提示换给另一个智能体复述。其[维护方法](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/maintain-verification-skill/SKILL.md)从真实源和现场识别已有及新入口，区分并行读源与共享实例的实际使用，未取得合法条件则记录真实缺口和影响。是否有建立或维护这种技能的必要，按[工程体系与实际采用](./engineering.md#evidence)判断。

## 让没参加编写的人试用 {#transfer}

[0.1 技能创作与维护方法](https://github.com/irideas/product-development-practices/blob/aebf2e94169a5a8dbb409e09a90ae4c26f05e5b0/12-skills-authoring-and-maintenance.md#L33-L65)用能否独立委托、独立判断交件及核心专业判断能否保持一致来确定一个技能的范围。实际工作输入、推荐或必须的专业约束、可使用资产、真实输出、合法失败边界、缺条件时的接替和工作结束条件都需要清楚。可以根据实际能力组合多个相互独立的方法，并非把每个动作都编成一个技能包。

[Agent Skills 格式](https://agentskills.io/specification)可承载技能说明、必要参考、资产、模板和工具入口；包内的原始资料、依赖、版本和许可应当相称，并在真正需要它们的位置提供引用。给另一位适任成员取用的原件，应能让他从正常业务来辨别方法选择，以及采用之后独立形成可判结果。实际 #50 的正式接收包含有界、真实原件及调用条件和准入正反证据，历史记录称其自然调用；不能由此逐项认定每个技能均完成自然选中、全文读取和实际执行，也不代表所有宿主、所有未来请求或所有方法都自动生效。评价新技术或技能，先核评价本身能否给出不同结论，比较条件相当、质量和真实范围相当的工作，保遗漏及拒绝而不是删掉难样本。

[PSTACK Eval](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/poteto-mode/playbooks/eval.md)提供面向实际方法效果的可选评价办法。先用真实好坏结果校准评价是否能区别目标性质；执行者只取得真实自然任务、正常指导与有效约定，不预先泄露独立评分细目及对照条件。独立评议者按同一标准审实际交件，比较时尽可能隐藏执行者身份；在获准范围用实际打开的原件、工具回执和真实结果核指导的实际使用，而非自报。完整方法区分模型、宿主、指导及独立评议条件；固定同模型做配对只适合估计这项条件差异，不能把同时更换模型、宿主、工具及指导的结果全归因于技能。这里说明成熟方法的适用边界，不要求本书建立盲评平台或另行例行测试。

[Reflect](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/reflect/SKILL.md)和[Correct](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/correct/SKILL.md)为从真实偏差沉淀经验、改进能够阻止错误的机制提供方法。应先查同类差异能否在结构/类型、静态检查或真实运行验证层明确解决，保持专业判断和权力边界，选择相称手段；只补一段提示或多次通知不保证实际作用。对已经成熟的正确方法，保准确版本、适用条件、实际使用结果以及下次合法工作的接续。

工作需要暂停、交还或切换成员时，[Pause Safely](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/poteto-mode/playbooks/pause-safely.md)与[Session Pickup](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/poteto-mode/playbooks/session-pickup.md)强调保护实际成果、限制和在途动作，接替前取原实物和真正有效的下一步；真实验收前不重做已正确部分。[Autopilot Stack](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/poteto-mode/playbooks/autopilot-stack.md)和[Shipping](https://github.com/cursor/plugins/blob/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/poteto-mode/playbooks/shipping.md)规定的实际终点不同：Autopilot Stack 到真实受检的候选交回为止，不自行合入；Shipping 在实际合入许可、独立接受与真实依赖连续满足时才依次整合并读回实际目标。发生基底或补丁变化先核旧证据边界，再查受影响组合。工具流程不产生新的业务许可，也不能把局部正确结果强制等到整本最终书稿才能接续。

专业方法真正有价值，要看另一位实际具备条件的承担者能否独立使用，以此前未能正确处理的实际差异和合法邻近辨明效果，是否避免已有知识浪费和反复纠偏。技能文件存在、在适用宿主可读取、被某次业务正确选中并加载、实际调用和取得预期结果，需要分别证据。强模型、复杂运行设施或较少提示不能自动保证这些条件；有无 Personal Agent 都应按真实质量、范围和总投入比较，最终产品实际用户所得仍须另证。
