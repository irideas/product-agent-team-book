# 资源的原件

[在线入口](https://product-agent-team.irideas.pro/resources/)按工作目的组织。内容涵盖与个人智能体协作、工程决定与约束、产品定义与系统设计。按需要单独选择，无先后安装要求。

| 需要完成的工作 | 可独立采用的原件 | 专业依据 |
| --- | --- | --- |
| 从连续反馈中恢复行动范围 | [识别连续意图与行动授权](skills/resolve-continuous-intent/) | [个人智能体协作](../book/topics/personal-agent.md) |
| 准备委托并明确接手事实 | [准备并交接专业委托](skills/prepare-professional-delegation/) | [负责人与代理人](../book/topics/owner.md) |
| 从已知状态接续、保留未结责任 | [接续受阻工作](skills/resume-blocked-work/) | [工作管理](../book/topics/work-management.md) |
| 确定一条旧决定现在对谁仍然有效 | [研发决定与长期工程知识维护](skills/decision-knowledge/) | [对应书章](../book/topics/decisions.md#topic-decisions) |
| 把已采用的工程约束落实到静态检查 | [工程 Lint 规则定义、设计与采用](skills/design-and-adopt-lint-rule/) | [对应书章](../book/topics/engineering/governance.md#eng-governance) |
| 把使用困难写成可判断的要求 | [澄清产品需求并形成专业交件](skills/clarify-product-requirements/) | [对应书章](../book/development/requirements.md#requirements) |
| 设计系统在并发和重试下应有的行为 | [系统行为设计与架构关系建模](skills/design-system-behavior/) | [对应书章](../book/development/architecture.md#architecture) |

每个目录的 SKILL.md 是专业方法，README.md 说明采用条件与许可，随件按实际需要提供工作底稿、指南、来源或使用示范。[目录数据](catalog.json)维护站点入口与选版。scripts/skills.py 按选版产生详情页，页面相对路径为 /resources/技能标识/。源改变时先决定发行版，执行 `npm run package:skills`，在[固定制品目录](../../artifacts/resources/)取得完整 ZIP 与摘要。普通构建只读取这些文件。

[原版材料](materials/)保留决定知识、Lint、投入比较、查询要求和原型接续原件；[形式化教学原件](../book/materials/versioned-reading/)归书中专题。读者通过[原版随件](https://product-agent-team.irideas.pro/resources/archive/)按原版本查找。原版文件保持原身份，当前技能包有各自的使用条件和版本。
