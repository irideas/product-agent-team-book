# 真实案例　同一支团队写的稿，为什么要分别接收 {#continuity-case}

<section class="real-case" aria-labelledby="separate">

## 真实案例　从一次出版任务到整书目标 {#separate}

电子书 2.0 重写时，团队要同时处理两件事。读者需要更完整的产品开发知识，出版维护者需要在正文仍有变化时独立交出网页和离线读本。若每次改一段文字都必须重做宣讲，后者就无法稳定交给审读者。

### 哪件事可以先结束

[正文独立交付](https://github.com/irideas/product-agent-team-book/issues/9)有明确的使用者和失败条件。维护者可以不选宣讲，仍能取得同版读本。若选择宣讲而依据不符，组装不能拿一份旧 PDF 充数。[该次交件](./preview-case.md#selection)和独立试读支持了这一部分判断。对普通正文可独立交付的接收，未同时证明宣讲已经完成，更不能证明两队分工的解释充分。

### 为什么同一个作者不能代表同一笔责任

团队却把整书目标放进[一项贯穿多个批次的工作记录](https://github.com/irideas/product-agent-team-book/issues/8)。独立审读者已经能用[第一批](https://github.com/irideas/product-agent-team-book/tree/51f72c7648c14b4ccd7b6f4cc03489c86164f076)区分调查、设计和建设的许可。接着，能否据同一要求判断[配置变化后的证据](https://github.com/irideas/product-agent-team-book/tree/450eccfd99fbf89babf369dcfcc1d286a58d6a2d)，还需要另一份可用的专业解释。到[开放与持续服务](https://github.com/irideas/product-agent-team-book/tree/c993d14b98ac574d123b079ce6494db7c643fcdc)，读者又要从成果卡回到同版角色。卡末尾的回链已能返回本版，但卡首主责和共同承担者的链接仍指向旧版。前面已成立的判断无法替这个入口作证。

三次用到相同仓库和合编者，读者能分别获得的结果、会据此继续的工作和会使结果被退回的事实都不相同。团队保留了不同批次的提交和反馈，却没有在起初就按这些差异界定责任。即便[回程得到修正](https://github.com/irideas/product-agent-team-book/commit/69692bb)，一个刚接任的人仍无法从整书目标判断哪一笔工作已经结束。

### 保留已经成立的判断

原安排[以不再按此执行的原因关闭](https://github.com/irideas/product-agent-team-book/issues/8#issuecomment-8032042935)。接手者仍能查当时的固定稿、适用范围和未结问题。团队转而按读者要完成的工作分别安排专业写作与合编。接收人可以保留一份有用的经营判断，退回另一份缺乏权源的组织说明。

### 在产品 Wiki 中接续两项工作 {#wiki-handoff}

本书把原有 GitHub 工作项和看板留作历史查证，改在产品 Wiki 的版本规划中维护目标、采用的安排和各项任务。目标追溯到产品定义，任务写明承担者、所需输入、交件与接收条件。实际交件引用固定稿，评议和接收指向相应的过程记录。接手者因而可以从当前任务找到依据，也能辨认哪个旧安排已经失效。

同一个编写岗位在[同一份合编稿](https://github.com/irideas/product-agent-team-book/tree/b57a895f091751286f0267883092172880c19ffc/src/edition-2)中交出了两项工作。

- [协作服务与真实工作环境](./working-environment.md)要让接手者在工作记录迁移后找到有效依据，判断自己能否操作目标实例，写入结果未知时知道先查什么。
- [Web 产品的实际使用](./web.md)要让读者分清页面可见、操作获准和业务生效，能判断一次请求失败后应怎样查证原业务。

两稿已合编。即使前一项把权限和实例说清，后一项若仍让人把页面响应当成业务完成，接收者就应单独退回后一项。这里说明两项工作的判断办法，并未发生这次假设的退回。

本项目由 Chief 组织专业交件与质量判断，Delegate 小组参与各项工作从定义到交件的产品侧审查。本次有一位成员在 Delegate 小组承担受派工作，又在 Product Agent Team 担任 Worker 类别下的产品经营内容设计岗，交出了产品定位与经营两篇原稿。对该成员参与制作的部分，另由适任者独立审查。这是本书开发时采用的协作安排。其他产品应按实际委托和风险约定评价与接收责任。

这次改变说明工作安排有了新的依据。能否在今后的交接中缩短查找时间、持续减少错误，还要由接任者的实际表现和读者的使用结果来判断。

</section>

[回到工作项与计划](./work-management.md#issue)　·　[怎样记清一次接收与退回](./work-management.md#issue-state)　·　[判断承诺能否分别结束](./lifecycle.md#repair-boundary)　·　[怎样辨认专业贡献](./competence.md#profiles)
