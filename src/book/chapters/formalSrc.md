# 怎样取得并核对版本化阅读模型

[版本化阅读模型及配套材料（16 件）](https://github.com/irideas/product-agent-team-book/blob/5a50d4008dea49a44f2b5155516cad5b9bd02ddd/src/materials/versioned-reading/README.md)

## 先确定想回答的问题

怎样在发布新版时让已经开始阅读的人仍能读完原版，同时让不再使用的旧版有机会退出？这里提供两份教学设计。读者、版本和允许动作都来自合成条件。它们说明怎样找到设计中的竞争，电子书实际怎样发布和维护另见本书独立案例。

读者保持阅读资格时，持续有效的会话应当能按照同一版本继续取用。原图 `03-reading-activity.mmd`（0.1）只画了取件前的资格检查。若在查询与披露之间可能撤权，还要在约定的披露效果点约束访问，或有覆盖这段间隔的有效保证，详见《架构与系统行为》。本组 TLA⁺ 模型没有对权限建模。保留这里的原图与摘要，新图需另标修订。还在保留某版内容，不意味着此人仍有权读取它。若要判断一次真实披露是否适当，还得取当时的授权、资源范围和实际返回内容。

**先用文字。** 读[设计与模型说明](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/materials/versioned-reading/DESIGN.md)，再打开[四张图的导读](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/materials/versioned-reading/diagrams/README.md)。沿下面四个问题查同一项义务。每一份图源都可以作为文本阅读。若需要编辑，取原始文本并保留扩展名，别把渲染预览当作源文件。

| 想查什么 | 固定图源 | 这张图回答到哪里 |
|---|---|---|
| 哪些部件分别掌握版本、访问资格和保护记录 | [01 结构](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/materials/versioned-reading/diagrams/01-structure.mmd) | 追到会话、目录、存储、发布及清理的依赖。事务边界要另行设计 |
| 一个会话何时成立、保持有效、结束 | [02 会话状态](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/materials/versioned-reading/diagrams/02-session-state.mmd) | 同一次会话合法续用时不换版。它没有列举两位读者同时活动时的全局状态 |
| 哪一步需要资格，保护不成立时怎样答复 | [03 阅读活动](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/materials/versioned-reading/diagrams/03-reading-activity.mmd) | 每次读取都要按当时有效条件核权。取得保护的失败或未知不能答成会话成功 |
| 哪种交错会让一个表面成立的绑定失去内容 | [04 不安全的交错](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/materials/versioned-reading/diagrams/04-unsafe-interleaving.mmd) | 一条具体时序能反驳安全保证，不能靠列出几条正常时序穷尽所有可能 |

**再对照两个源文件。** 在[模型导读](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/materials/versioned-reading/model/README.md)中找变量、动作和命题。阅读者记作 `r1`、`r2`，版本为 `v1`、`v2`，初版是 `v1`，没有绑定的值为 `noRevision`。这套模型每个抽象读者在同一时刻至多有一个有效绑定。若业务允许一个人同时开几个会话，需要用会话自身的身份重新表达约束。

| 两套候选 | 先查定义 | 再查对应配置 |
|---|---|---|
| 分开选择和登记的错误设计 | [VersionedReadingRace.tla](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/materials/versioned-reading/model/VersionedReadingRace.tla) 中的 `Select`、`Attach` 和 `Collect` | [VersionedReadingRace.cfg](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/materials/versioned-reading/model/VersionedReadingRace.cfg) |
| 把取版和保护放在同一抽象动作里的设计 | [VersionedReading.tla](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/materials/versioned-reading/model/VersionedReading.tla) 中的 `Begin`、`End` 和 `Collect` | [VersionedReading.cfg](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/materials/versioned-reading/model/VersionedReading.cfg) |

两份配置原件逐字节相同。保持参数、行为规格和检查目标不变，有助于把差异追到动作本身。文件名仍要和实际选用的模块一起记录。只要模型内容不同，单看配置的摘要就分不出查过的是哪套设计。

### 用一条轨迹核对自己取到的模型

在错误设计里，先用 `Select(r1)` 选中当前的 `v1`。查 `binding`，此刻它仍未指向 `v1`。如果马上请求 `Collect(v1)`，旧版还是当前版本，回收条件不满足。

加入 `Publish(v2)`。此时 `v1` 已非当前，两位读者都没有对它建立保护。于是 `Collect(v1)` 可以把它移出保留集合。接着 `Attach(r1)` 沿用先前选择，建立了一个指向已回收版本的绑定。第一次不再成立的是 `ActiveRetained`。此刻 `v2` 仍然保留，单查 `CurrentRetained` 会漏掉这一处错误。

把第一步换成另一份模型中的 `Begin(r1)`。发布新版以后，第二位读者可以取得 `v2`，第一位的绑定却仍保护着 `v1`。在它合法结束之前，回收动作过不了条件。若没有其他保护，合法结束后回收才成为可选动作。条件允许也不能推断最终一定执行。

另试一条反问。假如两个版本都还在，却把一个持续有效的绑定悄悄换到新版，`ActiveRetained` 仍可成立。因此配置除 `TypeOK`、`CurrentRetained`、`ActiveRetained` 三个不变量外，另以 `PROPERTY` 指定跨步性质 `StableBehavior`。若把版本域缩到仅有 `v1`，或排除发布与回收的这次交错，关键反例便无从出现。取舍必须有产品依据。

以上是人工推演。读[反例与工程映射](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/materials/versioned-reading/COUNTEREXAMPLES.md)时，逐项把“当前”“仍保留”“已绑定”换成实际系统可以观察或控制的事实。对一项跨服务的登记，应能说明谁使登记和删除互斥，或者保护失败时为何不会交出可用会话。仅在登记前多查一次是否存在，查询之后仍可能发生删除。若无法解释这段间隔，就没有充分理由把实际实现看作抽象的 `Begin`。

另有一处容易误读的历史说明。《反例与工程映射》第五节末段说的是 [CounterInitPast 的绘图运行](https://github.com/cursor/plugins/tree/b7b93c36be9bcc36a74db438e0fd385d660bc559/pstack/skills/statechart/scripts/test/corpus/CounterInitPast)。原始判定已经在初态 `x = 9` 报告不变量违例。后续为绘图带入约束，未展开状态。后一次输出不能抹去前一次反例。这两次运行都针对上游计数器，与这里两份阅读模型分别取证。

## 原件、使用范围和复取

本组[教学资料](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/materials/versioned-reading/README.md)的修订为 0.1，日期为 2026 年 12 月 23 日。先查[使用条件](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/materials/versioned-reading/%E4%BD%BF%E7%94%A8%E6%9D%A1%E4%BB%B6.md)、[来源与许可](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/materials/versioned-reading/SOURCES.md)和[修订说明](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/materials/versioned-reading/CHANGELOG.md)。按随书原创材料的现有授权，读者可以在自己的项目内部使用、复制、修改和组合。对外再分发、再许可不在这项授权内。第三方资料按各自条款使用。《使用条件》末尾是首次发布时的章节地址。查这一版资料的原始上下文，请读[冻结版专业原文](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/engineering/formal.md#eng-formal)。

联网时可从[固定目录](https://github.com/irideas/product-agent-team-book/tree/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/materials/versioned-reading/)取原始文件。保持子目录和文件名，尤其保留两套模型各自的配置和说明。断网前若已取得这些文件，可以对照本文的轨迹和下表核实。网络、许可或访问条件不满足时，可以只凭本节文字推演。记明缺哪份原件，不绕过限制，也不能拿同名文件顶替。获准另作教学模型时，为它单独标明来源、修订与假设，再判断结论能否比较。

下表按原始文件字节计算 SHA-256。若另存时换了换行符、编码或文件内容，应保留实际差异，在解释清楚前不要沿用原文件的检查结论。

| 原始文件 | 字节 | SHA-256 |
|---|---:|---|
| [README.md](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/materials/versioned-reading/README.md) | 4285 | `6b3824d54baaaa2969a127640569d066b28c15e47d2d870517bdac7f6f018490` |
| [CHANGELOG.md](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/materials/versioned-reading/CHANGELOG.md) | 123 | `662620cc7344283ce962dce4a8d5137362c62518878c5e084b0a30db06802437` |
| [SOURCES.md](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/materials/versioned-reading/SOURCES.md) | 3389 | `720504b66b92eb3366aa1560a50397a37295ebfd7abd6fd0d9a57c969e8b63b7` |
| [使用条件.md](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/materials/versioned-reading/%E4%BD%BF%E7%94%A8%E6%9D%A1%E4%BB%B6.md) | 1655 | `7d08b8e62297e4347485fcc1f240d5b6f6f218239f4077f1b36343d8cac4719a` |
| [DESIGN.md](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/materials/versioned-reading/DESIGN.md) | 6227 | `e9ac2da577e5fd8ad6caebef63c3a6632a18831417810d395437b0df6e8b5d2e` |
| [COUNTEREXAMPLES.md](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/materials/versioned-reading/COUNTEREXAMPLES.md) | 6951 | `1eb1a9eea64d36a54cd319320dee1b3dfe6a1689699978a49c3290e735c7cfe9` |
| [diagrams/README.md](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/materials/versioned-reading/diagrams/README.md) | 3731 | `34ce13d89de687ffd1f59f3346f884b527ca8f4087c1436373bc15c71a7c812f` |
| [model/README.md](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/materials/versioned-reading/model/README.md) | 5507 | `50d5b567e95bcecc37e06eea738944d1cd0acfb62a25b8bf019351ce8be94e25` |
| [diagrams/01-structure.mmd](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/materials/versioned-reading/diagrams/01-structure.mmd) | 647 | `84b61857721fd133b21fc93abd51800abed3f465cc8f8cdebbacc2ede862a906` |
| [diagrams/02-session-state.mmd](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/materials/versioned-reading/diagrams/02-session-state.mmd) | 363 | `24e1c70a5531bc56db02c735d49796552b873e200d5f633462966523dd9a33af` |
| [diagrams/03-reading-activity.mmd](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/materials/versioned-reading/diagrams/03-reading-activity.mmd) | 1029 | `37975b33307336c9c92320a9aa107af059f1a18daee018b1859ca0d8fc04b6b6` |
| [diagrams/04-unsafe-interleaving.mmd](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/materials/versioned-reading/diagrams/04-unsafe-interleaving.mmd) | 758 | `1bdbc18f1a3ec6295c89edb860e317ceaa8828c0baf817d18d2027b54bc11dec` |
| [model/VersionedReadingRace.tla](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/materials/versioned-reading/model/VersionedReadingRace.tla) | 2904 | `fd04ff38fb6b00b754270056be88fa8c536f23f3ea1df57b1a353596d6aae772` |
| [model/VersionedReadingRace.cfg](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/materials/versioned-reading/model/VersionedReadingRace.cfg) | 273 | `e1035e59be7a9cc65169893b74f78bddd5149f6babcada57e5aa17474e0ad42c` |
| [model/VersionedReading.tla](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/materials/versioned-reading/model/VersionedReading.tla) | 1862 | `3357f40180eb55dd47a6dc2bc4606d3749d06dddac206a1c54a180e13089820e` |
| [model/VersionedReading.cfg](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/materials/versioned-reading/model/VersionedReading.cfg) | 273 | `e1035e59be7a9cc65169893b74f78bddd5149f6babcada57e5aa17474e0ad42c` |

在已有、获准且兼容的工具环境内研究时，先按模型导读核对模块与配置，再记录实际工具、初态、启用性质、探索边界、停止原因及输出。若没有该条件，仍可做文本对照。示例命令本身不能证明语法已被接受或状态空间已被探索。两份模型在此均无 SANY 或 TLC 实跑结论。即使未来在有限范围内未见反例，仍须另查真实存储、事务、授权、故障、时限和使用者最终取得的内容。

回到《形式化方法》，用模型能表达的性质解释设计选择。要查同一发布版本为何在不同入口得到不同结果，接读《工作环境与配置交付》。
