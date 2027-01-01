# 项目规范适用配置的技术接续

## 目的及边界

本目录的 profile.json、rules/artifact-authority.json 与既有权威关系诊断是一套已存在的**技术配置**。项目专业 Profile 及其固定版本、真实采用、适用范围、独立专业义务与权限仍分属真实权源。项目接续读取受控的最小公开安全投影，不把私域专业规范复制为第二配置或运行时权源。

project-profile-binding.json 仅声明候选安全别名、拟接续版本与已存在的技术映射。declaredProfessionalProfileVersion 是声明值，不表示真实已采用的专业版本。不得放入私域原件、真实采用标识、URL、私域摘要、个人身份/权限、动态状态、真实业务输入或凭据。此接续不新增规则、算法、触发器、13 专业选择的机器实现、0.2/0.3 功能门或业务许可。既有 CLI 的独立技术作用不变。

公开声明严格 JSON schemaVersion=1，所有键精确、拒未知字段、重复键及未知版本。仅 projectKey=product-agent-team-book、professionalProfileKey=book-development-profile、declaredProfessionalProfileVersion="3"、declaration="candidate"。projection 精确绑定相对固定 profilePath=profile.json、profileId=book-authority-diagnostics、profileVersion=1.0.0、domainPath=rules/artifact-authority.json、domainId=artifact-authority、domainVersion=1.0.0、ruleId=authority-reference-consumer、ruleVersion=1.0.0、scopeId=declared-artifact-authority-relations、checkerId=authority-reference-v2、checkerVersion=2.0.0、effect=diagnostic-only。triggers 每一项为 {trigger,mode,requiredRuleIds}，唯一三正式当前/历史与 ordinary 独立空集，以真实既有 profile/domain/rule 和实际 selectedRules 对照。未知/重复/错版/错路径/checker/作用不读任意目标、不运行检查。没有候选配置授予实际采用或权限的字段。

## 使用入口和固定工程身份

从仓根执行：

    node scripts/product-development-profile.mjs --inspect

只读取实际固定公开 Code 文件，严格验证候选声明和真实 loadProfile/selectedRules 四个已知触发；回公开工程/配置固定身份与实际规则选择。真实无安装的专业来源 resolver、未独立证明的当前采用或历史用途时，bindingStatus=UNKNOWN、checkerInvoked=0、code=3，虽技术 inspection=OBSERVED，不解释为技术配置不健康或正式采用。该入口不执行检查、不读取 stdin、任意路径或真实私域输入。除精确 --inspect 外的参数拒绝。

可信宿主（非 caller）通过 repo-relative ESM 调用 createProjectProfileConsumer({authorizedEngineering,resolveProfileUse,readExpected,readActual,clock}).consume(request)。authorizedEngineering 是从实际获权独立固定 Code 取得 {head,files:[{relative,sha256}],evidenceRef}，files 精确按以下顺序且每项为实际公开原件 SHA-256，候选工作位可同时绑定真实 HEAD 与其实际候选源摘要；不可凭 HEAD 猜实际工作字节或将 evidenceRef 当专业采用：

1. config/product-development-spec-toolkit/project-profile-binding.json
2. config/product-development-spec-toolkit/profile.json
3. config/product-development-spec-toolkit/rules/artifact-authority.json
4. scripts/product-development-profile.mjs
5. scripts/product-development-lint.mjs
6. scripts/authority-references.mjs
7. packages/product-development-spec-toolkit/index.mjs
8. packages/product-development-spec-toolkit/cli.mjs

每次实际使用重新读取固定工程身份，验证真实普通物理文件/祖先及前后身份/字节、真实旧 profile 加载和规则选择，不接受输入路径或动态 checker。文件、HEAD、配置未知或变动停止受影响技术调用。Node 入口不承诺所有外部写者或跨进程原子隔离。 物理身份要求每个实际祖先、叶和打开的文件描述符在所需观测中均具有真实非零 bigint dev/ino，并比较同一物理链及前后字节；初次缺证返回 UNKNOWN，不调用独立输入或旧 checker。后继身份漂移或缺证停止余下相依动作，保实际已发生输入/检查回执，不冒未调用或重放。平台未提供可确认身份时不以两个零值冒同物。

## 独立实际使用契约

以下 record 均为严格 JSON 对象，列明字段必填；null 只用于明确规定的未知/不适用位置。Token 为非空有界稳定字符串（ASCII 字母数字起始、后续字母数字和 _ . : @ / -，至多256）；EvidenceRef 为非空有界无控制字符的实际独立证定位，允许合法锚，不是公开显示权。Hash 为小写64位十六进制 SHA-256；Instant 为实际 UTC ISO 毫秒时间（受信 clock.now；不以 caller 自报时点代实际当前）。本包不自动访问私域来源或解释 EvidenceRef。静态可信组成负责真实许可、源独立性、适用与采用证的取得；机械形状和独立事实绑定都必要，但即便同样字段不能自己证明现实真权。实际证能力未建立则 UNKNOWN。

request={requestId,actor,work,contract,subject:{identity,version},action,purpose,scope,relationScope,profileKey,profileVersion,asOf}：
- requestId/actor/work/contract/subject.identity/version/action/scope 为实际身份；scope 是业务范围，relationScope 是已声明权威关系数据的范围（不得用固定 technical scopeId 替代或为比较填造）。
- purpose 为恰一 before-formal-handoff、before-formal-authority-use、before-formal-historical-reference-use、ordinary-independent-research 或 professional-only；最后一种不是技术触发器。正式用途 relationScope 为 Token、profileKey/profileVersion 是请求的安全别名/声明版本；当前 asOf=null，历史 asOf 是真实明确当时适用时点、必须独立证及当前合法访问。普通或纯专业独立用途 relationScope、profileKey、profileVersion、asOf 均 null，不把未采用候选作为普通工作新门槛。caller purpose 不授 NA，独立实际作用分类才成立。

resolveProfileUse(request,publicEngineeringBinding) 是可信宿主针对同一真实对象、Work、作用、用途、时点的实际独立来源取得/判断。必须在任何私域内容获取之前按当前实际权限确认具体可读范围，不用读受限对象探权限；工具无默认私域取用能力。只允许实际返回下列归一化事实并逐值同绑定：

    UseObservation = {
      binding: request,
      classification: "CURRENT_FORMAL" | "HISTORICAL_FORMAL" | "INDEPENDENT_RESEARCH" | "PROFESSIONAL_ONLY" | "UNKNOWN" | "DENIED",
      classificationEvidence: {sourceIdentity,sourceVersion,scope,purpose,relationScope,evidenceRef,effectiveFrom,effectiveUntil} | null,
      profile: ProfileFact | null,
      profileAccess: AccessFact | null,
      expectedAccess: AccessFact | null,
      actualAccess: AccessFact | null,
      observedAt: Instant
    }
    ProfileFact = {
      identity, fixedVersion, source:{identity,version,sha256}, acquisitionReceipt, fixedSourceEvidence,
      publicKey, publicVersion, mappingEvidence, authorityKey,
      technicalBinding:{head,filesSha256,bindingSha256},
      adoption:{identity,version,profileIdentity,profileVersion,sourceIdentity,sourceVersion,mode,
        scope,purpose,relationScope,asOf,effectiveFrom,effectiveUntil,decision,evidenceRef}
    }
    AccessFact = {
      binding: request,
      source:{identity,version}, action:"read-profile"|"read-expected"|"read-actual",
      capability:"exact-authorized-source", verdict:"ALLOW",
      permissionSource,permission,revision,receipt,validFrom,validUntil
    }

普通/纯专业已真实证非这项机判时 classificationEvidence 限实际本请求、当期作用，profile 与三个 access 为 null，实际 ordinary 选择 declared 空规则，纯专业无技术选择；不读取无关输入或运行 checker，不判断其它真实专业义务。未知分类、调用者与实际分类冲突均 UNKNOWN，不假称 NA。

正式用途实际 ProfileFact 是同一真正固定专业对象与源版、独立固定取得取路、真实映射证，publicKey/publicVersion 与声明恰同。adoption 必须有实际有权 adopted 决定、同一 profileIdentity/profileVersion、同真实范围/用途/关系范围和时点（decision="ADOPTED"，mode="current"|"historical"）；当前有效区间 effectiveFrom <= 当前实际时间 < effectiveUntil（null 表示真实无终止边界），历史有效区间覆盖精确 request.asOf，而当前所有访问权限仍必须真实有效。adoption 和源固定身份分立；同 SHA 或非空证字符串不自授效力。technicalBinding 精确对应实际独立固定及本次实读的公开工程：head、按约定序列 files 的规范 JSON UTF-8 SHA-256、实际安全声明文件摘要；它是实际独立映射证的技术作用，不是从 resolver 参数复制得权。该公开工程绑定（普通/纯专业外分流为 null）由工具实际确认后提供给可信 resolver；resolver 的真实来源与采纳/对应证须独立取得并匹配，不从参数、当前文件同字或回声自证。classificationEvidence 当前合法且实际匹配本请求；各角色许可真实 source/action/能力/申请者绑定与收据及有效区间不同。profileAccess 对实际 profile.source 的身份/版，expectedAccess 与 actualAccess 是两个真正独立的源，不能以同一原件或由受检倒填独立预期。权限 receipt 和 observedAt 可实际新取，用稳定事实比较权源/映射/同一固定版/范围/许可身份版本及有效期；前后漂移/未知停止相依，不抹已发生合法读取或技术过程事实。

实际合法预期/实际输入 port 为 readExpected(request,access) 与 readActual(request,access)；工具在真实调用前及后重新获取实际用途、权源与各许可，任何未知不启动对应目标读。不以一次预读许可覆盖后来的变化。返回：

    RelationInput = {
      binding: request, source:{identity,version}, relationScope, producer,
      independentEvidence, sourceProof, accessReceipt, observedAt,
      byteSize, sha256, contentBase64
    }

accessReceipt 必须是本次具体合法读取回执，真实原字 canonical Base64、字节长度/SHA 严格相配、UTF-8 严格 JSON（无重复键或不安全结构）。预期和实际的形成者和实源独立（真实独立证，不以两名字代），实际内容中的 scope 对应已证 relationScope，独立 expected.target 与 actual.source 应为真实 subject.version。原 expected.authority 由真实实际 Profile use authorityKey 同物绑定；原两个已声明 authorityUse 的 mode/asOf 仍保持各自真实，不能重写 before/after、权源名或 actual document 来制造符合。具体可失败合法输入形状见旧 [项目测试](../../test/product-development-lint.test.mjs) 及 [接线测试](../../test/product-development-profile.test.mjs)，JSON 入口完全沿用既有 [权威关系规格](../../packages/product-development-spec-toolkit/specs/authority-reference.md)。测试虚构真实前提不得用于现实授权。

只在针对本次正式用途、独立合法两原件、实际工程配置和双侧真实同物合法取得成立后启动一次固定实际旧 CLI：

    node scripts/product-development-lint.mjs --profile config/product-development-spec-toolkit/profile.json --trigger <实际已确认三正式trigger之一> --stdin

stdin 为独立实际原件的 {expected,actual} 严格 JSON。拒绝动态命令/路径/URL 或配置提供的函数。真实 CLI 退出码/实际结构化回执、project/profile/version/trigger/唯一 rule/domain/scope/checker 及实际前后工程/权源稳定共同核验。历史例两个 asOf 均是明确同一毫秒时点，实际 authorityUseConfirmed/currentAccessConfirmed 是已声明输入而非真实权限来源；其余实际独立许可在外层成立。真实差/未知为旧 CLI 2/3；普通 declared empty NA 不等 matched。新项目绑定不改原算法，也不直接调用其 write/native 能力。

## 输出与可失败验收

输出为封闭安全字段：code 0/2/3，固定 reason；bindingStatus BOUND/UNKNOWN/NOT_APPLICABLE，实际 inspection、公开 declaration、工程文件相对路径/摘要、实际固定技术 selection；technical 内 actual process invocation（NOT_INVOKED/INVOKED/UNKNOWN）、checkerInvoked（0/1/null）、mechanical（matched/different/unconfirmed/not-applicable/null）、code（实际0/2/3或null）。inputs.expected/actual 仅安全状态 NOT_INVOKED/OBSERVED/UNKNOWN，记录本次真实各独立原件读取作用前件及合法观察范围，不显示内容或私域标识。businessPermission=false，professionalSemantics=not-evaluated。不显示 caller 的实际 work/subject/actor/私域 profile ID/证/权限、实际输入、原错误全文或未知字段。实际调用已发生但后验权源或工程身份变，outer UNKNOWN/3，已证旧技术作用/实际 receipt 范围如实分立，不能冒当前 BOUND 或否认实际调用；若实际回执未知则 mechanical/code 未证、checkerInvoked=null。真实未调用 checker 的前置拒绝为0，不用回执推敲目标。

验收至少独立构造：旧直接 CLI 实际0仅机械技术；新真实可信合成版本映射和正式作用与同一实际旧 rule/CLI 匹配，新 BOUND/0；无实际 resolver、错版/对象/工作/范围/权限/历史时点/同源或真正变更后的新调用UNKNOWN/3且没旧 checker；具体声明 schema/重复键/路径/版本/规则/checker 错实拒；明确合法普通 NA 与纯专业无匹配规则各不误挡、不获取无关原件；真实当时合法历史0及不当历史3；真实规则差2、真实不充分3；实际合法先前输入获取或 CLI 后漂移保事实，禁止借旧0推当前。测试只使用可独立失败的虚构数据、实际固定 Code 和原 CLI，真实同版前后读回，不制造配置换规则或业务采用。原工程工作位及实际合法运行证由现工程规范管理，禁止系统临时目录/任意目标读取。
