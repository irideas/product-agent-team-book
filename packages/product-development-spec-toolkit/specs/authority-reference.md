# 权威关系诊断

## 目的和对象

在适用规则指定的正式交件或权威引用前，为已声明关系核查独立预期与实读确定对象版是否一致，识别已证差、未知和明确不适用。既存相同文字不等同相同权威身份或版本。机械关系符合不能代替专业正确性、完整业务覆盖及有权采用。

## 接口和约束

通用 [index.mjs](../index.mjs) 使用 profile 入口 `profile.json`、明确相对 `rules/*.json` include、真实静态 checker id/version 及触发作用。包含路径白名单、读取前物理关系校验、严格 JSON 和注册结果的诊断字段约束。不接动态执行代码、网络引用、任意路径查找。实际项目 [profile](../../../config/product-development-spec-toolkit/profile.json) 与 [规则域](../../../config/product-development-spec-toolkit/rules/artifact-authority.json) 经 [静态项目接线](../../../scripts/product-development-lint.mjs) 注册已有 `authority-reference-v2@2.0.0` 比较器。

明确两份独立来源：
- expected：`scope,complete,basis,target,authority,sources,rules,authorityUse`。
- actual：`scope,complete,source,before,after,document,authorityUse`；受检 document 采用 schema 2.0 的 draft 或 stable 内容表示（文稿状态不证明采用）。
- 两者 `authorityUse`：`mode,authorityKey,asOf,currentAccessConfirmed,authorityUseConfirmed`，当前使用 asOf=null，合法历史使用实际相同固定 UTC 时点。字段声明不是访问许可或真实采用决定。

输入为一个严格 JSON 信封 `{expected,actual}` 经 stdin，或两个独立已获权的绝对本地文件；项目只准指定真实运行区域内的普通文件，禁止同一物理文件作两份独立输入。工具不主动解引用外部文件、页面或网络，不以正在受检对象倒填独立预期。

## 输出与消费

`executeProfile` 或由项目 CLI 使用的 `runLintCli` 输出结构化诊断 code、mechanical、checker id/version、scope 和允许的差异定位。0 是机械匹配、有据不适用或仅帮助；2 是确切关系/版本/身份等错误；3 为输入、权源变更、实际范围、覆盖或关系不明。对未知附有限原因和安全定位，禁止任意内容回显。不能把旧引用的历史效力作今天现权，不能把普通独立研究强制为关口。

## 具体输入结构与关系语义

本项 scope 是独立预期与实读核查同一的业务关系集合；两侧 complete 必须 true，不得 truncated 或 authorityConfirmed/purposeConfirmed/responsibilityConfirmed 显式不为 true。expected.basis 指真实独立预期依据（不得为实际受检对象自身），target 指指定受检固定版；actual.source 必须同 target，before 和 after 必须同 independently observed expected.authority（真实权威快照标识）。只接受本领域外层上述字段与可选四个覆盖声明字段（truncated 及三个 Confirmed），不是任意 schema；actual.document 允许真实原文其他不相关字段，不新增要求。

- expected.sources 与 actual.document.sources 需要以下三个明确彼此不同的真实入口引用：`current_authoritative_rules`（规范权威）、`current_development_practice_experience`（经验）、`current_error_tracking_index`（当前问题追踪）。引用为非空 pointer（page_ 标识或有 scheme 的无空格字符串）；比较器不主动访问它们。
- expected.rules 为非空数组，每个 `{id,rule_basis}` 的稳定 id 唯一；actual.document 具 `schema_version:'2.0',status:'draft'|'stable',sources,rules`。rules 行同 id，rule_basis 为实际引用数组。每个 reference 的身份键是 type 与 reference（仅等价页面 URL 外壳规范化，不去掉版本或锚）。
- rule_basis 元素必有 `type,reference,purpose`，purpose 非空实际作用说明。type 精确枚举：`Current Norm`、`Specific Decision`、`Current Skill/tool`、`Current Authority Route`、`Historical Practice`、`Case/Event Evidence`。可选 `purposeId` 为独立已证共同稳定用途（两边只要任一有就都须非空且同值；文字不被该工具专业解释），`actual_current_version_source` 为真实现用版本定位的非空字符串，`fixed_sha256` 为 64 位小写十六进制摘要。存在摘要并不建立权威或版本适用；缺独立预期证时未确认。两侧不得以旧 `norms/current_norm_refs` 并列冒当前 basis。
- actual 每项另必须有 `prior_field,prior_position,prior_reference`：全 null 表示无旧结构关系，或 field 是 `norms` / `current_norm_refs`，position 为正安全整数（旧数组一基位置），reference 为非空真实旧引用。旧位置仅记录来源，不授当前效力。
- 等价版本取路只允许来自独立 expected 的对应 reference 的 `equivalences` 数组：每项 `{evidence,actual_current_version_source,fixed_sha256}`，evidence 指独立同物证明且不同于受检 source，actual_current_version_source 为 pointer 或 null，各定位唯一，摘要须与该独立 reference（或首个有证等价项）同一固定字节。不能改 reference 的原身份/type/purposeId。
- 已独立证实的补充关系可在 expected.rules 某行的 `supplementaryEvidence` 声明，元素是上述 expected reference 加独立 `evidence`（不能以 Current Authority Route 补充、不能覆盖必需项或重复键）。actual 不可自带这两类证明。真实未登记的额外关系为 review-needed/3；并非直接错误或允许。缺失必要关系、重复、明确错误类型、版本/取路/摘要等为 2；输入缺/冲突、缺真实版本证等 3。该项目 checker 不接受实例比较扩展或其他外层自填字段。

实际 `authorityUse` 五字段精确匹配两侧，authorityKey 分别等于 expected.authority / actual.before；`before-formal-handoff` 和 `before-formal-authority-use` 要 current/asOf=null；`before-formal-historical-reference-use` 要 historical、两侧同真实规范 ISO 毫秒 UTC 时间，当前取证权与当时用途的实际证明均应存在。两个 Confirmed 标记必须 true 才消费；不是签发授权。

下面是一份最薄 stdin JSON 信封（全部虚构，两个来源分别枚举字面值，不从 actual 倒填 expected）。从仓根的合法调用使用 `node scripts/product-development-lint.mjs --profile config/product-development-spec-toolkit/profile.json --trigger before-formal-handoff --stdin`。例子只用于合成环境：

```json
{
  "expected": {
    "scope":"sample-relations","complete":true,"basis":"page_sample_independent#obligation",
    "target":"sample-artifact-v2","authority":"sample-authority-v3",
    "authorityUse":{"mode":"current","authorityKey":"sample-authority-v3","asOf":null,"currentAccessConfirmed":true,"authorityUseConfirmed":true},
    "sources":{"current_authoritative_rules":"page_sample_rules","current_development_practice_experience":"page_sample_practice","current_error_tracking_index":"page_sample_errors"},
    "rules":[{"id":"sample-consumer","rule_basis":[
      {"type":"Current Norm","reference":"page_sample_norm#section","purpose":"Use required relation","purposeId":"sample-use","actual_current_version_source":"page_sample_fixed_v3","fixed_sha256":"1111111111111111111111111111111111111111111111111111111111111111"}
    ]}]
  },
  "actual": {
    "scope":"sample-relations","complete":true,"source":"sample-artifact-v2",
    "before":"sample-authority-v3","after":"sample-authority-v3",
    "authorityUse":{"mode":"current","authorityKey":"sample-authority-v3","asOf":null,"currentAccessConfirmed":true,"authorityUseConfirmed":true},
    "document":{"schema_version":"2.0","status":"draft",
      "sources":{"current_authoritative_rules":"page_sample_rules","current_development_practice_experience":"page_sample_practice","current_error_tracking_index":"page_sample_errors"},
      "rules":[{"id":"sample-consumer","rule_basis":[
        {"type":"Current Norm","reference":"page_sample_norm#section","purpose":"Use required relation","purposeId":"sample-use","actual_current_version_source":"page_sample_fixed_v3","fixed_sha256":"1111111111111111111111111111111111111111111111111111111111111111","prior_field":null,"prior_position":null,"prior_reference":null}
      ]}]}
  }
}
```

预计机械匹配 0；仅把 actual 的版本定位改成旧版（即使正文或 SHA 相同）为 2；把 actual.after 改成新权威、actual.complete=false 或实际当前权限未确认则 3。历史用途要实际独立确定两份在指定历史时点的证，再使用历史 trigger，两侧当前取得权限仍有效。另可用明确 ordinary-independent-research trigger 得 not-applicable，无须读取上述输入。更深等价/补充关系见 [实际比较器](../../../scripts/authority-references.mjs) 的 validExpectedRef/validExpectedRule；独立项目例索引：[项目接线测试](../../../test/product-development-lint.test.mjs) 的 “actual project single current profile and compare adapter: old/current/history/unknown and differing relation positions” 和 “real command entry shares the same profile/adapter and actual stdin 0/2/3 behavior”。

## 真实测试位置

[通用测试](../test/toolkit.test.mjs)包含严格 JSON、静态注册/作用域、未知诊断不泄露等。[项目接线测试](../../../test/product-development-lint.test.mjs)实际核当前/历史/错误类型和对象版、stdin CLI 0/2/3、获权本地输入及 include 逃逸。后组的实际本地文件测试需要独立合法准备的明确 fixture；仅运行缺 fixture 的测试不能宣完整覆盖。运行说明见[包 README](../README.md)。
