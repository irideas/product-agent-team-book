# 实践和阶段成果

判断一项工作交出了什么，要把能取到的东西和已经发生的变化分开。读到一份列有接受条件的文稿，可以检查其中每一条是否可测。读到一份签认记录，还要查究竟发生了哪项确认，谁有资格确认，意见现在是否适用。[总纲中的工作产物与实际结果](../chapters/foundations.md#outcomes)说明了这种差别在实际交接中的影响。

从[角色和贡献](./roles.md#definition)查谁主责或共同承担。从[发现阶段](#discovery)、[定义阶段](#definition)、[设计阶段](#design)、[规划阶段](#plan)、[建设阶段](#build)、[验证阶段](#verify)、[开放阶段](#launch)、[运行阶段](#operate)或[迭代阶段](#iterate)查具体成果。下列实践按问题指向同一批条目，方便从不同任务追到同一份证据。

## 从实践查依据 {#practices}

P 编号沿用[本书 1.0 的专业实践](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/development/practices.md)。以下三十项实践分别注明在发现、定义、设计、规划、建设、验证、开放、运行、迭代九个阶段可用的依据。对应关系由本书按用途整理。同一项成果可以给多个判断提供证据，例如追踪变更和核对回归都要知道哪些要求受到影响。

### 持续发现与问题验证（P01） {#practice-01}

设计合作方愿意安排访谈，可以帮你接触用户。用户是否真的遇到问题，要核当时的情境、频率、代价和应对办法。

**发现**　[机会说明](#aws-l119)、[利益相关者分布](#aws-l123)、[有证据的问题陈述](#aws-l126)、[用户画像](#aws-l129)。

**建设**　[设计合作方承诺](#aws-l396)。

**运行**　[客户支持与反馈趋势](#aws-l634)、[带分类标签的工单数据集](#aws-l635)。

**迭代**　[实验结果](#aws-l697)、[反馈分析报告](#aws-l698)、[持续用户研究记录](#aws-l699)、[下周期机会清单](#aws-l700)、[用户反馈记录](#aws-l706)、[净推荐值与客户健康评分](#aws-l707)。

### 范围与演进取舍（P02） {#practice-02}

路线图上的一项提议究竟进入了哪一版？先查范围和例外，再核章程是否已经生效。

**发现**　[产品愿景](#aws-l120)、[战略契合说明](#aws-l137)。

**定义**　[签署生效的产品章程](#aws-l168)、[产品路线图](#aws-l170)、[最小可行产品范围](#aws-l172)、[章程草案](#aws-l195)。

**设计**　[设计与商业价值的一致性复核](#aws-l243)、[范围与预算确认或变更请求](#aws-l245)。

**规划**　[项目组合优先次序决定](#aws-l320)、[已排序待办事项](#aws-l325)、[可承接的交付工作项](#aws-l326)。

**建设**　[范围变更决定](#aws-l394)。

**迭代**　[修订后的产品路线图](#aws-l687)、[弃用与退出计划](#aws-l703)。

### 投入与商业可行性评估（P03） {#practice-03}

交付方式改了，原来批准投入时算的成本还适用吗？

**发现**　[商业论证](#aws-l122)、[可行性初评](#aws-l124)、[市场分析报告](#aws-l125)、[机会规模估算](#aws-l127)、[投资回报模型](#aws-l128)、[竞争格局报告](#aws-l130)、[定价基准报告](#aws-l131)、[投资回报的技术成本依据](#aws-l132)、[获批预算与投入承诺](#aws-l138)。

**定义**　[获批的投入理由](#aws-l167)、[商业模式决定](#aws-l169)。

**设计**　[更新后的投资回报模型](#aws-l271)。

**建设**　[商业论证复核或重估](#aws-l395)、[预算消耗报告](#aws-l426)。

**运行**　[收入报告](#aws-l606)、[毛利、获客成本与客户终身价值](#aws-l607)、[成交与失单分析](#aws-l625)。

**迭代**　[产品组合投资决定](#aws-l684)、[与商业论证对照的盈利评估](#aws-l685)、[修订后的商业论证](#aws-l710)、[重估预测的决定](#aws-l711)。

### 效果假设与度量（P04） {#practice-04}

两个团队报出不同的采用率，先核分母、分群和允许的数据延迟。

**发现**　[预期结果假设](#aws-l121)。

**定义**　[关键绩效指标定义](#aws-l171)。

**设计**　[设计与商业价值的一致性复核](#aws-l243)。

**规划**　[遥测计划](#aws-l328)、[收益实现计划](#aws-l345)、[收益计划获批](#aws-l346)。

**建设**　[已接入观测的代码](#aws-l408)、[假设与收益跟踪记录](#aws-l414)。

**验证**　[收益衡量就绪报告](#aws-l494)、[经验证的关键指标遥测](#aws-l495)。

**开放**　[发布前指标基线](#aws-l549)、[发布关键指标实时看板](#aws-l562)、[关键指标数据管道](#aws-l563)。

**运行**　[业务表现报告](#aws-l631)、[持续收益跟踪](#aws-l633)。

**迭代**　[收益兑现报告](#aws-l686)、[收益评审安排](#aws-l694)、[关键指标表现报告](#aws-l695)、[功能采用指标](#aws-l696)、[实验结果](#aws-l697)、[收益缺口分析](#aws-l709)。

### 领域与业务规则建模（P05） {#practice-05}

业务要增加一个处理步骤，查明系统能否承担，异常时谁来接续。

**定义**　[业务流程模型](#aws-l179)、[系统与流程映射](#aws-l180)、[能力差距分析](#aws-l182)、[支持流程模型](#aws-l193)。

**设计**　[业务规则目录](#aws-l270)。

### 需求澄清与基线维护（P06） {#practice-06}

一条规则变了，从哪里追到要重评的承诺、判据、受影响者和签认？

**定义**　[需求文档](#aws-l173)、[获准采用的需求](#aws-l174)、[可测试的接受条件](#aws-l175)、[需求追溯矩阵](#aws-l177)、[变更影响分析](#aws-l181)、[非功能需求文档](#aws-l184)、[测试与需求覆盖关系](#aws-l192)、[受影响群体清单](#aws-l194)、[相关方研讨结果](#aws-l196)、[跨专业需求确认](#aws-l199)。

**设计**　[设计对需求的覆盖核对](#aws-l267)、[更新后的需求追溯矩阵](#aws-l268)、[业务规则目录](#aws-l270)。

**规划**　[可承接的交付工作项](#aws-l326)。

**建设**　[澄清后的需求](#aws-l412)、[变更影响报告](#aws-l413)、[需求问题记录](#aws-l415)、[变更决策材料](#aws-l423)。

### 交互设计与可用性研究（P07） {#practice-07}

谁要在什么条件下做完哪件事？据画像选择研究对象、任务和辅助技术。界面能否用，还要观察实际操作。

**发现**　[用户画像](#aws-l129)。

**设计**　[用户旅程图与服务蓝图](#aws-l258)、[信息架构规格](#aws-l259)、[交互与界面设计规格](#aws-l260)、[视觉设计稿](#aws-l261)、[交互原型](#aws-l262)、[可用性研究发现](#aws-l263)、[获准的体验设计成果](#aws-l265)、[供实施使用的设计资料](#aws-l266)。

**验证**　[界面视觉质量报告](#aws-l477)。

### 可访问性设计与评价（P08） {#practice-08}

只用键盘能否从输入错误处返回并修正？先查规格中约定的焦点顺序，再查辅助技术走读发现的障碍和复测安排，最后核测试设计是否覆盖整条路径。三份设计依据都不能证明成品已达到约定等级。

**设计**　[交互与界面设计规格](#aws-l260)、[无障碍设计报告](#aws-l264)、[与设计对应的测试设计](#aws-l272)。

**验证**　[无障碍审查报告](#aws-l486)。

### 架构取舍与演进（P09） {#practice-09}

如果某项目标超出了平台能力，查技术证据、备选的代价和对外依赖。

**发现**　[可行性初评](#aws-l124)。

**定义**　[解决方案建议](#aws-l178)、[技术可行性结论](#aws-l183)、[非功能需求文档](#aws-l184)、[依赖清单](#aws-l185)。

**设计**　[自研、采购、合作或复用决定](#aws-l242)、[管理层对架构的批准](#aws-l244)、[技术选项评估](#aws-l249)、[架构文档](#aws-l250)、[架构决策日志](#aws-l251)、[设计评议决策日志](#aws-l276)。

**规划**　[技术支撑待办事项](#aws-l327)。

**建设**　[架构进展报告](#aws-l416)、[技术阻碍得到解决](#aws-l417)、[技术影响分析](#aws-l418)、[设计指导讨论记录](#aws-l419)、[架构符合性发现](#aws-l420)、[已更新的架构决定记录](#aws-l421)。

**验证**　[架构验证报告](#aws-l496)、[架构风险报告](#aws-l497)。

**运行**　[架构健康报告](#aws-l636)、[扩展准备评估](#aws-l637)、[架构调整记录](#aws-l638)。

**迭代**　[修订后的架构路线图](#aws-l688)、[技术更新与迁移计划](#aws-l689)、[技术债优先清单](#aws-l702)。

### 接口、数据与版本兼容性核验（P10） {#practice-10}

接口另一端何时提供可用版本？先定位承诺窗口和失约时的替代办法。兼容性仍须用相应版本实测。

**定义**　[依赖清单](#aws-l185)。

**设计**　[系统集成关系图](#aws-l252)、[数据模型](#aws-l253)、[接口规格](#aws-l254)、[与设计对应的测试设计](#aws-l272)。

**规划**　[测试计划](#aws-l339)。

**建设**　[功能代码](#aws-l404)、[集成测试结果](#aws-l411)。

**验证**　[迁移手册演练结果](#aws-l480)、[回归测试结果](#aws-l487)。

**开放**　[回退安全性确认](#aws-l542)。

### 安全设计与持续防护（P11） {#practice-11}

控制要求弱化后，哪些证据还足以说明风险受控？

**定义**　[安全控制要求](#aws-l187)、[控制与测试覆盖关系](#aws-l188)。

**设计**　[威胁模型](#aws-l255)、[获准采用的安全模式](#aws-l256)。

**规划**　[安全测试计划](#aws-l340)、[流水线安全控制](#aws-l341)。

**建设**　[漏洞扫描报告](#aws-l400)、[漏洞处置清单](#aws-l401)。

**验证**　[安全测试报告](#aws-l478)。

**运行**　[依赖项补丁落实情况](#aws-l616)、[安全监控告警](#aws-l617)、[安全事件复盘](#aws-l618)、[访问权限复核结果](#aws-l620)。

**迭代**　[安全状况报告](#aws-l690)。

### 隐私与合规评价（P12） {#practice-12}

增加一个字段，先查用途和地域，再核适用条款、个人所受影响和分级确认。

**发现**　[初步监管风险提示](#aws-l133)、[数据敏感性初判](#aws-l134)。

**定义**　[数据清单与分级](#aws-l176)、[适用法规清单](#aws-l186)、[隐私影响评估](#aws-l189)、[确认数据分类](#aws-l190)。

**设计**　[设计安全与合规批准](#aws-l257)。

**规划**　[合规证据采集计划](#aws-l342)。

**验证**　[合规放行或暂缓决定](#aws-l483)。

**开放**　[法律许可](#aws-l548)。

**运行**　[审计证据](#aws-l615)、[审计报告或鉴证意见](#aws-l619)。

**迭代**　[法规变化影响分析](#aws-l691)。

### 外部依赖与供方评价（P13） {#practice-13}

供方延迟，哪一步会停，谁能接洽，是否有退路？

**定义**　[依赖清单](#aws-l185)。

**设计**　[自研、采购、合作或复用决定](#aws-l242)、[供应商合作协议](#aws-l247)、[供应商评估表](#aws-l269)、[供应商风险评估](#aws-l273)、[供应商选型过程记录](#aws-l275)。

**建设**　[供应商交付管理记录](#aws-l427)。

### 增量实现与集成（P14） {#practice-14}

小步合入能否尽早暴露组件之间的冲突？查每次提交会触发哪些验证，以及失败后怎样定位到对应版本。

**规划**　[可运行的持续集成与交付流水线](#aws-l331)。

**建设**　[最小可行产品](#aws-l402)、[已实现工作项](#aws-l403)、[功能代码](#aws-l404)、[已合入主干的代码](#aws-l406)、[已接入观测的代码](#aws-l408)、[集成测试结果](#aws-l411)、[技术阻碍得到解决](#aws-l417)。

**迭代**　[已发布的应用补丁版本](#aws-l704)。

### 同行评审与实现质量控制（P15） {#practice-15}

按变更影响找到能判断风险的同行，核对合入条件和紧急例外的补评安排。评议实际发现了什么，要回到该次意见。

**规划**　[变更记录评议办法](#aws-l351)。

**建设**　[已评议代码](#aws-l405)、[已合入主干的代码](#aws-l406)、[代码规范与静态分析报告](#aws-l407)、[架构符合性发现](#aws-l420)、[经过评议的变更记录](#aws-l428)。

### 软件配置与变更控制（P16） {#practice-16}

仅替换一项配置，哪些要求、测试和交付版本的对应关系要重新核对？

**定义**　[需求追溯矩阵](#aws-l177)。

**设计**　[更新后的需求追溯矩阵](#aws-l268)。

**规划**　[功能开关计划](#aws-l329)、[已配置可用的环境](#aws-l330)、[可运行的持续集成与交付流水线](#aws-l331)、[变更记录评议办法](#aws-l351)。

**建设**　[范围变更决定](#aws-l394)、[已合入主干的代码](#aws-l406)、[集成测试结果](#aws-l411)、[变更影响报告](#aws-l413)、[变更决策材料](#aws-l423)、[经过评议的变更记录](#aws-l428)。

**验证**　[回归测试结果](#aws-l487)、[经确认的预发布环境](#aws-l488)、[稳定的构建部署流水线](#aws-l489)。

**开放**　[生产部署记录](#aws-l551)。

**运行**　[依赖项补丁落实情况](#aws-l616)。

**迭代**　[已发布的应用补丁版本](#aws-l704)。

### 基于风险的验证与回归防护（P17） {#practice-17}

回归测试全过，哪项高风险要求还可能缺证？

**定义**　[可测试的接受条件](#aws-l175)、[非功能需求文档](#aws-l184)、[控制与测试覆盖关系](#aws-l188)、[测试与需求覆盖关系](#aws-l192)。

**设计**　[与设计对应的测试设计](#aws-l272)。

**规划**　[测试计划](#aws-l339)、[安全测试计划](#aws-l340)。

**建设**　[自动化测试套件](#aws-l410)、[集成测试结果](#aws-l411)。

**验证**　[界面视觉质量报告](#aws-l477)、[韧性测试结果](#aws-l479)、[性能测试报告](#aws-l485)、[无障碍审查报告](#aws-l486)、[回归测试结果](#aws-l487)、[已分类处置的用户验收缺陷](#aws-l493)、[验证执行计划](#aws-l498)、[缺陷状态与分类处置安排](#aws-l500)。

**开放**　[生产环境验证](#aws-l552)。

**迭代**　[缺陷优先清单](#aws-l701)、[缺陷报告](#aws-l705)。

### 用户评价与成果接收（P18） {#practice-18}

先核能否据条件判断结果，再问谁能承诺履行。实际接收另需对交件作出判断。

**定义**　[可测试的接受条件](#aws-l175)、[跨专业需求确认](#aws-l199)。

**设计**　[获准的体验设计成果](#aws-l265)。

**建设**　[增量接受决定](#aws-l398)。

**验证**　[用户验收或试用签认](#aws-l484)、[用户验收组织与结果](#aws-l491)、[已招募的用户验收群体](#aws-l492)、[已分类处置的用户验收缺陷](#aws-l493)。

### 发布准备与受控开放（P19） {#practice-19}

程序已部署，哪些用户实际能用？把开放条件、健康信号和暂停、回退办法放在一起查。

**规划**　[功能开关计划](#aws-l329)、[部署操作手册](#aws-l344)。

**验证**　[面向开放的综合就绪评估](#aws-l472)、[首批开放人群获批](#aws-l473)、[开放日期承诺](#aws-l474)、[已知问题与风险接受决定](#aws-l475)、[迁移手册演练结果](#aws-l480)、[生产就绪评议签认](#aws-l481)、[功能就绪评估](#aws-l482)、[经确认的预发布环境](#aws-l488)、[稳定的构建部署流水线](#aws-l489)、[开放准备进展材料](#aws-l499)。

**开放**　[发布当天的实时状态](#aws-l538)、[继续或回退决定](#aws-l539)、[回退安全性确认](#aws-l542)、[发布期间的架构信号](#aws-l543)、[发布现场执行安排](#aws-l544)、[开放决策材料](#aws-l546)、[是否开放的决定](#aws-l547)、[生产部署记录](#aws-l551)、[生产环境验证](#aws-l552)、[发布窗口趋于稳定](#aws-l553)。

**运行**　[常态运行交接](#aws-l639)。

**迭代**　[弃用与退出计划](#aws-l703)、[已发布的应用补丁版本](#aws-l704)。

### 运行观测与可靠性保障（P20） {#practice-20}

监测值越界，要先找出阈值适用的对象、环境和测量办法。

**定义**　[非功能需求文档](#aws-l184)。

**规划**　[遥测计划](#aws-l328)、[服务水平目标](#aws-l332)。

**建设**　[已接入观测的代码](#aws-l408)。

**验证**　[韧性测试结果](#aws-l479)、[生产就绪评议签认](#aws-l481)、[性能测试报告](#aws-l485)、[经验证的关键指标遥测](#aws-l495)。

**开放**　[发布期间的架构信号](#aws-l543)、[发布前指标基线](#aws-l549)、[生产环境验证](#aws-l552)、[发布窗口趋于稳定](#aws-l553)、[发布关键指标实时看板](#aws-l562)、[关键指标数据管道](#aws-l563)。

**运行**　[运行表现评审](#aws-l604)、[监控看板与告警](#aws-l608)、[灾难恢复测试结果](#aws-l612)、[成本与容量报告](#aws-l613)、[扩展准备评估](#aws-l637)、[常态运行交接](#aws-l639)。

### 异常响应与复发预防（P21） {#practice-21}

安全事件发生后，先查值守、通知、控制影响和证据保全的安排。判断能否恢复以及改进是否有效，还需要现场证据。

**规划**　[安全事件响应计划与手册](#aws-l343)。

**开放**　[继续或回退决定](#aws-l539)、[发布窗口趋于稳定](#aws-l553)。

**运行**　[事件通报的批准与送达](#aws-l605)、[事件调查报告](#aws-l609)、[根因分析报告](#aws-l610)、[事件复盘](#aws-l611)、[灾难恢复测试结果](#aws-l612)、[生产问题优先清单](#aws-l614)、[安全事件复盘](#aws-l618)、[升级处理工单](#aws-l629)。

**迭代**　[缺陷优先清单](#aws-l701)、[缺陷报告](#aws-l705)。

### 用户支持与知识维护（P22） {#practice-22}

工单转交工程后，谁继续向客户答复，按什么时限？

**定义**　[支持流程模型](#aws-l193)。

**开放**　[销售及支持人员的培训结果](#aws-l559)、[正式运行的客户支持流程](#aws-l565)。

**运行**　[已分诊的工单队列](#aws-l626)、[客户问题解决记录](#aws-l627)、[已知问题清单](#aws-l628)、[升级处理工单](#aws-l629)、[客户自助知识库](#aws-l630)、[客户支持与反馈趋势](#aws-l634)、[带分类标签的工单数据集](#aws-l635)。

**迭代**　[用户反馈记录](#aws-l706)。

### 产品说明与技术写作（P23） {#practice-23}

先查读者拿到的版本。接口返回“已受理”，说明能否写成“已取消”？核对有效约定和实际行为，说明正常操作、例外与恢复办法。若承诺和实现有冲突，交有权者处理，保持示例、术语和使用入口与适用版本一致。

**建设**　[自动生成的接口参考文档](#aws-l409)。

**验证**　[实测核对过的文档](#aws-l490)。

**开放**　[版本说明](#aws-l550)、[功能说明](#aws-l554)、[用户指南](#aws-l555)、[演示环境与样例](#aws-l561)。

**运行**　[客户自助知识库](#aws-l630)。

### 发布沟通与采用支持（P24） {#practice-24}

首批市场对象与工作受到改变的人是否一致？逐群核对沟通和支持。

**定义**　[受影响群体清单](#aws-l194)、[市场进入计划草案](#aws-l198)。

**验证**　[面向市场和分析师的预先说明](#aws-l476)。

**开放**　[董事会与投资人发布说明](#aws-l536)、[内部发布通告](#aws-l537)、[分析师意见与媒体报道](#aws-l540)、[发布沟通执行记录](#aws-l545)、[市场推广材料](#aws-l556)、[对外发布公告](#aws-l557)、[销售及支持人员的培训结果](#aws-l559)、[发布邮件与通知](#aws-l560)、[演示环境与样例](#aws-l561)、[业务流程切换](#aws-l564)、[正式运行的客户支持流程](#aws-l565)。

**运行**　[客户启用记录](#aws-l621)、[客户健康评分与风险名单](#aws-l622)。

**迭代**　[功能采用指标](#aws-l696)、[净推荐值与客户健康评分](#aws-l707)。

### 定价、销售与客户关系维护（P25） {#practice-25}

客户要求自建部署，原定价格与渠道覆盖这种方式吗？

**发现**　[定价基准报告](#aws-l131)。

**定义**　[商业模式决定](#aws-l169)。

**开放**　[定价与套餐方案](#aws-l558)、[正式运行的销售流程](#aws-l566)。

**运行**　[收入报告](#aws-l606)、[续约与增购商机](#aws-l623)、[续约与增购签约结果](#aws-l624)、[成交与失单分析](#aws-l625)。

### 委托边界与决策治理（P26） {#practice-26}

从投入、授权到执行方确认，哪一项决定才允许进入下一阶段？

**发现**　[初始项目说明](#aws-l135)、[领导层对问题与目标的共识](#aws-l136)、[获批预算与投入承诺](#aws-l138)、[发现阶段的去留决定](#aws-l139)。

**定义**　[获批的投入理由](#aws-l167)、[签署生效的产品章程](#aws-l168)、[获准采用的需求](#aws-l174)、[跨专业需求确认](#aws-l199)、[定义阶段出口决定](#aws-l200)。

**设计**　[管理层对架构的批准](#aws-l244)、[范围与预算确认或变更请求](#aws-l245)、[风险处置决定获核准](#aws-l246)、[指导委员会阶段决定](#aws-l248)、[架构决策日志](#aws-l251)、[设计评议决策日志](#aws-l276)。

**规划**　[资源承诺获批](#aws-l318)、[项目组合优先次序决定](#aws-l320)、[进度与预算基线承诺](#aws-l321)、[升级处理规则](#aws-l323)、[收益计划获批](#aws-l346)。

**建设**　[范围变更决定](#aws-l394)、[商业论证复核或重估](#aws-l395)、[增量接受决定](#aws-l398)。

**验证**　[已知问题与风险接受决定](#aws-l475)、[合规放行或暂缓决定](#aws-l483)、[用户验收或试用签认](#aws-l484)。

**开放**　[继续或回退决定](#aws-l539)、[是否开放的决定](#aws-l547)、[法律许可](#aws-l548)。

**运行**　[业务评审决定](#aws-l632)。

**迭代**　[产品组合投资决定](#aws-l684)、[重估预测的决定](#aws-l711)。

### 岗位能力与接续（P27） {#practice-27}

先查工作要求谁在何时具备什么能力，再查实际接任者是否有权限、环境和独立完成工作的证据。

**规划**　[技术技能需求](#aws-l319)、[成员完成入组准备](#aws-l333)。

**运行**　[常态运行交接](#aws-l639)。

**迭代**　[项目结束与归档](#aws-l693)。

### 交付依赖与偏差干预（P28） {#practice-28}

发现时间不够，先分辨工作量区间变化还是交接日期冲突。

**发现**　[初始项目说明](#aws-l135)。

**定义**　[工作量估算](#aws-l191)、[项目日程草案](#aws-l197)。

**设计**　[指导委员会阶段决定](#aws-l248)、[设计阶段计划](#aws-l274)。

**规划**　[资源承诺获批](#aws-l318)、[进度与预算基线承诺](#aws-l321)、[技术里程碑计划](#aws-l322)、[升级处理规则](#aws-l323)、[迭代计划](#aws-l334)、[工作项分派与每日状态](#aws-l335)、[功能与大型需求进度报告](#aws-l336)、[资源投入时间表](#aws-l337)、[风险登记册](#aws-l338)、[风险、假设、问题与依赖日志](#aws-l349)、[治理日程](#aws-l350)。

**建设**　[外部依赖得到疏通](#aws-l393)、[更新后的风险、假设、问题与依赖日志](#aws-l424)。

**验证**　[开放日期承诺](#aws-l474)、[验证执行计划](#aws-l498)、[开放准备进展材料](#aws-l499)。

**开放**　[发布当天的实时状态](#aws-l538)、[发布现场执行安排](#aws-l544)。

**运行**　[生产问题优先清单](#aws-l614)、[运行评审例会](#aws-l640)。

### 重要信息转达与更正（P29） {#practice-29}

研讨结论被更正，找谁重核先前据此作出的承诺？

**定义**　[相关方研讨结果](#aws-l196)、[跨专业需求确认](#aws-l199)。

**规划**　[内部启动公告](#aws-l324)、[相关方沟通计划](#aws-l347)、[按计划开展的沟通记录](#aws-l348)。

**建设**　[管理层进展简报](#aws-l392)、[治理决策简报](#aws-l397)、[项目周报或双周报](#aws-l422)、[跨团队协调纪要](#aws-l425)。

**验证**　[面向开放的综合就绪评估](#aws-l472)、[开放准备进展材料](#aws-l499)。

**开放**　[董事会与投资人发布说明](#aws-l536)、[内部发布通告](#aws-l537)、[发布沟通执行记录](#aws-l545)、[是否开放的决定](#aws-l547)、[发布邮件与通知](#aws-l560)。

**运行**　[事件通报的批准与送达](#aws-l605)。

### 实践改进与责任收尾（P30） {#practice-30}

复盘发现旧客户端总在回归时漏测。共用方法遗漏了旧端，还是本产品选错了适用范围？也要查环境是否可用、承担者是否实际执行。分别修正方法、采用条件或执行，说明旧约由谁接手，通知受影响者，在后续工作中观察改善。

**建设**　[过程改进行动](#aws-l399)。

**开放**　[团队贡献与有效做法](#aws-l541)。

**运行**　[事件复盘](#aws-l611)、[常态运行交接](#aws-l639)。

**迭代**　[经验教训库](#aws-l692)、[项目结束与归档](#aws-l693)、[迭代复盘报告](#aws-l708)。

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

## 设计 {#design}

[定义阶段出口决定](#aws-l200)给出了进入设计与规划的范围。设计把原来的估计变成可比较的方案。若运行费用超出预计，先查[更新后的投资回报模型](#aws-l271)，再看[设计与商业价值的一致性复核](#aws-l243)，最后核实[范围与预算确认或变更请求](#aws-l245)究竟走了哪一条路。

以下三十五项按 [AWS 固定流程表](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L242-L276)原行号定位。它们可以交叉修订。常规条件、样例允许的加速安排和项目实际授予的权限要分别核实。

### 自研、采购、合作或复用决定（L242） {#aws-l242}

实际结果（Outcome）。[产品发起人](./roles.md#role-1)主责，[架构师](./roles.md#role-5)共同承担。

评估采购方案时，先查供应商评价和风险。即使报价合适、团队同意采购，仍要另查双方对交付、支持和退出作了哪些有效承诺。

供应商评估及安全合规评估已完成，更新后的投资回报模型包含自研和采购两种情形。按重要能力逐项选择取得方式。逐项记录决定并从总拥有成本、战略控制和投放速度解释取舍。采购项写明供应商锁定与退出考量，保留产品发起人对决定的核准。

采购方可据此启动合同工作，研发方可着手内部建设。确定方向与已经签约是两件事。

**加速安排。** 必需。记录可短，实质选择仍须作出。

[原卡 build-vs-buy decision](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/build-vs-buy-decision.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/design.md#L45-L59)

### 设计与商业价值的一致性复核（L243） {#aws-l243}

工作产物（Artifact）。[产品发起人](./roles.md#role-1)主责，[产品负责人](./roles.md#role-2)、[业务分析师](./roles.md#role-3)共同承担。

设计大幅增加运行成本时，原来的投入理由还成立吗？即便这份复核写了继续，仍要核对谁有权改变投入上限。

以获准商业论证为准，结合最新回报模型、需求追踪、范围预算及其变更请求、技术方案成本判断，重新衡量设计价值。列明设计后成本与时间的变化及其成因。将当前范围与获准的首轮范围或项目章程对照，解释回报预测变化的原因，确认或调整关键指标及成功阈值。列出定义阶段后成真或消退的风险，记录继续、调整规模、重定基线或终止的决定。

组合负责人和其他产品发起人重新配置投入，产品负责人和业务分析师调整范围与收益计划，项目经理更新后续计划基准。

**加速安排。** 小组在工作讨论中已确认一致时可省单独成果。

[原卡 validated business-value alignment](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/validated-business-value-alignment.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/design.md#L15-L29)

### 管理层对架构的批准（L244） {#aws-l244}

实际结果（Outcome）。[产品发起人](./roles.md#role-1)主责，[架构师](./roles.md#role-5)共同承担。

方案经过技术论证，管理层还要判断规模扩大后的成本能否承受，以及架构选择是否符合企业战略和现有环境。

方案架构已有草案，集成图和数据模型已具备，威胁模型揭示的问题已有处理安排。提请相应治理层确认架构选择。架构文档及决定记录已获批准并锁定版本，附规模扩大后的成本模型，明确确认符合企业架构标准，逐项注明例外豁免的到期日。

工程团队据获准版本实施。管理层批准针对治理要求，具体技术判断仍由相应专业承担。

**加速安排。** 没有管理层架构评议层级时可省。

[原卡 architecture executive approval](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/architecture-executive-approval.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/design.md#L30-L44)

### 范围与预算确认或变更请求（L245） {#aws-l245}

实际结果（Outcome）。[产品发起人](./roles.md#role-1)主责，[产品负责人](./roles.md#role-2)、[项目经理](./roles.md#role-8)共同承担。

设计确定后，估算增加了。原预算还能用吗？先取架构和设计阶段的成本模型，更新工作量估算，用新数据重算商业论证，再将结果与原承诺比较。

**原约仍可履行。** 产品发起人明确确认原范围和预算仍然有效。后续规划可据确认的范围、金额和适用条件安排工作。

**原约需要改变。** 正式提出变更请求，附新范围、新预算和变更理由。请求已经提出，只能证明变更程序已启动。核到有权者的批准及生效条件之前，不得把申请的增支计入可用预算。

两种处置都要列出如何向受影响各方沟通，并记录产品发起人对本次处置的签认。

**加速安排。** 样例可简至由产品负责人确认范围。采用前先核他的实际权限，确认范围本身不授予追加预算的权力。

[原卡 confirmed scope/budget or change request](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/confirmed-scope-budget-or-change-request.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/design.md#L60-L74)

### 风险处置决定获核准（L246） {#aws-l246}

实际结果（Outcome）。[产品发起人](./roles.md#role-1)主责，[安全与合规专业](./roles.md#role-6)共同承担。

知道风险由谁跟进，还要确认谁有权接受措施实施后仍然存在的风险。

风险登记册已建立，安全与合规人员已提出关注事项，逐项确定应对方式。各项均有分类和接受、缓解、转移或规避的选择，必要时指定缓解负责人和期限。管理层明确接受剩余风险，保留产品发起人核准。

团队据此区别需持续关注、采取措施和已获接受的风险。

**加速安排。** 必需。决定接受风险也要留下依据。

[原卡 ratified risk decisions](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/ratified-risk-decisions.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/design.md#L75-L89)

### 供应商合作协议（L247） {#aws-l247}

实际结果（Outcome）。[产品发起人](./roles.md#role-1)主责。

供应商演示通过并收到入围通知，团队能否据此承诺上线后的支持时限？要查双方实际约定的服务水平和适用条件。

自研或采购等方向已定，供应商风险评估及法务审查已完成，落实双方的商务和履约条件。列明价格、服务水平协议、退出和数据条款，写明供应商安全与合规承诺，指定双方集成及支持联系人。协议已签署或有正式承诺，不能只凭口头意向。

团队可把对方作为实际合作伙伴安排集成与支持。

**加速安排。** 没有供应商参与时可省。

[原卡 vendor partnership agreement](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/vendor-partnership-agreement.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/design.md#L105-L119)

### 指导委员会阶段决定（L248） {#aws-l248}

实际结果（Outcome）。[产品发起人](./roles.md#role-1)主责。

即使架构可行，同一批人员被另一项工作占用也可能改变决定。

已汇总设计进度和风险，识别跨项目组合的依赖，从组合角度评议是否继续当前方向。对照计划呈现进展，记下委员会已作的决定和需上提处理的事项，排定下次复议日期，明确继续还是调整方向。

各方据此执行明确的延续或调整决定，不能凭会议召开推定获准继续。

**加速安排。** 未设指导委员会时可省。

[原卡 steering checkpoint](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/steering-checkpoint.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/design.md#L90-L104)

### 技术选项评估（L249） {#aws-l249}

工作产物（Artifact）。[架构师](./roles.md#role-5)主责。

把最有竞争力的备选方案留在比较中。若首选方案依赖的供货期限改变，读者应能看出何时需要重选。

结合推荐方案、非功能要求、可行性发现及平台与安全模式库筛选选项。采购候选还要参考报价和已有客户意见。概述各方案，从非功能适配、成本、风险、时机和战略控制等方面评估，说明次优方案及与首选的差距。比较至少三个有现实可行性的方案。评分前确定准则和权重，每个分值都有证据。对风险最高的选项记录技术试探或概念验证结果，给出推荐条件和伴随风险。

产品发起人核准取得方式，架构师形成架构和决定记录，业务分析师更新采购评分，安全人员对照控制要求检视方案。

**加速安排。** 可在一份架构决定记录中比较入围选项。

[原卡 technical options assessment](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/technical-options-assessment.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/design.md#L425-L441)

### 架构文档（L250） {#aws-l250}

工作产物（Artifact）。[架构师](./roles.md#role-5)主责。

从一条延迟目标出发，应能找到哪一个组件承担、哪个外部调用会消耗余量，以及目标变化时要重查哪项决定。

依据技术选项、集成图、数据模型、接口规格、非功能与安全要求，参照平台标准和参考架构设计方案。标出组件技术选择、敏感数据流向、已知限制和放弃其他选项的理由。系统上下文、容器和组件视图均标明职责。逐项指出非功能要求由何处满足，说明部署拓扑、环境策略、认证授权、可观测性、配置与错误处理。每项重要决定链接含替代方案和取舍的记录。

开发据此实现和评议，安全人员建立威胁模型，可靠性人员规划容量、观测与部署，架构师根据实施发现持续修订。

**加速安排。** 可采用一页概览配架构决定记录。

[原卡 architecture document](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/architecture-document.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/design.md#L376-L392)

### 架构决策日志（L251） {#aws-l251}

实际结果（Outcome）。[架构师](./roles.md#role-5)主责。

这里沿用原卡的实际结果分类。要查明团队已作出什么架构选择、承受什么后果，不能以创建过一份空白日志作为证据。

架构师开始记录解决方案时，为每项重要架构选择保留独立的架构决定记录（ADR）。日志把各项选择及其状态联系起来，便于查明哪一项决定仍适用于当前实现。每份记录说明背景、决定及后果。旧决定被替代时注明状态并保留原件，从架构文档能找到日志。

开发和维护人员能沿每项重要选择追溯采用原因，识别当前适用决定和历史取舍。

**加速安排。** 必需。首轮产品也要能解释设计缘由。

[原卡 decision log](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/decision-log.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/design.md#L442-L456)

### 系统集成关系图（L252） {#aws-l252}

工作产物（Artifact）。[架构师](./roles.md#role-5)主责。

一条出站日志链路也可能携带敏感数据。若对方中断，接手人须知道哪一侧先处置、另一侧能否继续工作。

从系统与流程映射、依赖清单、数据分类和对方接口契约与服务承诺出发，对照平台及网关标准逐条描绘连接。对每条连接补明数据分级、对错误预算的影响及上游变更或弃用日程。每条连接写清端点、协议、传输内容和方向，列双方责任团队与升级联系人、合同服务水平、身份验证、限流和幂等规则，说明失效方式及备用或降级策略。

开发处理对接与失败情形，可靠性人员评估外部承诺对整体目标的影响，安全人员划定信任边界，测试人员设计集成和韧性测试。

**加速安排。** 可只画出首轮产品实际交互的系统。

[原卡 integration map](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/integration-map.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/design.md#L408-L424)

### 数据模型（L253） {#aws-l253}

工作产物（Artifact）。[架构师](./roles.md#role-5)主责。

同一字段存放在三处，修改时以哪一处为准？清除期限到了，归档副本也要有明确的处理办法。

依据数据清单与分级、隐私影响、需求和流程，结合规模、延迟、数据驻留要求、企业标准和主数据决定，设计数据结构。定义属性类型，说明持久化选择依据、索引、分区与驻留方式。逐实体说明键、关系基数、约束、权威记录系统和归属。按属性标注个人及受保护健康信息，按实体说明保存、归档和清除政策，写明迁移与版本演进办法。

开发实现数据结构、迁移和访问，安全人员核查分级存取，架构师跟踪变更，可靠性人员估算存储、备份和灾难恢复资源。

**加速安排。** 可先定义首轮实际创建和读取的数据结构，随规模扩大完善。

[原卡 data model](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/data-model.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/design.md#L393-L407)

### 接口规格（L254） {#aws-l254}

工作产物（Artifact）。[架构师](./roles.md#role-5)主责，[开发人员](./roles.md#role-9)共同承担。

一次请求超时后，调用者需要知道能否重试、重复请求怎样识别、失败时会取到什么响应。

根据数据模型、集成关系、非功能与安全要求、平台规范及内部和合作方调用需求，定义机器可读的接口契约。列出资源和操作的含义、延迟与可用性及吞吐目标，逐字段说明合规和个人信息处理要求。采用 OpenAPI、AsyncAPI 等格式。每个操作给出请求、响应和错误结构，至少各有一个正常、异常示例能按结构往返验证。写明认证授权、租户隔离、限流、幂等、分页、版本及弃用规则。

开发实现或模拟接口，测试人员生成契约和集成用例，安全人员评估威胁，技术写作者生成参考文档。

**加速安排。** 可只用 OpenAPI 等描述首轮端点，完整注册目录后置。

[原卡 API specification](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/api-specification.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/design.md#L359-L375)

### 威胁模型（L255） {#aws-l255}

工作产物（Artifact）。[安全与合规专业](./roles.md#role-6)主责，[架构师](./roles.md#role-5)共同承担。

架构改变信任边界时，要重新判断原有控制能否覆盖新的使用条件。

综合架构、数据、集成及接口设计，结合控制要求、隐私评估、组织威胁情报、历史事件和安全设计模式，分析风险。交代假设与排除范围，标出入口、参与者（含内部人员）和可能受攻击的部分。逐项列资产和保护目标，数据流图显示信任边界。按类别列威胁并为可能性和影响评分。每项都有缓解措施或明确接受决定，每项剩余风险有负责人。

架构师修改设计，开发落实并说明措施，安全人员选择模式和评议方案，测试人员据威胁设计用例。

**加速安排。** 对外开放或处理敏感数据时必需，其余可按平台默认做法精简。

[原卡 threat model](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/threat-model.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/design.md#L460-L476)

### 获准采用的安全模式（L256） {#aws-l256}

实际结果（Outcome）。[安全与合规专业](./roles.md#role-6)主责，[架构师](./roles.md#role-5)共同承担。

约定采用哪套控制以后，仍要由开发和运行人员提供落实这些控制的证据。

已有威胁模型草稿，确认数据分级并识别适用法规，选择项目采用的安全实现方式。列明模式名称并链接企业目录。每处偏离或自定模式均书面说明理由，逐项写清预期控制与证据形式，由安全合规和架构双方签认。

开发与可靠性人员据此选择模板和库，明确流水线将执行哪些约束。

**加速安排。** 可明确采用经认可的平台默认模式。

[原卡 approved security patterns](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/approved-security-patterns.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/design.md#L494-L508)

### 设计安全与合规批准（L257） {#aws-l257}

实际结果（Outcome）。[安全与合规专业](./roles.md#role-6)主责，[架构师](./roles.md#role-5)、[站点可靠性工程师](./roles.md#role-7)共同承担。

设计评议通过时附带的开放条件，必须在实际开放前分别查清。运行方参与评议，不能因此代替安全与合规方签认。

威胁模型已完成，安全模式已选定，法规范围与数据分级已确认。对具体设计开展安全合规评议。写明评议对象、批准条件、开放前必须落实的缓解措施，链接审计证据计划，记录安全与合规方签认。

工程人员可依据通过评议的设计继续实现，开放前仍须落实所附条件。

**加速安排。** 存在适用法规时必需，否则可精简。

[原卡 security/compliance approval](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/security-compliance-approval.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/design.md#L509-L523)

### 用户旅程图与服务蓝图（L258） {#aws-l258}

工作产物（Artifact）。[界面与用户体验设计师](./roles.md#role-4)主责。

用户看到“已受理”后还要等谁办理？把用户能看见的接触点，与后台接手、支持和异常处理按同一步骤对齐。

依据主要用户画像、已核实的问题、业务和支持流程，结合发现阶段的可用性研究及相近产品已有分析与支持数据还原使用过程。标出主要困难、左右体验的关键时刻和各环节需要的支持流程。开头标明主要画像及情境，逐阶段展示用户目标和情绪、跨渠道接触点、前台服务与后台动作，并为每一阶段给出成功指标。

产品负责人识别缺口并安排首轮顺序，业务分析师检查覆盖，支持人员对齐服务安排，设计人员据此细化信息架构和交互。

**加速安排。** 仅有单一顺利路径的首轮产品可省。

[原卡 journey map / service blueprint](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/journey-map-service-blueprint.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/design.md#L292-L308)

### 信息架构规格（L259） {#aws-l259}

工作产物（Artifact）。[界面与用户体验设计师](./roles.md#role-4)主责。

用实际任务检验标签。只有熟悉部门分工的人才知道去哪里找，就要重新检查分类依据。

依据用户旅程、服务蓝图和画像，参考目标用户的卡片分类与树形查找测试、已有信息架构和品牌用语，组织内容和入口。盘点内容，并在导航设计中明确焦点顺序。说明顶层导航选择和各分类标签的理由，统一用词，覆盖首轮所有页面或界面层级。规定搜索范围、筛选维度、排序、网址与路由结构，以及无障碍地标和跳转链接。

设计人员据此细化界面，开发实现导航和路由，技术写作者和客户支持让文档与知识库分类贴合产品。

**加速安排。** 导航极少时可省。

[原卡 IA spec](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/ia-spec.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/design.md#L258-L274)

### 交互与界面设计规格（L260） {#aws-l260}

工作产物（Artifact）。[界面与用户体验设计师](./roles.md#role-4)主责。

只写“显示错误”仍不足以实现。要交代错误发生在哪里、如何被识别、焦点移到哪里，以及用户如何改正。

对照信息架构、视觉稿、需求及接受条件，按设计系统、组件库和约定的无障碍等级细化每条流程。注明动效适用条件及色彩、字体、间距、圆角与层次等样式参数。组件逐一引用设计系统原件。覆盖默认、悬停、焦点、禁用、加载、空、错误和成功状态，写全校验规则及界面短文案，定义响应式行为和断点，逐流程标明角色、标签、键盘、对比度与焦点顺序。

开发据此实现，测试人员设计视觉和交互用例，技术写作者明确文案分工，设计人员整理实施依据。

**加速安排。** 可只为首轮界面编制组件级规格。

[原卡 design specification](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/design-specification.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/design.md#L241-L257)

### 视觉设计稿（L261） {#aws-l261}

工作产物（Artifact）。[界面与用户体验设计师](./roles.md#role-4)主责。

同一页面换成长标题，原本能看见的操作还在吗？视觉稿应与交互规格指向相同的状态和内容。

结合设计及信息架构规格，按品牌和设计系统要求吸收原型试用发现与无障碍意见，呈现实际使用界面。用标注区分交互意图和纯视觉装饰。主界面和关键变体齐备，颜色、字体与间距取自统一设计参数，图像、图标和内容贴近实际。适用时包含浅色、深色及不同窗口宽度的版本，能看到版本标识与修改历史。

开发结合规格实现，产品负责人和业务分析师确认意图，市场人员准备预览材料，测试人员对照检查视觉回归。

**加速安排。** 首轮可采用中等保真度。

[原卡 visual design mockups](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/visual-design-mockups.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/design.md#L326-L340)

### 交互原型（L262） {#aws-l262}

工作产物（Artifact）。[界面与用户体验设计师](./roles.md#role-4)主责。

原型用来检验判断。交接时应能指出哪些行为只是演示，免得接手者把模拟响应写成已经具备的能力。

按用户旅程或服务蓝图选择待试流程，把设计规格草稿和视觉稿做成可操作的样例，结合可用性试验计划和招募条件确定本轮要验证的内容。向主持人或异步试用者提供操作说明。核心顺利路径可以从头点到尾，另含若干关键分支和出错状态。使用贴近实际的内容，列明尚未做出的流程，在原型上标记版本和每轮试验目的。

目标用户试用后暴露可用性问题，负责人和产品发起人在投入前预览，开发理解交互动效，市场人员核对表述。试用结论不等于功能已经交付。

**加速安排。** 工程人员能更快用代码搭出试用界面时，可省独立原型。

[原卡 interactive prototype](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/interactive-prototype.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/design.md#L275-L291)

### 可用性研究发现（L263） {#aws-l263}

工作产物（Artifact）。[界面与用户体验设计师](./roles.md#role-4)主责。

将观察到的失败同解释分开。几名参与者在某一步停下，足以定位疑点，但不能据此估算所有用户的失败比例。

结合交互原型和测试脚本，按画像招募、按旅程选取任务。涉及辅助技术时邀请合适的测试参与者。标出尚未覆盖的人群或任务和后续测试安排。交代任务、实际招募画像及各组人数，报告任务成功、错误、耗时和系统可用性量表或同类指标。归纳观察主题并引用用户原话，逐项定严重度，按优先级提出设计调整。

设计人员修订规格与视觉稿，产品负责人权衡首轮范围，业务分析师修订要求或接受条件，开发者了解必须保留的交互依据。

**加速安排。** 首轮产品的真实使用本身承担可用性试验时，可省独立实验室研究。

[原卡 usability findings](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/usability-findings.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/design.md#L309-L325)

### 无障碍设计报告（L264） {#aws-l264}

工作产物（Artifact）。[界面与用户体验设计师](./roles.md#role-4)主责。

按承诺的标准及等级核查。自动检查未报告问题，仍不能回答依靠读屏或键盘的人能否完成整项任务。

依据设计规格、视觉稿、含辅助技术试用在内的研究发现、组件标注、组织标准与法律义务，评议设计能否被不同用户使用。逐屏或逐组件检查对比度、字体、键盘与焦点顺序、动效及认知负担。说明所承诺的标准和符合等级，逐项引用对应的 WCAG 成功准则。记录使用辅助技术实际走读的结果及各项修改负责人，未消除的缺口给出缓解方案和复测日期。

开发落实标注，测试人员设计无障碍验证，产品负责人处理剩余差距，安全与合规人员将适用义务纳入评估。

**加速安排。** 公开可访问时必需，其他情形可在验证阶段处理。

[原卡 accessibility design report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/accessibility-design-report.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/design.md#L207-L223)

### 获准的体验设计成果（L265） {#aws-l265}

实际结果（Outcome）。[界面与用户体验设计师](./roles.md#role-4)主责，[产品负责人](./roles.md#role-2)共同承担。

要确认哪些体验决定已经生效，先看签认针对的版本和未结问题。取得实施资料是另一项判断。

设计规格、视觉稿与原型已完成，可用性发现已纳入设计，无障碍设计评议已结束。全部体验设计成果已达到正式评议所需质量，附无障碍符合情况。每个未结问题都有责任人和解决计划，设计负责人和产品负责人已书面签认。

工程人员据此确认界面和交互的有效定义，未结事项仍需按计划处理。

**加速安排。** 可由产品负责人与设计人员共同确认。

[原卡 approved design package](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/approved-design-package.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/design.md#L341-L355)

### 供实施使用的设计资料（L266） {#aws-l266}

工作产物（Artifact）。[界面与用户体验设计师](./roles.md#role-4)主责，[架构师](./roles.md#role-5)、[开发人员](./roles.md#role-9)共同承担。

接任者应能从指定界面找到当前规格、组件、判据和变更联系人。目录里同时存着几版草案时，须先指明采用哪一版。

汇集各项体验设计成果、可测试的接受条件、无障碍设计报告及架构师对可行性的确认，整理工程团队能够实际使用的材料。附无障碍标注和测试用例，说明偏离设计系统之处及理由。设计规格、视觉稿和信息架构均指向当前权威版本。组件清单关联设计系统，样式参数、素材和图标可直接使用，各界面与流程附接受条件，未决问题逐一指定变更联系人。

开发据此实现，架构师核实与架构的配合，测试人员安排覆盖，产品负责人据此评议和签认设计。

**加速安排。** 可共用一个文件夹，收录界面、接口规格与架构决定记录。

[原卡 build-ready package](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/build-ready-package.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/design.md#L224-L240)

### 设计对需求的覆盖核对（L267） {#aws-l267}

工作产物（Artifact）。[业务分析师](./roles.md#role-3)主责，[安全与合规专业](./roles.md#role-6)共同承担。

从一条已承诺的要求查到设计，再从设计新增的行为反查依据。给新增范围写下理由，不能代替有权者同意改变承诺。

将需求、非功能要求、法规及安全控制要求与架构、交互、接口规格和威胁模型逐项对照。列出承诺实施前尚须解决的问题。记录每项已承诺需求及监管控制的覆盖状态，指出每个非功能要求由哪份架构或设计成果满足。超出需求的设计有理由或移除决定，遗漏的要求逐项明确处置。

产品负责人确认设计范围，业务分析师更新追踪，安全人员核实控制覆盖，项目经理将未结问题落实为开工前要兑现的条件。

**加速安排。** 现有接受条件足以完成这项核对时可省单独成果。

[原卡 design-requirements validation](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/design-requirements-validation.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/design.md#L138-L154)

### 更新后的需求追溯矩阵（L268） {#aws-l268}

工作产物（Artifact）。[业务分析师](./roles.md#role-3)主责。

一条接口发生变化时，接手人应能沿同一项要求找出受影响的设计段、控制和测试，并反查那些未被覆盖的情形。

在原矩阵上结合架构、设计与接口规格、覆盖核对结果和正在形成的测试设计，补上从要求到实现与验证的路径。每项要求指向具体设计资料和章节，写明对应组件、接口或界面，并关联可供实施的测试设计。涉安全要求链接威胁模型条目，覆盖缺口标明严重程度。

安全人员支持审计和数据保护影响评估，架构师核实完整性，项目经理分析实施中变更，测试人员校准覆盖。

**加速安排。** 追溯矩阵本身可省时可省此更新。

[原卡 updated traceability matrix](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/updated-traceability-matrix.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/design.md#L172-L186)

### 供应商评估表（L269） {#aws-l269}

工作产物（Artifact）。[业务分析师](./roles.md#role-3)主责，[架构师](./roles.md#role-5)共同承担。

供应商演示完成了任务，换成本方的约束和数据还能做到吗？评分要让接手人看清演示与实际试验各支持什么判断。

综合技术选项、非功能要求、安全控制与风险评估进展、客户和分析师意见及采购对条款的预期，比较候选方。逐家注明风险和退出成本。交代候选入围来源，评分前确定功能、非功能、安全、合规、商务、支持和持续经营能力的权重。每个分值引演示、客户反馈或自有数据试验等证据。计算含退出成本的三至五年总拥有成本，推荐时说明条件和次优选择。

产品发起人据此决定是否采购，采购和财务谈判，项目经理安排供应商活动，安全合规人员完成风险评估。

**加速安排。** 没有供应商参与时可省。

[原卡 vendor evaluation scorecard](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/vendor-evaluation-scorecard.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/design.md#L187-L203)

### 业务规则目录（L270） {#aws-l270}

工作产物（Artifact）。[业务分析师](./roles.md#role-3)主责。

要解释一笔旧交易，先找到当时生效的规则、适用条件及其依据，再判断实现是否正确。

从需求和流程中识别规则生效位置，查阅适用法规，与法务、财务或运营等实际制定者核实规则。用表格、公式或决策逻辑表达规则，标明依赖的数据项和其他规则。每条有唯一编号、通俗说明和精确表达，列明法律、合同、政策或定价依据、负责人及变更批准途径。保存生效日期和版本历史，配正向、反向和边界测试。

开发采用便于维护的实现，适用时将规则作为数据配置。测试人员设计反例与边界，业务分析师在运行中维护规则，客户支持解释结果。

**加速安排。** 规则已直接体现在测试和代码中时可省独立目录。

[原卡 business-rules catalog](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/business-rules-catalog.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/design.md#L123-L137)

### 更新后的投资回报模型（L271） {#aws-l271}

工作产物（Artifact）。[业务分析师](./roles.md#role-3)主责。

用设计阶段的新证据检验原先的收益与成本假设。实现成本下降，如果实际采用也会推迟，回收期仍可能延长。

以原回报模型和已获准商业论证为基准，结合架构选择、供应商比较、最新工作量及可用性研究，修订成本和采用预期。按人群调整采用曲线，重算净现值、回收期和盈亏平衡点。按新估算计算建设成本，按选定架构计算运行成本，已知成交条件时用议定价格计算供应商及许可费用。重新绘制敏感性龙卷风图，说明与原论证的差距及原因。

产品发起人决定继续、调整规模或重定基线，财务复核核算和折旧，产品负责人解释范围选择，业务分析师持续更新。

**加速安排。** 原回报模型本身可省时可省此更新。

[原卡 updated ROI model](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/updated-roi-model.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/design.md#L155-L171)

### 与设计对应的测试设计（L272） {#aws-l272}

工作产物（Artifact）。[质量与测试人员](./roles.md#role-10)主责。

原先写好的接受条件落到具体流程、接口和数据后，测试人员才知道在哪里施加输入、观察什么结果。写出测试不证明已经通过。

对照交互和接口规格、数据模型、可测试的接受条件、非功能要求及控制与测试对应表，结合现有自动化和流水线能力设计验证。注明优先级、风险等级、所需数据和环境。覆盖设计中的全部流程、接口和非功能要求。逐项注明单元、集成、契约、端到端、性能、安全或无障碍等类型，确定是否自动化及所用工具，关联需求、设计与控制，写明退出条件和通过或失败阈值。

开发将实现与测试配套安排，测试人员实施维护，架构师确认设计可验证，发布经理据此判断发布条件。

**加速安排。** 可直接把可测试的接受条件作为测试。

[原卡 design-aligned test designs](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/design-aligned-test-designs.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/design.md#L577-L591)

### 供应商风险评估（L273） {#aws-l273}

工作产物（Artifact）。[安全与合规专业](./roles.md#role-6)主责。

一家供应商获得认证，能否覆盖实际使用的处理地点和转委托方？对未覆盖的风险要提出建议，再查有权者的处置决定。

依据供应商评估表、数据分级、适用法规、供应商问卷与证明和项目安全控制要求，审视外部处理环节。核实对方声明的控制措施及其证据、过往事件和泄露通知安排。逐家列出认证及最近审计日期，说明处理的数据类别和驻留地点，列出转委托处理链及各方证明。明确数据处理协议、义务传递、审计权、服务水平和退出条款，写出剩余风险与接受建议。

采购和法务落实条款，架构师更新信任边界，产品发起人据此核准合作协议，安全与合规人员在运行中持续关注。

**加速安排。** 有供应商参与时必需，否则可省。

[原卡 vendor risk assessment](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/vendor-risk-assessment.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/design.md#L477-L493)

### 设计阶段计划（L274） {#aws-l274}

工作产物（Artifact）。[项目经理](./roles.md#role-8)主责。

这份计划用于组织设计本身。它可以为后续规划提供输入，不能由它推定建设资源已获承诺。

从项目进度草案和依赖出发，考虑成员可用时间、项目组合日程及评议所需相关方，协调并行设计工作。汇集资源日历，约定决定时机和升级路径。体验、架构、数据、接口、安全和供应商各线均有负责人。里程碑有目标日和跨线依赖，排定设计、架构与阶段评议，逐项列设计特有风险及负责人，明确本阶段退出条件。

各专业据此排周计划和协调交接，产品发起人了解关键日期，项目经理将有关安排纳入后续计划基线。

**加速安排。** 设计与实现安排在同一迭代时可省独立计划。

[原卡 design-phase plan](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/design-phase-plan.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/design.md#L527-L541)

### 供应商选型过程记录（L275） {#aws-l275}

工作产物（Artifact）。[项目经理](./roles.md#role-8)主责。

评估表说明候选方怎样得分。这份记录还要让未到场的人看出谁进入了比较、谁被排除，以及最后如何处理分歧。

根据供应商评分与风险、技术方案评估、采购规范和法务对合同的意见组织选型。附评分对照和合同谈判记录。开始时写清决定范围和成功标准。保留初选名单和缩选理由、征询信息与方案的文件及答复、演示与概念验证笔记、客户访谈及独立了解的结果，记录最终选择、理由和异议。

产品发起人核准合作，采购与法务谈判存档，开支达到政策阈值时内部审计查阅，项目经理在实施中据此跟踪交付。

**加速安排。** 没有供应商参与时可省。

[原卡 vendor selection process outputs](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/artifacts/vendor-selection-process-outputs.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/design.md#L542-L558)

### 设计评议决策日志（L276） {#aws-l276}

实际结果（Outcome）。[项目经理](./roles.md#role-8)主责。

这里查的是评议中已经作出的决定及其效力。讨论过一项选择，不代表已经选定。记下后续行动，也不等于行动已经兑现。

设计评议节奏已确定，会议记录采用统一格式。将评议作出的实质决定集中到同一处。每项注明唯一编号、日期、负责人和背景，说明比较过的选项及采纳理由，链接受影响成果和后续行动。以统一日志为准，避免结论散落在各次纪要里。

接任成员与后续阶段可以直接追溯设计选择的理由，区分讨论过程与已作决定。

**加速安排。** 可由更新后的架构决定记录覆盖。

[原卡 decision log from design reviews](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/3-design/outcomes/decision-log-from-design-reviews.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/design.md#L559-L573)

## 规划 {#plan}

决定投入后，谁会在什么时候到岗？工作能不能实际接手？先查[资源承诺获批](#aws-l318)和[进度与预算基线承诺](#aws-l321)，再对照[可承接的交付工作项](#aws-l326)、[已配置可用的环境](#aws-l330)和[成员完成入组准备](#aws-l333)。只要关键条件仍未兑现，已排进日程的工作也可能无法启动。

以下二十八件工作产物和六项实际结果沿用 [AWS 固定流程表的分类和行号](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L318-L351)。编号便于追查原件。排先后要看实际依赖，例如确认资源时就可能需要下一条所列的技术技能需求。各条的加速安排适用于样例所述条件，采用时仍须满足实际约定。

### 资源承诺获批（L318） {#aws-l318}

实际结果（Outcome）。[产品发起人](./roles.md#role-1)主责。

核一项人力承诺，先问“谁从哪一天起能投入”。[获批预算与投入承诺](#aws-l138)划出的额度不能替代这份逐人的约定。外部人员要等合同生效才能到位，就不能把签约前的日子排成可用工时。

按人员与资源计划草案和架构师提出的技能需求，落实交付所需的人、环境和资金。每个已配备角色均列明人员和到岗日期，写清环境与基础设施承诺、附条件资源的触发条件，留存产品发起人对这份承诺的批准。

团队据实名名单开始入组准备。名单不能证明成员已经能够独立工作。

**加速安排。** 必需。即使只有一个小组也要知道谁已承诺投入。

[原卡 approved resource commitment](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/outcomes/approved-resource-commitment.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/plan.md#L30-L44)

### 技术技能需求（L319） {#aws-l319}

工作产物（Artifact）。[架构师](./roles.md#role-5)主责。

如果两项工作同日都要同一位专家主导，团队的总人数即使足够，关键路径也可能无法兑现。先找出工作在哪一天需要何种判断，再查能独立作出判断的人届时是否有空。

按获准的架构及决策、里程碑顺序、性能与安全可靠性目标，对照现有人员技能和外部承诺，推导各组件需要的专长。逐项列出对应组件、人数、熟练程度（主导或参与）和到位时间。为缺口提出招聘、外包、培养或合作方案，标明跨团队争用和关键路径仅一人胜任的风险。

产品发起人据此批准资源和预算，项目经理安排投入与迭代，工程管理者和招聘人员落实调配与引进。

**加速安排。** 现有小组已具备所需技能时可省。

[原卡 skills requirement input](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/skills-requirement-input.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/plan.md#L192-L204)

### 项目组合优先次序决定（L320） {#aws-l320}

实际结果（Outcome）。[产品发起人](./roles.md#role-1)主责，[架构师](./roles.md#role-5)共同承担。

两个团队各有一个获准的方案，共用平台只能先支持一个。要查的是谁决定让哪项工作先做、另一方须调整哪些承诺。单有一份冲突清单还不能排出次序。

依赖和共享平台需求已经识别，架构师指出多个项目间的争用。由有权者权衡资源与次序。逐项写明冲突、选定方案、对每项相关工作的影响和重新讨论的触发条件，记录产品发起人的决定与日期。

各项目据此协调计划，避免同时占用同一资源。调整优先级后仍须处理受影响的承诺。

**加速安排。** 不存在组合层面的争用时可省。

[原卡 portfolio priority decision](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/outcomes/portfolio-priority-decision.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/plan.md#L90-L104)

### 进度与预算基线承诺（L321） {#aws-l321}

实际结果（Outcome）。[产品发起人](./roles.md#role-1)主责，[项目经理](./roles.md#role-8)共同承担。

若本周预测的完成日推迟了十天，比较对象仍是原来获准的日期。只有约定的变更程序生效，才可以换用新的比较基准。[提出变更请求](#aws-l245)本身不会改动基线。

进度草案已完成、估算可信且资源已确认。把关键路径和预算落实为共同采用的计划基准。记录关键路径进度基线、含支出计划的预算基线、启动变更控制的阈值及处理办法，留存产品发起人与项目经理对该版本的签认。

周报据此比较实际进展和开支，滚动预测应单列，保留原基线和变更依据。

**加速安排。** 可精简到承诺首轮迭代的时间窗口。

[原卡 baselined schedule & budget commitment](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/outcomes/baselined-schedule-budget-commitment.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/plan.md#L45-L59)

### 技术里程碑计划（L322） {#aws-l322}

工作产物（Artifact）。[架构师](./roles.md#role-5)主责。

“接口开发完毕”能否让联调开始？对接方、可用数据和联通环境少一项，下一项工作就可能仍然受阻。

结合获准架构、集成图、依赖、技术准备事项、组件估算及供应商承诺，与外部团队路线图对齐。里程碑按依赖排序，逐一给出技术接受条件、外部对接日期、环境与网络及数据就绪要求。列入性能基准、负载和故障切换验证，在承诺锁定前安排高风险技术试探。

项目经理排关键路径，开发负责人安排各轮技术工作，站点可靠性工程师配合环境与流水线，产品发起人据此了解进度基线。

**加速安排。** 可以各轮迭代本身作为里程碑。

[原卡 technical milestone plan](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/technical-milestone-plan.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/plan.md#L205-L217)

### 升级处理规则（L323） {#aws-l323}

实际结果（Outcome）。[产品发起人](./roles.md#role-1)主责。

遇到延期风险，现场需要知道还有多少时间可以处理，越过什么界限应当请谁决定。这里核的是已获准的处置权限和时限，具体事件是否已得到响应要看处置记录。

已有风险登记和治理安排，结合团队可承受的风险，约定遇到什么情况须请谁介入。定义严重程度和相应响应时限，按角色说明升级路径，列明不必升级的可承受范围，留存产品发起人的批准。

团队知道何时应请产品发起人介入，产品发起人能辨认需本人处理的事项。

**加速安排。** 可用一段话说明何时联系谁。

[原卡 escalation policy](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/outcomes/escalation-policy.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/plan.md#L60-L74)

### 内部启动公告（L324） {#aws-l324}

实际结果（Outcome）。[产品发起人](./roles.md#role-1)主责。

这里确认发起人已经签发启动消息，其他团队有了可以提出依赖的联络途径。公告草稿不能证明已经启动，签发也不能证明所有接收方都理解了安排。

资源和计划基线已获承诺，已有相关方沟通计划，向组织内有关团队说明工作正式启动。说明要做什么及原因，列出团队、产品发起人、产品负责人和核心分工，指明其他团队提出依赖的渠道，附产品发起人签署。

其他团队据此了解工作和联络方式，及时提出可能影响双方的依赖。

**加速安排。** 小组已达成共同理解时可省。

[原卡 internal kickoff announcement](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/outcomes/internal-kickoff-announcement.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/plan.md#L75-L89)

### 已排序待办事项（L325） {#aws-l325}

工作产物（Artifact）。[产品负责人](./roles.md#role-2)主责。

排在首位回答“为何先做这件”。能否马上分给开发人员，还要看[可承接的交付工作项](#aws-l326)。

从获准需求和最小可行产品范围出发，结合开发估算、技术准备事项、相关方意见和关键指标，按预期价值安排先后。前列事项有价值理由，近期项有接受条件或链接，就绪项有工程估算。逐项显示依赖和支撑工作、已有承诺与日期、从初提到整理、就绪或在办的状态。

开发者选取近期工作，项目经理编制迭代计划并跟踪功能，业务分析师维护需求追踪，相关方可区分排序与承诺。

**加速安排。** 必需。至少明确下一件要做的事。

[原卡 prioritized backlog](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/prioritized-backlog.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/plan.md#L121-L133)

### 可承接的交付工作项（L326） {#aws-l326}

工作产物（Artifact）。[产品负责人](./roles.md#role-2)主责，[业务分析师](./roles.md#role-3)共同承担。

“改善查阅体验”即使排在第一位，也难以直接估时。缩到一次具体查证，说明从哪里进入、哪份依据必须能找到、返回后要能继续做什么，才有可供开发和测试共同核对的边界。

对优先事项结合可测试的接受条件、设计规格、交互原型、开发估算及技术前提，分解至可执行的故事或任务。每项都有清楚标题、问题、可测试的接受条件、工程量估算以及上游工作、外部团队、数据和设计依赖。链接上级功能或大型需求及原要求，标明就绪条件签认状态。

开发者据此承接实现，测试人员设计用例，项目经理据数量和规模排期，业务分析师追溯并澄清原意。

**加速安排。** 必需。每项都要能够实际着手。

[原卡 delivery-ready work items](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/delivery-ready-work-items.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/plan.md#L108-L120)

### 技术支撑待办事项（L327） {#aws-l327}

工作产物（Artifact）。[架构师](./roles.md#role-5)主责，[开发人员](./roles.md#role-9)共同承担。

两项功能都要等待同一段公共接口。把这段工作单列后，才能看清先投入多少、会让哪些功能提前具备实施条件。

按架构及决策、集成图、数据模型和非功能要求，对照技术债与开发受阻处，找出须先形成的能力。逐项说明问题、目标能力和验收依据，可用开发效率或非功能指标。列明供应商、平台或其他支撑依赖及规模估算，说明先做能释放哪些功能，标出拖延会累积成本的事项。

产品负责人协调功能与支撑工作的次序，开发及站点可靠性工程师分别落实，项目经理预留时间与容量。

**加速安排。** 仅保留本次产品实际需要的支撑工作。

[原卡 enabler backlog](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/enabler-backlog.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/plan.md#L166-L178)

### 遥测计划（L328） {#aws-l328}

工作产物（Artifact）。[架构师](./roles.md#role-5)主责。

若指标看的是“查证后继续阅读”，只采集进入查阅页的次数会漏掉最关键的一步。采集前先说清哪几次事件可以关联、允许保留多久，以及能支持什么推断。

根据上线后要回答的产品问题、关键指标和服务目标，结合数据模型、隐私评估、跨服务集成及日志安全要求规划采集。事件目录列名称、属性、含义和看板、告警、计费等用途。逐流说明采样、留存、个人信息处理，写清链路追踪和关联标识、采集传送与存储结构、成本及增长估计。

开发按目录埋点，站点可靠性工程师接入数据和告警，业务分析师把指标对应到事件，测试人员核实实际发出情况。

**加速安排。** 必需。缺少遥测就无从评价试用结果。

[原卡 telemetry plan](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/telemetry-plan.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/plan.md#L218-L230)

### 功能开关计划（L329） {#aws-l329}

工作产物（Artifact）。[架构师](./roles.md#role-5)主责，[开发人员](./roles.md#role-9)共同承担。

如果开关服务失联，已经开放和从未开放的用户各会看到什么？上线前就要约定默认行为，并分清谁能改变开放范围、谁负责回收不再需要的开关。

结合部署回退手册、遥测维度、权限控制、现有开关工具及实验和试用范围，设计安全启停方式。区分发布、实验、运行和权限开关。定义开关类型与命名、人群、比例、区域或租户等定向规则，规定创建、归属和清理时限。写清平台接入、开关服务故障时的默认行为及变更审计要求。

开发按约定接入，发布经理控制开放与回退，站点可靠性工程师监测开关服务，测试人员验证开、关和状态切换边界。

**加速安排。** 必需。试用阶段也要能安全关闭功能。

[原卡 feature flag plan](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/feature-flag-plan.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/plan.md#L179-L191)

### 已配置可用的环境（L330） {#aws-l330}

工作产物（Artifact）。[站点可靠性工程师](./roles.md#role-7)主责。

使用者应能凭实际受任身份在目标环境取得合规数据，运行必要工作并看到结果。只有环境名、基础设施脚本或一张权限申请单，都还不足以交给下一位使用者。

按架构与集成关系、安全和数据分级、非功能要求、平台标准及成本基线，以基础设施代码搭建各环境并接入数据。列全开发、持续集成、测试、预发布、生产及适用的沙箱或演示环境。逐处记录基础设施代码库与模块版本、网络、域名解析、身份权限、密钥和配置管理，装好观测、日志和告警，约定临时环境成本限制与自动回收。

开发部署调试，测试人员执行验证，发布经理逐级推进，安全人员审计。预发布规模、数据或网络差异会影响负载测试结论。

**加速安排。** 必需。产品需要实际运行场所。

[原卡 provisioned environments](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/provisioned-environments.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/plan.md#L302-L314)

### 可运行的持续集成与交付流水线（L331） {#aws-l331}

工作产物（Artifact）。[站点可靠性工程师](./roles.md#role-7)主责，[开发人员](./roles.md#role-9)共同承担。

选一项真实变更，沿触发条件查到构建、测试、签名制品和目标环境。要能追查失败停在哪一步，哪些制品可以继续推进。[已有可用环境](#aws-l330)也可能还没有这条路径。

针对备妥的环境和部署目标，结合流水线安全控制、测试计划、变更评议及开发反馈周期，配置自动化路径。说明构建、单元和集成测试、静态与依赖扫描、制品发布和部署步骤。按分支和环境约定触发方式、覆盖率及漏洞与测试门槛，配置制品签名、软件物料清单与来源证明，明确跨环境推进、运行观测和故障平均恢复时间。

开发从提交获得反馈，测试人员接入自动化套件，安全人员审计扫描与证据，发布经理据此执行发布。

**加速安排。** 必需。手工部署难以支撑持续交付。

[原卡 working CI/CD pipeline](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/working-ci-cd-pipeline.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/plan.md#L328-L340)

### 服务水平目标（L332） {#aws-l332}

工作产物（Artifact）。[站点可靠性工程师](./roles.md#role-7)主责，[产品负责人](./roles.md#role-2)共同承担。

若用户要等到更正可以查到才能继续，服务指标就要量到可查那一刻。只量提交请求的响应时间，达标也可能掩盖等待。

依据关键用户旅程与业务指标、性能和可用性要求、遥测方案、对客承诺及已有运行数据确定服务目标。为每条关键旅程定义服务水平指标，逐项给出目标、时间窗和事件来源。写清错误预算及消耗政策、对外协议承诺与内部目标间的余量、报告和复查周期。

开发依延迟和正确性要求实现，架构师核实可行性，发布经理和产品负责人按预算权衡发布风险、功能与可靠性投入。

**加速安排。** 可精简为一个可用性目标和一个错误率上限。

[原卡 service-level objectives](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/service-level-objectives.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/plan.md#L315-L327)

### 成员完成入组准备（L333） {#aws-l333}

工作产物（Artifact）。[项目经理](./roles.md#role-8)主责。

[资源承诺获批](#aws-l318)之后，接任者究竟能否独立工作？这里交给下一位安排工作的人的是逐人可核的准备证据。

按技能需求和已批准资源，结合架构设计、开发环境、可用流水线及人事与技术支持安排，逐人落实工作条件。名册列角色、到岗日期和投入比例。核实每人代码库、环境、工单、文档、通信与云权限，完成安全、隐私和业务培训，以首个检查通过的合入请求验证本地环境。记录上下游对接及兼职、离岗通知期等风险。

产品发起人与工程管理者据此判断实际投入能力，安全人员核实培训，发布及可靠性人员安排值守联系。

**加速安排。** 成员已熟悉业务和工具时可省。

[原卡 onboarded team](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/onboarded-team.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/plan.md#L409-L421)

### 迭代计划（L334） {#aws-l334}

工作产物（Artifact）。[项目经理](./roles.md#role-8)主责。

若本轮最后一天才拿到对接数据，就不能同时把依赖这批数据的完整验证也承诺在当天结束。核排期时应连同交接后的实际工作一起计算。

结合进度基线、技术里程碑、已排序且就绪的待办事项、实际资源与入组情况、依赖和估算，确定各轮投入与交付。列明迭代日期、时长和例会，按角色或技能给出容量，标出功能、支撑事项和里程碑、演示对象与评议节奏、外部交接或集成日期及假期和容量风险。

设计与开发据此承诺工作，产品负责人核对价值次序，项目经理跟踪基线偏差，相关方了解演示安排。

**加速安排。** 可只细排下一轮，粗排第二轮。

[原卡 iteration plan](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/iteration-plan.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/plan.md#L396-L408)

### 工作项分派与每日状态（L335） {#aws-l335}

工作产物（Artifact）。[项目经理](./roles.md#role-8)主责。

从一项受阻工作查起。今天谁负责解除或跟进阻碍，向谁求助，交给下一人时哪些判断还能沿用？

依据迭代计划、可承接事项、成员时间表、已知阻碍和例会安排，每日更新分派与进展。跨角色转交或换负责人时附交接说明。每个在办项只有一位直接负责人，标明未开始、进行中、受阻、评议中或完成，停留超期有提示。站会记录阻碍与求助，各项连接相关合入请求、设计和测试成果。

开发和测试人员查看队列，产品负责人了解进度，工程管理者发现负载失衡和延期风险，项目经理汇总功能状态。

**加速安排。** 小组直接用站会和看板协调时可省去单独记录。

[原卡 assigned workitems & daily status](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/assigned-workitems-daily-status.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/plan.md#L344-L356)

### 功能与大型需求进度报告（L336） {#aws-l336}

工作产物（Artifact）。[项目经理](./roles.md#role-8)主责。

一个功能的九项工作已经完成八项，最后一项却在等外部接入。判断功能何时能交付，关键在这项依赖的可信到位日期。

从迭代计划、分派及每日状态、待办事项、风险与依赖记录汇总进度，对照进度基线和技术里程碑。逐项列负责人、目标迭代或里程碑，解释红黄绿状态，比较预测完成日与基线。说明首要风险和缓解办法、阻断依赖的负责人及预期到位时间、上期以来范围变化。

产品负责人权衡范围和时间，产品发起人向管理层说明情况，相关方据此答复客户，发布经理选择有把握交付的功能。

**加速安排。** 现场沟通和看板足以传递状态时可省。

[原卡 feature/epic status report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/feature-epic-status-report.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/plan.md#L370-L382)

### 资源投入时间表（L337） {#aws-l337}

工作产物（Artifact）。[项目经理](./roles.md#role-8)主责。

同一位专家在两项计划里都列为全时投入，合起来就排出了不存在的工时。先合并占用，再核对关键时段的可用能力。

对照资源承诺、技能需求、实际入组情况、迭代与进度基线，纳入休假记录及供应商和合作方约定。矩阵列明每人每轮投入，合并共享专家在其他项目的预订与假期。注明新人与合同人员投入增减过程、技能缺口弥补办法和外部资源兑现日期。

工程管理者查看负载，产品发起人判断借调请求，发布与可靠性人员核实值守和上线窗口覆盖，项目经理更新预测。

**加速安排。** 小组专门投入本次产品时可省。

[原卡 resource schedule](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/resource-schedule.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/plan.md#L435-L447)

### 风险登记册（L338） {#aws-l338}

工作产物（Artifact）。[项目经理](./roles.md#role-8)主责，[产品发起人](./roles.md#role-1)共同承担。

“供应商可能迟交”仍缺少作决定的依据。要查迟交会影响哪项承诺、什么信号会触发处置，以及谁有时间和权限采取措施。

从可行性分析、依赖、安全合规事项、同类经验、每日站会与跨团队沟通中识别风险。每项说清成因、可能事件和后果，评估概率及影响，指定负责人、复查周期、缓解方案和升级条件。保留状态历史，适用时关联应急预算或进度余量。

产品发起人向管理层说明主要风险，架构师和可靠性人员处理技术风险，安全人员核对合规影响，项目经理纳入状态报告与变更管理。

**加速安排。** 可只列足以使工作失败的主要风险。

[原卡 risk register](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/risk-register.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/plan.md#L448-L460)

### 测试计划（L339） {#aws-l339}

工作产物（Artifact）。[质量与测试人员](./roles.md#role-10)主责。

若只抽查一部分组合，接收者还要知道抽样基于什么风险、哪些组合没有证据，以及出现什么情况就必须扩大验证。

以获准需求和可测试的接受条件为依据，对照非功能要求、服务目标、架构与集成图、控制措施与需求测试追踪关系安排覆盖。说明范围、假设、排除项及全面、抽样、探索性测试的风险依据。为单元、集成、契约、端到端、性能、无障碍和安全测试明确分工，列出环境、测试数据和刷新安排、各类及整体验证的进入退出条件、自动化工具与报告方式。

开发安排随实现进行的自动化测试，测试负责人组织验证，安全人员核实控制覆盖，发布经理按退出条件判断能否推进。

**加速安排。** 可用一页说明各层测什么，其余由测试驱动开发覆盖。

[原卡 test plan](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/test-plan.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/plan.md#L464-L476)

### 安全测试计划（L340） {#aws-l340}

工作产物（Artifact）。[安全与合规专业](./roles.md#role-6)主责，[质量与测试人员](./roles.md#role-10)共同承担。

沿威胁模型中的一条滥用路径，能否找到对应控制、实际可执行的用例和修复后的复测办法？

以威胁模型、获准安全方案、法规和控制要求为依据，结合架构、数据分级、总体测试与流水线安排。列出范围和排除项，注明静态、依赖、密钥、容器、动态及交互式扫描的执行点。逐种威胁给出滥用与异常路径，规定渗透测试范围、时机和复测、控制与用例对应关系、漏洞分级与修复时限。

测试人员合并执行和报告，开发修复问题，发布经理依据安全退出条件判断，内审人员取得控制验证证据。

**加速安排。** 有适用法规或已有威胁模型时必需，其余可精简。

[原卡 security test plan](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/security-test-plan.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/plan.md#L273-L285)

### 流水线安全控制（L341） {#aws-l341}

工作产物（Artifact）。[安全与合规专业](./roles.md#role-6)主责。

安全检查发现问题后，是提示、阻断合入还是阻断部署？要在实际执行点核实规则、阈值及获准例外何时失效。

针对可运行流水线，结合控制要求、适用法规、威胁模型、企业工具政策和证据计划配置安全检查。各控制项追溯到原要求，注明规则、严重程度阈值、允许清单及合入前后或部署前的执行点。规定制品签名和来源证明、例外豁免与复查周期、审计证据留存路径。

开发和可靠性人员按控制执行，发布经理据此判断能否推进，安全人员处理例外，审计人员查取证据。

**加速安排。** 必需。持续集成中应保留静态分析与软件成分分析。

[原卡 pipeline security controls](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/pipeline-security-controls.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/plan.md#L260-L272)

### 合规证据采集计划（L342） {#aws-l342}

工作产物（Artifact）。[安全与合规专业](./roles.md#role-6)主责。

如果到了审计日才发现构建记录已经过期，临时补做一次检查无法证明当时的状态。应从需要证明的事实倒推采集时间与保存期限。

对照适用法规、控制要求与审计方案，结合已建环境、流水线控制及现有治理和证据管理工具安排采集。逐项指定证据内容、产生者、频率和源系统，按类型规定保存位置与期限。标出自动化情况及人工缺口处理办法，明确复查与签认安排、审计导出格式和负责人。

开发与可靠性人员保留必要制品，内审核对控制，外审及客户取得成套证据，发布经理确认必需证据是否齐备。

**加速安排。** 受监管时必需，否则可省。

[原卡 evidence collection plan](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/evidence-collection-plan.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/plan.md#L234-L246)

### 安全事件响应计划与手册（L343） {#aws-l343}

工作产物（Artifact）。[安全与合规专业](./roles.md#role-6)主责。

技术处置、保全证据和对外通报可能同时有时限。值守人员要能判断谁先行动、哪些决定须请示、怎样交接而不断掉证据。

根据威胁和法规、架构与数据分级、安全监测能力、运行事件处理方式及法务和沟通安排，制定分级响应办法。说明各级判据、指挥与沟通、法务及管理层的值守通知顺序。各类事件都有操作步骤，列明监管通报时限和模板、证据保全与交接追踪方法、事后复盘和改进办法。

安全和值守人员现场处置，可靠性人员协调技术响应，法务和沟通人员启动通知。样例由产品发起人批准一级事件的对外沟通。

**加速安排。** 可用一页说明谁通知谁、到哪里查处置手册。

[原卡 IR plan & runbook](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/ir-plan-runbook.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/plan.md#L247-L259)

### 部署操作手册（L344） {#aws-l344}

工作产物（Artifact）。[发布经理](./roles.md#role-11)主责，[站点可靠性工程师](./roles.md#role-7)共同承担。

能照着步骤部署，还要能在健康信号恶化时及时停下。查清谁有权暂停、谁执行回退，以及上一次在预发布环境实际试回退的结果。

结合可用流水线与环境、服务目标和看板、功能开关、数据迁移与集成依赖、变更评议或批准程序安排发布。部署前有准备清单和准入条件，每步列时点、负责人和预计耗时。明确小流量试放阈值、扩围标准、健康信号、暂停与回退触发条件，在预发布环境实际验证回退步骤，覆盖内部和客户通知。

发布经理统筹，可靠性值守人员执行并监测，开发参与处置，高风险发布暂停或不放行时征询产品负责人和产品发起人。

**加速安排。** 必需。应能按同一做法重复部署。

[原卡 deployment runbook](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/deployment-runbook.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/plan.md#L480-L492)

### 收益实现计划（L345） {#aws-l345}

工作产物（Artifact）。[业务分析师](./roles.md#role-3)主责。

[投入理由](#aws-l167)获准时可能预计能节省工时。这里要说明与什么基准比较、怎样排除业务量变化、节省的时间能否兑现，以及偏离多少就该重新估算。

从获准的商业论证与投资回报模型、指标定义和采集安排出发，结合数据访问限制及相关方对成功的约定设计衡量办法。说明预计何时兑现收益，怎样识别由本项工作带来的变化。逐项说明收益口径、基线、目标、归因办法、数据来源和负责人，明确复查周期、签认标准、未达预期的触发条件和重估商业论证的路径。

产品发起人批准并用于组合评议，产品负责人调整路线图，业务分析师在运行中跟踪，财务核对实际账务影响。

**加速安排。** 能直接根据关键指标遥测衡量收益时可省。

[原卡 benefits plan](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/benefits-plan.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/plan.md#L137-L149)

### 收益计划获批（L346） {#aws-l346}

实际结果（Outcome）。[产品发起人](./roles.md#role-1)主责。

核对签认对象是否正是这版[收益实现计划](#aws-l345)。同意按月衡量一项目标，只确立了要追踪的承诺。目标是否达到、改善能否归因于这项投入，仍取决于运行证据。

关键指标已定义，业务分析师已有收益计划草案，提请产品发起人确认。逐项列出收益指标、目标值、衡量频率和负责人，注明遥测、看板等依赖，记录产品发起人对这份计划的批准。

业务分析师和各项收益负责人据此安排后续复查，实际读数应能追溯到当时选定的口径。

**加速安排。** 收益计划本身可省时，此项也可省。

[原卡 approved benefits plan](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/outcomes/approved-benefits-plan.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/plan.md#L15-L29)

### 相关方沟通计划（L347） {#aws-l347}

工作产物（Artifact）。[业务分析师](./roles.md#role-3)主责。

当范围收窄时，谁要立即知道，谁可以等到下一次例会？若原联系人不在，替补应能查到应该向谁说明哪一版决定。

按相关方分布和受影响群体，结合治理日程、收益指标、风险登记、变更与升级规则，设计沟通内容与时机。逐类列出关注点、影响力、信息需要和沟通目标，指定渠道、格式与频率。每条沟通线有负责人和替补，写清改变频率或接收范围的触发条件，引用常规沟通模板。

项目经理安排并记录执行，产品负责人和产品发起人准备说明，业务分析师随范围和风险调整，销售、支持与市场人员了解接收方式。

**加速安排。** 相关方都在小组内时可省。

[原卡 stakeholder comms plan](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/stakeholder-comms-plan.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/plan.md#L150-L162)

### 按计划开展的沟通记录（L348） {#aws-l348}

工作产物（Artifact）。[项目经理](./roles.md#role-8)主责。

计划规定每周通知，实际漏掉一个接收方。这里既要查得到已发送的材料，也要看漏发何时发现、怎样补救，以及接收方提出了什么意见。

依据沟通计划和治理日程，汇集功能进展、周报、需披露的风险与依赖变化及产品负责人、产品发起人和业务分析师的材料。每次记录日期、对象、渠道、主题、材料链接和对应计划项。纪要留决定与跟进，集中保存演示稿和邮件快照，标出漏项、补救措施及相关反馈。

业务分析师改进沟通，产品发起人了解信息传达层次，审计人员追查披露日期，接任项目经理据此接续。

**加速安排。** 沟通计划可省时，此项也可省。

[原卡 executed comms per cadence](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/executed-comms-per-cadence.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/plan.md#L357-L369)

### 风险、假设、问题与依赖日志（L349） {#aws-l349}

工作产物（Artifact）。[项目经理](./roles.md#role-8)主责。

“外部数据周五会到”可能只是内部估计，也可能已有对方承诺。到期未交又是一个已经发生的问题。三种情况分别需要验证、跟踪和处置。

结合风险登记、依赖清单、相关方研讨、站会、跨团队同步及变更材料，区分潜在风险、待验证假设、已发生问题和依赖。风险摘要回指登记册，假设列验证状态和负责人，问题列处置办法和预计解决时间，依赖列方向、对方、承诺日期与可信程度。每项保留变更历史，并关联决定、会议或成果。

产品发起人了解重要问题，架构和安全人员跟踪职责范围内事项，治理人员定期评议，接任项目经理据此交接。

**加速安排。** 可只保留风险登记册和未解决问题清单。

[原卡 RAID log](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/raid-log.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/plan.md#L422-L434)

### 治理日程（L350） {#aws-l350}

工作产物（Artifact）。[项目经理](./roles.md#role-8)主责。

评议定在周三，是否赶得上周四的开放窗口？还要核实能作决定的人是否参加，必要材料何时齐备，若须修订是否留有时间。

按计划基线、迭代、相关方沟通、升级与变更程序，协调企业安全和架构评议节奏及发布窗口。每类会议写明频率、时长、参加者、主持和决策权限、固定议程、预读材料及输入输出，显式标出准入和批准节点，说明日历同步与时区处理。

各专业安排工作，产品发起人知道何时须作决定，治理部门跟踪执行，新成员了解运作节奏。

**加速安排。** 只有小组自身的工作节奏时可省。

[原卡 governance calendar](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/governance-calendar.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/plan.md#L383-L395)

### 变更记录评议办法（L351） {#aws-l351}

工作产物（Artifact）。[站点可靠性工程师](./roles.md#role-7)主责。

从一次紧急变更查起。事先少做了哪一步、谁有权同意、事后由谁在何时补评？这里规定评议的办法，某次变更是否实际遵守还要回查该次记录。

结合流水线和安全控制、部署手册、发布频率和窗口、适用的组织变更政策及开关风险，规定不同变更怎样评议。明确分类与分派规则，各类评议时限和最少评议人数、合入标准及自动约束、变更记录格式与自动采集办法、紧急处理及事后复查步骤，跟踪评议耗时和漏失率。

开发者按此提交变更，发布经理编写说明，安全人员审计常规与紧急处理，值守人员据近期变更排查事件。

**加速安排。** 可简化为每个合入请求都安排评议人。

[原卡 changelog review process](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/4-plan/artifacts/changelog-review-process.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/plan.md#L289-L301)

## 建设 {#build}

拿到[实现篇里同一份增量](../chapters/implementation.md#evidence)，怎样判断它走到了哪一步？开发人员可以交出最小可行产品，质量与测试人员可以交出揭示失败的集成测试结果。产品负责人作出的增量接受决定，还要逐项说明接受范围。读[交验篇](../chapters/acceptance.md#risk)时，先辨认接收者手里的证据究竟能支持哪一步。

下面三十一件工作产物和六项实际结果按 [AWS 固定流程表](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L392-L428)定位。编号用于查证，实际先后取决于工作所需的条件。加速安排说明该样例在首轮范围内如何裁剪，实际采用须核现行约定、风险和权限。

### 管理层进展简报（L392） {#aws-l392}

工作产物（Artifact）。[产品发起人](./roles.md#role-1)主责。

管理层要协调哪一件事？开头用一句话交代进度正常、有风险还是已经偏离，并说清原因。将[项目周报或双周报](#aws-l422)与承诺的里程碑、功能进度、预算消耗、依赖、范围决定和投入假设对读。

列出最重要的两三项风险和缓解行动，点明谁需要决定或协调什么，说明上期以来范围、费用、工期的重大变化和下一期工作。财务与其他项目负责人据此核对授权和相互影响。

**加速安排。** 没有相应管理层受众时可省。

[原卡 executive status update](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/executive-status-update.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/build.md#L15-L27)

### 外部依赖得到疏通（L393） {#aws-l393}

实际结果（Outcome）。[产品发起人](./roles.md#role-1)主责，[项目经理](./roles.md#role-8)共同承担。

排期表上删掉了等待时间，工程人员拿到缺的条件了吗？从最新的依赖清单和已生效的升级规则找出卡住哪项工作、哪一方能解除限制。

逐项核实实际解除者、决定人、日期和对方后续承诺。检查受阻时间有无超过升级时限，并让接手方确认能继续。已发出求助而条件仍不可用时，依赖仍在。架构上的技术障碍另见[技术阻碍得到解决](#aws-l417)。

**加速安排。** 必需。仍须解决妨碍推进的依赖。

[原卡 unblocked dependencies](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/outcomes/unblocked-dependencies.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/build.md#L86-L100)

### 范围变更决定（L394） {#aws-l394}

实际结果（Outcome）。[产品发起人](./roles.md#role-1)主责，[产品负责人](./roles.md#role-2)共同承担。

有人提出把一项功能移到下期。先按规划时约定的变更程序取回[变更影响报告](#aws-l413)，核实取舍权限，再查这次请求究竟获准、被拒还是仍待决定。

由产品发起人与产品负责人逐项权衡增删或改动的理由。将请求、影响分析、决定和有效范围连起来，保留向各受影响方通报的记录。只有已生效的部分才能改变团队据以实现的范围。[变更决策材料](#aws-l423)本身不能授权改动。

**加速安排。** 可由有权的产品负责人决定，在待办事项中留存结论。

[原卡 scope-change decisions](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/outcomes/scope-change-decisions.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/build.md#L71-L85)

### 商业论证复核或重估（L395） {#aws-l395}

实际结果（Outcome）。[产品发起人](./roles.md#role-1)主责，[业务分析师](./roles.md#role-3)共同承担。

如果核心假设还成立，原来的成本和交付日期变化后还值得继续吗？取[假设与收益跟踪记录](#aws-l414)、已发生的成本和实际工期，逐条对照定义阶段的投入依据。

写明哪些前提仍可采用，哪些需要改估。重估时同时更新收益预测，查清有权者决定继续、调整范围还是提请上级处理。若只是提请处理，团队仍须核对等待期间哪些承诺继续有效。

**加速安排。** 回顾时可用一句话记录原前提是否仍成立。

[原卡 business-case reconfirmation or reset](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/outcomes/business-case-reconfirmation-or-reset.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/build.md#L41-L55)

### 设计合作方承诺（L396） {#aws-l396}

实际结果（Outcome）。[产品发起人](./roles.md#role-1)主责，[销售与市场专业](./roles.md#role-13)共同承担。

产品已有可供演示或试用的部分。产品发起人或销售人员接洽后，向每家合作方核实愿意投入的时间、人员和条件。

逐一确认承诺覆盖试用、提供客户背书还是联合开发，记录投入程度及对方期望的回报。验证人员可据此联系参加者。愿意参加试用不授权公开引用其名义，也不能证明试用已经发生。

**加速安排。** 没有外部设计合作方时可省。

[原卡 committed design partners](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/outcomes/committed-design-partners.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/build.md#L56-L70)

### 治理决策简报（L397） {#aws-l397}

工作产物（Artifact）。[产品发起人](./roles.md#role-1)主责。

董事会若把资源继续放在这里，还会影响哪些投入？把管理层进展、商业假设、预算与功能进度放回产品组合，说明时机、预期结果以及竞争、合作方和商机信号带来的变化。

比较支出与承诺，说明已达和有风险的里程碑及原因。对每项重大风险和依赖，写明建议、待决事项、谁有权决定和具体请求。治理机构据此取舍，项目管理人员另记实际决定。

**加速安排。** 没有相应治理会议时可省。

[原卡 governance briefing](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/governance-briefing.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/build.md#L28-L40)

### 增量接受决定（L398） {#aws-l398}

实际结果（Outcome）。[产品负责人](./roles.md#role-2)主责，[项目经理](./roles.md#role-8)共同承担。

测试报告已经交清，哪些增量可以计入本轮交付？以满足完成定义、具有可检验且已满足的接受条件为评议前提。在 AWS 样例中，项目经理组织评议，和产品负责人一起检查并正式接受，产品负责人作相应产品取舍。

按实际版本逐项列出接受范围、评议人和日期，拒收项写清理由和回到待办的路径，附演示记录或链接。通过[集成测试](#aws-l411)只是判断依据。完整记录了拒收意见的评议也可能一项都没接受。实际授权和开放决定另核。

**加速安排。** 必需。须有人确认本轮最小可行产品已达到约定范围。

[原卡 accepted increments](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/outcomes/accepted-increments.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/build.md#L104-L118)

### 过程改进行动（L399） {#aws-l399}

工作产物（Artifact）。[项目经理](./roles.md#role-8)主责。

从回顾、跨团队协调、风险依赖日志、成本与交付速度变化或团队反馈中，挑出一项可改变的做法。把“评议等太久”落实到谁要改变哪种安排、何时观察什么信号。

每项保留观察来源、负责人、目标日期、成功判据、现状及上次评议后的变化。标出需协调的团队和试验实际测量的对象。结束时记录效果，即使情况没有改善也要保留。管理者据此调整投入，其他团队才能判断是否值得采用。

**加速安排。** 回顾本身已直接推动改进时可省单独成果。

[原卡 process improvement actions](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/process-improvement-actions.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/build.md#L344-L356)

### 漏洞扫描报告（L400） {#aws-l400}

工作产物（Artifact）。[安全与合规专业](./roles.md#role-6)主责，[开发人员](./roles.md#role-9)共同承担。

先查流水线在什么修订上用哪些工具扫描了哪些代码和依赖。结合威胁模型、评议意见、软件物料清单和安全人员的判断，核对扫描覆盖与误报。

逐条列工具、严重度、可信度和负责组件或团队，给出误报处置及抑制理由。列出已接受风险的决定与到期日、超期发现，比较新增、已解决和长期未处理的趋势。把发现交给[漏洞处置](#aws-l401)，报告条数下降还要排查是否缩小了扫描范围。

**加速安排。** 必需。保留自动扫描。

[原卡 vulnerability scan report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/vulnerability-scan-report.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/build.md#L260-L272)

### 漏洞处置清单（L401） {#aws-l401}

工作产物（Artifact）。[安全与合规专业](./roles.md#role-6)主责。

从扫描发现追到实际受影响的版本。结合可利用条件、威胁、法定补丁期限、修复成本和已交代码，逐项决定修复、抑制或接受风险。

写明决定者、严重度、责任人、应修日、已等待时长和逾期情况，附修复请求或豁免依据，重开的事项保留历史。按严重度汇总数量与按时处置情况。发布经理据此审查限制，超出权限的风险交有权者处理。

**加速安排。** 必需。即使推迟处理，也须明确由谁决定并承担后果。

[原卡 triaged vulnerabilities](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/triaged-vulnerabilities.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/build.md#L247-L259)

### 最小可行产品（L402） {#aws-l402}

工作产物（Artifact）。[开发人员](./roles.md#role-9)主责。

首批功能能让一个人独立办完哪件事？在 AWS 样例中，最小可行产品（MVP）是首轮可用的迭代。对照[首轮范围](#aws-l172)、[结果假设](#aws-l121)、[指标定义](#aws-l171)、[设计资料](#aws-l266)和[待办次序](#aws-l325)，把必需能力连成一条可走通的路径。

真实用户能在开发者本机之外独立完成核心任务，自动化测试和集成结果覆盖这条路径，遥测能回答首轮要研究的问题。标记版本，列明已含、排除、已知限制与后续安排，供测试与设计人员验证、业务分析师对照假设、产品发起人复核投入。

流程表 L402 同列开发人员和产品负责人。两份角色表的建设栏都没有单列这项，原卡明确由开发人员主责，产品负责人是相关方。后者负责[判断增量能否接受](#aws-l398)，这项职责不使其成为 MVP 的共同制作责任人。

**加速安排。** 必需。这正是加速路径要交付的产品。

[原卡 MVP](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/mvp.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/build.md#L464-L478)

### 已实现工作项（L403） {#aws-l403}

工作产物（Artifact）。[开发人员](./roles.md#role-9)主责。

从[可承接的工作项](#aws-l326)和已澄清的需求追到具体改动。依据设计、接口、测试计划和完成定义，逐项核提交、合入请求、代码评议、自动化测试和收尾检查。

偏离原接受条件要给出理由及相应依据。标出需交接的测试与文档，把新发现的工作单列。团队可由周期、等待评议时间和返工率查瓶颈。测试人员能据此接手相应版本，产品负责人仍要逐项判断接受范围。

**加速安排。** 必需。这些工作项共同构成产品。

[原卡 implemented workitems](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/implemented-workitems.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/build.md#L412-L424)

### 功能代码（L404） {#aws-l404}

工作产物（Artifact）。[开发人员](./roles.md#role-9)主责。

先把接受条件落到实际输入、输出和异常分支。以设计、接口、架构决定和技术支撑事项为据，沿用代码库约定，给功能配套单元测试与集成测试。

核生产代码的实际行为、迁移和高风险配置的开关控制、遥测及结构化日志。提交或合入请求能回指工作项。接口或设计依据改变时同步更新代码说明、文档与决定。评议者据此检查正确性和维护代价，值守者能找到运行条件。

**加速安排。** 必需。可用的软件产品须有实际实现。

[原卡 feature code](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/feature-code.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/build.md#L386-L398)

### 已评议代码（L405） {#aws-l405}

工作产物（Artifact）。[开发人员](./roles.md#role-9)主责，[安全与合规专业](./roles.md#role-6)共同承担。

评议人从确切修订看代码和测试，按变更类别核对架构决定、偏差、安全方案和静态分析。审查覆盖缺口，并保留适用的补偿性批准。

逐条处理意见，延期项说明理由，超出本次范围的工作给出后续去向。查所需批准及批准人，风险或分级触发安全评议时还须取得其结论。此时仍要另查[真正进入主干的修订](#aws-l406)，特别留意评议后的追加修改。

**加速安排。** 必需。每项改动都要有另一人评议。

[原卡 reviewed code](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/reviewed-code.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/build.md#L492-L504)

### 已合入主干的代码（L406） {#aws-l406}

工作产物（Artifact）。[开发人员](./roles.md#role-9)主责。

团队下一次构建会取到哪些代码？从已评议版本、可用流水线、静态分析和漏洞扫描出发，核主干实际收到的提交。按计划用开关隔离未完成功能，预备撤销办法。

AWS 样例要求提交信息可由工具识别，保留分支保护所要求的检查与评议证据、测试和扫描通过及制品签名成功的记录，变更记录回指工作项，合入产生标签或构建制品。测试与发布人员须能重取这一版。它实际在哪个环境运行，还要另查部署和配置。

**加速安排。** 必需。产品以主干中的实现为准。

[原卡 merged code in main branch](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/merged-code-in-main-branch.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/build.md#L451-L463)

### 代码规范与静态分析报告（L407） {#aws-l407}

工作产物（Artifact）。[开发人员](./roles.md#role-9)主责。

上次有十七处偏差，这次仍有十七处，是否新增了违规？按文件、规则编号、严重度和具体位置比对两次发现，区分消失、延续和新增。

核对本地与流水线的风格、格式、类型、架构和接口规则，列版本、项目调整、自动修复能力及逐项抑制理由。结合警告密度与趋势，开发人员修复新增问题，评议人核合入条件，技术负责人判断规则是否要调整。

**加速安排。** 可直接采用持续集成产生的静态分析结果。

[原卡 lint/static-analysis report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/lint-static-analysis-report.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/build.md#L438-L450)

### 已接入观测的代码（L408） {#aws-l408}

工作产物（Artifact）。[开发人员](./roles.md#role-9)主责。

先从要回答的问题反推事件、标签和维度。对照遥测目录、关键指标、服务目标、数据分级、关联标识和采样约定，检查实际发出的信号。

关键事件要有结构化日志，已注册的指标按正确维度发出，关键操作和跨服务调用能接续追踪。测试核实信号结构和个人信息处理。值守者据此设告警，支持人员定位请求，分析师须先辨认采样和漏记再计算指标。

**加速安排。** 必需。缺少使用信号，首轮难以检验产品假设。

[原卡 instrumented code](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/instrumented-code.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/build.md#L425-L437)

### 自动生成的接口参考文档（L409） {#aws-l409}

工作产物（Artifact）。[开发人员](./roles.md#role-9)主责。

对照有效接口规格、代码注释和命名、示例及治理规则，逐一核已公开的端点或操作是否出现在生成的文档里。

请求和响应结构要有示例，说明认证与错误模型，适用时标出版本和弃用状态。按样例逐提交发布文档制品到文档站，核使用者读到的版本。调用方据此接入，测试人员设计契约测试，技术写作者补足操作与恢复说明。自动生成仍可能忠实地呈现过时的注释。

**加速安排。** 接口少时可仅生成现有端点的说明。

[原卡 generated API docs](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/generated-api-docs.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/build.md#L399-L411)

### 自动化测试套件（L410） {#aws-l410}

工作产物（Artifact）。[质量与测试人员](./roles.md#role-10)主责。

从可测试的接受条件和测试计划出发，按风险与层级组织用例。结合功能代码、接口和界面规格、安全扫描与流水线阶段，备好固定数据和环境前提。

每个文件或包有维护人，每套测试和各流水线阶段有时间预算。用需求与测试对应关系查覆盖，把不稳定用例隔离并继续跟踪。开发者可重复执行这套测试，某个环境中究竟跑出了什么则查[集成测试结果](#aws-l411)。

**加速安排。** 必需。后续改动需要回归保护。

[原卡 automated test suite](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/automated-test-suite.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/build.md#L508-L520)

### 集成测试结果（L411） {#aws-l411}

工作产物（Artifact）。[质量与测试人员](./roles.md#role-10)主责，[开发人员](./roles.md#role-9)共同承担。

先锁定构建和环境，再按集成关系、接口规格和测试计划核实测过哪些服务组合，哪些调用仍用替身。每套保留历次通过与失败数量，跟踪通过率和回归修复耗时。

用日志、追踪和遥测把失败按根因归组，标明间歇性失败与隔离状态，附可复查证据。开发人员据此修复，质量人员检查集成点覆盖，值守与发布人员判断风险。完整记录的一次失败仍是可交接的工作产物，不能据此宣布集成可用。

**加速安排。** 必需。产品实际使用的集成点要能工作。

[原卡 integration test results](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/integration-test-results.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/build.md#L521-L533)

### 澄清后的需求（L412） {#aws-l412}

工作产物（Artifact）。[业务分析师](./roles.md#role-3)主责。

对[需求问题记录](#aws-l415)逐项回查已获准的需求、接受条件、设计和接口。先分清在解释哪一条，还是要改动原范围。取舍交产品负责人，影响其他方时征询相应意见。

写明日期、提问者、修订后的要求或判据、理由和批准者，连接工作项与修订原文。列出要更新的测试和应通知的对象，使开发、测试与维护人员能使用同一有效约定。

**加速安排。** 可在讨论串中答复，从工作项链接到该答复。

[原卡 clarified requirements](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/clarified-requirements.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/build.md#L148-L160)

### 变更影响报告（L413） {#aws-l413}

工作产物（Artifact）。[业务分析师](./roles.md#role-3)主责。

若推迟一项变更，哪些人仍要承担旧流程的代价？从请求和提出者查到获准范围，列明新增、修改和废止的需求及其追踪关系，沿下游系统、业务流程和团队找影响。

结合技术影响、安全与隐私、收益计划和沟通安排，指出测试覆盖应如何调整，比较批准与推迟各自的收益和风险，给出有理由的建议。项目经理将其纳入决策材料，相关专业据决定再改计划。

**加速安排。** 变化限于本产品自身代码库时可省。

[原卡 change impact report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/change-impact-report.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/build.md#L135-L147)

### 假设与收益跟踪记录（L414） {#aws-l414}

工作产物（Artifact）。[业务分析师](./roles.md#role-3)主责。

把[已获准的收益计划](#aws-l346)和回报模型中的假设逐条列出。集成结果能说明技术可行性，初期遥测、市场与客户信息才可能帮助判断真实采用。范围改变后还须重看原分母。

逐条标明成立、依据减弱或失效，引用触发证据，估计受威胁的收益和幅度。列出开放前仍待验证的假设、建议行动及重定基线所需的签认。产品负责人可据此调整待办。是否继续投入，另查有权者的[商业论证复核或重估](#aws-l395)。

**加速安排。** 可用一份简表列出哪些假设成立、哪些已失效。

[原卡 assumptions & benefits-tracking log](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/assumptions-benefits-tracking-log.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/build.md#L122-L134)

### 需求问题记录（L415） {#aws-l415}

工作产物（Artifact）。[开发人员](./roles.md#role-9)主责，[质量与测试人员](./roles.md#role-10)共同承担。

实现与测试对同一输入预期不同，先记下情境、问题、提出者、日期、预期答复者及是否阻断工作，链接工作项、判据、设计、接口与既往澄清。

如暂按假设继续，明确写出假设。区分待答、讨论中、已答和关闭，办清后指向[生效的澄清](#aws-l412)。业务分析师组织答复，测试人员按有效决定修订用例，项目经理据等待时间发现阻碍。

**加速安排。** 可直接使用工作项或共享频道的讨论串。

[原卡 requirements questions log](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/requirements-questions-log.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/build.md#L479-L491)

### 架构进展报告（L416） {#aws-l416}

工作产物（Artifact）。[架构师](./roles.md#role-5)主责。

哪项技术里程碑可能推迟？汇合架构偏差、决定修订、集成测试、性能变化和已解决的障碍，结合设计讨论及供应商、平台依赖，给出实际进度和预测日期。

用实测值说明性能、规模、可用性趋势，逐项对照获准架构列重大偏差及缓解进展。每项待决问题点明应由哪位产品发起人、产品负责人或治理决策者处理，供项目经理汇报和架构评议使用。

**加速安排。** 架构由小组内部自行演进时可省。

[原卡 architecture status report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/architecture-status-report.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/build.md#L164-L176)

### 技术阻碍得到解决（L417） {#aws-l417}

实际结果（Outcome）。[架构师](./roles.md#role-5)主责。

让受阻团队明确指出哪一步无法继续，架构师在开发期间与实际执行者共同排查。即使指导意见已写完，也要由受影响的人重新走到原来的断点，确认工作能继续。

逐项记录团队和解决办法，链接因此修订的架构决定，注明可复用的模式。若还要等外部团队兑付承诺，另行追踪[外部依赖](#aws-l393)。

**加速安排。** 必需。实际阻碍仍须处理。

[原卡 resolved technical blockers](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/outcomes/resolved-technical-blockers.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/build.md#L229-L243)

### 技术影响分析（L418） {#aws-l418}

工作产物（Artifact）。[架构师](./roles.md#role-5)主责。

将业务侧提出的改变沿集成图、架构决定、里程碑和外部承诺展开。哪些服务必须一起改，哪些调用方仍按旧契约工作？把已有偏差计入估算。

列出受影响的组件、外部接口、需复议的决定，估计性能、容量、可用性与安全变化的幅度和风险等级。把先后次序扰动、缓解办法及其成本交给项目经理，供有权者取舍和安全人员判断补偿措施。

**加速安排。** 可写在设计指导意见中，无须独立成文。

[原卡 technical impact analysis](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/technical-impact-analysis.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/build.md#L203-L215)

### 设计指导讨论记录（L419） {#aws-l419}

工作产物（Artifact）。[架构师](./roles.md#role-5)主责。

针对具体代码、合入请求和开发人员的疑问，对读现行架构决定、技术影响与阻碍，商定下一步可用的实现方向。

逐次留下主题、参加人、决定及理由，关联工作项与草图、原型或征求意见稿。写明应更新的架构记录、支撑工作和共用做法，保留还须扩大讨论的问题。重复出现的疑问可提示培训需要或决定本身有缺口。

**加速安排。** 可把决定记在架构决定记录或工作项中。

[原卡 design guidance sessions](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/design-guidance-sessions.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/build.md#L190-L202)

### 架构符合性发现（L420） {#aws-l420}

工作产物（Artifact）。[架构师](./roles.md#role-5)主责。

对照获准架构和最新决定，查已评议代码、合入历史、依赖图、集成与性能数据及指导记录。每处偏差定位到组件、模式或非功能要求，分清阻断、重大和轻微，并追查原因。

整改列负责人和目标日期。接受风险要写明理由与到期日。团队据此处理阻断项、调整待办，架构师按领域观察复发趋势。旧例外到期后，不能仅凭上次获准继续放行。

**加速安排。** 小组对所遵循的架构本身负责时可省独立记录。

[原卡 conformance findings](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/conformance-findings.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/build.md#L177-L189)

### 已更新的架构决定记录（L421） {#aws-l421}

工作产物（Artifact）。[架构师](./roles.md#role-5)主责。

若测试或运行证据推翻原先的权衡，沿设计评议、指导讨论、符合性发现和技术影响复核相关选择。保留旧决定当时成立的依据，链接取代它的新决定。

在架构决定记录（ADR）中列标题、状态、日期、作者和批准者，解释背景、备选方案、取舍及正负后果，关联相邻决定。开发人员据此识别现行约束，维护者能判断何时值得重议。

**加速安排。** 必需。架构选择改变时要保留演变理由。

[原卡 updated ADRs](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/updated-adrs.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/build.md#L216-L228)

### 项目周报或双周报（L422） {#aws-l422}

工作产物（Artifact）。[项目经理](./roles.md#role-8)主责。

先用一句话解释整体状态为何是红、黄或绿。将迭代安排和实际分派对照，按原基线说明里程碑、功能状态、正在处理的范围变更、预算和已消耗金额。

结合架构、安全合规、风险和依赖信息，列出首要的三至五项风险与问题及处理进展。每项求助点明决策人。产品负责人核待办顺序，项目间协调影响，产品发起人再据此提炼[管理层进展简报](#aws-l392)。

**加速安排。** 看板和演示已传达进度时可省。

[原卡 weekly/biweekly status report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/weekly-biweekly-status-report.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/build.md#L370-L382)

### 变更决策材料（L423） {#aws-l423}

工作产物（Artifact）。[项目经理](./roles.md#role-8)主责。

决定增减范围之前，把请求和提出者、[业务影响](#aws-l413)、[技术影响](#aws-l418)、进度基线、预算消耗、风险依赖与功能状态放在一起。逐项估计工期、费用和范围的差额及把握程度，说明风险变化和安全合规影响。

在建议之外至少给一个备选方案。为批准、拒绝或暂缓留出记录位置，实际决定后补入决定人和日期，按沟通计划通知。[范围变更决定](#aws-l394)生效后还要核财务授权、基线和下游计划是否同步。提交这套材料时，范围可能一字未变。

**加速安排。** 变更由产品负责人在授权内直接决定时可省这套材料。

[原卡 change control package](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/change-control-package.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/build.md#L305-L317)

### 更新后的风险、假设、问题与依赖日志（L424） {#aws-l424}

工作产物（Artifact）。[项目经理](./roles.md#role-8)主责。

接续[规划阶段的日志](#aws-l349)，把团队同步、架构与安全发现、事件、范围决定和外部依赖变化对回原条目，关联变更材料和风险登记册。

原项写清状态变化和证据，新项列负责人、触发条件与缓解办法，结束项写实际结果。分列未结、逾期和久未推进的数量，方便相邻项目协调依赖和有权人介入。

**加速安排。** 沿用精简日志即可。

[原卡 updated RAID log](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/updated-raid-log.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/build.md#L357-L369)

### 跨团队协调纪要（L425） {#aws-l425}

工作产物（Artifact）。[项目经理](./roles.md#role-8)主责。

对照双方进度、技术里程碑、集成关系和公开承诺，逐条确认谁能在何日给出什么、把握多大。记录议题、日期、参加者和决定时考虑的其他方案。

列行动负责人及期限，圈出须升级的问题和应回填日志的依赖变化。让对方确认或提出异议，再调整计划。只有一方写下的预期，不能直接按双方承诺排期。

**加速安排。** 仅一个小组且无跨组协调需要时可省。

[原卡 cross-team sync notes](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/cross-team-sync-notes.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/build.md#L318-L330)

### 预算消耗报告（L426） {#aws-l426}

工作产物（Artifact）。[项目经理](./roles.md#role-8)主责。

按预算基线与最新资源安排，把财务实数、云账单、供应商发票、工作说明和变更决定逐项对齐。已下单的承诺、已收发票和实际支出分别列示，防止同一笔成本重复累计。

比较分项计划与累计消耗，解释重大偏差，更新储备动用额和待批申请，预测完工总额及可信程度。财务核授权和应计金额，采购核外部承诺，产品负责人据此权衡范围。

**加速安排。** 没有独立预算科目时可省。

[原卡 budget burn report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/budget-burn-report.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/build.md#L292-L304)

### 供应商交付管理记录（L427） {#aws-l427}

工作产物（Artifact）。[项目经理](./roles.md#role-8)主责。

按供应商关联总协议、工作说明和主要联系人，核采购、预算、选型及安全合规条件。逐个里程碑比较承诺、最新预测与实际日期，留存接收状态与签认证据。

对回采购单和发票，记录关系恶化的信号、历次升级及仍可用的合同救济。架构和安全人员确认技术条件，项目经理判断是否升级或更换供方，采购和财务据实际约定处理款项。

**加速安排。** 不涉及供应商时可省。

[原卡 managed vendor deliverables](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/managed-vendor-deliverables.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/build.md#L331-L343)

### 经过评议的变更记录（L428） {#aws-l428}

工作产物（Artifact）。[站点可靠性工程师](./roles.md#role-7)主责。

以上次评议为界，按[评议办法](#aws-l351)核主干提交、合入请求、流水线、开关状态和架构偏差。若只移植部分提交，逐一追到实际收到变更的分支。

按服务或组件分组，区分常规、较高风险和紧急变化。标出新告警、迁移、开关调整、依赖、应更新的部署手册及须通知的对象。值守人员可据此排查，发布和支持人员据此准备说明。判断某位用户是否已用上这版，还要查[实际开放情况](../chapters/acceptance.md#exposure)。

**加速安排。** 可由合入请求评议覆盖。

[原卡 reviewed change log](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/reviewed-change-log.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/build.md#L276-L288)

## 验证 {#verify}

用户参加过试用，能够据此把服务开放给整批客户吗？先分清[用户验收组织与结果](#aws-l491)、[用户验收或试用签认](#aws-l484)与[首批开放人群获批](#aws-l473)。同一批用户可以在三处出现，三项工作的责任人、证据和决定范围各不相同。判断实际开放到了哪一步，还须核对[真实可用范围](../chapters/acceptance.md#exposure)。

下面二十二件工作产物和七项实际结果按 [AWS 固定流程表](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L472-L500) 的行号定位。先核候选版本、受检环境和适用承诺，再选用有关证据。加速安排沿用该样例首轮产品的适用条件，具体工作仍按有效约定执行。

### 面向开放的综合就绪评估（L472） {#aws-l472}

工作产物（Artifact）。[产品发起人](./roles.md#role-1)主责。

产品发起人拿到[功能就绪评估](#aws-l482)后，还须汇合性能、安全与无障碍报告、运行就绪与用户验收签认、合规决定及[进展材料](#aws-l499)。逐项写出功能、非功能要求、安全、运行、文档、市场推出和支持的量化状态，附受检范围与证据。

哪一群人可以先用？列出影响这批人的已知问题、谁已接受哪些风险、还有谁须在何时补齐什么。说明对首批选择和逐步扩围的把握，建议继续、调整或推迟。即使建议继续，产品负责人和发布经理仍要核对获批范围与实际窗口。

**加速安排。** 可用一页红黄绿分级说明各方面状态，保留分级依据。

[原卡 launch-readiness assessment](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/launch-readiness-assessment.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/verify.md#L15-L27)

### 首批开放人群获批（L473） {#aws-l473}

实际结果（Outcome）。[产品发起人](./roles.md#role-1)主责，[产品负责人](./roles.md#role-2)共同承担。

用户验收或试用结果支持开放时，先核销售和支持团队能服务哪些人。参加过[用户验收](#aws-l492)的人，未必就是首批服务对象。

产品发起人与产品负责人共同批准首批名单或入选条件，说明选择理由、扩到下一批的判据、何时退出及怎样回退。发布与支持团队据此核实际对象。名单获批后，要另查哪些人已经得到服务。

**加速安排。** 试用范围很小时，可明确列出获准参与的用户。

[原卡 approved launch cohort](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/outcomes/approved-launch-cohort.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/verify.md#L43-L57)

### 开放日期承诺（L474） {#aws-l474}

实际结果（Outcome）。[产品发起人](./roles.md#role-1)主责，[发布经理](./roles.md#role-11)共同承担。

综合评估支持推进，生产就绪评议正在进行或已经完成。各方都说“周五上线”，若时区不同，值守团队可能早已交班。

产品发起人与发布经理就日期、时区和生效窗口作出承诺，明确哪些条件允许延期、谁有权决定。销售、支持和运行团队用同一窗口安排收尾。到了约定时刻仍要查[开放是否实际发生](../chapters/acceptance.md#exposure)。

**加速安排。** 样例要求明确日期，首轮也要协调各方到岗。

[原卡 committed launch date](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/outcomes/committed-launch-date.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/verify.md#L58-L72)

### 已知问题与风险接受决定（L475） {#aws-l475}

实际结果（Outcome）。[产品发起人](./roles.md#role-1)主责，[产品负责人](./roles.md#role-2)、[安全与合规专业](./roles.md#role-6)共同承担。

验证完成且缺陷已有分类处置，再逐个问“如果现在开放，哪些客户会遇到什么问题？”核严重程度与影响，实查替代办法、告知或监测措施是否已落实。

产品发起人、产品负责人和安全与合规方分别在权限内明确接受哪些风险，给出适用范围与计划修复时间。发布经理据此核对首批范围，支持人员据此解释限制。把缺陷排到下月修复，本身不能证明有人接受了本月的风险。

**加速安排。** 带已知问题开放时须有明确决定。

[原卡 approved known-issues & risk acceptance](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/outcomes/approved-known-issues-risk-acceptance.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/verify.md#L28-L42)

### 面向市场和分析师的预先说明（L476） {#aws-l476}

实际结果（Outcome）。[产品发起人](./roles.md#role-1)主责，[销售与市场专业](./roles.md#role-13)共同承担。

产品定位和发布说明已经准备好，对外表述已获法务认可。依约定的禁发期限和解禁条件，向选定的分析师、媒体及可供引用的客户说明。

记录实际听取说明的人、反馈和由此调整的表述。产品发起人与销售和市场人员确认沟通已经完成，供公开沟通时核用。只有发送名单，还不知道谁听到了哪一版说明。

**加速安排。** 仅作私下试用时可省。

[原卡 warmed market & analyst briefings](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/outcomes/warmed-market-analyst-briefings.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/verify.md#L73-L87)

### 界面视觉质量报告（L477） {#aws-l477}

工作产物（Artifact）。[界面与用户体验设计师](./roles.md#role-4)主责。

在已核实的预发布环境，对照获准的视觉稿、规格、原型、设计系统与无障碍发现，逐屏或逐组件走过加载、空内容、正常与出错状态。在响应式断点两侧重看同一条提示。

并列预期和实际，附证据与严重程度。核颜色、间距、动效、交互和适用语言下的文案长度。指出哪处偏差影响辨认或操作，由谁整改，供开发人员修订和测试人员复查。

**加速安排。** 工具型、纯接口或仅供内部使用的产品可省此报告。

[原卡 visual QA report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/visual-qa-report.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/verify.md#L120-L132)

### 安全测试报告（L478） {#aws-l478}

工作产物（Artifact）。[安全与合规专业](./roles.md#role-6)主责，[质量与测试人员](./roles.md#role-10)共同承担。

在已确认的预发布环境，依据安全测试计划、威胁模型、适用法规和构建期扫描结果，逐项核实威胁覆盖及要求对应的控制。列明范围、方法和日期，标出未检部分。

每项发现附严重程度、通用漏洞评分或约定评分和可利用性证据。区分已修、已接受与推迟，附修复后复测结果。合规方据此核控制是否满足，尚待决定的问题转交有权者。

**加速安排。** 对外服务或涉及敏感数据时须有报告，其余情形可用平台扫描。

[原卡 security test report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/security-test-report.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/verify.md#L165-L177)

### 韧性测试结果（L479） {#aws-l479}

工作产物（Artifact）。[站点可靠性工程师](./roles.md#role-7)主责，[质量与测试人员](./roles.md#role-10)共同承担。

在接近生产的已确认环境，按架构、集成关系与威胁模型挑选失效场景。对照服务目标、灾难恢复承诺与手册，记录故障前、中、后的信号。

告警何时到达？自动降级保住哪些服务？从故障发生量到约定业务恢复，和目标比较。列出缺陷整改状态、剩余风险的负责人及缓解办法，交[生产就绪评议](#aws-l481)。

**加速安排。** 可选一个代表最坏情况的故障注入或负载场景。

[原卡 resilience test results](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/resilience-test-results.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/verify.md#L196-L208)

### 迁移手册演练结果（L480） {#aws-l480}

工作产物（Artifact）。[开发人员](./roles.md#role-9)主责，[站点可靠性工程师](./roles.md#role-7)共同承担。

对照迁移计划、部署手册、数据模型和集成关系，在已确认的预发布环境装入有代表性的数据。注明数据规模与分布，按变更约定开启监测，逐步记录命令执行结果和耗时。

用核验查询及其结果证明数据仍然正确，实际演练回退，核性能、资源用量和窗口。列明投产前须修订的步骤，供发布人员重排执行与回退时间。

**加速安排。** 涉及数据迁移时须演练，无迁移可省。

[原卡 migration runbook validation](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/migration-runbook-validation.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/verify.md#L282-L294)

### 生产就绪评议签认（L481） {#aws-l481}

实际结果（Outcome）。[站点可靠性工程师](./roles.md#role-7)主责，[架构师](./roles.md#role-5)、[发布经理](./roles.md#role-11)共同承担。

已有可核的预发布部署、故障注入或韧性测试结果、服务目标和操作手册。逐项核有人值守、能观测、会处置故障且可以回退。

保存评议清单、未结行动及站点可靠性工程师、发布经理、架构师各自的签认。能接手的判断供开放决策使用，谁从哪一刻实际接下哪些责任，另查[接管范围](../chapters/service.md#takeover)。

**加速安排。** 可精简为站点可靠性工程师与架构师共同确认手册。

[原卡 PRR sign-off](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/outcomes/prr-sign-off.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/verify.md#L222-L236)

### 功能就绪评估（L482） {#aws-l482}

工作产物（Artifact）。[质量与测试人员](./roles.md#role-10)主责，[安全与合规专业](./roles.md#role-6)共同承担。

按测试计划、需求和控制覆盖关系，把自动化套件状态、回归、性能、无障碍、安全测试及用户验收缺陷逐一归回功能。覆盖率和通过率分别列出，说明分母和空白。

逐项列出未结缺陷的严重程度、状态、负责人，以及修复后复测结果和剩余风险。给出就绪、有条件就绪或未就绪的建议，写明条件，便于发起人判断能否缩小范围。

**加速安排。** 可用完成定义清单和测试方同意推进的意见。

[原卡 readiness assessment](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/readiness-assessment.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/verify.md#L324-L336)

### 合规放行或暂缓决定（L483） {#aws-l483}

实际结果（Outcome）。[安全与合规专业](./roles.md#role-6)主责。

按合规计划取得适用控制的证据，核安全测试及审计材料。每项结论要能追到对应要求、证据及受检范围。

安全与合规方签署放行意见，或明确暂缓并说明理由。列出未结行动的负责人和期限。暂缓也是明确结果，不能把尚无人答复解释为同意。发布方按决定核能否继续。

**加速安排。** 适用监管要求时必需，其余情形可省。

[原卡 compliance go/no-go](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/outcomes/compliance-go-no-go.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/verify.md#L178-L192)

### 用户验收或试用签认（L484） {#aws-l484}

实际结果（Outcome）。[质量与测试人员](./roles.md#role-10)主责，[产品负责人](./roles.md#role-2)共同承担。

参与者已就绪并实际试用。将[各场观察](#aws-l491)与接受条件逐项比较，查明发现的问题已经修复、决定推迟，还是明确作为已知问题接受。

由有权的质量与测试人员、产品负责人就相应范围签认，保留逐项结论及仍有效的限制。试用报告中列有出席者，不能据此认定出席者已签认，更不能代替[风险接受](#aws-l475)。

**加速安排。** 可由有权的产品负责人确认试用结果。

[原卡 UAT/beta sign-off](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/outcomes/uat-beta-sign-off.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/verify.md#L363-L377)

### 性能测试报告（L485） {#aws-l485}

工作产物（Artifact）。[质量与测试人员](./roles.md#role-10)主责，[架构师](./roles.md#role-5)、[站点可靠性工程师](./roles.md#role-7)共同承担。

从生产流量预测推导请求组合、峰值与并发，说明首批人群会怎样使用。按测试计划在规模接近生产的已确认环境施加负载，用监测数据逐条核非功能要求和服务目标。

按关键旅程给出延迟分位数和吞吐、饱和曲线，说明到达极限时谁先受到什么影响。将实测值与目标并列，列出瓶颈和整改状态，供容量和扩围决定使用。

**加速安排。** 可集中验证首批实际负载，明确结果能支持的人群和规模。

[原卡 performance test report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/performance-test-report.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/verify.md#L311-L323)

### 无障碍审查报告（L486） {#aws-l486}

工作产物（Artifact）。[质量与测试人员](./roles.md#role-10)主责，[界面与用户体验设计师](./roles.md#role-4)共同承担。

依据适用法规、[设计期审查](#aws-l264)、规格和视觉稿，明确这次实物覆盖的页面、流程和符合目标，例如 WCAG 2.2 AA。在预发布环境列明实际使用的读屏软件与设备，核纯键盘、缩放下能否完成任务。

逐项标明对应的成功准则、严重程度、责任人和整改状态。保留遗留差距及无障碍声明草案，让对外说明与可证范围一致。

**加速安排。** 公开可访问时必需，其余情形按适用要求决定能否推迟。

[原卡 accessibility audit report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/accessibility-audit-report.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/verify.md#L298-L310)

### 回归测试结果（L487） {#aws-l487}

工作产物（Artifact）。[质量与测试人员](./roles.md#role-10)主责。

按原卡约定，在已确认且接近生产的预发布环境，对确切发布候选运行完整回归套件。按计划和需求覆盖表检查每条接受条件，结合用户验收后的修复补查受影响路径。

记录构建标识、分领域通过和失败情况及趋势，附日志、截图或追踪记录。新回归要有责任人和处理状态，波动用例要有隔离决定。一次用例触及了某项条件，还要看观察结果是否符合它。

**加速安排。** 原卡要求套件通过。只跑改动部分不能满足这项约定。

[原卡 regression test results](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/regression-test-results.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/verify.md#L337-L349)

### 经确认的预发布环境（L488） {#aws-l488}

工作产物（Artifact）。[发布经理](./roles.md#role-11)主责，[质量与测试人员](./roles.md#role-10)共同承担。

依已有环境和可重复部署的流水线，按集成图、测试数据方案及迁移演练结果部署实际候选。记下构建标识、相对生产目标的配置差异和已装入的代表性数据。

逐一验证集成端点，记录冒烟测试结果，确认监测与告警已启动，且消息确实抵达指定渠道。将环境差异交给使用测试结论的人，说明哪些结果不能外推到生产。

**加速安排。** 正式投产前须实际部署候选。

[原卡 validated staging environment](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/validated-staging-environment.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/verify.md#L394-L406)

### 稳定的构建部署流水线（L489） {#aws-l489}

工作产物（Artifact）。[发布经理](./roles.md#role-11)主责。

在规划时建成的流水线上，结合变更评议、安全控制、预发布部署、操作手册和迁移演练，核最近一段时间的成功率、平均耗时与异常。

检查推进条件能否取到安全、回归和生产就绪证据。重建同一候选，端到端演练回退并计时。保留异常和修复摘要，标明开放窗口的负责人及值守安排，供发布经理判断能否重复交付。

**加速安排。** 首次开放也须能重复部署。

[原卡 stable build/deploy pipeline](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/stable-build-deploy-pipeline.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/verify.md#L381-L393)

### 实测核对过的文档（L490） {#aws-l490}

工作产物（Artifact）。[技术写作者](./roles.md#role-12)主责，[质量与测试人员](./roles.md#role-10)共同承担。

[自动生成的接口参考文档](#aws-l409)写着“已受理”，用户指南却写“已取消”。技术写作者和质量与测试人员带着功能说明、指南、接口参考和发布说明草稿，在预发布环境依文档走通正常与出错流程。核对屏幕提示、报错、设计用语和实际业务结果。

逐份标明核对状态，附操作步骤、截图与观察。将错误文字、走不通的操作和过期引用交给对应责任人，记下整改办法和适用语言的本地化进度。开发人员可以重新生成接口说明，修改后的指南仍要对着这一版实物复查。

**加速安排。** 可只核项目说明（README）与简短用户提示。

[原卡 verified docs](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/verified-docs.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/verify.md#L410-L422)

### 用户验收组织与结果（L491） {#aws-l491}

工作产物（Artifact）。[业务分析师](./roles.md#role-3)主责。

业务分析师取得参与名单、预发布环境和数据后，按可测条件和追踪关系安排用户做任务。将场景对到收益和关键指标，注明纳入与排除的范围及求助路径。

逐场保留过程、观察与问题，区分范围内缺陷和新请求，指出运行团队要调整的流程。按参与群体列明签认状态，交测试方和产品负责人核对。[实际签认](#aws-l484)须另有依据。

**加速安排。** 试用用户可自行开展时，可省单独协调记录。

[原卡 UAT coordination & results](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/uat-coordination-results.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/verify.md#L104-L116)

### 已招募的用户验收群体（L492） {#aws-l492}

工作产物（Artifact）。[客户支持与客户成功专业](./roles.md#role-14)主责，[销售与市场专业](./roles.md#role-13)共同承担。

按发起人与产品负责人认可的方向，结合画像、受影响人群和支持能力，与销售和市场人员一起招募。名册要能看出覆盖哪些细分群体，哪些尚未参加。

依获法务认可的条款签妥试用、保密和数据处理协议。逐人核访问与资源开通、培训、文档和频道邀请，说明预期参与方式、升级渠道和支持覆盖。能参加试用与[获准首批使用](#aws-l473)分别核对。

**加速安排。** 已明确参与人群时可省招募环节。

[原卡 recruited UAT cohort](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/recruited-uat-cohort.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/verify.md#L426-L438)

### 已分类处置的用户验收缺陷（L493） {#aws-l493}

工作产物（Artifact）。[质量与测试人员](./roles.md#role-10)主责，[开发人员](./roles.md#role-9)共同承担。

从用户验收记录还原现象、步骤与环境，注明能否复现、严重程度和证据。依分级规则，对照漏洞处置、集成测试中的重复项以及产品负责人的范围判断，排定优先次序。

逐项写明修复、推迟、接受或不修的理由。范围内事项列负责人和目标修复日，已修项列复测状态，延期项连到待办。测试与产品人员据此判断哪些问题仍会影响签认。

**加速安排。** 可只保留按优先次序排列的未结缺陷清单。

[原卡 triaged UAT defects](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/triaged-uat-defects.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/verify.md#L350-L362)

### 收益衡量就绪报告（L494） {#aws-l494}

工作产物（Artifact）。[业务分析师](./roles.md#role-3)主责。

按已批准的收益计划和关键指标定义，对照[遥测实测结果](#aws-l495)，逐项核指标接入、数据通路、开放前基线与复查安排。附事件发出证据及基线实值。

与财务和指定数据负责人确认归因方法，列出缺口、补救和运行期复查节奏。能计算成功率，还要有可比的[观察范围](../chapters/operation.md#denominators)，才能讨论变化。收益是否兑现须待运行结果。

**加速安排。** 运行阶段可直接实时衡量收益时，可省这份报告。

[原卡 benefits-readiness report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/benefits-readiness-report.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/verify.md#L91-L103)

### 经验证的关键指标遥测（L495） {#aws-l495}

工作产物（Artifact）。[站点可靠性工程师](./roles.md#role-7)主责，[开发人员](./roles.md#role-9)共同承担。

依据遥测计划、指标定义和收益重点，在预发布环境运行已埋点的代码。逐项比较约定与观测到的事件结构，沿发出、采集、转换、存储追到实际数据，试算指标。

对照数据模型与隐私分级，核采样、留存和个人信息处理。在代表性负载下查数据量及成本，列出缺陷与整改状态。若一类失败请求从未发出事件，就要把这个缺口交给使用指标的人。

**加速安排。** 首轮产品评价依赖真实数据，须核实际采集。

[原卡 verified KPI telemetry](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/verified-kpi-telemetry.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/verify.md#L209-L221)

### 架构验证报告（L496） {#aws-l496}

工作产物（Artifact）。[架构师](./roles.md#role-5)主责。

按架构决定逐组件检查实际部署，对照集成图核各对接点和数据模型、结构。把建设期发现的偏差与预发布实况、性能、韧性、安全测试及遥测证据放在一起查。

对性能、规模、可用性与安全逐项用实测支持结论。列出偏离哪项决定、相关风险是否已获接受、开放前必须整改什么，交架构和发布人员跟进。

**加速安排。** 由小组自行开展架构评议时可省独立报告。

[原卡 architecture validation report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/architecture-validation-report.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/verify.md#L149-L161)

### 架构风险报告（L497） {#aws-l497}

工作产物（Artifact）。[架构师](./roles.md#role-5)主责。

从架构验证、性能和韧性结果、建设期偏差、事件预案、技术支撑待办及技术债，找出开放后仍可能发生的情境。逐项说明影响范围，对影响和发生概率评分。

写明缓解办法、应急预案、开始观察的条件与对应告警，列出后续整改待办及对外部团队和供应商的依赖。运行方据此准备响应，是否[接受已知风险](#aws-l475)仍由有权者决定。

**加速安排。** 风险登记册已完整涵盖时，可省独立报告。

[原卡 architectural risk report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/architectural-risk-report.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/verify.md#L136-L148)

### 验证执行计划（L498） {#aws-l498}

工作产物（Artifact）。[项目经理](./roles.md#role-8)主责。

依测试和安全测试计划、非功能要求、进度基准与迭代安排，排出功能、性能、安全、用户验收、无障碍和韧性测试。两组人员同时需要同一环境时，写清谁先用、谁能协调替代资源，核实外部依赖。

留出修复窗口和复测轮次，标明就绪评估、生产评议、合规决定、是否放行和日期决定的时间点。逐项写出责任人与升级路径，便于发生延期时判断哪一项决定缺了依据。

**加速安排。** 可用一张按时间列明测试内容的清单。

[原卡 verify execution plan](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/verify-execution-plan.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/verify.md#L266-L278)

### 开放准备进展材料（L499） {#aws-l499}

工作产物（Artifact）。[项目经理](./roles.md#role-8)主责。

按执行计划汇合功能就绪、安全、性能、生产评议、合规、用户验收、缺陷处置和回归证据。分功能、性能、安全、运行、文档、市场及支持列出红黄绿状态。

标出签认负责人、状态与日期，主要缺陷和风险由谁处理，哪个决定何时需要什么成果。明确这次向各方请求的动作、总体建议及对日期的把握，供发起人作[综合评估](#aws-l472)。

**加速安排。** 没有相应治理受众时可省。

[原卡 launch-readiness status pack](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/launch-readiness-status-pack.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/verify.md#L253-L265)

### 缺陷状态与分类处置安排（L500） {#aws-l500}

工作产物（Artifact）。[项目经理](./roles.md#role-8)主责。

根据分级与升级规则，把用户验收缺陷、回归失败、漏洞处置和就绪评估中的问题放到同一处核对。确定分类会议的频率与主持人，按严重程度规定处置时限和升级条件。

写明哪些角色有权决定立即修复、延期或接受。持续跟踪流入量、关闭率和积压时长，明确哪些已知问题在什么条件下可以带入开放。看板上的状态还要能追到实际决定。

**加速安排。** 可共用一块缺陷看板。

[原卡 defect status & triage cadence](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/defect-status-triage-cadence.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/verify.md#L240-L252)

## 开放 {#launch}

[首批开放人群获批](#aws-l473)，这一批人就能用了吗？先看证据是否[足供评议](#aws-l546)，再查[是否放行](#aws-l547)、[哪一版已部署](#aws-l551)和[哪些路径已在生产环境验证](#aws-l552)。回到[真实可用范围](../chapters/acceptance.md#exposure)，用当时的入口、身份、权限和实际业务结果核对具体用户能否取用，继续观察谁在持续使用。

下列二十二件工作产物和九项实际结果以 [AWS 固定流程表](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L536-L566) 的行号定位。加速安排说明原样例怎样裁剪首轮交付。执行时仍以适用的法律、合同、承诺和实际授权为准。

### 董事会与投资人发布说明（L536） {#aws-l536}

工作产物（Artifact）。[产品发起人](./roles.md#role-1)主责。

董事会关心的是原先那笔投入还有多少根据。沿获批商业论证和最新复估，重述要解决的问题、选择这项投入的理由和战略理由。把已开放、延期和下一步分开，交代定价、经营方式及未来一至四个季度采用增长预期所依赖的假设。

用[发布前指标基线](#aws-l549)说明董事会该看哪些数、何时再看。把主要风险、缓解措施、必要时怎么回退和需要董事会支持的事项写在一起，供下一次投入判断使用。

**加速安排。** 无需提请董事会关注的发布可省。

[原卡 board/investor launch narrative](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/board-investor-launch-narrative.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/launch.md#L28-L40)

### 内部发布通告（L537） {#aws-l537}

工作产物（Artifact）。[产品发起人](./roles.md#role-1)主责。

从[生产环境验证](#aws-l552)和[版本说明](#aws-l550)核实谁现在可以用什么。向全体员工点明交付团队和个人，逐个职能讲清当天需要采取的行动，给出客户材料、支持手册和版本说明的实际入口。

销售与支持负责人据此向当班人员交代观察哪些指标、在哪里看、异常交给谁。对外开放范围改变时，内部说明也要和客户收到的版本相符。

**加速安排。** 一条面向全公司的短消息或邮件即可。

[原卡 internal launch announcement](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/internal-launch-announcement.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/launch.md#L41-L53)

### 发布当天的实时状态（L538） {#aws-l538}

实际结果（Outcome）。[产品发起人](./roles.md#role-1)主责。

发起人和发布团队在开放窗口能否同时看到服务目标、错误、延迟和客户采用信号？从[经验证的关键指标遥测](#aws-l495)追到已接通的[实时看板](#aws-l562)，核对覆盖的人群、时间和访问权限。

能在现场依据这些信息作决定，这项结果才成立。没有客户活动，先查数据是否延迟或漏采，再判断客户是否确实没有使用。信号可见与指标正常是两项判断。

**加速安排。** 必须有人在开放时观察实际表现。

[原卡 live launch-day status](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/live-launch-day-status.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/launch.md#L69-L83)

### 继续或回退决定（L539） {#aws-l539}

实际结果（Outcome）。[产品发起人](./roles.md#role-1)主责，[发布经理](./roles.md#role-11)共同承担。

部署已执行，现场能看见[实际信号](#aws-l538)，回退手册也已演练。对照触发条件及允许影响的范围，明确是继续并集中保障，还是启动恢复。记录决定时刻、信号和依据。

保存传给团队和客户的消息，指明谁负责向前修复或恢复。决定回退后，恢复到了哪个版本、哪些客户的业务仍需补救，须另查执行结果。

**加速安排。** 必须明确遇到问题时如何取舍。

[原卡 continue/rollback decision](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/continue-rollback-decision.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/launch.md#L54-L68)

### 分析师意见与媒体报道（L540） {#aws-l540}

工作产物（Artifact）。[产品发起人](./roles.md#role-1)主责，[销售与市场专业](./roles.md#role-13)共同承担。

沿[面向市场和分析师的预先说明](#aws-l476)追到正式公告与实际报道。按场次记参与者及主要反馈，按媒体记覆盖量、倾向、禁发约定和刊发时间。逐条注明引语是否已获准再用。

销售人员要引用报道时，应能从这里找回原话及许可。发现描述失实，保留勘误对象、处理进展和后续沟通机会，避免旧说法继续流入推广材料。

**加速安排。** 不公开宣布时可省。

[原卡 analyst/press coverage](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/analyst-press-coverage.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/launch.md#L15-L27)

### 团队贡献与有效做法（L541） {#aws-l541}

实际结果（Outcome）。[产品发起人](./roles.md#role-1)主责。

发布执行后，指出哪些团队和个人做了什么，把认可实际传达给他们，并简记对本次交付有帮助的做法及其发生条件。可从已经送达的消息或实际表彰及相应记录核实。

后来团队借用经验时，还要比较当时的人员、风险和条件。一次成功的处置能提示下一次怎样准备，适用性仍须另判。

**加速安排。** 小组已自行庆祝时可省去单独安排。

[原卡 recognized team & captured wins](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/recognized-team-captured-wins.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/launch.md#L84-L98)

### 回退安全性确认（L542） {#aws-l542}

实际结果（Outcome）。[架构师](./roles.md#role-5)主责。

对照[迁移演练](#aws-l480)和实际试过的回退手册，逐场景验证旧程序、配置和数据能否一起恢复。架构师书面说明各次迁移的可逆性，保留端到端演练结果，逐项列出不可逆变化和相应补救。

程序切回旧版后，已按新规则受理的数据怎么办？这份确认应让发起人知道哪些条件下可安全回退。是否现在执行仍取决于[现场决定](#aws-l539)。

**加速安排。** 首个版本也必须有回退保障。

[原卡 rollback safety sign-off](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/rollback-safety-sign-off.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/launch.md#L177-L191)

### 发布期间的架构信号（L543） {#aws-l543}

工作产物（Artifact）。[架构师](./roles.md#role-5)主责。

把架构约束、性能和韧性实测、容量假设转成现场观察项。为延迟分位数、排队滞后、数据库争用、缓存命中率或合作方接口错误率逐项写出阈值及其依据，标明哪些现象要到生产环境才能首次观察。

每项信号都连到可用的看板与告警去向，写清触发后由谁采取什么行动。发布经理和站点可靠性工程师据此解释异常，向决定人说明继续扩围的风险。

**加速安排。** 已有指标和遥测看板覆盖时可合用。

[原卡 architectural launch signals](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/architectural-launch-signals.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/launch.md#L164-L176)

### 发布现场执行安排（L544） {#aws-l544}

工作产物（Artifact）。[项目经理](./roles.md#role-8)主责。

以部署手册、回退方案、值班安排和沟通计划为依据，把开放前后的步骤按相对时间排好。每一步标出执行者，值班表列出轮班和沟通渠道，注明何时通知团队和客户。

把[是否开放](#aws-l547)与部署后[继续或回退](#aws-l539)分列，各自写明决定人。遇到异常能找到回退授权与操作步骤，集中保障人员也能查到何时可以退出。

**加速安排。** 一页时间表即可。

[原卡 launch run-of-show](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/launch-run-of-show.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/launch.md#L242-L254)

### 发布沟通执行记录（L545） {#aws-l545}

工作产物（Artifact）。[项目经理](./roles.md#role-8)主责。

按[现场安排](#aws-l544)把每条计划消息的受众、负责人、渠道、预定时刻和批准情况落到同一记录。涉及对外说法时，保留适用的法务或产品市场签认。

发送后补入实发时刻、偏差、发送内容快照或原版链接，串起当天的修订与更正。据此可查哪条消息何时发往哪批人。具体送达、阅读及采取行动各需相应证据。

**加速安排。** 仅限受邀试用时可省。

[原卡 executed launch comms](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/executed-launch-comms.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/launch.md#L229-L241)

### 开放决策材料（L546） {#aws-l546}

实际结果（Outcome）。[项目经理](./roles.md#role-8)主责。

验证结束后，项目经理从[开放准备进展材料](#aws-l499)和实际候选出发，列出未结事项及负责人，把每项风险与缓解措施、回退办法配对。支持、运行和沟通各方分别说明准备到了哪一步。

这里要确认的是证据已足以让决定人取舍。仍有风险可以提交评议，只要决定人看得清影响和处置责任。材料备齐后，仍须另查[是否获准开放](#aws-l547)。

**加速安排。** 产品负责人和技术负责人能直接沟通作出判断时，可省独立材料，仍须明确决定。

[原卡 go/no-go decision package](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/go-no-go-decision-package.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/launch.md#L255-L269)

### 是否开放的决定（L547） {#aws-l547}

实际结果（Outcome）。[产品负责人](./roles.md#role-2)主责，[产品发起人](./roles.md#role-1)、[发布经理](./roles.md#role-11)共同承担。

取回[开放决策材料](#aws-l546)、[合规决定](#aws-l483)和[生产就绪评议签认](#aws-l481)，对准获批人群、确切版本和窗口。产品负责人在实际授权范围内组织评议，结合发起人和发布经理的判断，写明放行、暂缓或附条件放行及其理由。

附有条件时，谁来核实哪一条、满足后允许开放到哪里？逐项写下保留意见和各结果触发的沟通，让执行方明确照常部署、延期或取消。决定已作出并不能证明[部署已执行](#aws-l551)。

**加速安排。** 必须明确决定是否发布。

[原卡 go/no-go decision](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/go-no-go-decision.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/launch.md#L102-L116)

### 法律许可（L548） {#aws-l548}

实际结果（Outcome）。[安全与合规专业](./roles.md#role-6)主责，[产品负责人](./roles.md#role-2)共同承担。

依据合规就绪评议和实际[定价与套餐方案](#aws-l558)，核对合同、条款和监管要求。取得明确的书面法律意见，界定适用范围与限制，逐项说明阻止开放的问题是否解除。仍有阻断的范围不能放行。其余未结事项列出责任人和期限。

同一产品在某个地区、套餐或客户合同下获准销售，换一个条件时应重新核对。法律意见解决适用法律问题，仍需结合其他准备证据决定是否发布。

**加速安排。** 受监管或有合同要求时必须取得，否则原卡允许跳过。

[原卡 legal approval](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/legal-approval.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/launch.md#L195-L209)

### 发布前指标基线（L549） {#aws-l549}

工作产物（Artifact）。[业务分析师](./roles.md#role-3)主责，[产品负责人](./roles.md#role-2)共同承担。

沿[指标定义](#aws-l171)、[遥测实测](#aws-l495)与商业论证，选择发布前最后一个可比的稳定时段。逐项保存定义、公式、来源系统、观察窗口、样本量和原值，列明数据局限与排除项。

商业论证关注哪些人群、地区或套餐，就分别保存相应基线和目标变化轨迹。上线后在[实时看板](#aws-l562)并列同口径数值，才能判断观察到的差异是否值得追查。

**加速安排。** 必须保留，才能衡量推出后的变化。

[原卡 pre-launch metrics baseline](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/pre-launch-metrics-baseline.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/launch.md#L120-L132)

### 版本说明（L550） {#aws-l550}

工作产物（Artifact）。[发布经理](./roles.md#role-11)主责。

用户决定是否升级，先要知道此说明适用的版本、日期与部署范围。从实际制品清单、文档和缺陷处置结果核出新增和改进项，链接操作说明，把修复对应到问题编号。

对不兼容变化写明迁移办法和弃用时间，对已知问题列出绕行办法与预计处理时间，适用时说明安全修补和监管影响。客户及支持人员应能据此判断自己的版本还要做什么。

**加速安排。** 必须保留，最简可用一句话说明首版提供了什么。

[原卡 release notes](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/release-notes.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/launch.md#L305-L317)

### 生产部署记录（L551） {#aws-l551}

工作产物（Artifact）。[发布经理](./roles.md#role-11)主责。

依据[放行决定](#aws-l547)、变更批准和[回退安全性确认](#aws-l542)，按部署手册执行发布，将流水线制品清单与生产实物逐项核对。记录版本、服务、镜像和迁移，逐环境、逐批次记下部署时刻、开关实值和已执行迁移的可逆性。

留下部署后的冒烟测试、健康检查结果及发布经理、站点可靠性工程师和值班工程师的签认，供排障和[生产环境验证](#aws-l552)取用。这份记录只能说明当时的运行组合。制品已经运行而某批客户的开关仍关闭，两件事可以同时成立。

**加速安排。** 必须实际部署。

[原卡 released product in production](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/released-product-in-production.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/launch.md#L318-L330)

### 生产环境验证（L552） {#aws-l552}

工作产物（Artifact）。[质量与测试人员](./roles.md#role-10)主责，[发布经理](./roles.md#role-11)共同承担。

拿[生产部署记录](#aws-l551)确认当前版本和波次，用获准的生产测试账号及合成数据走过关键用户路径。逐个核对上下游集成的健康状态，抽查关键指标事件是否真正发出。

逐场景记录时刻和通过或失败，标出缺陷严重度、向前修复或回退的建议，取得测试负责人的签认。测试账号能走通的路径，对目标客户还要核[实际开放范围](../chapters/acceptance.md#exposure)、权限和取用结果。

**加速安排。** 必须验证产品在生产环境中确实可用。

[原卡 production validation](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/production-validation.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/launch.md#L289-L301)

### 发布窗口趋于稳定（L553） {#aws-l553}

实际结果（Outcome）。[发布经理](./roles.md#role-11)主责，[站点可靠性工程师](./roles.md#role-7)共同承担。

部署后进入集中保障，先确定观察起止和交回日常值守的条件。汇总这段时间的服务目标与实测表现，逐件记录异常、严重程度及解决状态，核对约定的退出条件是否已经满足。

只有退出标准得到确认，才有依据结束集中保障。谁接下未结问题、何时开始日常值守，还要回到实际交接查清。

**加速安排。** 可缩为短期集中保障并安排一名人员值守。

[原卡 stabilized launch window](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/stabilized-launch-window.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/launch.md#L331-L345)

### 功能说明（L554） {#aws-l554}

工作产物（Artifact）。[技术写作者](./roles.md#role-12)主责。

对照获准设计、界面文案、开发人员生成的[接口参考](#aws-l409)及[文档走查结果](#aws-l490)，逐个功能说明用途、前提、预期结果和版本。把设置步骤与相应截图或代码放在一起，列明角色权限、配额、边界行为与已知限制。

给出做成一件事的完整例子和常用操作，让管理员能判断配置是否适用，客户支持人员也能指出失败发生在哪一步。

**加速安排。** 可集中在一处讲清能做什么和怎样使用。

[原卡 feature documentation](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/feature-documentation.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/launch.md#L349-L361)

### 用户指南（L555） {#aws-l555}

工作产物（Artifact）。[技术写作者](./roles.md#role-12)主责。

从使用者的实际任务和试用中常见的困难出发，在产品入口放上可达的入门说明。选出最重要的三至七项任务，从开始条件写到最后可辨认的结果，必要处链接[功能说明](#aws-l554)。

同一操作出现不同结果时，按可观察的征象分支排查，给出替代办法和求助去向。用术语解释、可检索的标题和稳定节锚，方便用户与客服直接回到相应步骤。

**加速安排。** 操作一目了然或仅供内部使用时可省。

[原卡 user guides](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/user-guides.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/launch.md#L362-L374)

### 市场推广材料（L556） {#aws-l556}

工作产物（Artifact）。[销售与市场专业](./roles.md#role-13)主责。

用实际能力、套餐和竞争资料说明产品给谁用、解决什么问题、为何值得选择。准备前线能取用的宣讲稿和可组合图页，按客户类型或场景提供单页说明，为主要竞争对象列出比较依据和应答办法。

把价格异议和常见疑问对应到当前条件与[演示材料](#aws-l561)，对外引用只采用[已获许可的说法](#aws-l540)。渠道伙伴拿到材料后应能辨认适用产品与客户范围。

**加速安排。** 不向外部推广时可省。

[原卡 marketing collateral](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/marketing-collateral.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/launch.md#L417-L429)

### 对外发布公告（L557） {#aws-l557}

工作产物（Artifact）。[销售与市场专业](./roles.md#role-13)主责。

围绕一句主要主张列出支撑证据，逐条标明法务、安全与合规审查状态。新闻稿中的客户、伙伴和内部发言人引述须与可用范围一致，公告主页链接到详细材料。

安排发布活动的形式、时刻、伙伴转发和禁发时限。核对公告、演示及套餐说法是否一致，再从[沟通执行记录](#aws-l545)查实际发布的内容和时间。

**加速安排。** 非公开发布时可省。

[原卡 launch announcement](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/launch-announcement.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/launch.md#L391-L403)

### 定价与套餐方案（L558） {#aws-l558}

工作产物（Artifact）。[销售与市场专业](./roles.md#role-13)主责，[产品发起人](./roles.md#role-1)、[产品负责人](./roles.md#role-2)共同承担。

从商业模式、定价比较和投资回报假设出发，逐档列明包含的能力和限制。按客户分组写清标价、底价、折扣权限，为每个销售单元（SKU）注明计费单位与用量计量办法。

说明试用、产品内自助转付费、免费层及促销条件，标明条款和披露的法律审查状态。涉及旧客户时交代迁移安排，让销售能报价、财务能结算、客户成功人员能解释原约如何延续。

**加速安排。** 尚未商业变现时可省。

[原卡 pricing & packaging plan](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/pricing-packaging-plan.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/launch.md#L430-L442)

### 销售及支持人员的培训结果（L559） {#aws-l559}

工作产物（Artifact）。[销售与市场专业](./roles.md#role-13)主责，[客户支持与客户成功专业](./roles.md#role-14)共同承担。

按销售、售前、业务拓展、客户成功及各级支持的任务编排课程。用真实套餐限制、演示脚本、已知问题和升级路径考查操作，记录每人的完成情况、分数、演示资格及竞争与异议处理测验结果。

结合手册演练和跟班记录，列出未达标者的补训安排。这里交出的依据是可供排班和开放评议查验的培训材料与考核记录，到岗后能否独立处理客户问题仍要看现场。

**加速安排。** 尚无销售或支持活动时可省。

[原卡 trained sales & support teams](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/trained-sales-support-teams.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/launch.md#L443-L455)

### 发布邮件与通知（L560） {#aws-l560}

工作产物（Artifact）。[销售与市场专业](./roles.md#role-13)主责。

根据版本说明、计费变化和沟通约定，按客户类型或套餐准备邮件与产品内提示。逐个受影响的入口备好状态页和变更窗口通知，迁移通知点明哪些客户须采取什么行动。

每类受众都有发送时刻和不应重复或不宜发送的条件，适用时另列伙伴与转售方。文稿准备妥当后，实际发送看[执行记录](#aws-l545)，用户是否完成迁移另查操作结果。

**加速安排。** 非公开发布时可省。

[原卡 launch announcement emails/notices](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/launch-announcement-emails-notices.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/launch.md#L378-L390)

### 演示环境与样例（L561） {#aws-l561}

工作产物（Artifact）。[开发人员](./roles.md#role-9)主责。

从宣讲脚本、接口约定和功能说明反推需要的权限与数据。准备隔离的演示租户，用覆盖主要用户与场景的样例数据，避开真实客户资料。安排售前和伙伴的访问范围。

逐步对照宣讲页走通流程，用重置与重新装载脚本恢复到指定初始状态。写明谁负责维护、多久更新一次，让下次演示能从已知状态重新开始。

**加速安排。** 不安排外部演示时可省。

[原卡 demo assets](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/demo-assets.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/launch.md#L273-L285)

### 发布关键指标实时看板（L562） {#aws-l562}

实际结果（Outcome）。[业务分析师](./roles.md#role-3)主责。

按已批准的[指标定义](#aws-l171)，逐项核对已验证的事件能否经[数据管道](#aws-l563)到达看板。需要分群时可核到相应人群，实时值与[发布前基线](#aws-l549)以相同口径并列。

要查的是决定人现在能否用生产数据判断变化。看板实时可见，即使显示结果低于目标，这项就绪结果也可以成立。是否达标以及变化因何发生仍是后续判断。

**加速安排。** 必须具备，作为评估依据。

[原卡 live launch KPI dashboard](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/outcomes/live-launch-kpi-dashboard.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/launch.md#L146-L160)

### 关键指标数据管道（L563） {#aws-l563}

工作产物（Artifact）。[站点可靠性工程师](./roles.md#role-7)主责，[开发人员](./roles.md#role-9)共同承担。

从[经验证的指标遥测](#aws-l495)追到采集、转换和存储。为每项指标列明事件结构与数据约定，按处理环节标出新鲜度、完整性和延迟的目标值及异常观察办法。

说明原始数据与汇总数据分别允许谁访问，备好能执行的回填和重放步骤。业务分析师看到看板数值突变时，能沿这条链判断是业务改变还是迟到、漏采或重复处理。

**加速安排。** 必须接通，确保看板有数据可用。

[原卡 connected KPI data pipeline](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/connected-kpi-data-pipeline.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/launch.md#L213-L225)

### 业务流程切换（L564） {#aws-l564}

工作产物（Artifact）。[业务分析师](./roles.md#role-3)主责。

对照现有和目标流程，逐个职能更新操作规程并说明差异。分团队、角色记录培训和权限核实情况，标明切换日期、并行期及例外如何处置。

新旧流程交替时，旧渠道尚在处理的事项由谁接？为每项已切换流程明确日常负责人，按切换记录核实交接和异常去向，不能只凭规程修订认定已切换。

**加速安排。** 业务流程不变时可省。

[原卡 rolled-out process changes](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/rolled-out-process-changes.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/launch.md#L133-L145)

### 正式运行的客户支持流程（L565） {#aws-l565}

工作产物（Artifact）。[客户支持与客户成功专业](./roles.md#role-14)主责。

把支持方案和已知问题落实到工单系统。核实产品路由与优先级规则已配置，标签分类可供后续分析，不同严重度、渠道对应的服务时限清楚。列出值班覆盖和通往工程人员及集中保障团队的升级路径。

从一线入口查到已发布的知识条目和常用回复，确认遇到无法自行解决的事项能够继续转交。流程已可用，具体客户的问题何时恢复仍须查相应工单与实际服务。

**加速安排。** 没有正式支持业务时可省。

[原卡 live support processes](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/live-support-processes.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/launch.md#L459-L471)

### 正式运行的销售流程（L566） {#aws-l566}

工作产物（Artifact）。[销售与市场专业](./roles.md#role-13)主责。

将获准的[定价与套餐](#aws-l558)落到客户关系和配置报价系统，核实产品、销售单元与价格目录已经生效。沿一次报价查模板、审批流程、特殊交易规则和折扣权限。

查明新销售单元的激励办法已签署生效，商机报表能单列这个产品，适用时核伙伴渠道配置。这些配置让销售可以按约交易，实际成交、收入确认及现金收回另有证据。

**加速安排。** 没有销售业务时可省。

[原卡 live sales processes](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/7-launch/artifacts/live-sales-processes.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/launch.md#L404-L416)

## 运行 {#operate}

服务已恢复，前一笔申请还能继续吗？从[事件调查](#aws-l609)查清当时发生了什么，沿[通报记录](#aws-l605)确认谁收到了消息，再从[解决记录](#aws-l627)查当事人能否接着办。若同类困难持续出现，沿[反馈趋势](#aws-l634)追到[业务评审决定](#aws-l632)，看谁实际决定了下一步。

以下三十四件工作产物和三项实际结果按 [AWS 固定流程表](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L604-L640) 定位。运行中多项工作并行或反复发生。加速安排说明样例在首轮怎样简化工作，采用时仍须履行适用的法律义务、服务约定和既有承诺。

### 运行表现评审（L604） {#aws-l604}

工作产物（Artifact）。[产品发起人](./roles.md#role-1)主责。

一项服务达到了月度目标，为什么还需要调整投入？逐服务对照目标、实测值和错误预算余量。把[监控与告警](#aws-l608)中的事件数量、严重度分布和平均恢复时间趋势放在一起看，辨认少数严重事件的影响。

对照计划审视成本和容量，结合复盘、架构健康、外部供应商和伙伴表现，列明主要可靠性风险、补救进展和仍需发起人裁决的取舍。将裁决带回[业务评审](#aws-l632)，让负责产品路线和服务保障的人知道哪些工作要调整。

**加速安排。** 小组例行评审已覆盖这些判断时，可合并进行。

[原卡 operational performance review](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/operational-performance-review.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/operate.md#L28-L40)

### 事件通报的批准与送达（L605） {#aws-l605}

实际结果（Outcome）。[产品发起人](./roles.md#role-1)主责。

开始响应事件后，按当时查明的范围说明谁受影响、原因已知到哪一步、正在采取什么措施、客户可以怎么办。保留草稿和核准稿。一级严重事件对外通报须先取得产品发起人批准，能查到批准人、时刻和对应版本。

**获准、发出和送达要分别取证。** 核对[通报发出后的送达情况](../chapters/service.md#notice)。对照核准稿核实实际发给谁、何时发、发了什么。按服务级别协议（SLA）的起算点和时限逐一查送达记录，确认受影响客户及时收到了准确通报。只有发送记录的对象仍待核实，不能计作已送达。另列触发的监管或法律通知及办理状态。

**加速安排。** 影响客户的事件必须处理通报，未发生这类事件时可省。

[原卡 approved incident comms](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/outcomes/approved-incident-comms.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/operate.md#L54-L68)

### 收入报告（L606） {#aws-l606}

工作产物（Artifact）。[产品发起人](./roles.md#role-1)主责，[销售与市场专业](./roles.md#role-13)共同承担。

从合同与客户管理记录追到账单和财务确认，按客群与套餐分别列年度和月度经常性收入、签约额、确认收入，解释账单与收入的差异。已签未履行的金额怎样处理，见[一笔钱要算几次](../chapters/operation.md#economics)。

跟踪期初同一批客户，分开收缩、流失和[增购](#aws-l624)，展示原有收入留存及叠加增购后的净留存。另列新客贡献。用商机覆盖、成交率、平均合同额和实际折扣解释偏差，分别对照最初商业论证和当前计划。

**加速安排。** 产品尚未变现时可省。

[原卡 revenue report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/revenue-report.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/operate.md#L41-L53)

### 毛利、获客成本与客户终身价值（L607） {#aws-l607}

工作产物（Artifact）。[产品发起人](./roles.md#role-1)主责，[业务分析师](./roles.md#role-3)、[架构师](./roles.md#role-5)共同承担。

把收入和服务成本放回同一期间、套餐与客群。将基础设施、支持、许可、支付处理分别计入相应成本，说明共享费用如何分摊。按渠道查获客成本及趋势，用续用和增购实绩估计客户终身价值，算出[靠毛利收回获客投入要多久](../chapters/operation.md#payback)。

回查商业论证中的留存和单位成本假设。分清折扣、支持负荷和扩容对毛利的影响，对照[容量预测](#aws-l637)列出主要改进办法，每一项指明负责人。

**加速安排。** 尚未变现时可省。

[原卡 margin & CAC/LTV report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/margin-cac-ltv-report.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/operate.md#L15-L27)

### 监控看板与告警（L608） {#aws-l608}

工作产物（Artifact）。[站点可靠性工程师](./roles.md#role-7)主责。

从服务承诺选观测点。逐服务展示延迟、可用性、资源饱和度和结果正确性。以相同窗口的服务水平目标计算错误预算消耗速率，让值班人员看出按当前速度还能支撑多久。核对架构里的外部服务和合作方是否也有健康信号。

每条告警注明严重程度、通知去向和处置手册，写清静默时段、去重与升级规则。用户报告和看板不一致时，先查[哪些人没有进入统计](../chapters/service.md#coverage)。

**加速安排。** 必须能监测服务是否正常。

[原卡 monitoring dashboards & alerts](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/monitoring-dashboards-alerts.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/operate.md#L304-L316)

### 事件调查报告（L609） {#aws-l609}

工作产物（Artifact）。[站点可靠性工程师](./roles.md#role-7)主责。

从最早的告警、用户报告或监测异常起，按协调世界时（UTC）列出每次操作、执行人和观察到的效果，包括没有奏效的缓解尝试。对照部署、配置、处置对话、工单和伙伴状态，量出哪些客户的哪些任务受影响、持续多久。

写清调查结束时已经恢复到哪一步，列出仍受阻的请求和待追查的事项，供[根因分析](#aws-l610)与[客户跟进](#aws-l627)使用。服务重新响应时，原请求可能仍在处理中，须另查[业务恢复范围](../chapters/service.md#recovery)。

**加速安排。** 发生事件时必需。

[原卡 incident investigation report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/incident-investigation-report.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/operate.md#L278-L290)

### 根因分析报告（L610） {#aws-l610}

工作产物（Artifact）。[站点可靠性工程师](./roles.md#role-7)主责，[架构师](./roles.md#role-5)、[开发人员](./roles.md#role-9)共同承担。

沿调查时间线向前追，查明配置、发布、迁移、架构和组织分工怎样共同造成了故障条件。用事发窗口的遥测、历史同类事件和威胁模型解释为何当时才发现、为何误报掩盖了信号、哪一步拖慢了缓解。

标明事件类别和复发情况。把技术、流程、组织上的促成因素分别连到有负责人和期限的改进行动。仅写最后一次操作，无法判断换一个人是否还会复发。

**加速安排。** 一级严重事件复盘必需，其他情形可省独立报告。

[原卡 root cause analysis report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/root-cause-analysis-report.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/operate.md#L330-L342)

### 事件复盘（L611） {#aws-l611}

工作产物（Artifact）。[站点可靠性工程师](./roles.md#role-7)主责。

面向未参加处置的工程人员，从[调查记录](#aws-l609)、[根因分析](#aws-l610)和当时的[客户通报](#aws-l605)还原影响与持续时间。用当事人当时能取得的信息解释检测与响应，说明哪些做法减小了损失、哪些条件妨碍了行动，避免归咎个人。

随文链接调查与根因原件。给每项改进指定负责人、到期日和当前状态，让下一次评审能查到落实情况。

**加速安排。** 达到团队约定的复盘门槛时必需。

[原卡 incident postmortem](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/incident-postmortem.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/operate.md#L291-L303)

### 灾难恢复测试结果（L612） {#aws-l612}

工作产物（Artifact）。[站点可靠性工程师](./roles.md#role-7)主责。

按预案实做恢复，标明服务、区域和数据集，逐步记下观察和偏离手册之处。测量从中断到恢复可用的耗时，对照恢复时间目标（RTO）。再查恢复到哪个数据时点，用可能损失的数据时间窗口对照恢复点目标（RPO）。

恢复后验证数据完整性，列明缺陷整改办法和下次演练日期。演练合格只说明受测条件下具备相应能力，某次中断中客户提交的事项是否保留，仍须核实原记录。

**加速安排。** 首轮数据损失风险可接受且无其他强制要求时可省。

[原卡 DR test results](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/dr-test-results.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/operate.md#L265-L277)

### 成本与容量报告（L613） {#aws-l613}

工作产物（Artifact）。[站点可靠性工程师](./roles.md#role-7)主责，[架构师](./roles.md#role-5)共同承担。

将供应商账单、预留和续期约定与使用监控核对，按服务、环境拆出计算、存储、出网、许可等开支。至少选一个能反映业务的分母，如每笔成功交易，观察单位成本的走势。

结合容量测试说明当前和预期增长下各有多少余量。用数据区分价格变化、业务量增长和资源浪费，为每项优化估算节省额并指定负责人，供[毛利复核](#aws-l607)使用。

**加速安排。** 小规模试用可先每周核看云账单。

[原卡 cost & capacity report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/cost-capacity-report.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/operate.md#L252-L264)

### 生产问题优先清单（L614） {#aws-l614}

工作产物（Artifact）。[站点可靠性工程师](./roles.md#role-7)主责。

汇合告警和错误预算消耗、事件、根因、客服升级、架构偏差与扫描结果。逐项说明症状、严重程度、客户影响、来源和已有变通办法，再决定先处理什么。

关联相应事件与复盘，提出负责人和目标版本。标记待办、处理中、已完成或暂缓，暂缓时留下理由。产品负责人可据此权衡修复与新需求。

**加速安排。** 可共用一块缺陷看板。

[原卡 prioritized prod issue log](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/prioritized-prod-issue-log.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/operate.md#L317-L329)

### 审计证据（L615） {#aws-l615}

工作产物（Artifact）。[安全与合规专业](./roles.md#role-6)主责。

从适用框架和控制要求反查审计期间的执行记录，每份证据指向至少一项控制及所属框架。沿权限复核、变更批准、依赖修补、备份恢复测试、漏洞扫描与整改，核实记录覆盖了哪些对象和时段。

列明安全培训及意识教育完成率，关联范围内每起事件的响应材料。把缺证的控制单列，交审计人员判断其影响，收齐文件本身不能给出[鉴证意见](#aws-l619)。

**加速安排。** 有适用审计要求时必需。

[原卡 audit evidence](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/audit-evidence.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/operate.md#L184-L196)

### 依赖项补丁落实情况（L616） {#aws-l616}

工作产物（Artifact）。[安全与合规专业](./roles.md#role-6)主责，[站点可靠性工程师](./roles.md#role-7)、[开发人员](./roles.md#role-9)共同承担。

以软件物料清单、组件和容器扫描、告警及漏洞通报核对生产实物。逐个漏洞列明通用漏洞编号（CVE）、严重度、受影响组件、修补状态、上线版本及部署日期。开发分支已更新，生产仍可能运行旧组件。

按实际经过时间核算修复时限达标情况。例外说明理由与补偿控制，未结项写明责任人和期限，供运行人员安排修补、审计人员查证。

**加速安排。** 已知漏洞必须处理。

[原卡 patched dependencies](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/patched-dependencies.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/operate.md#L210-L222)

### 安全监控告警（L617） {#aws-l617}

工作产物（Artifact）。[安全与合规专业](./roles.md#role-6)主责，[站点可靠性工程师](./roles.md#role-7)共同承担。

沿威胁模型检查检测覆盖，标明安全信息与事件管理、终端检测与响应、身份系统和应用防火墙的接入状态。逐类配处置手册，为每条规则指定严重程度和接收方。

逐条跟踪误报率和调校历史，记录当前告警分诊到哪一步。将复盘与权限复核发现的遗漏带回规则，辨认告警变少究竟源于风险下降还是观测缺失。

**加速安排。** 涉及敏感数据时必需，其余可先用平台默认设置。

[原卡 security monitoring alerts](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/security-monitoring-alerts.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/operate.md#L236-L248)

### 安全事件复盘（L618） {#aws-l618}

工作产物（Artifact）。[安全与合规专业](./roles.md#role-6)主责。

依响应手册和证据保全记录，在允许的披露范围内核告警、日志与调查结论。记录事件分类、受影响的数据及数据主体，按时间列出发现、遏制、清除与恢复的关键节点。

查明涉及哪些监管方、分别承担哪些通知义务以及履行状态。普通[客户通报](#aws-l605)不能代替法定披露。列出缺失或失效的控制，指定整改负责人和期限。

**加速安排。** 发生安全事件时必须开展。

[原卡 security incident postmortems](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/security-incident-postmortems.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/operate.md#L223-L235)

### 审计报告或鉴证意见（L619） {#aws-l619}

工作产物（Artifact）。[安全与合规专业](./roles.md#role-6)主责。

先读意见适用的系统、服务、地点和期间，再看审计人员据[哪些材料](#aws-l615)、用什么方法测试了哪些控制。逐项核对例外、管理层回应和带日期的整改承诺。

列明审计师意见，与上期鉴证对照。向客户答复尽调问题时，先确认其所用服务和期间是否落在意见范围内。

**加速安排。** 没有正式审计要求时可省。

[原卡 audit report / attestation](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/audit-report-attestation.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/operate.md#L197-L209)

### 访问权限复核结果（L620） {#aws-l620}

工作产物（Artifact）。[安全与合规专业](./roles.md#role-6)主责。

逐系统列出现有访问名单和复核频率，对照入职、调岗、离职记录及上次复核。每个账户由主管确认保留、变更或撤销，列出无主账号和异常权限及处置情况。

汇总期间内的特权使用、复核完成率和例外理由。调查事发时谁能操作，要把当时的生效权限与后来的复核结论分开。

**加速安排。** 简化时可按季度复核一次。

[原卡 access review results](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/access-review-results.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/operate.md#L171-L183)

### 客户启用记录（L621） {#aws-l621}

工作产物（Artifact）。[客户支持与客户成功专业](./roles.md#role-14)主责。

客户开通账号以后做成了什么？按用户类型或套餐定义[第一次取得有用结果](../chapters/operation.md#adoption)的标志，结合激活事件、用户旅程与支持记录，按批次比较从开始到取得价值用了多久。

逐个账户记录实际提供的引导，列出卡住的客户和原因，说明客户成功团队怎样接手、产品方怎样收到反馈。原卡称 activated customers，这里可查的是启用记录。仅有登录记录还不能判断用户是否受益。

**加速安排。** 可先列出确已登录并使用产品的人。

[原卡 activated customers](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/activated-customers.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/operate.md#L409-L421)

### 客户健康评分与风险名单（L622） {#aws-l622}

工作产物（Artifact）。[客户支持与客户成功专业](./roles.md#role-14)主责。

把启用和后续使用、工单量及情绪、净推荐值、账款、客户反馈和管理层参与情况放在一起。写清评分构成与权重，给范围内每个账户列出当期分数和变化方向，标出未来两个季度到期的续约。

风险账户要能查到客户成功经理、挽留行动的负责人、进展和下一步。同样的低分，使用受阻与账单争议需要不同的人接手。

**加速安排。** 客户少到能逐一掌握时可省。

[原卡 health scores & at-risk list](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/health-scores-at-risk-list.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/operate.md#L448-L460)

### 续约与增购商机（L623） {#aws-l623}

工作产物（Artifact）。[客户支持与客户成功专业](./roles.md#role-14)主责。

结合合同和[风险名单](#aws-l622)，逐户核对续约日期与金额、实际使用、反馈、双方高层支持人以及业务回顾周期和下次日期。每个增购机会估算年度经常性收入，标出把握程度及相应权重。

把成交障碍、产品诉求和一名负责人落到每个机会。预测时保留未加权金额和权重，签约后才有依据查[预期与实签的差距](#aws-l624)。

**加速安排。** 无商业销售活动时可省。

[原卡 renewal & expansion pipeline](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/renewal-expansion-pipeline.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/operate.md#L487-L499)

### 续约与增购签约结果（L624） {#aws-l624}

工作产物（Artifact）。[客户支持与客户成功专业](./roles.md#role-14)主责，[销售与市场专业](./roles.md#role-13)共同承担。

从原商机追到报价、合同和账单。续约列实签金额与期限，升级和增购列实际新增年度经常性收入。给出折扣理由，未续约的客户按原因编码，保留在原客群中。

分客户成功经理和客群比较预测与实际。这份签约记录用来重估留存和后续收入，确认多少收入还须查[收入报告](#aws-l606)。

**加速安排。** 无商业销售活动时可省。

[原卡 renewal & expansion bookings](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/renewal-expansion-bookings.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/operate.md#L474-L486)

### 成交与失单分析（L625） {#aws-l625}

工作产物（Artifact）。[销售与市场专业](./roles.md#role-13)主责。

从已结束的商机中按客群与交易规模比较成交、失单趋势。用客户原话、内部访谈和报价记录核实销售周期与价格影响，分别给成交和失单原因排序，附上支持判断的证据。

逐个竞争对手列出现次数和同场胜率，统计失单中提到的产品缺口及频次。产品负责人据此选取值得追查的机会，销售人员据此调整答复。

**加速安排。** 没有销售活动时可省。

[原卡 win-loss insights](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/win-loss-insights.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/operate.md#L393-L405)

### 已分诊的工单队列（L626） {#aws-l626}

工作产物（Artifact）。[客户支持与客户成功专业](./roles.md#role-14)主责。

按[现行支持流程](#aws-l565)给每张工单确定严重程度、处理优先级、适用服务时限及起算时间，用统一标签分类，指派给具体层级或人员。核对版本、客户处境和已有知识，关联匹配的已知问题与已用的变通办法。

队列显示等待时长、剩余时间和升级标记，让当班人员在违约前发现谁仍没得到帮助。转交前先说清[谁继续向客户答复](../chapters/service.md#support)。

**加速安排。** 早期可用共享沟通渠道集中处理。

[原卡 triaged ticket queue](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/triaged-ticket-queue.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/operate.md#L513-L525)

### 客户问题解决记录（L627） {#aws-l627}

工作产物（Artifact）。[客户支持与客户成功专业](./roles.md#role-14)主责。

保留客户对问题的原话，沿工单、版本、已知问题与工程答复写清查过什么、发现什么、实际提供了什么办法。临时办法注明适用条件和限制。分别核算首次响应时间和总解决用时，记录客户确认、满意度及知识库和产品反馈标签。

系统能受理新请求时，再查原申请能否继续、原受理日和期限怎样处理。需要替代安排、补偿或申诉时，交有权者决定，再核实当事人实际能否使用。客户尚未确认就保留未知，写明[未决事项由谁跟进](../chapters/service.md#remedy)。

**加速安排。** 能直接帮助用户解决时可直接答复。

[原卡 customer resolution](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/customer-resolution.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/operate.md#L422-L434)

### 已知问题清单（L628） {#aws-l628}

工作产物（Artifact）。[客户支持与客户成功专业](./roles.md#role-14)主责。

从工单、调查和版本说明中提炼客户能辨认的症状。逐项列明受影响的版本、套餐或地区，可用的变通办法和限制，给出有依据的预计修复时间，未定时明确说明。

关联工单或变更请求，注明调查进展、首次发现与最近更新时间。确认修复后从现行清单移出。曾受影响的客户是否都能继续办理，仍回到各自的[解决记录](#aws-l627)核对。

**加速安排。** 可在简短的共享文档中维护。

[原卡 known-issues list](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/known-issues-list.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/operate.md#L461-L473)

### 升级处理工单（L629） {#aws-l629}

工作产物（Artifact）。[客户支持与客户成功专业](./roles.md#role-14)主责。

一线无法继续处理时，随原单交代客户及账户背景、影响范围、可能的收入损失、环境和产品版本。把复现步骤、预期与实况并列，逐项列出支持人员试过的办法和结果。

依据升级规则建议严重程度和接收团队。让开发、安全或可靠性人员知道从哪一步接着查，支持人员能继续向客户交代进度。

**加速安排。** 小组沟通渠道能完成升级时可省独立工单。

[原卡 escalated issue ticket](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/escalated-issue-ticket.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/operate.md#L435-L447)

### 客户自助知识库（L630） {#aws-l630}

工作产物（Artifact）。[技术写作者](./roles.md#role-12)主责。

按用户类型或套餐选择常见任务。用当前功能说明、用户指南、工单和已知问题校验每一步，按观察结果给出排障分支，说明仍不能解决时到哪里求助。

按统一的主题或用户分类组织问答，让搜索词、目录和产品内帮助入口相互对应。逐篇记录浏览量、有用评价和减少求助的情况。还要结合[客户反馈](#aws-l634)检查读者是否放弃了尝试。

**加速安排。** 用户很少且可逐一直接帮助时可省。

[原卡 customer-facing knowledge base](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/customer-facing-knowledge-base.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/operate.md#L377-L389)

### 业务表现报告（L631） {#aws-l631}

工作产物（Artifact）。[业务分析师](./roles.md#role-3)主责。

把获批商业论证中的目标同指标看板、收入、续约增购、实际采用和支持趋势对齐。逐项列实绩与目标，至少对照一个此前期间，再分客群或批次看差异。

标出异常、可能原因和数据质量限制。把证据尚不能回答、需要管理层取舍的问题交给[业务评审](#aws-l632)，避免总体改善掩盖某一批客户持续受损。

**加速安排。** 现有看板已能回答这些问题时可省独立报告。

[原卡 business performance report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/business-performance-report.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/operate.md#L87-L99)

### 业务评审决定（L632） {#aws-l632}

实际结果（Outcome）。[产品发起人](./roles.md#role-1)主责，[产品负责人](./roles.md#role-2)共同承担。

把[业务表现](#aws-l631)与[运行风险](#aws-l604)放到同一次评审，结合业务分析师的解释，核实谁有权决定投入、价格、扩展或方向。对每个事项写明哪次评审、何日作了什么决定，哪些明确延期、哪些已上报。

将责任人、后续行动及由此调整的预测或计划与决定放在一起。下次据此核查落实情况。决定已经作出，仍须另查[收益兑现情况](#aws-l633)。

**加速安排。** 小组内部已有相应决定权时可省专门安排。

[原卡 business review decisions](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/outcomes/business-review-decisions.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/operate.md#L69-L83)

### 持续收益跟踪（L633） {#aws-l633}

工作产物（Artifact）。[业务分析师](./roles.md#role-3)主责。

逐项回看获批的收益计划、商业论证和[发布前基线](#aws-l549)，将基线、目标、实绩、差距与趋势列在同一口径下。核对同期流程改动、客户结构和反馈，写明归因方法及已知干扰因素。

哪些假设还成立，哪些风险会影响兑现？注明下次评审时间。若只看见指标改善，却无法分离其他变化的影响，就区分[观察到的变化和产品贡献](../chapters/operation.md#decision)。

**加速安排。** 可直接在指标看板上跟踪。

[原卡 ongoing benefits tracking](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/ongoing-benefits-tracking.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/operate.md#L100-L112)

### 客户支持与反馈趋势（L634） {#aws-l634}

工作产物（Artifact）。[业务分析师](./roles.md#role-3)主责。

按问题类别与发布版本追踪工单量，用数字指出新增主要来自哪里，列出严重程度分布、升级比例、自助分流率和知识库效果。结合[分类工单](#aws-l635)、解决记录和客户风险名单解释变化。

将客户原话按主题归纳，对照净推荐值和版本变化。把证据指向的改进建议分别交给产品、技术写作或支持负责人，说明下一步由谁处理。

**加速安排。** 反馈少到能逐条阅读时可省专门分析。

[原卡 support/VoC trend analysis](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/support-voc-trend-analysis.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/operate.md#L113-L125)

### 带分类标签的工单数据集（L635） {#aws-l635}

工作产物（Artifact）。[客户支持与客户成功专业](./roles.md#role-14)主责。

以分诊和解决记录为底稿，统一产品区域、功能、用户类型和根因标签的含义。逐单保留版本、套餐、客群、严重度、客户情绪或满意度，关联账户，供需要时按收入衡量影响。

抽取相同工单让不同人员标注，核对标签是否准确、彼此是否一致。分类办法变更时，在解释[反馈趋势](#aws-l634)前先核差异是否来自口径变化。

**加速安排。** 工单量低时可省独立数据集。

[原卡 tagged support-ticket dataset](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/tagged-support-ticket-dataset.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/operate.md#L500-L512)

### 架构健康报告（L636） {#aws-l636}

工作产物（Artifact）。[架构师](./roles.md#role-5)主责。

把延迟、可用性、吞吐量和成本实测值同非功能目标对照。逐服务检查耦合程度、一次请求向外调用的范围和依赖健康。沿监测、事件根因和近期架构决定定位实际实现偏离原设计的地方。

用遥测说明热点和技术债在何处积累。给每项改进建议附上粗略工作量，让决策人能与其他投入比较。

**加速安排。** 小组自行承担架构工作时可省独立报告。

[原卡 architectural health report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/architectural-health-report.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/operate.md#L129-L141)

### 扩展准备评估（L637） {#aws-l637}

工作产物（Artifact）。[架构师](./roles.md#role-5)主责。

依据业务预测估计客户数、每秒请求数和数据量的增长，结合[成本容量](#aws-l613)、架构健康、性能与韧性测试，逐层列出现在和预计的饱和度。把供应商及云资源限制计入瓶颈上限，估算何时触及。

逐个方案比较收益、费用和不行动的风险，给出投资次序。先处理最早可能影响服务承诺的限制，说明增长慢于预期时哪些投入可以推迟。

**加速安排。** 短期远未接近规模上限时可省。

[原卡 scale-readiness report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/scale-readiness-report.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/operate.md#L155-L167)

### 架构调整记录（L638） {#aws-l638}

工作产物（Artifact）。[架构师](./roles.md#role-5)主责。

从事件、根因、健康评估或扩展预测说明为什么要改。每项调整新增一份架构决定记录或用新记录取代旧决定，链接促成变更的依据，同步修订架构说明和实现约定。

把修订后的非功能目标写成可测阈值，列明停用旧模式和替换组件的迁移次序。让开发和运行人员能找出当前适用的决定，再按实际部署核哪些变化已经生效。

**加速安排。** 可随新发现直接更新架构决定记录。

[原卡 architecture updates](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/architecture-updates.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/operate.md#L142-L154)

### 常态运行交接（L639） {#aws-l639}

实际结果（Outcome）。[项目经理](./roles.md#role-8)主责。

发布稳定后，逐个运行领域查明由谁持续负责。用已开展的评审、已出具的报告和实际可用的升级安排，核对接任者能否按约定节奏工作。只有一份[例会日历](#aws-l640)，还不能据此判断交接完成。

把仍须履行的责任交给明确的接任者，再归档项目期的风险、假设、问题、依赖、变更控制和治理资料，保留项目经理的结项签认。项目可以结束，持续服务和对客户的承诺仍由接任者履行。

**加速安排。** 同一小组始终承担产品运行时可省独立交接。

[原卡 steady-state operating handoff](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/outcomes/steady-state-operating-handoff.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/operate.md#L359-L373)

### 运行评审例会（L640） {#aws-l640}

工作产物（Artifact）。[项目经理](./roles.md#role-8)主责。

根据常态分工和已有治理日历安排评审。逐次说明目的、频率、参与人、标准议程及必需输入，链接相应的运行表现、业务、毛利、架构和安全报告。

备好决定记录格式和归档位置，跨次跟踪行动及负责人。两次会议之间若出现不能等的事，写清何时向谁升级。会议安排供人查阅，实际作出的[业务决定](#aws-l632)另查。

**加速安排。** 小组例行会议已覆盖时可合并。

[原卡 operating review meetings](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/8-operate/artifacts/operating-review-meetings.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/operate.md#L346-L358)

## 迭代 {#iterate}

遇到同一条反馈，先分清原来承诺的事是否办成。旧问题还在，沿[复现条件](#aws-l705)、[补丁版本](#aws-l704)和[客户实际结果](#aws-l627)查下去。原约定已经兑现却少有人用，再问[用户在哪一步离开](#aws-l696)。若收益仍有缺口，从[原因与代价](#aws-l709)查到[谁决定后续投入](#aws-l684)。

以下二十六件工作产物和两项实际结果按 [AWS 固定流程表](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/AI-PDLC-linear-flow.md#L684-L711) 定位。评估新方向时，原有服务和未结义务仍有人负责。加速安排说明样例允许怎样裁剪。

### 产品组合投资决定（L684） {#aws-l684}

实际结果（Outcome）。[产品发起人](./roles.md#role-1)主责。

有人建议加大投入时，先问原来打算为谁改变什么。对照获批商业论证，看[盈利评估](#aws-l685)、[收益兑现报告](#aws-l686)和拟调整的路线，写明哪些事实支持继续、转向、加投或停止，放弃了什么选择。

以产品发起人作出的决定为准，明确资金安排、路线变化和向受影响团队与客户说明的办法。继续时把实际委托带到下一轮发现。停止时还要按[退出计划](#aws-l703)履行原有义务，不能据决定日期认定用户已迁移。

**加速安排。** 必须决定继续迭代、调整方向、加大投入还是退出。

[原卡 portfolio investment decision](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/outcomes/portfolio-investment-decision.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/iterate.md#L41-L55)

### 与商业论证对照的盈利评估（L685） {#aws-l685}

工作产物（Artifact）。[产品发起人](./roles.md#role-1)主责，[业务分析师](./roles.md#role-3)、[架构师](./roles.md#role-5)共同承担。

按原预测的客群、套餐与采用爬坡期，对照[收入](#aws-l606)和[毛利、获客成本及客户终身价值](#aws-l607)。分解销售成本，计入相应的人力、支持与基础设施开销，核对目标毛利和回收期。

把成交得失、使用量和容量成本放回定价、套餐与渠道假设中。保留每次预测的版本，以不同情景说明什么变化会改变投资建议，供发起人和财务复估。

**加速安排。** 产品尚未变现时可省。

[原卡 profitability assessment vs. business case](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/profitability-assessment-vs-business-case.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/iterate.md#L28-L40)

### 收益兑现报告（L686） {#aws-l686}

工作产物（Artifact）。[产品发起人](./roles.md#role-1)主责，[业务分析师](./roles.md#role-3)共同承担。

从[获批收益计划](#aws-l346)逐项查回发布前的基线和[持续跟踪](#aws-l633)的实绩。对每项承诺写明已兑现、部分兑现或仍有缺口，标明证据、归因方法和判断把握。

例如求助次数下降，既可能是操作变容易，也可能是用户放弃了办理。对照完成率和反馈，说明促成或掩盖变化的因素、改善能否持续，未达项交[缺口分析](#aws-l709)。

**加速安排。** 可简为回答产品是否带动指标变化，允许明确写出证据尚不清楚。

[原卡 benefits-realization report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/benefits-realization-report.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/iterate.md#L15-L27)

### 修订后的产品路线图（L687） {#aws-l687}

工作产物（Artifact）。[产品负责人](./roles.md#role-2)主责，[产品发起人](./roles.md#role-1)共同承担。

对照[指标](#aws-l695)、[采用](#aws-l696)、反馈和收益，为未来一至三个周期写明要改变的结果。在每季可用预算内按依赖排序，说明哪些工作取消或暂缓、证据是什么。

把架构调整与迁移占用的能力计入选择。先给发起人比较方案，再按[投资决定](#aws-l684)校准安排，明确向谁说明、何时复看。远期主题仍需落实条件才能成为交付承诺。

**加速安排。** 必须规划后续演进。

[原卡 updated roadmap](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/updated-roadmap.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/iterate.md#L139-L151)

### 修订后的架构路线图（L688） {#aws-l688}

工作产物（Artifact）。[架构师](./roles.md#role-5)主责。

从架构健康、容量、运行调整与[产品路线](#aws-l687)找出扩展、整合或更新的需要。量化维持原状的成本与风险，按带来的业务价值和先后依赖排序。

明确要淘汰的模式、平台和服务，并把对应的[迁移工作](#aws-l689)交给开发和运行人员核对。让投资者看得出延后哪一步会影响哪项业务。

**加速安排。** 可用覆盖下一步工作的架构决定记录代替单独路线图。

[原卡 updated architecture roadmap](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/updated-architecture-roadmap.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/iterate.md#L249-L261)

### 技术更新与迁移计划（L689） {#aws-l689}

工作产物（Artifact）。[架构师](./roles.md#role-5)主责。

核对供应商停服日期、组件清单、补丁及容量，逐项写明替代目标、迁移办法、所需成本和受影响业务。分步列出依赖和风险，给产品路线预留切换时间。

开发人员与可靠性工程师约定如何判定迁移成功、何时切换以及如何确认旧系统可以退出。新服务上线后若仍有用户走旧路径，两套服务的维护成本仍须计算。

**加速安排。** 新领域的全新代码项目可省。

[原卡 modernization plan](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/modernization-plan.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/iterate.md#L223-L235)

### 安全状况报告（L690） {#aws-l690}

工作产物（Artifact）。[安全与合规专业](./roles.md#role-6)主责。

按选定框架评估控制成熟度，用审计发现、监控告警、[补丁落实情况](#aws-l616)和访问复核说明事件与漏洞趋势，标出剩余风险分布及最重要的暴露。

对照威胁模型和法规变化，指出哪些问题反复出现、上次整改做到了哪里。把本次投入要求落实到可能受损的业务，交有权者决定投入或承担风险。

**加速安排。** 可简化为回顾威胁模型。

[原卡 security posture report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/security-posture-report.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/iterate.md#L278-L290)

### 法规变化影响分析（L691） {#aws-l691}

工作产物（Artifact）。[安全与合规专业](./roles.md#role-6)主责。

写明法规或指引、适用地区和生效日期。会同法律和隐私专业，沿产品实际收集、传递和保存数据的路径，核对适用范围与原有控制。

逐项说明哪些功能、数据流、合同和控制须变，估算工作量，比较可选做法并提出建议。跟踪改动到合规依据可查，单有分析文稿不能证明整改完成。

**加速安排。** 受监管时必需，否则原卡允许跳过。

[原卡 regulatory change impact](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/regulatory-change-impact.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/iterate.md#L265-L277)

### 经验教训库（L692） {#aws-l692}

工作产物（Artifact）。[项目经理](./roles.md#role-8)主责。

从[迭代复盘](#aws-l708)、事件调查和根因分析中提取一条可供后来者判断的经验。写清当时的条件、尝试、实际后果、下一次建议及不适用情形，链接原件。

标上阶段、角色和主题，便于在类似决定前找到。记录建议仍待处理还是已经进入规范、模板或实践，并查后来的团队在什么条件下采用。

**加速安排。** 每次迭代保留一份复盘材料即可。

[原卡 lessons-learned repository](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/lessons-learned-repository.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/iterate.md#L307-L319)

### 项目结束与归档（L693） {#aws-l693}

工作产物（Artifact）。[项目经理](./roles.md#role-8)主责。

对清最终预算与进度、合同及剩余问题。依据[常态运行交接](#aws-l639)，为每项未结义务指明接任人，列明材料和仓库的归档位置与保留期限。

保存产品发起人和项目管理办公室的结项签认及最后一次状态通报。项目结项后，客户仍可依有效约定请求服务，接任者须能找到原承诺及未了事项。

**加速安排。** 工作持续开展且未按项目结项时可省。

[原卡 closed project & archive](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/closed-project-archive.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/iterate.md#L294-L306)

### 收益评审安排（L694） {#aws-l694}

工作产物（Artifact）。[项目经理](./roles.md#role-8)主责。

把获批收益的观察期与下次投入决定对齐。为每次评审列出日期、持续负责人、参加者、决定权限及必需的指标、遥测和业务分析。

事先明确低于目标向谁升级、何时可结束跟踪。若收益要等项目解散后才显现，由接任人继续组织，并将实际判断带入[兑现报告](#aws-l686)。

**加速安排。** 例行指标评审已包含收益回顾时可省单独安排。

[原卡 scheduled benefits reviews](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/scheduled-benefits-reviews.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/iterate.md#L333-L345)

### 关键指标表现报告（L695） {#aws-l695}

工作产物（Artifact）。[产品负责人](./roles.md#role-2)主责，[业务分析师](./roles.md#role-3)共同承担。

沿[指标定义](#aws-l171)把实际表现与定义阶段目标逐项对齐。分客群和同期进入的人群看趋势与拐点，核对事件采集、分母和过滤口径有没有变化。

结合版本开放、推广、市场与实验解释可能的驱动及干扰。指出哪一群人的结果偏离预期、建议怎样调整路线，保留原目标供下一次核查。

**加速安排。** 必须保留，作为首轮产品实践的重要认识来源。

[原卡 KPI performance report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/kpi-performance-report.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/iterate.md#L100-L112)

### 功能采用指标（L696） {#aws-l696}

工作产物（Artifact）。[业务分析师](./roles.md#role-3)主责，[产品负责人](./roles.md#role-2)共同承担。

逐功能核对有机会使用的人、实际发现入口的人、首次使用和重复使用的人。给出活跃人数及趋势，按进入时间分群追踪留存，和原采用目标对照。

登录量上升时，仍要核实用户是否用该功能办成事。为每处低采用提出可验证的原因，交产品负责人和设计师判断应改入口、补支持还是重新调查需要。

**加速安排。** 必须了解用户实际采用情况。

[原卡 adoption metrics](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/adoption-metrics.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/iterate.md#L155-L167)

### 实验结果（L697） {#aws-l697}

工作产物（Artifact）。[产品负责人](./roles.md#role-2)主责，[开发人员](./roles.md#role-9)共同承担。

记下假设、成功指标、分组设计、样本量和观察期，链接功能开关与实际发布变化。报告效应大小、置信程度和各客群差异，让读者能查出谁实际接触了改变。

说明据此推广、停止还是继续试验以及理由。若样本太少或过早停止，把不确定性留给后续判断，不能把短期上升直接算作产品收益。

**加速安排。** 可简述上线了什么以及观察到哪些变化。

[原卡 experiment results](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/experiment-results.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/iterate.md#L87-L99)

### 反馈分析报告（L698） {#aws-l698}

工作产物（Artifact）。[业务分析师](./roles.md#role-3)主责，[产品负责人](./roles.md#role-2)共同承担。

把[反馈原话](#aws-l706)、分类工单、成交得失和采用数据按主题汇合。说明每个主题的频度、严重度和客群权重，保留代表性原话，同满意度、净推荐值和上期表现对照。

把建议对应到具体的路线选择。若声量最大的渠道主要来自一个客群，说明哪些群体没有被听见，避免按留言数替全体用户作决定。

**加速安排。** 可先将用户反馈分类整理。

[原卡 feedback insights report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/feedback-insights-report.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/iterate.md#L181-L193)

### 持续用户研究记录（L699） {#aws-l699}

工作产物（Artifact）。[业务分析师](./roles.md#role-3)主责，[界面与用户体验设计师](./roles.md#role-4)共同承担。

每次访谈或观察都留下情境、用户行为、原话与摘要，标明主题和用户画像。对照实际使用与原先预期，单列意外发现、由此提出的假设及支持证据。

为待证假设安排后续访谈或试验，让设计和产品人员能从[机会清单](#aws-l700)查回当时看到什么、为什么值得再问。

**加速安排。** 可用共享渠道或文档持续记录。

[原卡 ongoing insights feed](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/ongoing-insights-feed.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/iterate.md#L194-L206)

### 下周期机会清单（L700） {#aws-l700}

工作产物（Artifact）。[产品负责人](./roles.md#role-2)主责，[业务分析师](./roles.md#role-3)共同承担。

从反馈、采用、实验和收益差距中提出可调查的问题。每项写明谁处于什么情境、预计价值、证据、对解决办法是否合适的把握，附上既有实验或研究。

建议调查、加速或暂缓并说明相互依赖。下一轮据此形成[机会说明](#aws-l119)。若只是原有承诺还没兑现，先落实补救责任，不能让旧问题排队等待重新立项。

**加速安排。** 必须把本轮所得带入下一轮。

[原卡 next-cycle opportunity backlog](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/next-cycle-opportunity-backlog.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/iterate.md#L113-L125)

### 缺陷优先清单（L701） {#aws-l701}

工作产物（Artifact）。[产品负责人](./roles.md#role-2)主责。

合并重复的[缺陷报告](#aws-l705)，保留描述和复现入口。把严重程度和波及范围合起来衡量客户影响，核对高风险账户、出现多久、约定时限及现有绕行办法。

给出建议优先级和目标版本，供开发人员排修、发布经理协调版本、客服说明当前安排。排进某一版后仍须查[真正交付的补丁](#aws-l704)。

**加速安排。** 首轮遗留缺陷必须列明并排序。

[原卡 prioritized bug list](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/prioritized-bug-list.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/iterate.md#L126-L138)

### 技术债优先清单（L702） {#aws-l702}

工作产物（Artifact）。[架构师](./roles.md#role-5)主责，[开发人员](./roles.md#role-9)共同承担。

定位债务所在的组件或边界，用交付变慢、重复事件、安全风险或运行费用说明代价。估计修复工作量、改动风险和对其他路线事项的依赖。

逐项提出顺序和承担者，供产品负责人协调投入。若要大幅增加投入，把维持现状的代价和[替换方案](#aws-l689)一并交有权者判断。

**加速安排。** 可在待办工具中维护短清单。

[原卡 prioritized tech-debt list](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/prioritized-tech-debt-list.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/iterate.md#L236-L248)

### 弃用与退出计划（L703） {#aws-l703}

工作产物（Artifact）。[产品负责人](./roles.md#role-2)主责，[产品发起人](./roles.md#role-1)共同承担。

界定受影响的能力、版本、客户及在途业务。用采用、服务成本、毛利或战略证据解释为什么退出，分别列出公告、逐步停用和终止支持的日期。

写明替代路径、迁移工具及支持方式。逐项处理法律、合规、合同影响和例外安排。公告已经发出时仍要查旧用户能否迁移、哪些原约定继续有效。

**加速安排。** 尚无弃用事项时可省。

[原卡 deprecation plan](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/deprecation-plan.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/iterate.md#L74-L86)

### 已发布的应用补丁版本（L704） {#aws-l704}

工作产物（Artifact）。[开发人员](./roles.md#role-9)主责。

从[缺陷报告](#aws-l705)确认受影响版本和触发条件。对照[优先清单](#aws-l701)和已知问题，按问题编号列出本版修复、小幅改进及依赖升级，保留回归与集成测试的覆盖证据。发布带版本号的说明和变更记录，附回退方案及实际部署记录。

旧用户仍然办不成事时，先查修复是否真的送到并在该用户的环境生效。仍用旧版就追查开放范围和更新路径。已用新版仍能复现，就带着现场数据重新调查。即使[生产验证](#aws-l552)通过，新请求可办，原来那笔申请也可能仍然受阻。客服应核实原业务能否继续，在[客户问题解决记录](#aws-l627)中写明客户确认及未了责任。安全与合规专业另核[依赖项修补](#aws-l616)，可靠性工程师核实运行影响。

**加速安排。** 发布补丁时必须具备。

[原卡 patched application release](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/patched-application-release.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/iterate.md#L349-L361)

### 缺陷报告（L705） {#aws-l705}

工作产物（Artifact）。[质量与测试人员](./roles.md#role-10)主责。

用标题和摘要说明发生了什么，并列预期和实见行为。写出能复现的步骤、测试数据、环境、受影响版本和设备配置，关联日志、录屏与工单。

对照[已知问题](#aws-l628)排重，给出严重度和建议优先级。开发人员据此复现，客服据此辨别两次投诉是否同一原因。保留无法复现时仍缺的条件。

**加速安排。** 可直接在工具中登记缺陷并写明复现步骤。

[原卡 bug reports](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/bug-reports.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/iterate.md#L365-L377)

### 用户反馈记录（L706） {#aws-l706}

工作产物（Artifact）。[客户支持与客户成功专业](./roles.md#role-14)主责，[销售与市场专业](./roles.md#role-13)共同承担。

保留当事人的话、当时要做的事和信息来源。记下客户账户及客群、情绪和强度，区分请求、投诉和观察，按主题或功能归类。

标明已经解决、转交升级还是继续观察，让接任者知道接下来应向谁答复。对照[分类工单](#aws-l635)分析同类问题时，留意一个客户经多个渠道反复反映的情形。

**加速安排。** 共享文档或沟通渠道即可。

[原卡 user feedback log](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/user-feedback-log.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/iterate.md#L394-L406)

### 净推荐值与客户健康评分（L707） {#aws-l707}

工作产物（Artifact）。[客户支持与客户成功专业](./roles.md#role-14)主责，[销售与市场专业](./roles.md#role-13)共同承担。

分客群报告净推荐值、得分分布及相对上期的变化，保留推荐者和贬损者的原话。结合使用、工单、续约和客户参与情况，为每个账户给出健康分和分级。

列出需要挽留和适合邀请分享经验的客户。若只有活跃客户愿意回答，先说明缺失了谁，再决定是否据此调整支持或推广。

**加速安排。** 群体太小、净推荐值难以提供有效信号时可省。

[原卡 NPS & health scores](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/nps-health-scores.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/iterate.md#L381-L393)

### 迭代复盘报告（L708） {#aws-l708}

工作产物（Artifact）。[项目经理](./roles.md#role-8)主责，[产品发起人](./roles.md#role-1)共同承担。

把本轮预期和实绩、预算进度、事件根因及上轮行动放在一起，由项目经理组织各专业说明什么有效、什么失效及其原因，保留意外发现和仍然不清楚的地方。

为改进明确责任人和完成日期，把可复用的判断送入[经验教训库](#aws-l692)。下次复盘从行动是否改变了结果查起。

**加速安排。** 每次迭代都要复盘。

[原卡 retrospective report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/retrospective-report.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/iterate.md#L320-L332)

### 收益缺口分析（L709） {#aws-l709}

工作产物（Artifact）。[业务分析师](./roles.md#role-3)主责，[架构师](./roles.md#role-5)共同承担。

对[兑现报告](#aws-l686)中的未达项逐一量化差额。沿指标、采用、反馈与架构表现追问，判断是发现时看错问题、执行有偏差，还是市场或技术条件改变，指出失效的原假设。

例如采用不足，还要分清入口难找、第一次使用失败和重复使用无益。比较弥补差距的可选办法和代价，明确建议继续、转向或退出，交产品发起人决定。

**加速安排。** 兑现报告已列清缺口时可省独立报告。

[原卡 benefits-shortfall report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/benefits-shortfall-report.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/iterate.md#L168-L180)

### 修订后的商业论证（L710） {#aws-l710}

工作产物（Artifact）。[业务分析师](./roles.md#role-3)主责。

从原获批版本出发，以实绩修订收入、毛利、获客成本、客户终身价值及回收期。把架构更新和迁移代价纳入成本、资源和收益计划，保持各项预测口径一致。

比较情景与关键参数的敏感性，逐项说明相对前版变了什么及原因。把修订稿与[缺口分析](#aws-l709)一起交发起人，保留原基线直到新决定生效。

**加速安排。** 先前已在简化路径中省去商业论证时可省。

[原卡 updated business case](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/artifacts/updated-business-case.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/iterate.md#L207-L219)

### 重估预测的决定（L711） {#aws-l711}

实际结果（Outcome）。[产品发起人](./roles.md#role-1)主责。

拿到收益缺口分析和[商业论证修订稿](#aws-l710)后，查产品发起人实际决定接受新预测、调整范围还是终止。接受重估时明确新基线，记录随之发生的范围与投入变化。

让团队和财务能分辨哪些安排继续按原计划、哪些已经改变。[产品组合投资决定](#aws-l684)回答后续资源往哪里投。更新一份预测表本身不能批准追加投入，也不能解除原服务义务。

**加速安排。** 此前没有正式预测时可省。

[原卡 reforecast decision](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/9-iterate/outcomes/reforecast-decision.md)，另见[本书 1.0 对应条目](https://github.com/irideas/product-agent-team-book/blob/5b8d1737e5f9052a2c7f3b3ad3d4a8894ec19a19/src/book/topics/roles/iterate.md#L56-L70)
