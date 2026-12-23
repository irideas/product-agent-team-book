# 资源的原件

[在线入口](https://product-agent-team.irideas.pro/resources/)按工作目的组织。当前主题是与个人智能体协作和接续工作。按需要单独选择，无先后安装要求。

| 需要完成的工作 | 可独立采用的原件 | 专业依据 |
| --- | --- | --- |
| 从连续反馈中恢复行动范围 | [识别连续意图与行动授权](skills/resolve-continuous-intent/) | [个人智能体协作](../book/topics/personal-agent.md) |
| 准备委托并明确接手事实 | [准备并交接专业委托](skills/prepare-professional-delegation/) | [负责人与代理人](../book/topics/owner.md) |
| 从已知状态接续、保留未结责任 | [接续受阻工作](skills/resume-blocked-work/) | [工作管理](../book/topics/work-management.md) |

每个目录的 SKILL.md 是专业方法，README.md 说明采用条件与许可，assets 为工作底稿，references 为使用示范。[目录数据](catalog.json)维护站点入口与选版。scripts/skills.py 按选版产生详情页，页面相对路径为 /resources/技能标识/。源改变时先决定发行版，执行 `npm run package:skills`，在[固定制品目录](../../artifacts/resources/)取得完整 ZIP 与摘要。普通构建只读取这些文件。

[原版材料](materials/)保留决定知识、Lint、投入比较、查询要求和原型接续原件；[形式化教学原件](../book/materials/versioned-reading/)归书中专题。读者通过[原版随件](https://product-agent-team.irideas.pro/resources/archive/)按原版本查找。未将它们作为新技能上架。
