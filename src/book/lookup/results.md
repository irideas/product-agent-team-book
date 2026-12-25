# 实践和阶段成果

判断一项工作交出了什么，要把能取到的东西和已经发生的变化分开。读到一份列有接受条件的文稿，可以检查其中每一条是否可测。读到一份签认记录，还要查究竟发生了哪项确认，谁有资格确认，意见现在是否适用。[总纲中的工作产物与实际结果](../chapters/foundations.md#outcomes)说明了这种差别在实际交接中的影响。

## 定义 {#definition}

下面四项取自 [AWS 产品团队样例的固定版本](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/tree/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define)。L 编号对应[固定流程表](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L174-L200)中的原始行号。先读样例的常规条件，再看项目是否明确采用了加速的最小可行产品（MVP）安排。样例中的角色分工不能给现实中的任何人授权。团队可以在一次会议里处理几件事，事后仍应能分别查清每个决定。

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
