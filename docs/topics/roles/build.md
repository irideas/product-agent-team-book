# Build 的专业主责 {#roles-build}

[返回主责分布表](../roles.md#role-matrix)　·　[十四角色中文导读](./overview.md#role-overviews)　·　[Build 阶段正文](../../development/build.md#phase-build)

落实方案、形成可运行增量及其工程证据，供后续专业判断。本阶段共 37 项成果。每项先说明专业用途，英文名称链接至 AWS 固定版原卡。

角色标题中括号内的数字表示该角色在本阶段主责的原始成果卡数量，与人数和岗位数无关。

## Product Sponsor（6） {#p5-r1}

- 向管理层同步决定和风险（Artifact · [executive status update](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/executive-status-update.md)）
- 将需治理的情况及决定整理成简报（Artifact · [governance briefing](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/governance-briefing.md)）
- 复核原商业依据或重置投资假设（Outcome · [business-case reconfirmation or reset](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/outcomes/business-case-reconfirmation-or-reset.md)）
- 确认设计合作方承诺（Outcome · [committed design partners](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/outcomes/committed-design-partners.md)）
- 确定范围变更是否批准（Outcome · [scope-change decisions](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/outcomes/scope-change-decisions.md)）
- 提供下游继续工作所缺的条件（Outcome · [unblocked dependencies](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/outcomes/unblocked-dependencies.md)）

## Product Owner（1） {#p5-r2}

- 记录哪些增量被接收及适用范围（Outcome · [accepted increments](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/outcomes/accepted-increments.md)）

## Business Analyst（3） {#p5-r3}

- 跟踪实现过程的假设及已观察收益（Artifact · [assumptions & benefits-tracking log](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/assumptions-benefits-tracking-log.md)）
- 记录变更对工作和受众的影响（Artifact · [change impact report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/change-impact-report.md)）
- 将澄清后需求交给设计、实现和验证（Artifact · [clarified requirements](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/clarified-requirements.md)）

## Architect（6） {#p5-r5}

- 报告架构实现状态及偏离（Artifact · [architecture status report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/architecture-status-report.md)）
- 记录实现对相关规范的符合与偏差（Artifact · [conformance findings](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/conformance-findings.md)）
- 就设计实施中的疑问提供指导（Artifact · [design guidance sessions](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/design-guidance-sessions.md)）
- 分析变更的技术影响和受影响边界（Artifact · [technical impact analysis](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/technical-impact-analysis.md)）
- 更新已作出的架构决策记录（Artifact · [updated ADRs](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/updated-adrs.md)）
- 记录技术阻塞如何解除（Outcome · [resolved technical blockers](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/outcomes/resolved-technical-blockers.md)）

## Security & Compliance（2） {#p5-r6}

- 按风险分流并安排漏洞处置（Artifact · [triaged vulnerabilities](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/triaged-vulnerabilities.md)）
- 记录漏洞扫描发现及关联版本（Artifact · [vulnerability scan report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/vulnerability-scan-report.md)）

## Site Reliability Engineer（1） {#p5-r7}

- 复核本次变更日志及范围（Artifact · [reviewed change log](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/reviewed-change-log.md)）

## Project Manager（7） {#p5-r8}

- 报告实际消耗与预算偏差（Artifact · [budget burn report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/budget-burn-report.md)）
- 把范围变更的依据和影响整理供决策（Artifact · [change control package](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/change-control-package.md)）
- 记录跨团队依赖及协调事项（Artifact · [cross-team sync notes](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/cross-team-sync-notes.md)）
- 跟踪供应商交件及接收条件（Artifact · [managed vendor deliverables](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/managed-vendor-deliverables.md)）
- 将反馈落实为流程改进动作（Artifact · [process improvement actions](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/process-improvement-actions.md)）
- 更新风险、假设、问题及依赖（Artifact · [updated RAID log](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/updated-raid-log.md)）
- 按周或双周报告进展和卡点（Artifact · [weekly/biweekly status report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/weekly-biweekly-status-report.md)）

## Developer（9） {#p5-r9}

- 形成符合约定的功能实现（Artifact · [feature code](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/feature-code.md)）
- 随接口实现生成相应文档（Artifact · [generated API docs](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/generated-api-docs.md)）
- 实现并交验已承诺的工作项（Artifact · [implemented workitems](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/implemented-workitems.md)）
- 在实现中加入可观察的度量或日志（Artifact · [instrumented code](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/instrumented-code.md)）
- 记录静态检查及偏差（Artifact · [lint/static-analysis report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/lint-static-analysis-report.md)）
- 在参照示例的主干上集成已审代码（Artifact · [merged code in main branch](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/merged-code-in-main-branch.md)）
- 形成可验证价值的最小产品（Artifact · [MVP](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/mvp.md)）
- 跟踪待澄清的需求问题及其结论（Artifact · [requirements questions log](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/requirements-questions-log.md)）
- 完成代码审查并记录处置（Artifact · [reviewed code](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/reviewed-code.md)）

## QA / Tester（2） {#p5-r10}

- 形成可重复运行的自动化测试（Artifact · [automated test suite](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/automated-test-suite.md)）
- 记录实际集成组合、测试结果与失败证据（Artifact · [integration test results](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/5-build/artifacts/integration-test-results.md)）

[上一阶段 · Plan](./plan.md#roles-plan)　[返回主责分布](../roles.md#role-matrix)　[下一阶段 · Verify](./verify.md#roles-verify)
