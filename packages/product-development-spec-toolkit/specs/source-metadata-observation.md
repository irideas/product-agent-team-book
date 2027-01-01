# 声明式来源元信息观察

## 目的与技术边界

给真实已获权取得的固定文稿提供可重复、可定位的来源声明观察。文稿中的来源指针、版本摘要、形成史和当期用途有时变化不同步；人工逐条重新抄录容易漏行、误读格式或把旧形成元当当前有效依据。这里仅回答“这件精确原字的受支持来源列表中，怎样的字面记录实际出现在哪里，已覆盖多少、还有哪些未知”。不把声明自身认作权力或真实关系成立。

本能力为通用包内纯函数，不读取路径、网络、数据库、Pages 或 Git，不安装宿主、权源解析器、权限服务或项目规则，不启动 checker、不写文件、不建立流程必跑门。宿主先有针对主体、具体对象、用途与范围的真实访问许可，再合法取得完整固定源；禁止通过本函数的返回值追认获取许可或扩张读取。受限、未知权限或只允许元信息的对象不得为了构造完整文稿输入而读取。字面指针不被解引用，输出给同一有权限的受众，不默认可公开、传播或日志化；敏感原字、定位和用途不得进入公共源码、遥测或未获权接收者。

输入/输出互相绑定固定物，不证明其真实当期效力。相同内容、摘要、来源声明、页锚、章节号或 Git 对象拼写不足以证明真实对象同一、实际现行作用、采用或专业判据。同一旧版本真实形成引用不一定错误；后继当前用旧引用仍须由独立真实权源和作用判定。观察存在两个标题，也不证明应引用哪个具体专业判据；引用错前缀或章节号需要专业结构/对象关系的独立判断，不是本函数的工作。完整来源列表结构不等于完整业务依赖或应有来源集合。

## 最薄公共接口

拟定义包内 repo-relative ESM，独立的 `source-metadata-observation.mjs` 导出同步函数 `observeDeclaredSourceMetadata(input)`。输入仅按值、无 callback；输出为普通可 JSON 序列化数据。无默认文件路径/自动下载，无 CLI、运行时动态代码或宿主授权回调。此规格不改变既有包的现有导出和工程诊断。

输入字段全部精确（可选字段明确标注）：

    {
      schemaVersion: 1,
      artifact: {identity: "fiction-artifact", version: "edition-7"},
      expected: {
        identity: "fiction-artifact", version: "edition-7",
        byteSize: 123, sha256: "<64 lowercase hexadecimal>"
      },
      bytes: Uint8Array,           // 真实完整原字；Buffer 作为 Uint8Array
      format: "markdown-frontmatter-sources-v1",
      targets?: [
        {resource: "urn:fiction:requirements"},
        {resource: "urn:fiction:another", fixed: null}
      ]
    }

- artifact 是宿主实际合法取得的原件身份和固定版本；expected 是另行按真实合法固定源事先可核的身份、版、字节数和摘要。两身份/版逐字相同，expected.byteSize 是非负安全整数，实际 bytes.length 和实际计算的 SHA-256 精确对应；不由同一个输入内容自行制造真期待。expected 是宿主已独立固定证而非 actual 自报的 envelope；actual 原字由 bytes 独立观察得到 byteSize/sha256，合法薄摘录自身若另有固定身份，可成为另一份原件，但不得将摘录充当完整原件输入或沿用原件 expected。工具只检机械同一性，不认证宿主、证来源或版本权威。身份/版为非空、无控制字符、有效 Unicode 的不透明字符串，各 UTF-8 至多 1024 B，区分大小写、不规范化；不得用显示名猜同物。
- bytes 严格为 Uint8Array（包括 Buffer，排除 SharedArrayBuffer backing、代理、任意 getter/对象或字符串替代）；对该明确范围同步快照，读原字实际 SHA 与 byteSize 后再解码。输入最大 16 MiB，源区域最大 2 MiB，单项最大 16 KiB，最多 4096 项；每个受支持字面 URI/role 最大 UTF-8 4096 B，targets 最多 256。预算以实际输入和实际源区计量：bytes 超16 MiB 或 targets 超256 → REJECTED/input-limit（不得解析或静默截断）；源区域超2 MiB、项数超4096或单项超16 KiB → UNKNOWN/source-limit，在预算内明确的源观察可保，未扫余项可能相关则不认完整选择；达到预算即停，不为找某目标继续探测。单字段超过4096 B → 该项 UNKNOWN/row-unconfirmed（不回显超限字段）。输出只保必要已知行及有限目标、诊断；预算丢失真实交验范围不得报完整。对象仅普通数据容器、精确自有字段，无继承许可、原型构造/key 扩展或访问器。未知 schemaVersion 或 format 不猜别的解析法。文稿自身 type 是未解析的业务声明，不由它选择隐式格式或判断适用性。
- format 明确用于下述具有有限 frontmatter 结构且支持三种已定义行形式的文本。不是 Markdown、任意 YAML、任意 JSON5 解析器，不自动推断未知层级、锚、别名、继承/合并、注释语义、编码转换或 Unicode 同义。全文字节固定，实际只是查看来源区域。
- targets 省略表示尝试整个受支持 sources 列表；非空数组表示独立指定的精确字面选择（空数组拒，不与未指定混用）。每项仅 resource 和可选 fixed；无 fixed 字段则按 resource 精确等值，fixed:null 指明该记录未有 fixed 字段，fixed:string 要求精确 URI 等值。不能用 URL 子串、短名、摘要、自动补锚或规范化替换身份。任一 target 重复、重叠或因多个候选不唯一，按选择未知；同 resource 的两个相同 fixed（含双省略）重叠，同 resource 的一个未指定 fixed（任意 fixed）与另一具体 fixed/null 同样重叠；两个不同具体 fixed（含明示 null）不因此重叠。相同资源具有两个不同 fixed 的真实行可被逐一观察，用无 fixed 目标去匹配会不唯一。targets 不代表完整业务依赖，也不授权读取任何未许可对象。禁止由 caller 拿目标列表声明所有来源。

## 支持的精确文本结构

原字整体严格 UTF-8 fatal 解码，禁止 BOM、非法编码、NUL 和孤立 Unicode 代理。仅支持全文件一致 LF 或一致 CRLF（包括正文所存在的 EOL）。混合 LF/CRLF 或任何孤立 CR 为 REJECTED/invalid-line-endings、artifact=null、无 rows/targets、覆盖为假；不将其当可部分观察的未知列表；不进行换行归一化、删空白或转义回写原件。完整文件允许末端无 LF。行编号从 1 起，byte span 为原字 UTF-8 上从 0 起半开区间。

1. 第 1 行完全为 `---`，到第一个后继独占同文本的关闭行；缺少关闭为 UNKNOWN。frontmatter 中精确 column-0 的 `sources:` 恰一次。源列表从其下的第一项开始，到下一个明确 column-0 普通键或 frontmatter 关闭行之前。受支持键边界严格 ASCII `^[A-Za-z][A-Za-z0-9_-]*:(?:[ ]+[^\t\r\n]*|)$`（冒号紧随键，值若有须至少一个 ASCII 空格分隔，tab 不支持；允许 revision-id: "v2"）。在列表内遇到 `:...`、空键、无分隔的 `key:value` 或其它不合语法的 column-0 行，不是合法结束键，UNKNOWN/source-region-unconfirmed、sourceRegion=null、无观察行；不把未知边界前的列表冒完整。关闭行仍精确 `---`。在整个已界定 frontmatter 检查 sources: 唯一，后续再出现同键仍不支持。未识别的边界、重复 sources、零项但只有空的 `sources:`、注释/空行/非受支持项导致列表结构或解析覆盖未知；不把猜测的范围当空或完整。其他 frontmatter 字段只定位，不解析其业务值；正文任何同字行不参与。没有可确认的合法列表范围便不构造观察行。
2. 每个项以恰两空格加短横线与空格（`  - `）开始。受支持行形态：
   - 严格 JSON flow，对前缀后的 JSON 对象使用实际包级 strict JSON 解析（重复 key 必须拒）。单行可为 `  - {"resource":"urn:fiction:r","sha256":"..."}`；多行只有首行以 `  - {` 开始，续行均恰四空格起（非空 JSON 内容），末行为四空格加右花括号；将首行去掉该项前缀与续行原字按原 EOL 拼接交给 strict JSON，首末仅合法 JSON 空白。必须完整 JSON 对象闭合，末行确切四空格加 `}`，其后只允许 JSON 水平空格，其他多行混合形态不支持。禁止数组、嵌套字段、非字符串值、trailing comma、注释、重复或未知 key。
   - 有限 flow 两字段，仅 `  - {resource: "<JSON string>", sha256: "<JSON string>"}`，固定次序和标点空格；使用严格 JSON 字符串解码（非手写截取去引号），无其他字段/别名/同义形式。
   - 有限 indent 两字段，仅第 1 行 `  - resource: "<JSON string>"`、紧接第 2 行 `    sha256: "<JSON string>"`，固定缩进/顺序。无任意再嵌套或追加行。
   无法独立确定某条项结束边界时，不继续“搜索看起来正确的行”假装全覆盖。结构边界明确但单项语法不支持，记录该项未知；已有明确单项的字面观察可保，但不能判断剩余列表无重复或选定资源的唯一性。
3. JSON flow 只允许 `resource`（必填）、`fixed`、`sha256`、`role` 四个命名字段，其余可缺省，不接受 null 作为原文值。resource/fixed 为非空的、有效 Unicode、无空白和控制字符、有字面 URI scheme（ASCII 字母起始，后面字母数字或 +.-，随后冒号及非空体）的字符串；不得规范化、打开或联机解释。sha256 若存在则恰 64 小写十六进制，role 若存在则非空、无控制字符的真实字符串（不按自然语言推断当期权威）。有限两字段行要求摘要存在且同一格式。原文缺 optional 字段以 null 表示；有错值、未知字段、重复 key 不将错值降级为合法缺省。
4. 单行/多行原字范围（输出为 `rows[].span`） 从项首行起（含缩进和项前缀）至末行内容结束、排除末行终止 EOL，保中间 EOL。实际 SHA-256 和 byteSize 直接在该范围原字计算；不以 JSON.stringify 重建。`coverage.sourceRegion` 从 sources: 行首开始到列表末项内容末端（不含终止 EOL）；若边界不明确则 sourceRegion=null。位置只能指回本次确切原件、非全文任意相同文本。
5. 在可解析列表内，精确 `(resource,fixed 缺省→null)` 相同的多项为重复/冲突（即使摘要不同、角色不同或完全同字）；保其逐项位置，真实两行各自保 rowIndex/span/raw SHA/该行原 resource/fixed/role/declaredSha256、状态 AMBIGUOUS；ALL 为 UNKNOWN，不挑一条、不合并或用后一行覆盖。两项冲突不删除原真实记录。若某项不支持且可能是当前目标，不能排除与该目标重复，选择完整性为 UNKNOWN；已完整解析且不同 resource/fixed 的明确他项冲突不因此污染当前目标。分开两个不同 fixed 的明示记录可独立观察，不从技术同字判两个业务关系是否独立。

## 字面摘要与 Git 指针

file SHA-256 的声明值是文本元信息，未打开引用所指原件，不声称已证其真实性或对应版本。若未提供 sha256，保原记录其余字面元和 `digestStatus: "ABSENT"`；不可把缺值、Git commit 或 Git tree 填成 SHA-256。目标真实内容摘要关系仍 UNKNOWN。

对于 JSON flow：`fixed` 字面链接若精确由 URI 中的路径后缀 `/tree/<40 lowercase hex>`（无尾斜杠、query、fragment）构成，可提取 Git commit *候选字面值*；`role` 内若存在唯一 ASCII `tree <40 lowercase hex>` 明示字面标记，标记 tree 之前为字符串开端/空白或左括号（ASCII 或全角），40位值之后为字符串末尾/空白或右括号（ASCII 或全角），可独立提取 tree 候选字面值。仅在 commit 候选存在时尝试 tree 候选；先按上述左边界统计所有 ASCII `tree ` 标记的开始位置（不要求其后已经合格），恰一标记且其后完整40位与右边界均合格才输出 tree 候选。重复（即使同值）、无标记、错长度/字符/右边界、一个合格另一个错误标记均为 treeLiteral=null。有效 commitLiteral 不因 tree 的未知或冲突被抹掉；commit 未证则两者均 null。git.interpretation 仅在两个候选字面值均实际唯一且形态正确时为 LITERAL_ONLY，其余一律 UNKNOWN（可保已证 commitLiteral）；整个合法行的字段观察不因这一局部未知而改变。不是 Git 对象类型或来源真实性验证：字面 URL 可由分支名或错误标识形成，角色文字不可代真正 Git 解析。实际 Git 对象、当前 branch、tree、是否与冻结源相同须由独立获权工程观察取得。未临时把 `commit`/`tree` 当新的输入字段或增加通用 Git 解析器。无 SHA-256 的合法 Git 字面记录仍保 literal，不能通过摘要比较。

## 公共输出、未知与消费方式

输出稳定类型如下；字段均实际存在。可不存在或无法确认的值按 null 或空数组表示，但覆盖和状态必须区别“未知”与“真正未出现”。

    {
      schemaVersion: 1,
      status: "OBSERVED" | "UNKNOWN" | "REJECTED",
      reason: <枚举>,
      artifact: {identity,version,byteSize,sha256} | null,
      coverage: {
        format: "markdown-frontmatter-sources-v1" | null,
        sourceRegion: {firstLine,lastLine,byteStart,byteEndExclusive} | null,
        selection: "ALL" | "TARGETS" | null,
        rowCount: number | null,
        inventoryComplete: boolean,
        selectionComplete: boolean
      },
      rows: [{
        rowIndex, format: "strict-json-flow" | "limited-flow-two-fields" | "limited-two-indent-lines",
        span: {firstLine,lastLine,byteStart,byteEndExclusive,byteSize,sha256},
        resource, fixed: string|null, role: string|null,
        declaredSha256: string|null,
        digestStatus: "DECLARED" | "ABSENT",
        git: {commitLiteral: string|null, treeLiteral: string|null,
              interpretation: "LITERAL_ONLY"|"UNKNOWN" },
        status: "OBSERVED"|"AMBIGUOUS"
      }],
      targets: [{
        targetIndex,
        status: "OBSERVED"|"NOT_FOUND"|"AMBIGUOUS"|"UNKNOWN",
        rowIndices: number[]
      }],
      issues: [{
        code: <下述 issue 枚举>,
        rowIndex: number|null,
        span: {firstLine,lastLine,byteStart,byteEndExclusive,byteSize,sha256}|null
      }],
      boundary: {
        scope: "NOT_EVALUATED", permission: "NOT_EVALUATED",
        authority: "NOT_EVALUATED", profileUse: "NOT_ESTABLISHED",
        checkerInvocations: 0
      }
    }

- rowIndex 是已明确划出的实际列表项从 1 起位置，targetIndex 是请求中从 1 起序号；未明边界不制造位置。结构界限已知时 rowCount 是完整形态分组的项数（含不支持项），否则 null。`inventoryComplete=true` 只能是所有实际列表项均解析、边界确证、无重复/冲突、无命名未知且 ALL 全返回；指定 targets 时永远 false，即使内部扫描完整，用于选择唯一性也不得承诺已交完整库存。
- ALL 时 rows 返回各确认的全部项（包括已明确的重复项，状态 AMBIGUOUS），targets=[]；TARGETS 时只返回合法明确匹配到的候选项（每项一次），其余项不得回显；不支持项的诊断只必要 span/枚举，不输出原字/任意错误正文。逐实际 target 独立判定：两个或更多已明确匹配即 AMBIGUOUS，哪怕另有未知行或它也是重叠目标，真双命中不降为假零/未知；只有一个确定匹配且其余所有项均已排除可能相关（同 resource/fixed 之外的可确认项与其无相依），且请求中该 target 无重复/重叠，才 OBSERVED；同样完整遍查能够排除全部匹配才 NOT_FOUND。如果有可能相关的不支持行、余项未知、不能排除重叠 target，且尚无明确双命中，则该 target UNKNOWN、保已经明确的行索引。不同独立 targets 分别判；重复/重叠仅影响参与其关系的 target，不能覆盖明确独立目标的 OBSERVED/NOT_FOUND。不因 unrelated 合法记录存在而误判目标命中。没有完整边界/合法字节不输出行。
- 选择完整性指实际请求范围内无未知/歧义，NOT_FOUND 本身为完整的明确未见，不代表业务来源不应出现。ALL 的 selectionComplete 与 inventoryComplete 同真/假；TARGETS 的 selectionComplete 可以为真但 inventoryComplete 必为 false。明确缺目标时可有 OBSERVED 的整体结构状态及单项 NOT_FOUND，不冒目标已出现。具体：已识别的三项 rA/v1、rA/v1（可不同摘要）、rB/v2，ALL UNKNOWN/两项AMBIGUOUS、全部已知行保；仅选 rB/v2 时返回B一项、目标 OBSERVED、整体 OBSERVED/exact-targets-observed、selectionComplete=true/inventoryComplete=false、rowCount=3，不回显A字段或无关A重复诊断（这一无关已知冲突不产生当前请求的 issues）。若另有一项不可解析且未能排除它可能为B，则B UNKNOWN，整体 UNKNOWN/row-unconfirmed、selectionComplete=false；不能因为A已知重复而忽略该不明项。多目标选择A、A/v1、B/v2时，A与A/v1真实两条匹配均 AMBIGUOUS，B OBSERVED，整体 UNKNOWN、selectionComplete=false，B独立事实保；若前两目标仅有一个共同匹配则二者 UNKNOWN（overlapping-target），仍不影响B。
- REJECTED：invalid-input、unsupported-schema-or-format、input-limit、identity-mismatch、size-or-sha256-mismatch、invalid-utf8、invalid-line-endings。无可信实际原件关联或输入不可解析；artifact=null，rows=[]、targets=[]、issues 可含无内容枚举，覆盖 false/unknown。先核输入字段、限制及稳定绑定；计算实际 hash 后比较 expected；核 UTF-8 及文本格式。接收者不得借错原件尝试猜正确。
- UNKNOWN：frontmatter-unconfirmed、source-region-unconfirmed、source-limit、row-unconfirmed、duplicate-or-conflicting-edge、target-selection-unconfirmed。实际固定原件已确认，部分字面观察可保；issues 精确已证故障点，不输出未支持载荷。合法行缺可选 SHA-256 不是伪失败：结构状态仍可 OBSERVED，digestStatus=ABSENT 与 Git literal-only 区分；若后继要求文件摘要关系且缺值，相关关系必须 UNKNOWN。业务相依或当前授权从未在本组件处理。
- issues.code 允许上述 REJECTED/UNKNOWN reason 枚举及 duplicate-target、overlapping-target、ambiguous-target，后者属于 target-selection-unconfirmed。每个真实明确项故障逐项列出；没有明确项边界不制造 rowIndex 或 span，不返回任意错误正文。出现多个原因时整体 UNKNOWN reason 按实际受影响请求范围选择：frontmatter/source-region/source-limit 优先，之后 row-unconfirmed、duplicate-or-conflicting-edge、target-selection-unconfirmed；TARGETS 仅纳不能排除实际影响相应 target 的问题，或全局结构/输入问题，不回显明确无关项的原值或重复诊断。已知双命中的目标状态为 AMBIGUOUS；整体可为 duplicate-or-conflicting-edge（重复同一精确边）或 target-selection-unconfirmed（一个目标跨两个合法不同固定项）。其余实际相关问题仍保 issues，而非被整体 reason 吞掉。
- OBSERVED：source-metadata-observed 或 exact-targets-observed。仅实际范围内完成技术观察，不是对应记录内容/权限/有效性通过证。输入出现不识别的 Git 显示关系，不改变其他完整字面元，git.interpretation=LITERAL_ONLY 仅两候选唯一有形态证；tree 未证时 git.interpretation=UNKNOWN 且 treeLiteral=null，仍保有效 commitLiteral。此输出不授任何业务行为、签认、组织/产品效果、真实权源消费。一律不将 UNKNOWN 转为空集合通过。
- 输出中 artifact 是实际验证成功的原件身份/version/实际 byteSize/sha256（即使后继结构 UNKNOWN）。span 字段是实际已知且可验证的原件元；不得完整返回 bytes、原始列表文本、未知字段值、正文、URL 探取结果、权限记录或任意 exception 文本。确认文字中的 resource/fixed/role 是对已获权消费的必要原样字面字段，不能作为公共输出预先脱敏保证。host 另判断实际受众及展示许可。后继真实 C 权源消费须先独立核实际主体/用途/Scope/同一固定源/当前或历史效力与合法取得，才可将明确观察交对应真实专业接口；本返回值不能代 C 权源、权限或合格 expected/actual 声明。真实观察证若需保存，按实际 A 当前合法工作/Head、具名用途、真实输入、必要证及退出前件办理，只固定已获权的实际作用。之后同字同版的纯函数观察可确定性再算，却不构成获取、保存、展示或业务作用重放许可；接任复取必须独立合法实际源或有明确权限的精确交接对象，不能任意打开旧 A、raw 加写或改 manifest/head 绕当前规则，旧输出不自己认证本次权源。

## 可直接构造的合成示例与独立判据

使用虚构合法固定原字，独立先固定下列字符串对应的 byteSize/SHA-256，then 从同一确定合成原件真实取 actual Bytes；生产时不得用 actual 自算期待。以下是接口契约示例（不是已经运行的入口），不引用任何真实私域对象：

    import {createHash} from 'node:crypto';
    const fixedText = [
      '---', 'type: Design', 'sources:',
      '  - {"resource":"urn:test:req","fixed":"urn:test:req:v2","sha256":"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa","role":"literal requirement"}',
      '  - {resource: "urn:test:former", sha256: "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb"}',
      '  - resource: "urn:test:two-lines"',
      '    sha256: "cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc"',
      '  - {',
      '    "resource":"urn:test:git",',
      '    "fixed":"https://example.invalid/repo/tree/1111111111111111111111111111111111111111",',
      '    "role":"technical source (tree 2222222222222222222222222222222222222222)"',
      '    }',
      '---', '# synthetic document'
    ].join('\n')+'\n';
    const independentFixedBytes = Buffer.from(fixedText,'utf8');
    const fixedIdentity = {
      identity:'fiction-artifact', version:'edition-7',
      byteSize:independentFixedBytes.length,
      sha256:createHash('sha256').update(independentFixedBytes).digest('hex')
    };
    const exactBytes = Buffer.from(fixedText,'utf8');
    const input = {
      schemaVersion:1, artifact:{identity:'fiction-artifact',version:'edition-7'},
      expected:fixedIdentity, bytes:exactBytes,
      format:'markdown-frontmatter-sources-v1'
    };
    // 未来实现的纯函数：observeDeclaredSourceMetadata(input)

独立判据：L3–12 sourceRegion；四项顺序 1(L4)、2(L5)、3(L6–7)、4(L8–12)。四 literal resource 均实际匹配，前 3 声明摘要 a/b/c 各 64 字符、最后 sha256=null、digestStatus=ABSENT，Git 候选为 1/2 各40字符且 LITERAL_ONLY。ALL OBSERVED、rowCount=4、inventoryComplete/selectionComplete=true；逐项从独立固定字节中的行边界计算并比较 span 原字摘要，而非从实现输出产生期待。选择 `targets:[{resource:"urn:test:req",fixed:"urn:test:req:v2"}]` 只返回 rowIndex=1、targetIndex=1 OBSERVED、rowCount=4、inventoryComplete=false/selectionComplete=true。真实完整遍查 `urn:test:unrelated` 得 NOT_FOUND，不因其他存在项返回成功。任意 body 同字符串不增加 sources 结果。

## 可失败的实际测试设计（待独立评价与实现）

包内将有测试文件 `test/source-metadata-observation.test.mjs`，使用 Node 自带测试工具和虚构固定 bytes。预期由规格与独立 fixture 固定，断言原字定位、摘要、全部状态、输出范围和不相依近邻，不以实现返回值生成 expected。以后将其纳入实际包级完整测试入口并实际运行；独立正反由不同作者按同版规范构造，不将仅跑作者测试当独立取用。纯内存测试无业务读取、无自生成系统临件；任何必要工程证按实际有权运行目录固定。此处不声明已有执行结果。

- 固定正常：上例三种真实行形态及多行 strict JSON，L/byte 半开区间精确（含中文 role、LF 与统一 CRLF 两种独立固定原件）、全部摘要和字段；正文重复字串不参与，重跑同一固定输入确定性输出。
- 绑定负例：同一字节但不同实际 identity/version、预期摘要不符，带完整原值但截断一字节、大小错误；无观察行、REJECTED，不能因已知引用继续。带 UTF-8 错序、BOM、NUL 即使 SHA 与坏原件相符也 REJECTED；混 EOL 或孤立 CR 的独立固定原件必须 REJECTED/invalid-line-endings、0 rows/targets，统一 CRLF 的邻例正常且原 byte span 使用 CRLF。超16 MiB/超256 targets → input-limit；超源区/项数/项大小、单字段预算分别命中真实前述判词且无截断冒完整。合法原件字节而 expected 指另一独立 identity/revision/bytes 不匹配，或仅薄摘录冒整体，必须拒。未获权读取须由宿主不调用真实获取，本函数没有权限可授。
- 范围负例：缺 frontmatter 关闭、缺/重复 sources、空未知、不可识别列表中游移边界，UNKNOWN 不冒空集合通过；合法 `revision-id: "v2"` 作为 list 后继 column-0 键保完整列表，非法 `:v2` 或 `revision-id:v2` 必 source-region-unconfirmed、0 rows。结构已知但混入未知行/非字符串/重复 key/unsupported flow 顺序，保合法邻行和未知诊断，inventoryComplete/selectionComplete=false，不能据找到一个合法目标推唯一。错格式明确拒，不自动试任意 YAML。
- 精确选择：同资源不同 fixed 正常两项分别可选；省略 fixed 的目标不唯一、相同 resource/fixed 两条（含同 digest、不同 digest/role）均歧义，重复/重叠目标未知。fixed:null 只选省略 fixed；resource 子串、同 hash 异对象、大小写或尾锚变化不得匹配；完整无关真 NOT_FOUND。TARGETS 有完整内部扫描仍不回显无关项，inventoryComplete=false，unknown malformed 项不得虚构无此目标。上文 A/A/B 真实完整三项：ALL 歧义，单B唯一正邻真实 OBSERVED；新增未知行使可能B的覆盖失效。多target重叠、有实际双命中或仅一共同命中须分别 AMBIGUOUS/UNKNOWN，独立B仍可知。断言A两项同字或异摘要/role均保原位置及raw摘要，不去重；选B输出不含A原值/诊断。
- 摘要/Git：保正确无 sha256 的 Git 记录及 40 位 commit/tree literal，实际 Git 对象真实性未知；全角括号正例；有效commit＋重复 tree token（一真一错、或两真同值）、无 marker、错长度/字符/边界分别必须保40位commit、tree null、git.interpretation=UNKNOWN、行原元仍OBSERVED；两个候选均唯一明确的正邻 LITERAL_ONLY。把 40 位 Git 值塞进 sha256 字段导致行 UNKNOWN，不可被补成文件摘要。无 SHA 的非 Git JSON 行也保字面 ABSENT；有限两字段缺 SHA 不支持。历史形成与当前角色文字并存仍只有字面 OBSERVED、不作业务判定。
- 外部作用：构造带私域样式的虚构 URI/role、恶意 URI、JSON 扩展/原型/任意 callback 等，观察实际接口不打开 URI、文件、外网、Git、checker，不输出未知正文或 exception；基于外部观察而非返回计数自证。已获权展示和授权保持在宿主；既有独立技术 CLI、普通/历史使用边界与其它包能力不被此函数接管。集成预期：宿主真实取源→观察→另取真实独立 scope、授权、现权、expected/actual 专业关系后才有具体能力调用；缺任一后继事实为后继 UNKNOWN，原真实观察保持。同一固定观察原字在合法本次证目录或有权接任后可重复确认原事实；模拟旧证曾经允许、当前源权限缺或真实接续不明时，宿主不重新读取/展示或执行后继，旧实际已发生证保，不用纯函数确定性伪造旧 A 访问权或业务 replays。
