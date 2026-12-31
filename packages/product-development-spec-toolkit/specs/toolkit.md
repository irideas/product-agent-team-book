# Product Development Spec Toolkit：包与能力契约

## 目的和边界

在真实产品开发工作中，为明确的规格关系、工作成果准备性、关项作用协议提供可独立消费的技术接口和可反驳验证。工具处理已合法获得并明确限定的输入；不是产品开发规范的主本、权威知识库、工作状态台账、授权服务或专业接受者。

## 对象和组成

- 通用实现：[index.mjs](../index.mjs) 提供严格 JSON 解析、profile 配置核验、静态 checker 注册、规则选择和机械诊断；[cli.mjs](../cli.mjs) 导出 `runLintCli`，由具体项目组成根调用，不是独立可执行命令。
- [权威关系诊断](authority-reference.md)：独立预期、实际固定版和用途的比较，不探读引用目标。
- [关项协议](close-work.md)：独立工作条件和真实作用/传播的判断、受控合成协议。实际写端口不是包的默认能力。
- [关项准备性](close-readiness.md)：合法独立来源、实际原生观测和既有准备判断的只读组合。READY 不发放行动许可。

项目通过静态组成根绑定具体规则、信任来源和实际运输接口。真实有效规则、版本、采用作用和具体授权另从当前唯一正式权威取得；配置或包存在不产生其效力。

## 输入与失败

`parseStrictJson(input, limit)` 拒非法 UTF-8、重复解码键、不正结构和超限输入；缺未知必要条件不可填默认值。 `compileProfile(data, domainData, entries)` 和 `loadProfile({profilePath,profileRoot,registry})` 核明确配置、静态注册及作用覆盖。 `readInputPair` 核指定输入根和两个明确普通文件，不解析引用目标，`readInputEnvelope` 只接独立 expected/actual 的严格 JSON。 `selectedRules` 与 `executeProfile` 使用已编译配置，不默认为全部规则。

诊断退出 0 是机械匹配或明确不适用，2 是已证差，3 是未知；专业语义、行为许可、外部权限、未声明覆盖和具体效果并不由退出码成立。关项与准备性使用各自的实际判词契约。保护受影响行为，不扩大到合法独立行为；对不确定实际作用不重放。

运行资源由实际工作环境规范和依法受权的运行入口管理，包不自行创建工作树或系统临件，也不具备平台 ACL、任意 raw 工具或跨进程强控制。

## 可构造的通用配置与静态注册

配置与输入是两类对象。配置须是严格 JSON（schemaVersion 数值 1），下列对象字段均必填、不可任意追加：

- Profile：`schemaVersion, profileId, version, projectKey, purpose, include, triggers`。include 每项为 `{path,domainId,version}`，path 只接受相对配置根的 `rules/<小写名称>.json`（小写字母开头，其后小写字母、数字、连字符）；不接受上溯、URL、其他目录或路径别名。每项路径与域身份唯一。triggers 含 `{id,requiredRuleIds}`，声明该触发点必须且只须消费的规则集合；可明确空集合，但整个 profile 至少有一个非空触发。
- Domain：`schemaVersion,domainId,version,rules`，域身份和版本严格等于 include 声明。rules 为非空数组，每条 `{id,version,scopeId,triggers,effect,description,checker:{id,version}}`。rule id 跨全部域唯一，triggers 非空，effect 只支持 `diagnostic-only`。每个触发实际命中的规则 ID 集必须与 profile 的 requiredRuleIds 完全相同，规则不能绑定未注册触发。
- ID 为小写英语字母开头、字母和数字组成的连字符分段（最多 96 字符）；version 为数字三段（如 1.0.0）；purpose、description 为非空、无控制字符的说明（最多 600 字符）。上述配置数组通常限 128 项。scopeId 是所检查关系的声明，不表示已完备真实业务范围。
- 静态 registry 为可信组成根提供的 JS 数组（不是 JSON 输入）；每项 `{id,version,reasonCodes,locationFields,run}`。id/version 组合唯一；reasonCodes 为预先限定的非空诊断标识列表（最多 256）；locationFields 逐安全字段声明 `'index'`（非负安全整数）或允许的有限字符串枚举。run(expected,actual,{trigger,scopeId}) 同步返回严格 `{code,findings:[{reason,code,location}]}`，其中 code 只能 0/2/3；reason 和 location 必须通过登记白名单。不能从输入拼新诊断码、透传私域值或注册动态 handler。0 的 findings 只能含 0；2/3 至少有一个同码 finding。

最薄的虚构独立组成（从仓根导入，全部为内存样本，可独立运行；不代表真实授权或规则）：

```js
import {compileProfile, executeProfile} from './packages/product-development-spec-toolkit/index.mjs'
const profile = {schemaVersion:1, profileId:'sample-profile', version:'1.0.0',
  projectKey:'sample-project', purpose:'Compare a declared sample relation',
  include:[{path:'rules/sample.json',domainId:'sample',version:'1.0.0'}],
  triggers:[{id:'formal-use',requiredRuleIds:['sample-rule']},
    {id:'independent-study',requiredRuleIds:[]}]}
const domain = {schemaVersion:1,domainId:'sample',version:'1.0.0',rules:[
  {id:'sample-rule',version:'1.0.0',scopeId:'sample-relation',triggers:['formal-use'],
    effect:'diagnostic-only',description:'Compare declared values',
    checker:{id:'sample-checker',version:'1.0.0'}}]}
const registry = [{id:'sample-checker',version:'1.0.0',
  reasonCodes:['value-difference','value-unknown'],locationFields:{index:'index'},
  run(e,a) {
    if (typeof a?.value !== 'string' || typeof e?.value !== 'string')
      return {code:3,findings:[{reason:'value-unknown',code:3,location:{}}]}
    return e.value===a.value ? {code:0,findings:[]} :
      {code:2,findings:[{reason:'value-difference',code:2,location:{index:0}}]}
  }}]
const compiled = compileProfile(profile,new Map([['rules/sample.json',domain]]),registry)
const expected = {value:'independently-required'}
const actual = {value:'independently-required'}
console.log(executeProfile(compiled,'formal-use',{expected,actual}).code) // 0
console.log(executeProfile(compiled,'formal-use',{expected,actual:{value:'other'}}).code) // 2
console.log(executeProfile(compiled,'formal-use',{expected,actual:{}}).code) // 3
console.log(executeProfile(compiled,'independent-study').mechanical) // not-applicable
```

实际文件方式调用 `loadProfile({profilePath,profileRoot,registry})`，profileRoot 为独立可信组成提供的绝对路径，profilePath 只指其 profile.json；所有 include 先验证真实物理链，再读取有限字节及复核，物理未知、链接/重解析、边界越出或变化均拒。本包不会寻找另一个配置或读引用目标。通用 `runLintCli(args,{profileRoot,inputRoot,registry,stdin,help})` 的两个根和 registry 由可信组成预设；CLI 参数只选合法 profile、已登记 trigger 和独立输入（stdin 信封或真实 inputRoot 内两个不同物理文件），`--help` 不读证据。配置限 256 KiB，单一输入 JSON 限 16 MiB，最大嵌套 80；拒 BOM、非法 UTF-8、重复解码键、非安全整数等。空触发集合明确不适用时不读取业务输入；无登记触发或配置/输入错误为 3，配置直接编译失败可抛出 ToolkitError，`executeProfile`/CLI 形成结构化判词。

结果含 schemaVersion、businessPermission:false、professionalSemantics:not-evaluated、coverage:declared-independent-inputs-only、checks（实际规则、域、scope、checker 版本及 findings），总体 3 优先于 2、再 0。不是全局状态、授权或强制全部工作跑。例索引：[通用测试](../test/toolkit.test.mjs) 中 “one static registered checker is reusable for two genuinely different fictional profiles”、“profile fields, include allowlist, registered checker version and scope coverage fail closed”、“unrecognized checker diagnostics cannot echo arbitrary input values”；实际项目使用点见 [authority-reference](authority-reference.md)。

## 交付和验证

本包为仓库内 private Node.js ESM；当前公开 package 导出仅 `.` 和 `./cli`，其余模式使用 [README 的仓内路径](../README.md)，不声称 npm 发布。

- [通用严格解析及配置测试](../test/toolkit.test.mjs)
- [关项合成作用测试](../test/close-work.test.mjs)
- [关项准备性合成测试](../test/close-work-readiness.test.mjs)

包内 `npm test` 明确覆盖三组。项目 root 独立接线用 [根 README](../../../README.md) 的专用入口（准备实际合法 fixture）。真实授权及非作者专业、外部服务效果另行核实。
