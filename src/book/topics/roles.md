# 专业角色与生命周期分工 {#topic-roles}

要组织一支软件产品研发团队，首先要知道哪些专业工作需要承担，以及这些工作会为谁提供怎样的结果。业务分析、架构、开发、质量和运行支持等专业角色各有其责任及交付的工作成果；同一种专业角色可能参与多个研发阶段，一位实际成员也可以在适合的条件下承担多个专业角色。本专题从专业责任与成果依赖理解角色，再用可查询的生命周期分工资料帮助团队配置实际岗位。这里只说明专业角色知识及其在产品开发中的作用，不把角色直接当作成员编制、岗位类别或决定权。

AWS 的产品开发生命周期（PDLC）样例用成果卡描述工作产物（Artifact）和过程结果（Outcome），每张卡标明主要负责者（Primary owner）。沿行读，可以看到同一专业在哪些阶段承担主要责任。沿列读，可以找到一个阶段交给不同专业的工作。卡片数量不能用来推算岗位编制、工作量或签字权限。

本专题沿用原卡分类。卡片描述团队应取得的成果。以[增量接受记录](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/outcomes/accepted-increments.md)为例，原卡要求列明接纳和退回的工作及理由。实际项目要说明本次评议针对哪份制品、有权者作出了什么决定，才能形成相应记录。即使增量已经接受，获准开放的范围和用户实际取得的结果还需分别查明。

以投资为例，Discover 由 Product Owner 准备[商业论证](./roles/discover.md#p1-r2)，说明投资理由、成本和关键假设。到了 Define，[获批的商业论证](./roles/define.md#p2-r1)由 Product Sponsor 主责。第一项为决定提供依据，第二项记录决定产生的结果。

[按专业角色理解全生命周期职责](./roles/overview.md#role-overviews)　从产品投入到运行支持，了解每种专业角色在什么阶段提供什么成果、谁会用到这些成果。需要查具体分工时，可回到下方矩阵。

从阶段查阅时，可以跟随一项决定看后续工作。例如，[获准采用的需求](./roles/define.md#aws-l174)固定产品方采用的版本，[跨专业需求确认](./roles/define.md#aws-l199)说明各方能承接的部分与例外。进入设计时，团队要把影响具体方案的未决条件带过去，不能把其中一次确认当成全部专业已经就绪。

各阶段的中文详情依据 AWS 样例 [55797ac5](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/tree/55797ac5ec31797af12d50e199377c4d7e00d060)（[MIT-0 许可](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/LICENSE)）译述，按工作依据、完成条件、后续使用与裁剪范围编排。每项保留英文原卡和流程表出处。项目可合并载体，也可采用等效做法，仍须满足适用的业务、法律和专业要求。

如果从专业问题入手，可按[三十项专业实践](../development/practices.md#practices)查找同一项判断在不同阶段依赖的成果。

## 专业角色怎样形成可以依赖的专业结果 {#professional-responsibility}

专业职责描述为达到某项专业目的，在规定的对象、范围和条件下应开展的工作、应形成的结果及遇到偏差时应采取的行动。明确这样的职责，是为了使相邻专业知道可以依赖什么。以质量与测试专业为例，针对确定版本及实际条件形成一份有充分依据的符合性意见，和负责实际实现取消行为，是两种不同结果。实现失败后，测试专业准确指出缺陷仍可能是履行了专业职责；实现者不能因为自己的代码已提交便代表质量专业完成该意见。

同一项专业责任可以在多个层次表达而不需要另造实体。跨产品的专业定义说明某类职责的一般目的；角色说明解释该类工作和成果需要哪些专业知识及能力；具体产品与团队确定已经生效的承担范围和实际岗位配置；一次实际履职形成真实的工作产物、过程结果及其使用依据。新的产品范围或证据条件可以改变岗位实际责任，不必改写通用专业角色。本书的[团队组织关系](./team.md#team-posts)说明其承载方式，[专业能力与团队胜任](./competence.md#competence-post-requirements)进一步说明从实际责任如何推导能力需求。

不同角色协作形成一个成果时，主要负责者与其他贡献者可能承担不同的专业义务。比如开发者提供实际接口实现的行为和限制，质量人员据此形成独立意见，配置管理人员提供受评版本与实际配置来源，接收者依据有效约定决定是否接受。这些工作可以相互依赖，不能用同一份报告自动推导每种责任均完成。角色知识能够让团队认识必要分工，但真实有权判断者仍须按实际采用的角色、任职、专业独立性以及业务授权决定。

## 九阶段主责分布 {#role-matrix}

点击左侧角色名可读该角色的职责与贡献。点击阶段名称可读该阶段的全部成果。非零数字直达对应专业的明细。颜色越深，卡数越多，8 项及以上使用同一深色。0 表示没有主责卡，该专业仍可能参与工作。窄屏可横向滚动，或直接使用下方的阶段链接。

<div class="responsibility-map" role="region" tabindex="0" aria-label="专业角色与阶段主责，窄屏可横向滚动"><table><caption><span>各专业角色主责的成果卡数</span></caption><thead><tr><th scope="col">专业角色</th><th scope="col"><a href="./roles/discover.html#roles-discover">Discover</a></th><th scope="col"><a href="./roles/define.html#roles-define">Define</a></th><th scope="col"><a href="./roles/design.html#roles-design">Design</a></th><th scope="col"><a href="./roles/plan.html#roles-plan">Plan</a></th><th scope="col"><a href="./roles/build.html#roles-build">Build</a></th><th scope="col"><a href="./roles/verify.html#roles-verify">Verify</a></th><th scope="col"><a href="./roles/launch.html#roles-launch">Launch</a></th><th scope="col"><a href="./roles/operate.html#roles-operate">Operate</a></th><th scope="col"><a href="./roles/iterate.html#roles-iterate">Iterate</a></th><th scope="col">合计</th></tr></thead><tbody><tr><th scope="row"><a href="./roles/overview.html#role-overview-1">Product Sponsor<small>产品赞助人</small></a></th><td><a class="heat-3" aria-label="Product Sponsor · Discover · 3 项主责" href="./roles/discover.html#p1-r1">3</a></td><td><a class="heat-4" aria-label="Product Sponsor · Define · 4 项主责" href="./roles/define.html#p2-r1">4</a></td><td><a class="heat-7" aria-label="Product Sponsor · Design · 7 项主责" href="./roles/design.html#p3-r1">7</a></td><td><a class="heat-6" aria-label="Product Sponsor · Plan · 6 项主责" href="./roles/plan.html#p4-r1">6</a></td><td><a class="heat-6" aria-label="Product Sponsor · Build · 6 项主责" href="./roles/build.html#p5-r1">6</a></td><td><a class="heat-5" aria-label="Product Sponsor · Verify · 5 项主责" href="./roles/verify.html#p6-r1">5</a></td><td><a class="heat-6" aria-label="Product Sponsor · Launch · 6 项主责" href="./roles/launch.html#p7-r1">6</a></td><td><a class="heat-5" aria-label="Product Sponsor · Operate · 5 项主责" href="./roles/operate.html#p8-r1">5</a></td><td><a class="heat-4" aria-label="Product Sponsor · Iterate · 4 项主责" href="./roles/iterate.html#p9-r1">4</a></td><td>46</td></tr><tr><th scope="row"><a href="./roles/overview.html#role-overview-2">Product Owner<small>产品负责人</small></a></th><td><a class="heat-6" aria-label="Product Owner · Discover · 6 项主责" href="./roles/discover.html#p1-r2">6</a></td><td><a class="heat-3" aria-label="Product Owner · Define · 3 项主责" href="./roles/define.html#p2-r2">3</a></td><td>0</td><td><a class="heat-2" aria-label="Product Owner · Plan · 2 项主责" href="./roles/plan.html#p4-r2">2</a></td><td><a class="heat-1" aria-label="Product Owner · Build · 1 项主责" href="./roles/build.html#p5-r2">1</a></td><td>0</td><td><a class="heat-1" aria-label="Product Owner · Launch · 1 项主责" href="./roles/launch.html#p7-r2">1</a></td><td>0</td><td><a class="heat-6" aria-label="Product Owner · Iterate · 6 项主责" href="./roles/iterate.html#p9-r2">6</a></td><td>19</td></tr><tr><th scope="row"><a href="./roles/overview.html#role-overview-3">Business Analyst<small>业务分析</small></a></th><td><a class="heat-4" aria-label="Business Analyst · Discover · 4 项主责" href="./roles/discover.html#p1-r3">4</a></td><td><a class="heat-8" aria-label="Business Analyst · Define · 9 项主责" href="./roles/define.html#p2-r3">9</a></td><td><a class="heat-5" aria-label="Business Analyst · Design · 5 项主责" href="./roles/design.html#p3-r3">5</a></td><td><a class="heat-2" aria-label="Business Analyst · Plan · 2 项主责" href="./roles/plan.html#p4-r3">2</a></td><td><a class="heat-3" aria-label="Business Analyst · Build · 3 项主责" href="./roles/build.html#p5-r3">3</a></td><td><a class="heat-2" aria-label="Business Analyst · Verify · 2 项主责" href="./roles/verify.html#p6-r3">2</a></td><td><a class="heat-3" aria-label="Business Analyst · Launch · 3 项主责" href="./roles/launch.html#p7-r3">3</a></td><td><a class="heat-3" aria-label="Business Analyst · Operate · 3 项主责" href="./roles/operate.html#p8-r3">3</a></td><td><a class="heat-5" aria-label="Business Analyst · Iterate · 5 项主责" href="./roles/iterate.html#p9-r3">5</a></td><td>36</td></tr><tr><th scope="row"><a href="./roles/overview.html#role-overview-4">UI/UX Designer<small>交互与视觉设计</small></a></th><td><a class="heat-1" aria-label="UI/UX Designer · Discover · 1 项主责" href="./roles/discover.html#p1-r4">1</a></td><td>0</td><td><a class="heat-8" aria-label="UI/UX Designer · Design · 9 项主责" href="./roles/design.html#p3-r4">9</a></td><td>0</td><td>0</td><td><a class="heat-1" aria-label="UI/UX Designer · Verify · 1 项主责" href="./roles/verify.html#p6-r4">1</a></td><td>0</td><td>0</td><td>0</td><td>11</td></tr><tr><th scope="row"><a href="./roles/overview.html#role-overview-5">Architect<small>架构</small></a></th><td><a class="heat-1" aria-label="Architect · Discover · 1 项主责" href="./roles/discover.html#p1-r5">1</a></td><td><a class="heat-4" aria-label="Architect · Define · 4 项主责" href="./roles/define.html#p2-r5">4</a></td><td><a class="heat-6" aria-label="Architect · Design · 6 项主责" href="./roles/design.html#p3-r5">6</a></td><td><a class="heat-5" aria-label="Architect · Plan · 5 项主责" href="./roles/plan.html#p4-r5">5</a></td><td><a class="heat-6" aria-label="Architect · Build · 6 项主责" href="./roles/build.html#p5-r5">6</a></td><td><a class="heat-2" aria-label="Architect · Verify · 2 项主责" href="./roles/verify.html#p6-r5">2</a></td><td><a class="heat-2" aria-label="Architect · Launch · 2 项主责" href="./roles/launch.html#p7-r5">2</a></td><td><a class="heat-3" aria-label="Architect · Operate · 3 项主责" href="./roles/operate.html#p8-r5">3</a></td><td><a class="heat-3" aria-label="Architect · Iterate · 3 项主责" href="./roles/iterate.html#p9-r5">3</a></td><td>32</td></tr><tr><th scope="row"><a href="./roles/overview.html#role-overview-6">Security &amp; Compliance<small>安全与合规</small></a></th><td><a class="heat-2" aria-label="Security &amp; Compliance · Discover · 2 项主责" href="./roles/discover.html#p1-r6">2</a></td><td><a class="heat-5" aria-label="Security &amp; Compliance · Define · 5 项主责" href="./roles/define.html#p2-r6">5</a></td><td><a class="heat-4" aria-label="Security &amp; Compliance · Design · 4 项主责" href="./roles/design.html#p3-r6">4</a></td><td><a class="heat-4" aria-label="Security &amp; Compliance · Plan · 4 项主责" href="./roles/plan.html#p4-r6">4</a></td><td><a class="heat-2" aria-label="Security &amp; Compliance · Build · 2 项主责" href="./roles/build.html#p5-r6">2</a></td><td><a class="heat-2" aria-label="Security &amp; Compliance · Verify · 2 项主责" href="./roles/verify.html#p6-r6">2</a></td><td><a class="heat-1" aria-label="Security &amp; Compliance · Launch · 1 项主责" href="./roles/launch.html#p7-r6">1</a></td><td><a class="heat-6" aria-label="Security &amp; Compliance · Operate · 6 项主责" href="./roles/operate.html#p8-r6">6</a></td><td><a class="heat-2" aria-label="Security &amp; Compliance · Iterate · 2 项主责" href="./roles/iterate.html#p9-r6">2</a></td><td>28</td></tr><tr><th scope="row"><a href="./roles/overview.html#role-overview-7">Site Reliability Engineer<small>站点可靠性</small></a></th><td>0</td><td>0</td><td>0</td><td><a class="heat-4" aria-label="Site Reliability Engineer · Plan · 4 项主责" href="./roles/plan.html#p4-r7">4</a></td><td><a class="heat-1" aria-label="Site Reliability Engineer · Build · 1 项主责" href="./roles/build.html#p5-r7">1</a></td><td><a class="heat-3" aria-label="Site Reliability Engineer · Verify · 3 项主责" href="./roles/verify.html#p6-r7">3</a></td><td><a class="heat-1" aria-label="Site Reliability Engineer · Launch · 1 项主责" href="./roles/launch.html#p7-r7">1</a></td><td><a class="heat-7" aria-label="Site Reliability Engineer · Operate · 7 项主责" href="./roles/operate.html#p8-r7">7</a></td><td>0</td><td>16</td></tr><tr><th scope="row"><a href="./roles/overview.html#role-overview-8">Project Manager<small>项目管理</small></a></th><td><a class="heat-2" aria-label="Project Manager · Discover · 2 项主责" href="./roles/discover.html#p1-r8">2</a></td><td><a class="heat-4" aria-label="Project Manager · Define · 4 项主责" href="./roles/define.html#p2-r8">4</a></td><td><a class="heat-3" aria-label="Project Manager · Design · 3 项主责" href="./roles/design.html#p3-r8">3</a></td><td><a class="heat-8" aria-label="Project Manager · Plan · 9 项主责" href="./roles/plan.html#p4-r8">9</a></td><td><a class="heat-7" aria-label="Project Manager · Build · 7 项主责" href="./roles/build.html#p5-r8">7</a></td><td><a class="heat-3" aria-label="Project Manager · Verify · 3 项主责" href="./roles/verify.html#p6-r8">3</a></td><td><a class="heat-3" aria-label="Project Manager · Launch · 3 项主责" href="./roles/launch.html#p7-r8">3</a></td><td><a class="heat-2" aria-label="Project Manager · Operate · 2 项主责" href="./roles/operate.html#p8-r8">2</a></td><td><a class="heat-4" aria-label="Project Manager · Iterate · 4 项主责" href="./roles/iterate.html#p9-r8">4</a></td><td>37</td></tr><tr><th scope="row"><a href="./roles/overview.html#role-overview-9">Developer<small>开发</small></a></th><td>0</td><td><a class="heat-1" aria-label="Developer · Define · 1 项主责" href="./roles/define.html#p2-r9">1</a></td><td>0</td><td>0</td><td><a class="heat-8" aria-label="Developer · Build · 9 项主责" href="./roles/build.html#p5-r9">9</a></td><td><a class="heat-1" aria-label="Developer · Verify · 1 项主责" href="./roles/verify.html#p6-r9">1</a></td><td><a class="heat-1" aria-label="Developer · Launch · 1 项主责" href="./roles/launch.html#p7-r9">1</a></td><td>0</td><td><a class="heat-1" aria-label="Developer · Iterate · 1 项主责" href="./roles/iterate.html#p9-r9">1</a></td><td>13</td></tr><tr><th scope="row"><a href="./roles/overview.html#role-overview-10">QA / Tester<small>质量与测试</small></a></th><td>0</td><td><a class="heat-1" aria-label="QA / Tester · Define · 1 项主责" href="./roles/define.html#p2-r10">1</a></td><td><a class="heat-1" aria-label="QA / Tester · Design · 1 项主责" href="./roles/design.html#p3-r10">1</a></td><td><a class="heat-1" aria-label="QA / Tester · Plan · 1 项主责" href="./roles/plan.html#p4-r10">1</a></td><td><a class="heat-2" aria-label="QA / Tester · Build · 2 项主责" href="./roles/build.html#p5-r10">2</a></td><td><a class="heat-6" aria-label="QA / Tester · Verify · 6 项主责" href="./roles/verify.html#p6-r10">6</a></td><td><a class="heat-1" aria-label="QA / Tester · Launch · 1 项主责" href="./roles/launch.html#p7-r10">1</a></td><td>0</td><td><a class="heat-1" aria-label="QA / Tester · Iterate · 1 项主责" href="./roles/iterate.html#p9-r10">1</a></td><td>13</td></tr><tr><th scope="row"><a href="./roles/overview.html#role-overview-11">Release Manager<small>发布管理</small></a></th><td>0</td><td>0</td><td>0</td><td><a class="heat-1" aria-label="Release Manager · Plan · 1 项主责" href="./roles/plan.html#p4-r11">1</a></td><td>0</td><td><a class="heat-2" aria-label="Release Manager · Verify · 2 项主责" href="./roles/verify.html#p6-r11">2</a></td><td><a class="heat-3" aria-label="Release Manager · Launch · 3 项主责" href="./roles/launch.html#p7-r11">3</a></td><td>0</td><td>0</td><td>6</td></tr><tr><th scope="row"><a href="./roles/overview.html#role-overview-12">Technical Writer<small>技术写作</small></a></th><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td><a class="heat-1" aria-label="Technical Writer · Verify · 1 项主责" href="./roles/verify.html#p6-r12">1</a></td><td><a class="heat-2" aria-label="Technical Writer · Launch · 2 项主责" href="./roles/launch.html#p7-r12">2</a></td><td><a class="heat-1" aria-label="Technical Writer · Operate · 1 项主责" href="./roles/operate.html#p8-r12">1</a></td><td>0</td><td>4</td></tr><tr><th scope="row"><a href="./roles/overview.html#role-overview-13">Sales &amp; Marketing<small>销售与市场</small></a></th><td><a class="heat-2" aria-label="Sales &amp; Marketing · Discover · 2 项主责" href="./roles/discover.html#p1-r13">2</a></td><td><a class="heat-1" aria-label="Sales &amp; Marketing · Define · 1 项主责" href="./roles/define.html#p2-r13">1</a></td><td>0</td><td>0</td><td>0</td><td>0</td><td><a class="heat-6" aria-label="Sales &amp; Marketing · Launch · 6 项主责" href="./roles/launch.html#p7-r13">6</a></td><td><a class="heat-1" aria-label="Sales &amp; Marketing · Operate · 1 项主责" href="./roles/operate.html#p8-r13">1</a></td><td>0</td><td>10</td></tr><tr><th scope="row"><a href="./roles/overview.html#role-overview-14">Customer Support / Success<small>客户支持</small></a></th><td>0</td><td><a class="heat-1" aria-label="Customer Support / Success · Define · 1 项主责" href="./roles/define.html#p2-r14">1</a></td><td>0</td><td>0</td><td>0</td><td><a class="heat-1" aria-label="Customer Support / Success · Verify · 1 项主责" href="./roles/verify.html#p6-r14">1</a></td><td><a class="heat-1" aria-label="Customer Support / Success · Launch · 1 项主责" href="./roles/launch.html#p7-r14">1</a></td><td><a class="heat-8" aria-label="Customer Support / Success · Operate · 9 项主责" href="./roles/operate.html#p8-r14">9</a></td><td><a class="heat-2" aria-label="Customer Support / Success · Iterate · 2 项主责" href="./roles/iterate.html#p9-r14">2</a></td><td>14</td></tr><tr><th scope="row">All roles<small>共同签认</small></th><td>0</td><td><a class="heat-1" aria-label="All roles · Define · 1 项主责" href="./roles/define.html#p2-r15">1</a></td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>0</td><td>1</td></tr><tr><th scope="row">合计</th><td>21</td><td>34</td><td>35</td><td>34</td><td>37</td><td>29</td><td>31</td><td>37</td><td>28</td><td>286</td></tr></tbody></table></div>

图　AWS AI-PDLC 固定版本（[原始资料](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/tree/55797ac5ec31797af12d50e199377c4d7e00d060)）的主责分布。总计 286 张卡片（233 张 Artifact、53 张 Outcome）：285 张归入相应专业角色，1 张为跨角色共同签认。

## 按阶段阅读具体主责 {#role-phases}

1. [Discover（21 项成果）](./roles/discover.md#roles-discover)
2. [Define（34 项成果）](./roles/define.md#roles-define)
3. [Design（35 项成果）](./roles/design.md#roles-design)
4. [Plan（34 项成果）](./roles/plan.md#roles-plan)
5. [Build（37 项成果）](./roles/build.md#roles-build)
6. [Verify（29 项成果）](./roles/verify.md#roles-verify)
7. [Launch（31 项成果）](./roles/launch.md#roles-launch)
8. [Operate（37 项成果）](./roles/operate.md#roles-operate)
9. [Iterate（28 项成果）](./roles/iterate.md#roles-iterate)

## 跨角色共同签认 {#shared-sign-off}

- [cross-role requirements sign-off](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/2-define/outcomes/cross-role-requirements-sign-off.md)（Define · Outcome · 原卡 Primary owner: All roles）：实际按这套需求工作的角色，分别核对并确认自身可承担的部分；本卡不分摊进 14 行，也不证明现实组织中的签认权限已授予。

即使原卡只列一个主要负责者，相关专业仍可参与，决定权依具体授权确定。

## 阶段成果与实际交付约定 {#aws-deliverables}

九个阶段说明均以 Deliverables 统称所列交付成果。参见[发现阶段](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/1-discover/README.md#L17-L22)与[发布阶段](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/README.md#L17-L22)。这里的 Deliverables 是目录的集合名称。233 项 Artifact 和 53 项 Outcome 都有完成条件，实际项目须根据工作目的和委托确定本次对谁承诺交付什么。主责成员负责形成相应成果，接收者按约定判断能否接受，有权决定的人再对权限范围内的事项作出选择。三个职责可以由不同的人承担。

查找 **Artifact** 时关注可取得的对象及可用条件。查找 **Outcome** 时要能提出可核实的命题，找到支持或反驳它的依据。九阶段详情在各项 Outcome 下分别说明这三点和推论边界。这是本书对原卡的应用解释。原表有时用 OUTCOME 统称一行工作产生的成果，以下十项尤其需要同时看原目录和实质内容。

| 进入对应成果卡 | 原分类 | 可取得的产物 | 另须查明的结果 |
|---|---|---|---|
| [预期成效假设](./roles/discover.md#aws-l121) | Artifact | 有适用对象、预期行为和反证条件的假设 | 假设已经写清楚。预期行为是否发生仍待实际观察 |
| [签署版产品章程](./roles/define.md#aws-l168) | Artifact | 载有决定范围、投入和权责的正式文本 | 是否由适当主体签署，授权何时生效，哪些范围受到约束 |
| [架构决定记录](./roles/design.md#aws-l251) | Outcome | 各项决定的取舍、背景、版本及替代记录 | 关键取舍是否都可追溯。已被替代的决定只解释历史 |
| [升级规则](./roles/plan.md#aws-l323) | Outcome | 规则正文及批准记录 | 规则是否已生效，相关角色是否知道在什么条件下向谁提出问题 |
| [最小可用产品](./roles/build.md#aws-l402) | Artifact | 同一版本的可运行产品及其相关材料 | 约定的核心路径是否能由实际使用者独立完成 |
| [功能就绪评估](./roles/verify.md#aws-l482) | Artifact | 含观察、覆盖、剩余风险和建议的评估报告 | 是否已有足够依据作出专业判断，哪些风险仍须决定人处理 |
| [放行决策材料](./roles/launch.md#aws-l546) | Outcome | 评议所需的候选、风险、就绪意见和恢复材料 | 是否已具备评议条件。另有[放行决定](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/go-no-go-decision.md)说明最终选择 |
| [正式部署记录](./roles/launch.md#aws-l551) | Artifact | 原文标题指向已发布产品，正文定义的是经签认的部署记录 | 当时什么版本进入哪个环境，之后是否回退，当前入口实际提供什么 |
| [客户启用记录](./roles/operate.md#aws-l621) | Artifact | 分群记录、启用时间和遇到的困难 | 哪些使用者实际达到约定的启用条件 |
| [后续投入决定](./roles/iterate.md#aws-l684) | Outcome | 决议、依据、范围与生效条件的记录 | 已选择继续、改变或退出。后续实施情况另查 |

以[变更决策材料](./roles/build.md#aws-l423)为例，评审前已有技术影响、业务影响、备选和建议。评审后可在同一份材料上补记选择、决定人和日期。若批准改变范围，还要确认新边界何时对谁生效、谁已收到变更。材料齐备、决定作出、决定已经生效和产品按新范围交付各有依据。参见[实际交付约定](../development/lifecycle.md#commission-deliverable)。

## 主责统计的依据 {#role-counts}

Build 的最小可行产品 [MVP](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/mvp.md) 是独立 Artifact，原卡明确写 Developer 为 Primary owner、Product Owner 为 Stakeholder。它综合代码、自动化测试和可观测实现，判断的是首个端到端可用产品是否成立；它不等同原型，也不是完整功能版本。该卡计入 Developer × Build 一次，不能因其由多种工件组成而删掉，也不能给 Product Owner 再计一次。

[14 份 Role 说明](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/README.md#the-14-roles)的责任表中，标为 A 的条目对应 284 项成果。另两项是 Define 的共同签认和 Build 的 MVP。职责表与成果卡是不同视角，统计以原卡 Primary owner 为准，不能根据活动文档中的角色排序、Stakeholder 或消费方推断主责。

Build 原卡中将代码集成到主干的做法只适用于采用相应分支策略的团队。原卡中的 QA/Tester 和 Customer Support 分别对应样例总表中的 QA / Tester 和 Customer Support / Success。参与、消费成果和批准生效各有各的依据。参见[专业角色与团队岗位](../organization/team.md#aws-roles)和[各阶段的专业成果](../development/index.md#cycle-stages)。

## 十四种专业角色如何共同支持一次导出 {#role-dependencies}

下面用项目资料导出作教学推演。矩阵给出 AWS 样例中各张卡的主责，这里的分工则按一次具体工作所需的专业判断展开。实际团队可以合并工作，也可能需要其他专业参与。

![业务规则决定如何处理导出期间的变动，运行条件限制开放范围，使用反馈使团队重新选择说明、设计或范围。](../public/export-dependencies.svg)

图中每行沿箭头读，分别追踪一项专业成果怎样影响另一项决定。三行可以同时发生。

### 导出内容的边界 {#role-export}

[Product Owner](./roles/overview.md#role-overview-2)  查明接收者接下来要做什么。若只为阅读最新规范，导出当前有效文件即可。若要复现上次构建，还需要当时的版本和依赖。[Product Sponsor](./roles/overview.md#role-overview-1) 依据不同范围的收益、成本与风险，在职权范围内决定投入。

假设本次只支持阅读。[Business Analyst](./roles/overview.md#role-overview-3) 必须把“当前”说清楚。若以任务开始时的有效版本为准，即使处理中途有人修订，文件和清单仍须对应同一时点。[UI/UX Designer](./roles/overview.md#role-overview-4) 让接收者看到资料范围、取数时间及未完整生成的状态。[Architect](./roles/overview.md#role-overview-5) 比较保存快照和按版本取件的成本与一致性条件。

[Security & Compliance](./roles/overview.md#role-overview-6) 还要查明哪些内容允许外发，取件时如何处理已经撤销的资格。资料版本可以固定，访问资格仍可能变化。[Developer](./roles/overview.md#role-overview-9) 据此实现取数与取件两处规则。[QA / Tester](./roles/overview.md#role-overview-10) 在生成期间改动资料，再在取件前撤销资格，分别判断文件内容和访问控制。如果取数时点尚未约定，测试只能说明实现取了哪一版，团队还缺少判定对错的依据。

### 等待时间与服务承受能力 {#role-release}

[Site Reliability Engineer](./roles/overview.md#role-overview-7) 根据资料规模、并发量和失败恢复耗时估算可承受的负载。[Project Manager](./roles/overview.md#role-overview-8) 据此协调试验环境、容量和支持人员的到位时间。[Release Manager](./roles/overview.md#role-overview-11) 将候选版本、首批范围、限制条件和恢复办法交给有权者决定，按获准范围组织实施。若暂停新请求，还要给已经开始的导出安排去处。

### 文件生成后的使用效果 {#role-adoption}

[Technical Writer](./roles/overview.md#role-overview-12) 用相应版本的文件清单说明如何判断资料时点。[Sales & Marketing](./roles/overview.md#role-overview-13) 面向适用人群说明可以继续哪类工作，避免把阅读资料宣传为可复现构建的完整环境。[Customer Support / Success](./roles/overview.md#role-overview-14) 区分取件失败、看不懂清单和实际缺少内容的求助。Product Owner 由此判断下一步该改说明、改设计，还是重新评估产品范围。

## 从角色职责到岗位安排 {#role-scope}

十四种角色和九阶段的主责分布说明各项成果由谁主导、供谁使用。安排实际工作还要结合产品风险，判断成员能否胜任、哪些判断须保持独立、岗位具备哪些职权。参见[团队组织与任职](./team.md#team-posts)中两位架构师的不同分工。

以撤销取件资格为例。业务分析人员查明生效时点，安全与合规人员指出旧地址和缓存也可能暴露资料，架构师解释采用哪种机制能满足时限，开发人员落实改动。测试人员得出旧地址仍可取件的结论后，发布负责人需要调整开放建议，运行人员还要处理已经发出的地址。查明一个角色主责哪些成果之后，还要追到谁需要这些结论、何时需要、哪些变化会使结论失效。参见[常驻成员、临时支持与独立判断](../organization/team.md#staffing-continuity)。
