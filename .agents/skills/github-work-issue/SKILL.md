---
name: github-work-issue
description: 在本仓按既有约定登记或核对 GitHub Issue、父子、直接先决、非阻塞关联、标签、里程碑、项目归属与状态，处理部分成功、同步异常和派工前读回。单问 gh 语法、拟定工作范围或评议成果时不用。
---

# 维护同一工作项的 GitHub 原件

以 Issue 承载工作项（Work Item）。从[项目入口](../../../AGENTS.md)取得当期实际有权采用范围的《产品开发规范》、工程文档及相应有效后令，核真实仓库、当前项目、指定维护者、允许的动作及[独立预期](../work-item-planning/SKILL.md)。手上只有现状时可以报告读数，不能从读数生成验收预期。工具调用按[官方 gh](../gh/SKILL.md)。命令中的占位符均须换成真实值。

## 先读原对象

确认目标主机、账户和权限。用 `gh auth status` 核登录，另核原对象的可见性和相应操作能力。凭据、私有节点及受限回执只留在授权处。只读请求止于核查，实际修改前核当次写权限和唯一维护责任人。

```text
gh issue view <编号> -R <所有者/仓库> --json id,url,title,body,updatedAt,state,stateReason,labels,milestone,parent,subIssues,subIssuesSummary,blockedBy,blocking
gh project view <项目号> --owner <所有者> --format json
gh project item-list <项目号> --owner <所有者> --limit <取数上限> --format json
```

- **新独立成果登记前置**（含调整已有范围以新增独立结果）。按[工作项规划](../work-item-planning/SKILL.md)的真实预期和查重差额核身份：已有目标父时读取其完整直属子（含已关闭），同时查唯一原生项目的完整工作集内同目的原项（含已关闭及必要历史替代），独立无父项也查全工作集。`gh project item-list` 的固定上限、筛选视图或搜索命中不能证明全量；从真实 ProjectV2 的 `items(first: 100, after: $after)` 取 `totalCount`、`pageInfo`、行 ID、`isArchived`、`content.__typename` 及 Issue 身份、契约、状态、修订，按游标逐页核齐。明确辨认 PR、草稿等已知非 Issue 对象，必要时核其是否对应现有结果；真实内容不可取、缺页、读中修订变化或权限不全均不得当作无重复。必要旧替代或已退出项目的对应原项按原生同仓 Issue 历史和真实替代关系核查，可用 `gh api --paginate 'repos/<所有者/仓库>/issues?state=all&per_page=100'`，分开 PR 和 Issue。按仓库、编号、URL 和节点 ID 对应，勿用题名相同代替同项。
- 可复用可信完整底账与截至登记前可核实的真实相关增量，核其权限、分页、对象范围和修订；不足则补取完整原生事实。疑似同项查实际六问、关系、交验对象、接收及余责；已有对应主项则不新建，无法排除实际对应重复只暂停其新建，保不相依工作。不以登记后准入通过冒登记前查重。普通既有项状态维护、无结果范围变化的修正不为此全板重查。先由工作分解给出父、全部直属子、直接先决和直接后继，再核两端明细。
- 对 `subIssues`、`blockedBy`、`blocking` 比较 `nodes` 数量与 `totalCount`。原生 CLI 分别最多返回 100、50、50 条。超限用 `gh api graphql` 对相应连接取 `first`、`after` 和 `pageInfo{hasNextPage endCursor}`，逐页收齐，核节点唯一、总数、修订和反向。任一连接还有下一页就单独续取。无权限、缺页、错误、读中变更或游标重复时报告未证，不当空集合。
- 用下例分别读取本项和真实对端。这里的 Issue 状态与关闭原因、项目字段值及子项完成比例用途不同。项目归属还要反查项目行，核唯一非归档身份、字段和选项。表格与看板是同一项目的视图。

```graphql
query Verify($owner: String!, $repo: String!, $number: Int!, $after: String) {
  repository(owner: $owner, name: $repo) {
    issue(number: $number) {
      id url updatedAt state stateReason closedAt status { id name } viewerCanSetStatus
      relatesTo(first: 50, after: $after) {
        nodes { id url } totalCount pageInfo { hasNextPage endCursor }
      }
    }
  }
}
```

将查询文本作为 `gh api graphql -f query=<查询文本> -f owner=<所有者> -f repo=<仓库名> -F number=<编号>` 的单个查询参数，续页加 `-f after=<游标>`。另从 `repository.planningStatuses(first:50){nodes{id name} pageInfo{hasNextPage endCursor}}` 读取、按需续页，核对项目实际采用的目标状态及原生节点 ID，不用项目单选字段的选项 ID 代替。

## 按授权写一次，立即复读

下列写操作只用于当次已授权且核明缺口的对象。GraphQL 操作通过 `gh api graphql -f query=<单一操作文本> -f 变量名=<节点ID>` 逐个传变量。节点 ID 取自原生对象，勿混用 Issue 编号和项目字段值。每次都查错误及目标实际结果。

1. **登记**。按[六问](../../../.github/ISSUE_TEMPLATE/work-item.yml)核已定契约和公开边界。“前件与影响”开头连续写完整两句，如 `直属父工作项：无。直接整项先决：#12。`（示例）。确无填 `无`，多个先决用顿号分隔，第二个句号后再写理由。关系未明但新独立结果已按上述登记前置守卫核明时，可先登记 Backlog 身份并说明待核点，禁止填 `无` 或 `none` 代替未知。补明前不能声称登记核验通过或开工。满足上述新独立成果登记前置、确需新建才用 `gh issue create -R <所有者/仓库> --title <标题> --body-file -` 从标准输入送入已核正文。有真实父项、前件才分别加 `--parent <父号>`、`--blocked-by <先决编号列表>`。查 Auto-add 原生事件、唯一项目项和 Backlog。状态空或项目缺挂时先查传播和权限，勿重复添加。
2. **组成**。先查子项旧父和父项原有子项。已有正确父则不再写。有冲突先核变更决定。确认无父且获准补录，可用 GraphQL `mutation($parent:ID!,$child:ID!){addSubIssue(input:{issueId:$parent,subIssueId:$child,replaceParent:false}){issue{id} subIssue{id}}}`，使用双方的节点 ID。核父列子、子指父。不要用可替换旧父的快捷操作盲补。
3. **直接整项先决**。在后项用 `gh issue edit <后项号> -R <所有者/仓库> --add-blocked-by <先决编号列表>`。核后项 blockedBy 和前项 blocking 都有同一条边。已完成前件仍保留关系。修正错误关系时只对确证的差额用相应移除操作，再核两端及受影响项。
4. **关联**。共同候选或局部接口确需关联时用 `mutation($a:ID!,$b:ID!){addRelatesTo(input:{issueId:$a,relatedIssueId:$b}){issue{id} relatedIssue{id}}}`，从两方 `relatesTo` 读回。它无方向，也不证明实际交位。历史补关系前后比较原状态、关闭原因、关闭时间及项目读数，只写指定关系。
5. **部分成功**。创建可能已经成功，随后关系操作才失败，甚至未打印 URL。先在实际目标查已生效的 Issue、操作事件、仍在途请求和各条关系。编辑也可能只成功一部分。确认未生效且仍获准才补缺的动作。无法确认就报告实际已成部分、未决动作和复查人，禁止直接重跑整批。

## 核对标签与里程碑

按项目入口所指当期实际有权采用范围的《产品开发规范》、相应有效后令及实际产品目标确定交付分类和目标，再与原 Issue 的 `labels`、`milestone` 比较。先查仓库已有值，按需分别或组合筛选，纳入已关闭项。

```text
gh api --paginate repos/<所有者/仓库>/labels
gh api --paginate 'repos/<所有者/仓库>/milestones?state=all'
gh issue list -R <所有者/仓库> --state all --label "<标签名>" --milestone "<里程碑标题>" --limit <取数上限> --json number,url,labels,milestone
```

- 仅在授权差额内用 `gh issue edit <编号> -R <所有者/仓库>`。追加或撤销指定标签分别用 `--add-label "<标签名>"`、`--remove-label "<标签名>"`，保留其他值。一个 Issue 只关联一个里程碑，指定或替换用 `--milestone "<标题>"`，撤销关联用 `--remove-milestone`。已有不同归属时先确认改归依据。
- 复读原 Issue 及同一 Project 项的 Labels、Milestone 和状态，核对未授权字段保持原值，按新 `updatedAt` 续核。多值标签用于筛选或切片，不能作为横向分组字段。标签和里程碑均不表达组成、依赖或执行状态。
- 汇总有差异或列表可能截断时，用 `gh api --paginate 'repos/<所有者/仓库>/issues?milestone=<里程碑编号>&state=all&per_page=100'`，分开 PR 与 Issue，按原项逐一核对项目成员、开闭和实际接受。记录差异和取数时间，勿改值催刷新或用关闭率断言交付。

## 只读比较工作集

从唯一计划记录取实际采用版本与不同适任者的反查证，核来源、效力、目标板及当期全部成员。私域输入与结果留在授权位置。用 [结构比较](../../../scripts/work-structure.mjs) 从仓根运行，文件为 UTF-8 JSON，路径可用 `-` 代指标准输入。下例为虚构字段示意，不可拿来核实项目。

```json
{
  "mode": "trial", "version": "示例修订", "source": "计划原件定位", "review": "独立评价定位",
  "repository": "irideas/product-agent-team-book", "project": {"number": 1, "id": "PVT_example"},
  "goals": [{"title": "交付", "state": "OPEN", "number": 1, "id": "M_example"}],
  "items": [{"number": 1, "id": "I_example", "goal": "交付", "labels": ["内容", "阅读体验"],
             "parent": null, "blockedBy": [], "assignees": []}]
}
```

- 正式 `accepted` 须有评议出处、目标真实编号与节点、各 Issue 节点。试拟 `trial` 可暂不填目标的编号及节点、Issue 节点，结果只用于试算。程序不鉴定评议、计划效力或业务覆盖。
- `goals` 列本期目标及应有 OPEN 或 CLOSED，精确核同名、身份和包含关闭项的成员数。`items` 列项目全部活动行对应 Issue，含已关项。按名称对照归属及完整标签集合。仅实际不适用时将相应的 `goal` 或 `labels` 值写成 `{"notApplicable":"具体原因"}`。未指派账号默认空集，真实有指派列出全部登录名，不拿共享登录代真实责任。仅计划限定类型时写 `issueType` 名或明确无类型的 null。
- `parent` 为直属父编号，独立顶级填 null。`blockedBy` 列全部直接整项先决编号。反向由全计划推导并逐项比对原生两端和六问声明，不能同时把同对当组成和先决。

```text
node scripts/work-structure.mjs <预期文件>
node scripts/work-structure.mjs <预期文件> <Issue编号> "<本次预期状态>" <核准的UTC更新时间>
```

登记读回、入场、交验、关前、关后及实质变更前后均实际调用。全表用第一式，针对原项用第二式同时查全表，状态按当次决定独立给定，时间取核实的 updatedAt（如 2026-01-01T00:00:00Z）。变更前查原版，完成后按新有效预期和实际新修订重查；纠错仅按已获权的差额执行。记录版本、计划 JSON 摘要、快照摘要、观察时间、目标及退出码。两次读回一致也没有锁定平台。

退出 2 表示实差，查原项及关联两端，交实际责任者纠正；3 表示输入、访问、分页或读中变化未证，核原处后重读。未运行、无完整回执或其他异常也按未证处理。只停受影响动作，不盲重写，不降低预期。0 仅表示结构匹配，试算不得替正式检查。适用时仍须走下列八参数准入与实际授权、交验；不得将本检查接入公开 CI 读取私板。

## 从登记到实际接收

从实际已核准工程版本取匹配的[准入脚本](../../../scripts/admission.mjs)与现行工程文档的调用约定。该脚本只接受 Backlog、Todo、In progress 三种预期状态，其余状态直接从原生 Issue 和 Project 双端读回，不把不支持状态的脚本拒绝当成平台错误。传原址、项目节点、期望状态、核准修订时间，再依次传直接整项先决、直属父、直属子、直接后继。列表用英文逗号，确无传 `none`。保留当次返回和退出码，切换修订后重取。脚本不校验标签、里程碑、非阻塞关联、授权范围覆盖或实际接收，须另核。

- Backlog 核登记，允许未完前件。`registrationOnly` 为真不能开工。Todo 仅表示选入安排。实际派工前按 Todo 核直接先决全部完成等平台执行条件，再核真实前件、受任和资源。已在办时禁止重派。其他状态按原生实况核对，不为通过检查回改状态。
- 状态以原 Issue 为准。指定维护者从唯一有效采用记录和当次授权、[具名实接或交件](../work-execution-and-handoff/SKILL.md)核清适用项目、工作项和允许的状态转换。首步后转 In progress，交可评候选后转 In review，退回原项须重新接责。
  1. **先核原生状态。** 需要变更时先写原 Issue，调用 `mutation($issue:ID!,$status:ID!){updateIssue(input:{id:$issue,statusId:$status}){issue{id updatedAt state stateReason status{name}}}}`。实读同一 Issue 的修订、状态与开闭原因，再查目标项目中该 Issue 唯一未归档行。已同态不再写。
  2. **自动同步时只写 Issue。** 有延迟先复读原对象和事件。仅凭暂时不一致、等待超时或同步能力未知，不补写项目。
  3. **仅在确无自动同步且明确获准配对时**，复核原 Issue 仍为本次预期值、唯一项目行仍有差额，才用 `gh project item-edit --project-id <项目节点> --id <项目行节点> --field-id <状态字段节点> --single-select-option-id <同名状态选项ID>` 补齐该行。选项取自该项目的状态字段，不用 Issue 状态 ID，不反向改 Issue。
  4. **两端更新不具原子性。** 任一步失败或结果不明先读回两端，保留已成事实，不盲重试。修订漂移、身份不明或仍失配时暂停相依动作，按原工作项核清授权与剩余差额。确认两端同态后，适用准入的状态须以最新核准修订和原独立预期重新通过相应准入，才能按其范围继续。
- **状态可能同时关闭或重开 Issue。** 只有整体接受和退出证据齐备才转 Done 并确认 CLOSED / COMPLETED / Done。终止或重复按真实原因办理，Duplicate 另取原项 ID，按原生 `stateInput` 提供重复目标。停靠保留真实状态和恢复条件。不能借变更状态修复关系或让合并自动关单。

交回原项地址与修订、实读关系差额、维护动作、双端事实、未证项及下一合法动作。证据可回查即可，勿另造状态台账。
