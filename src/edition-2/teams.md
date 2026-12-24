# 两支团队如何共同承担一项产品责任 {#teams}

一个了解产品的人可以准备一份很好的投入建议，却无权增加费用。一个能改生产配置的工程人员可以判断怎样恢复服务，却未必有权决定谁能开始试用。组织工作首先要把“需要哪种判断”“谁能完成”和“谁有权使它生效”分开。

## 沿责任找到承担者 {#assignment}

**Product Owner Team（产品负责团队）** 对方向、价值、产品范围、重要投入与持续承诺作出或取得有效决定，跟进实际使用后果。Human Owner 可以直接承担，也可以委任 Personal Agent 分担。这里研究的是人与受任代理人的共同履责方式。Product Owner Team 不能按字面等同于某一外部框架里名为 Product Owner 的单个专业角色。

**Product Agent Team（产品智能体团队）** 对所承接工作的专业可行性、方案和实际交付负责。不能兑现目标时，须解释哪些判断失去依据、哪些部分仍可完成，以及可行替代会带来什么后果。产品负责团队据此保持或改变承诺。

| 岗位类别（PostCategory） | 在所承担的范围内需要做到 | 判断能否胜任时看什么 |
|---|---|---|
| Delegate　代理人 | 理解产品目的，辨别事实和决定，准备选择，按实际授权代表与跟进 | 能否主动找出反例，准确交出已定范围，知道何事仍须交回 |
| Chief　团队负责人 | 把委托落实为专业方案、真实分工和实际工作条件，协调异议，承担整体交付 | 能否发现失效的前提，调动适任人员，说明当前组合能交给谁使用及限制 |
| Worker　专业工作承担者 | 依据实际专业要求开展工作并交出有据可查的结果 | 能否在获准环境中独立完成具体工作，发现越界或受阻时提出影响和可行处置 |

岗位类别归纳相近的职责。**岗位（Post）** 是具体的责任位置，有明确的工作对象、应有能力、通常职权及约束。设置多少岗位由责任和工作量决定。**专业角色（Role）** 表达需要哪一类专业贡献，如业务分析、架构或质量与测试。一个专业角色可以由多岗承担，一个岗位也可以需要多项能力。人数不能从类别和角色的个数推算。

## 成员与任职 {#membership}

**成员（Member）** 指实际加入团队的人或智能体。**任职关系（Membership）** 说明某个人或智能体依据什么安排、在什么期间担任哪一个岗位。任职开始时也可能同时加入团队，两件事各依实际情况成立。只提供意见的外部顾问未必成为成员。确需在人员任职前保持某种独立资格时，先说明资格用于什么判断。

同一岗位可以共同任职。若只有其中一人有权代表团队接收，其他人就不能凭共同任职单独签收。同一成员也可以兼任相容岗位。交出 Chief 一职以后，其仍在承担的专业工作、个人授权及组织归属分别按各自的依据处理。若约定评价人必须独立于作者，同一人换一个岗位名称或换一次会话并不能满足独立性。

本书用 Membership 表达上述任职。外部 [W3C ORG](https://www.w3.org/TR/vocab-org/#relationship-between-posts-and-memberships) 的 Membership 关联主体、组织和角色，另以 holds 和 heldBy 表达岗位任职的两个方向。引用外部资料时保留原义。查“谁在此岗”和“此人担任何岗”可以从同一项任职互查。

## 在具体动作前查权源 {#authority}

<small>如从旧宣讲进入，可[对照当时的段落](https://github.com/irideas/product-agent-team-book/blob/3a6d063ebbf52f153ed8f863d8c7cb5e3aac91c6/src/edition-2/teams.md?plain=1#L141)。</small>

先找被委托的责任，再查本次拟采取的动作。研究、建议、决定、执行、代为接收、再次委托可能各有不同的权源。任职依据明确赋予且适用条件已满足的岗位通常职权，随任职生效。其他权力须依有权者的实际授权和生效条件取得。

1. 找到可以授予这项权力的人或组织。查清对象、金额、时间、共同决定的条件与保留事项。
2. 确认任职仍有效，组织安排在本项工作中已经采用，分工覆盖拟采取的动作。对单独授予个人的权力另查依据。
3. 查看执行者能否胜任，是否实际具备知识、工具、资料和访问许可。工具允许操作，不能证明决定有效。获准行动也不能保证操作成功。
4. 行动以后取得实际结果。把收到、评议、接受和实际生效分别交给能作出判断的人。发现已经越过范围时，优先限制影响，保留未受影响的工作并交回需要重议的部分。

## 两支团队怎样衔接 {#handover}

从发现到定义，需要有人把产品问题、选择、有效投入和承诺交清。专业团队可提前受托研究可行性和代价。进入设计与规划后，Chief 组织专业工作。产品负责团队持续回答会改变方向和承诺的问题，在有权范围内接受实际结果。进入运行后，反复出现的故障既可能需要工程改进，也可能要求重新审视产品目标或换任安排。

继续读[代理人的 22 项职责](./delegate.md)、[共同协作的 24 项要求](./working-agreements.md)，或用[委托与决策](./p26.md)、[岗位接续](./p27.md)处理具体变化。

<details class="previous-citations" open><summary>旧书签对照 · 仅供核对早期 2.0 引文</summary>

查看[当时的原稿](https://github.com/irideas/product-agent-team-book/blob/3a6d063ebbf52f153ed8f863d8c7cb5e3aac91c6/src/edition-2/teams.md?plain=1#L1)，或依原链接末尾的标记定位原文。

<a id="start" href="https://github.com/irideas/product-agent-team-book/blob/3a6d063ebbf52f153ed8f863d8c7cb5e3aac91c6/src/edition-2/teams.md?plain=1#L11">start</a> <a id="categories" href="https://github.com/irideas/product-agent-team-book/blob/3a6d063ebbf52f153ed8f863d8c7cb5e3aac91c6/src/edition-2/teams.md?plain=1#L33">categories</a> <a id="posts" href="https://github.com/irideas/product-agent-team-book/blob/3a6d063ebbf52f153ed8f863d8c7cb5e3aac91c6/src/edition-2/teams.md?plain=1#L59">posts</a> <a id="contribution" href="https://github.com/irideas/product-agent-team-book/blob/3a6d063ebbf52f153ed8f863d8c7cb5e3aac91c6/src/edition-2/teams.md?plain=1#L83">contribution</a> <a id="duties" href="https://github.com/irideas/product-agent-team-book/blob/3a6d063ebbf52f153ed8f863d8c7cb5e3aac91c6/src/edition-2/teams.md?plain=1#L99">duties</a> <a id="delegate" href="https://github.com/irideas/product-agent-team-book/blob/3a6d063ebbf52f153ed8f863d8c7cb5e3aac91c6/src/edition-2/teams.md?plain=1#L103">delegate</a> <a id="chief" href="https://github.com/irideas/product-agent-team-book/blob/3a6d063ebbf52f153ed8f863d8c7cb5e3aac91c6/src/edition-2/teams.md?plain=1#L117">chief</a> <a id="worker" href="https://github.com/irideas/product-agent-team-book/blob/3a6d063ebbf52f153ed8f863d8c7cb5e3aac91c6/src/edition-2/teams.md?plain=1#L129">worker</a> <a id="change" href="https://github.com/irideas/product-agent-team-book/blob/3a6d063ebbf52f153ed8f863d8c7cb5e3aac91c6/src/edition-2/teams.md?plain=1#L161">change</a> <a id="handoff" href="https://github.com/irideas/product-agent-team-book/blob/3a6d063ebbf52f153ed8f863d8c7cb5e3aac91c6/src/edition-2/teams.md?plain=1#L173">handoff</a> <a id="autonomy" href="https://github.com/irideas/product-agent-team-book/blob/3a6d063ebbf52f153ed8f863d8c7cb5e3aac91c6/src/edition-2/teams.md?plain=1#L181">autonomy</a> <a id="meeting" href="https://github.com/irideas/product-agent-team-book/blob/3a6d063ebbf52f153ed8f863d8c7cb5e3aac91c6/src/edition-2/teams.md?plain=1#L191">meeting</a> <a id="sources" href="https://github.com/irideas/product-agent-team-book/blob/3a6d063ebbf52f153ed8f863d8c7cb5e3aac91c6/src/edition-2/teams.md?plain=1#L197">sources</a>

</details>
