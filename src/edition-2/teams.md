# 两支团队如何共同承担一项产品责任 {#teams}

一个了解产品的人可以准备一份很好的投入建议，却无权增加费用。一个能改生产配置的工程人员可以判断怎样恢复服务，却未必有权决定谁能开始试用。组织工作首先要把“需要哪种判断”“谁能完成”和“谁有权使它生效”分开。

## 沿责任找到承担者 {#assignment}

**Product Owner Team（产品负责团队）** 对方向、价值、产品范围、重要投入与持续承诺作出或取得有效决定，跟进实际使用后果。本书研究的主要安排是人类负责人（Human Owner）与受任的代理人（Delegate）共同履责。不能把这支团队等同于专业分工样例中的[产品负责人角色](./roles.md#budget)。

**Product Agent Team（产品智能体团队）** 对所承接工作的专业可行性、方案和实际交付负责。不能兑现目标时，须解释哪些判断失去依据、哪些部分仍可完成，以及可行替代会带来什么后果。产品负责团队据此保持或改变承诺。

团队能否持续工作，先看谁接下了什么责任。一款产品可以由多支专业团队共同维护。旧版由谁支持，新旧系统之间的数据差异由谁解释，哪一方接收共同交付的结果，都要落实到实际安排。只请专家来判断一次迁移是否可行，不能推定他会承办迁移或接管运行。

## 什么时候需要持续委任代理人 {#delegation}

**本人直接组织。** 如果争议只在某条规定何时生效，本人能及时查证、召集有关人员，也有权澄清适用范围，可以直接处理。本人承担产品责任，仍可以委托专业团队完成技术研究。

**请个人智能体（Personal Agent）限定辅助。** 交给助手两版规则，让它逐条找出对旧客户的影响。本人使用比较结果，自己决定是否调整。多次请同一助手查证，也不会自动产生持续任职或代表权。

**持续委任 Delegate。** 规则经常改变、牵涉几支团队，人在两次参与之间仍需有人主动查明后果、处理异议并追到已受理的业务办完。此时可以约定代理人持续承担哪些工作，保留哪些决定，出现什么情况必须及时交回。设置个人的代理人岗位可以满足其中一部分需要。只有确实形成了共同承担产品责任的安排，才按团队组织工作。

三种方式可以并用。先让候任者处理一项获准调查的争议，看他能否找出当时有效的原件、提出会推翻自己解释的证据、说明哪些工作可以继续。若负责人成了每次找回原件、纠正转述和重新派工的人，就要查明缺的是取用条件、判断能力还是代表权限，再决定缩小委任、补足条件或由本人直接处理。

## 岗位和专业角色怎样配置 {#post-role}

| 岗位类别（PostCategory） | 在所承担的范围内需要做到 | 判断能否胜任时看什么 |
|---|---|---|
| Delegate　代理人 | 理解产品目的，辨别事实和决定，准备选择，按实际授权代表与跟进 | 能否主动找出反例，准确交出已定范围，知道何事仍须交回 |
| Chief　团队负责人 | 把委托落实为专业方案、真实分工和实际工作条件，协调异议，承担整体交付 | 能否发现失效的前提，调动适任人员，说明当前组合能交给谁使用及限制 |
| Worker　专业工作承担者 | 依据实际专业要求开展工作并交出有据可查的结果 | 能否在获准环境中独立完成具体工作，发现越界或受阻时提出影响和可行处置 |

**岗位类别**归纳共同的组织职责、通常职权和约束。**岗位（Post）** 是为持续承担一组责任而保留的具体位置。每个岗位只属一个类别，有一个明确的归属主体。Delegate 岗设在产品负责侧，Chief 和 Worker 岗设在产品智能体团队。一个岗位服务多个协作方，并不因此同时归属几支团队。

本书的主案中，一支 Product Agent Team 设**一个 Chief 岗位、至少一个 Worker 岗位**。筹建时可尚未配齐，岗位也可以暂时空缺。Chief 岗同一时点至多一位在任者。尚无人统筹时，须由有权安排任职的一方明确临时责任、期限和可作的决定，并指出哪些工作暂时接不住。

**专业角色（Role）** 描述可以跨组织复用的专业贡献。一个岗位可配置多个角色，同一角色的工作也可由多个岗位分担。按[十四种参照角色](./contributions.md#distribution)查缺时，既要看主责，也要看共同承担和行业特有要求。不能据角色数推算用人数量，或把所有角色都划给研发方。

例如，比较一项架构改变时，三个岗位都可能需要架构师（Architect）的专业能力。假定需要保留旧接口，分别看三方能交出什么。

| 岗位承担的架构工作 | 交给下一方的判断 | 仍要另查的权力 |
|---|---|---|
| Delegate 查清哪些用户依赖旧接口，比较维持、替代和退出的后果 | 哪些产品承诺会改变，应当保留什么选择 | 能否改变服务期限或追加投入 |
| Chief 组织架构、实现、运行和质量人员比较方案 | 哪种组合可共同交付，代价和限制是什么 | 能否代替客户接收或批准对外开放 |
| Worker 设计接口演进和兼容办法，找出可能失效的调用 | [旧消费者还能取得什么](./architecture.md#compatibility)，何处须换用方案 | 能否变更生产配置或替其他专业签认 |

即使三方对设计的判断一致，承担产品选择、统筹整体交付和形成专业设计的责任仍然各有归属。

## 成员与任职 {#membership}

**成员（Member）** 指实际加入团队的人或智能体。**任职关系（Membership）** 说明某个人或智能体担任一个具体岗位的事实，须能查到任职主体、岗位、依据、生效起点及结束时间或终止条件。可同时加入团队并开始任职，也可以先加入再任职。只提供意见的外部顾问未必成为成员。确需在任职前管理成员资格时，按实际用途保留资格及依据。

**共任要看岗位是否允许。** 例如，两名成员同任一个 Delegate 岗，一人调查使用事实，另一人获准在限额内接收。只有后者能据此签收。若约定须共同决定，个人同意也不够。限单人任职的岗位在交接期间可以安排旁听和协助，前后两任的有效任期不能重叠。

**兼任要分别查各项任职。** 同一成员可以同时担任相容的 Chief 岗和 Worker 岗。结束 Chief 任职后，另一项任职、个人授权和组织归属各按其依据判断。临时协调一次联调只说明工作分配。若约定评价人须独立于作者，同一人换岗位名称、账号或会话都不能满足独立性。

本书用 Membership 表达上述任职。外部 [W3C ORG](https://www.w3.org/TR/vocab-org/#relationship-between-posts-and-memberships) 的 Membership 关联主体、组织和角色，另以 holds 和 heldBy 表达岗位任职的两个方向。引用外部资料时保留原义。查“谁在此岗”和“此人担任何岗”可以从同一项任职互查。

### 从一个岗位查到实际承担者 {#team-relationships}

![本书主案中，产品负责团队设 Delegate 岗，产品智能体团队设一个 Chief 岗和至少一个 Worker 岗。每岗只属一方一类，岗位与专业角色可多对多。任职把一个人或智能体与一个岗位在有效期间内联系起来。](./figures/team-relationships.svg)

*图中箭头表示沿哪条关系查证。查工作分工走向专业角色，查谁实际承担则要找当时有效的任职。*

换任时，先确定岗位的归属和类别，再找岗位承担的专业工作。岗位暂时空缺，责任仍在。查到多位任职者时，要比对任期是否重叠、这个岗位是否允许共任。Chief 岗在同一时点至多一人在任。反过来，同一成员兼任两岗，只结束其中一项任职时，另一项仍按自己的依据判断。若要由独立于作者的人评议，就须另找适任者。最后再查[谁有权让决定生效](#authority)。

## 在具体动作前查权源 {#authority}

<small>如从旧宣讲进入，可[对照当时的段落](https://github.com/irideas/product-agent-team-book/blob/3a6d063ebbf52f153ed8f863d8c7cb5e3aac91c6/src/edition-2/teams.md?plain=1#L141)。</small>

**持续委任（Mandate）** 说明代理人替谁、就哪一产品、长期承担什么工作。**授权（Authorization）** 说明谁有权让哪个岗位或主体在什么条件下作出哪项决定或采取何种行动。任职、委任与授权可以记在同一份决定里。要查一次**实际行动（Action）**，还得回到当时的执行者、作用对象和发生的后果。

研究、建议、决定、执行、代为接收、再次委托可能各有不同的权源。任职依据明确赋予且适用条件已满足的岗位通常职权，随任职生效。其他权力须依有权者的实际授权和生效条件取得。

1. 找到可以授予这项权力的人或组织。查清对象、金额、时间、共同决定的条件与保留事项。
2. 确认任职仍有效，组织安排在本项工作中已经采用，分工覆盖拟采取的动作。对单独授予个人的权力另查依据。
3. 查看执行者能否胜任，是否实际具备知识、工具、资料和访问许可。工具允许操作，不能证明决定有效。获准行动也不能保证操作成功。
4. 行动以后取得实际结果。把收到、评议、接受和实际生效分别交给能作出判断的人。发现已经越过范围时，优先限制影响，保留未受影响的工作并交回需要重议的部分。

## 两支团队怎样衔接 {#handover}

**发现与定义。** 产品负责侧讲清谁的问题值得解决、愿意投入多少、哪些旧承诺要保留、以什么结果判断能否接收。采用本书主案时，Human Owner 可委任 Delegate 小组主责这两项工作。尚无 Chief 时，可以先请专家查证。即使调查经费已落实，也要取得[允许设计或建设的实际依据](./mandate.md#authority)和专业团队的承接答复，才能对后续投入作承诺。

**设计与规划。** Chief 向委托方说明接下的范围、可行性和缺口，组织 Worker 形成专业方案，落实分工、资源、环境及接收安排。产品负责侧审查方案对用户与投入的影响，促成必要取舍。专业团队也可在立项前受托研究技术难点和成本，提早说明哪些目标在当前条件下无法实现。

**从建设到运行和改进。** 专业团队交清实现、适用证据和未覆盖条件，维护所承接的服务。产品负责侧判断实际取用结果及未履约影响，推动继续、调整或结束。若专业人员发现约定的群体根本无法使用，Chief 须把反证交给能改变选择的人。产品方明确要保护谁，团队据此重查设计和运行条件。产品方审查到哪些工作、哪些须另取独立意见，由具体委托和适用要求确定。

**发生争议，向谁交代结果？** Delegate 就受托工作向实际委任方负责。Chief 向委托或治理这支团队的一方说明整体交付能否成立。Worker 依分工向团队指定的整体负责人交代专业判断和依据。具体汇报关系由组织安排，三类岗位都不能仅凭上述责任取得最终接受权。

成员变化时，两队要能沿着[一项未完义务](./p27.md#continuity)重新接上。产品方确认受影响者和承诺，组织落实谁接手、职权何时生效，工程人员让新成员能在正确环境取得当前依据、查到已发生的动作。尚未落实代理时，紧急求助仍需有实际承担者。

继续读[代理人的 22 项职责](./delegate.md)、[共同协作的 24 项要求](./working-agreements.md)，或用[委托与决策](./p26.md)、[岗位接续](./p27.md)处理具体变化。

<details class="previous-citations" open><summary>旧书签对照 · 仅供核对早期 2.0 引文</summary>

查看[当时的原稿](https://github.com/irideas/product-agent-team-book/blob/3a6d063ebbf52f153ed8f863d8c7cb5e3aac91c6/src/edition-2/teams.md?plain=1#L1)，或依原链接末尾的标记定位原文。

<a id="start" href="https://github.com/irideas/product-agent-team-book/blob/3a6d063ebbf52f153ed8f863d8c7cb5e3aac91c6/src/edition-2/teams.md?plain=1#L11">start</a> <a id="categories" href="https://github.com/irideas/product-agent-team-book/blob/3a6d063ebbf52f153ed8f863d8c7cb5e3aac91c6/src/edition-2/teams.md?plain=1#L33">categories</a> <a id="posts" href="https://github.com/irideas/product-agent-team-book/blob/3a6d063ebbf52f153ed8f863d8c7cb5e3aac91c6/src/edition-2/teams.md?plain=1#L59">posts</a> <a id="contribution" href="https://github.com/irideas/product-agent-team-book/blob/3a6d063ebbf52f153ed8f863d8c7cb5e3aac91c6/src/edition-2/teams.md?plain=1#L83">contribution</a> <a id="duties" href="https://github.com/irideas/product-agent-team-book/blob/3a6d063ebbf52f153ed8f863d8c7cb5e3aac91c6/src/edition-2/teams.md?plain=1#L99">duties</a> <a id="delegate" href="https://github.com/irideas/product-agent-team-book/blob/3a6d063ebbf52f153ed8f863d8c7cb5e3aac91c6/src/edition-2/teams.md?plain=1#L103">delegate</a> <a id="chief" href="https://github.com/irideas/product-agent-team-book/blob/3a6d063ebbf52f153ed8f863d8c7cb5e3aac91c6/src/edition-2/teams.md?plain=1#L117">chief</a> <a id="worker" href="https://github.com/irideas/product-agent-team-book/blob/3a6d063ebbf52f153ed8f863d8c7cb5e3aac91c6/src/edition-2/teams.md?plain=1#L129">worker</a> <a id="change" href="https://github.com/irideas/product-agent-team-book/blob/3a6d063ebbf52f153ed8f863d8c7cb5e3aac91c6/src/edition-2/teams.md?plain=1#L161">change</a> <a id="handoff" href="https://github.com/irideas/product-agent-team-book/blob/3a6d063ebbf52f153ed8f863d8c7cb5e3aac91c6/src/edition-2/teams.md?plain=1#L173">handoff</a> <a id="autonomy" href="https://github.com/irideas/product-agent-team-book/blob/3a6d063ebbf52f153ed8f863d8c7cb5e3aac91c6/src/edition-2/teams.md?plain=1#L181">autonomy</a> <a id="meeting" href="https://github.com/irideas/product-agent-team-book/blob/3a6d063ebbf52f153ed8f863d8c7cb5e3aac91c6/src/edition-2/teams.md?plain=1#L191">meeting</a> <a id="sources" href="https://github.com/irideas/product-agent-team-book/blob/3a6d063ebbf52f153ed8f863d8c7cb5e3aac91c6/src/edition-2/teams.md?plain=1#L197">sources</a>

</details>
