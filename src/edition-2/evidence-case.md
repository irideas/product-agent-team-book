# 真实案例　怎样判断一项工程依据还管用 {#evidence-case}

<section class="real-case" aria-labelledby="target">

## 真实案例　两次指向错误，为什么要用两种办法处理 {#target}

本书按成果原卡说明一项实践会用到什么工作成果。读者从实践进入一张卡，先要找对那一项成果，还要能继续找到同版的负责角色。两件事分别出了什么问题？

### 卡号正确，内容却可能对错了行

在[按原件身份组织查阅的改动](https://github.com/irideas/product-agent-team-book/commit/033e737f76466cdd51b963e2a1693879b39b4683)中，流程表行号、阶段和主责都能核对。定义阶段的 [L175](./cards.md#aws-l175) 与 [L176](./cards.md#aws-l176) 却由同一个专业角色主责。把两张卡的标识和各自回到流程表的行链接成对调换，数量仍相同，阶段和主责也都对得上。按 L175 查可测试的接受条件，却可能读到数据清单。

这是临时副本上的反例，不能据此说某位读者已经收到错误材料。[修正](https://github.com/irideas/product-agent-team-book/commit/ce2459c71a3a103ca8a283b000aa84148c7abbc5)从固定上游流程恢复原行指向的具体卡、类型和主责。行号与卡的对应由原件约束，正文可以改变编排顺序。新的反例检验专门针对同一阶段、同一主责下交换目标的情况。

### 卡片内容正确，读者却离开了这一版

[后续候选](https://github.com/irideas/product-agent-team-book/tree/c993d14b98ac574d123b079ce6494db7c643fcdc)已能从卡末回到本版角色，卡片开头的主责和共同承担却仍引向旧版。在线访问可能打开另一版的说明，离线阅读还要依赖网络。统计卡片和尾部回链都发现不了这个问题。

[随后改动](https://github.com/irideas/product-agent-team-book/commit/69692bb18da37fce4f7dee3de3da72831985bcec)用角色与阶段共同确定本版入口，保留外部原卡出处。例如，从 [L245](./cards.md#aws-l245) 依次查看主责与两项共同承担，读者要找的是这三种角色在同一阶段的工作。独立复读核过网页与两份读本中全部 403 处首要角色链接的目标。它证明了这些入口的版本和对应关系，读者是否据此作出了正确的投入决定还要另查。

[回到 Lint 规则的适用范围](./lint.md#eng-lint-adoption)　·　[查实际分工](./contributions.md#distribution)

</section>
