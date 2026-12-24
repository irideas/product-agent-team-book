# 真实案例　协作规范怎样改变接收判断 {#collaboration-case}

<section class="real-case" aria-labelledby="origin">

## 从个人协作研究到岗位职责 {#origin}

2026 年 11 月，研究者把长期个人协作中反复出现的理解偏差、低效沟通和接续困难整理成协作要求。最初用 Skill 承载，后来纳入 Dots 协作改善插件。12 月 14 至 16 日，讨论转向另一项困难。个人智能体可能代表人组织多个专业团队，即使它自己已经理解意图，也要解决谁受任、谁能决策、专业团队据何开展工作的问题。

这段[协作研究的记录](https://github.com/irideas/product-agent-team-book/blob/v1.0/src/book/organization/working-agreements.md?plain=1#L23)解释了为什么同一产品需要通用协作要求、岗位要求和工程规范。它没有提供插件带来多少改进的测量结果。

## 实现与原有设计发生偏离 {#deviation}

[一项产品开发记录](https://github.com/irideas/product-agent-team-book/blob/v1.0/src/book/organization/delegate.md?plain=1#L227)留下了这样的事实。开发者已提交正式实现，使用入口、路径和接口却与此前成立的产品设计不一致。接收者拿到的是可以指出偏差的实物。要确认是否实现了原设计，还需要查真正的使用入口和依赖方。

由此可以推导两种处理办法。如果原设计仍然适用，团队应解释技术制约，修正实现并在受影响的路径重新评价。如果原先预期已经无法兑现，须先说明哪些服务会改变，让有权者判断是否改变承诺。原记录没有给出最终采用了哪种处置，也不能据此断言已造成线上损失。

## 为什么继续增加检查仍难以接收 {#review}

[另一条协作记录](https://github.com/irideas/product-agent-team-book/blob/v1.0/src/book/organization/working-agreements.md?plain=1#L222)说明，用户曾多次质疑以增加检查人数处理所有问题。若尚未说清目标和设计，几位检查者很可能各自拿着一种预期。若已有清楚的行为契约，却没有人取得具体的受检版本，也无法解释某条结论适用于哪次交件。

两条记录说明不同的问题。前一项存在可以对照的设计，后一项提示要辨认检查所需的前提。没有证据说明它们发生在同一次开发或有同一个原因。

</section>

回到[协作要求的适用范围](./working-agreements.md#need)、[如何应对重复失效](./working-agreements.md#working-agreements-23)或[代理人接收专业成果的职责](./delegate.md#delegate-18)。
