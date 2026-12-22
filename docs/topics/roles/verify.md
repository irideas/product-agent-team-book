# Verify 的专业主责 {#roles-verify}

[返回主责分布表](../roles.md#role-matrix)　·　[十四角色中文导读](./overview.md#role-overviews)　·　[Verify 阶段正文](../../development/verify.md#phase-verify)

根据有效要求和实际候选，形成专业结论、缺陷信息及风险判断。本阶段共 29 项成果。每项先说明专业用途，英文名称链接至 AWS 固定版原卡。

角色标题中括号内的数字表示该角色在本阶段主责的原始成果卡数量，与人数和岗位数无关。

## Product Sponsor（5） {#p6-r1}

- 判断发布前的总体准备程度（Artifact · [launch-readiness assessment](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/launch-readiness-assessment.md)）
- 确认已知问题和剩余风险可接受（Outcome · [approved known-issues & risk acceptance](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/outcomes/approved-known-issues-risk-acceptance.md)）
- 确认发布目标群体（Outcome · [approved launch cohort](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/outcomes/approved-launch-cohort.md)）
- 确认本次正式发布日期（Outcome · [committed launch date](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/outcomes/committed-launch-date.md)）
- 提前向市场与分析师说明发布方向（Outcome · [warmed market & analyst briefings](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/outcomes/warmed-market-analyst-briefings.md)）

## Business Analyst（2） {#p6-r3}

- 评估是否具备实现可衡量收益的条件（Artifact · [benefits-readiness report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/benefits-readiness-report.md)）
- 组织用户验收并留下检验结论（Artifact · [UAT coordination & results](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/uat-coordination-results.md)）

## UI/UX Designer（1） {#p6-r4}

- 核对实现画面与视觉要求（Artifact · [visual QA report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/visual-qa-report.md)）

## Architect（2） {#p6-r5}

- 说明架构未决风险与影响（Artifact · [architectural risk report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/architectural-risk-report.md)）
- 以证据评估实现是否满足架构约定（Artifact · [architecture validation report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/architecture-validation-report.md)）

## Security & Compliance（2） {#p6-r6}

- 记录安全验证结果和剩余风险（Artifact · [security test report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/security-test-report.md)）
- 裁定合规条件是否允许发布（Outcome · [compliance go/no-go](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/outcomes/compliance-go-no-go.md)）

## Site Reliability Engineer（3） {#p6-r7}

- 记录系统面对故障时的试验结果（Artifact · [resilience test results](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/resilience-test-results.md)）
- 核实指标观测能反映预期行为（Artifact · [verified KPI telemetry](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/verified-kpi-telemetry.md)）
- 确认生产准备评审结果（Outcome · [PRR sign-off](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/outcomes/prr-sign-off.md)）

## Project Manager（3） {#p6-r8}

- 维持缺陷状态与分流节奏（Artifact · [defect status & triage cadence](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/defect-status-triage-cadence.md)）
- 汇总发布准备证据、风险及未决事项（Artifact · [launch-readiness status pack](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/launch-readiness-status-pack.md)）
- 组织验证顺序、责任和进入条件（Artifact · [verify execution plan](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/verify-execution-plan.md)）

## Developer（1） {#p6-r9}

- 验证迁移步骤与恢复安排是否可用（Artifact · [migration runbook validation](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/migration-runbook-validation.md)）

## QA / Tester（6） {#p6-r10}

- 记录无障碍审计覆盖和发现（Artifact · [accessibility audit report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/accessibility-audit-report.md)）
- 报告性能测试目标及实测结果（Artifact · [performance test report](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/performance-test-report.md)）
- 形成跨专业准备度判断（Artifact · [readiness assessment](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/readiness-assessment.md)）
- 记录回归检验结果与未覆盖范围（Artifact · [regression test results](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/regression-test-results.md)）
- 分流用户验收发现的缺陷（Artifact · [triaged UAT defects](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/triaged-uat-defects.md)）
- 确认用户验收或测试发布的结论（Outcome · [UAT/beta sign-off](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/outcomes/uat-beta-sign-off.md)）

## Release Manager（2） {#p6-r11}

- 确认构建及部署流水线达到稳定要求（Artifact · [stable build/deploy pipeline](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/stable-build-deploy-pipeline.md)）
- 确认预发布环境与检验需要相符（Artifact · [validated staging environment](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/validated-staging-environment.md)）

## Technical Writer（1） {#p6-r12}

- 核实产品文档准确、齐备且同版（Artifact · [verified docs](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/verified-docs.md)）

## Customer Support / Success（1） {#p6-r14}

- 招募适合用户验收的参与群体（Artifact · [recruited UAT cohort](https://github.com/aws-samples/sample-claude-code-agents-for-product-teams/blob/55797ac5ec31797af12d50e199377c4d7e00d060/phases/6-verify/artifacts/recruited-uat-cohort.md)）

[上一阶段 · Build](./build.md#roles-build)　[返回主责分布](../roles.md#role-matrix)　[下一阶段 · Launch](./launch.md#roles-launch)
