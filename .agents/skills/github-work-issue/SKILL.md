---
name: github-work-issue
description: 在本仓按既有约定登记或核对 GitHub Issue、父子、直接先决、非阻塞关联、项目归属与状态，处理部分成功、同步异常和派工前读回。单问 gh 语法、拟定工作范围或评议成果时不用。
---

# 维护同一工作项的 GitHub 原件

以 Issue 承载工作项（Work Item）。从[项目入口](../../../AGENTS.md)、[变更规范](../../../docs/standards/change.md)和当期采用规则取得真实仓库、当前项目、指定维护者、允许的动作及[独立预期](../work-item-planning/SKILL.md)。手上只有现状时可以报告读数，不能从读数生成验收预期。工具调用按[官方 gh](../gh/SKILL.md)。命令中的占位符均须换成真实值。

## 先读原对象

确认目标主机、账户和权限。用 `gh auth status` 核登录，另核原对象的可见性和相应操作能力。凭据、私有节点及受限回执只留在授权处。只读请求止于核查，实际修改前核当次写权限和唯一维护责任人。

```text
gh issue view <编号> -R <所有者/仓库> --json id,url,title,body,updatedAt,state,stateReason,parent,subIssues,subIssuesSummary,blockedBy,blocking
gh project view <项目号> --owner <所有者> --format json
gh project item-list <项目号> --owner <所有者> --limit <取数上限> --format json
```

- 查重覆盖当前和已关闭项。列表有上限，搜索会滞后。按真实仓库、编号、URL 和节点 ID 对应，勿用标题相同代替同项。先由工作分解给出父、全部直属子、直接先决和直接后继，再取两端明细。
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

1. **登记**。按[六问](../../../.github/ISSUE_TEMPLATE/work-item.yml)核已定契约和公开边界。确需新建才用 `gh issue create -R <所有者/仓库> --title <标题> --body-file -` 从标准输入送入已核正文。有真实父项、前件才分别加 `--parent <父号>`、`--blocked-by <先决编号列表>`。查 Auto-add 原生事件、唯一项目项和 Backlog。状态空或项目缺挂时先查传播和权限，勿重复添加。标签（Labels）和里程碑（Milestone）按项目当前采用规则核实用途和实际可用值，不能代替状态、组成或依赖。
2. **组成**。先查子项旧父和父项原有子项。已有正确父则不再写。有冲突先核变更决定。确认无父且获准补录，可用 GraphQL `mutation($parent:ID!,$child:ID!){addSubIssue(input:{issueId:$parent,subIssueId:$child,replaceParent:false}){issue{id} subIssue{id}}}`，使用双方的节点 ID。核父列子、子指父。不要用可替换旧父的快捷操作盲补。
3. **直接整项先决**。在后项用 `gh issue edit <后项号> -R <所有者/仓库> --add-blocked-by <先决编号列表>`。核后项 blockedBy 和前项 blocking 都有同一条边。已完成前件仍保留关系。修正错误关系时只对确证的差额用相应移除操作，再核两端及受影响项。
4. **关联**。共同候选或局部接口确需关联时用 `mutation($a:ID!,$b:ID!){addRelatesTo(input:{issueId:$a,relatedIssueId:$b}){issue{id} relatedIssue{id}}}`，从两方 `relatesTo` 读回。它无方向，也不证明实际交位。历史补关系前后比较原状态、关闭原因、关闭时间及项目读数，只写指定关系。
5. **部分成功**。创建可能已经成功，随后关系操作才失败，甚至未打印 URL。先在实际目标查已生效的 Issue、操作事件、仍在途请求和各条关系。编辑也可能只成功一部分。确认未生效且仍获准才补缺的动作。无法确认就报告实际已成部分、未决动作和复查人，禁止直接重跑整批。

## 从登记到实际接收

按[只读检查](../../../docs/standards/change.md#维护者的只读检查)从可信主干取匹配的 `scripts/admission.mjs` 和调用约定。传原址、项目节点、期望状态、核准修订时间，再依次传直接整项先决、直属父、直属子、直接后继。列表用英文逗号，确无传 `none`。保留当次返回和退出码，切换修订后重取。脚本不校验非阻塞关联、授权范围覆盖或实际接收，须另核。

- Backlog 核登记，允许未完前件。`registrationOnly` 为真不能开工。Todo 表示已选入安排。派工前另按 Todo 核平台执行条件，再核真实前件、受任和资源。已在办时禁止重派。其他状态按原生实况核对，不为通过检查回改状态。
- 只由维护者根据[具名实接或交件](../work-execution-and-handoff/SKILL.md)从原 Issue 写状态。按真实意图调用 `mutation($issue:ID!,$status:ID!){updateIssue(input:{id:$issue,statusId:$status}){issue{id updatedAt state stateReason status{name}}}}`，核返回的 Issue 及项目自动同步。首步后 In progress 再核当次准入。交可评候选后 In review，退回原项须重新接责。同步延迟先复读同一对象和事件，禁止从项目再写一遍。
- **状态可能同时关闭或重开 Issue。** 只有整体接受和退出证据齐备才转 Done 并确认 CLOSED / COMPLETED / Done。终止或重复按真实原因办理，Duplicate 另取原项 ID，按原生 `stateInput` 提供重复目标。停靠保留真实状态和恢复条件。不能借变更状态修复关系或让合并自动关单。

交回原项地址与修订、实读关系差额、维护动作、双端事实、未证项及下一合法动作。证据可回查即可，勿另造状态台账。
