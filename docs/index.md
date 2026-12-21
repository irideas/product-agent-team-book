# 探索 Personal Agent 组织 Agent Team 开展自主产品开发

## 总纲　产品责任与专业研发 {#overview}

软件产品开发要持续回答两类问题。一类关乎价值。产品要改善谁的处境，哪些利益值得投入，哪些承诺必须守住。另一类关乎实现。团队怎样辨明问题的成因，选择可行的设计，把它交到用户手里，并在条件改变后继续提供可靠的服务。

这两类判断会相互改变。一个看似值得投入的目标，可能建立在对用户的误解上。专业团队查明原因，产品负责人就有理由改变方向。反过来，产品一旦向特定人群作出承诺，设计、验证和运行就都要能说明这群人实际得到什么。功能做完了，承诺仍可能落空。

起点可以只是一个想法。究竟谁遇到了困难，困难值不值得解决，是否需要开发产品，都可以是调查的结果。此时需要说清的是**本轮要弄清哪个疑点、获准查什么、能接触哪些人和资料、能花多少资源、风险到哪里必须停止，以及哪些决定仍由谁保留**。调查权限不清的部分先不行动。最终产品目标可以在研究中逐渐形成。

本书探讨的自主产品开发，指团队能够在获准的工作范围内自行组织专业判断，检验问题是否成立，形成和修正方案，实施已获准的改变，发现偏差时及时处置或请求有权者介入。**自主是否有价值，取决于产品选择是否更合适、交付是否可靠，以及人能否减少日常协调而仍然掌握应由自己决定的事。**

## 研发主线　从 Discover 到 Iterate {#routes}

先看一款产品需要完成的工作。人可以直接承担产品责任，组织团队。本书探索的另一种安排，是由人和 Personal Agent（个人智能体）共同承担 Product Owner（产品负责人）的工作。个人智能体可以受任为 Delegate，代表人组织和推动产品工作。Product Agent Team（产品智能体团队）内部由 Chief 组织 Workers 作独立专业判断。受任范围与实际权力要逐事辨认。两种安排都离不开这里的九项研发目的。

以一个跨越全书的专业问题为例。作者把一份方案送审，随后继续修改。**审核人到底该看到哪一稿，后来的意见又能用于哪一项决定？** 以下九阶段沿用 [AWS 固定样例](./lookup/sources.md#sources-phases)的次序。每一项都可以进入正文，查前提、产出、去向以及足以让团队回头的证据。专业工作可以交叠，产品走到运行期也可能要重开最初的选择。

**[Discover　发现使用困难](./development/discover.md#phase-discover)**　产品负责一侧与研究人员查明，共同编辑要跟上修改，正式审核却要固定依据。把两类需要分开，才有理由向有权者提出[投入建议](./organization/owner.md#recommendation)。

**[Define　确定承诺](./development/define.md#phase-define)**　业务分析人员与使用者厘清受审对象。正文固定，附件是否也固定？[产品范围与有效授权](./development/lifecycle.md#commitments)给设计提供边界。

**[Design　选择可建的方案](./development/design.md#phase-design)**　架构人员查明附件来源只供最新版。团队要取得可保留的版本，或重议范围。[离线与撤权](./development/fields.md#review-conflict)还会改变方案。

**[Plan　落实工作条件](./development/plan.md#phase-plan)**　Chief 组织承办者落实预算、访问、环境与测试条件。哪些能先做，哪些还要等外方，取决于[实际承接](./organization/team.md#accepting-work)。

**[Build　构建可用增量](./development/build.md#phase-build)**　实现人员让审核人取得原稿，意见能写回同一次送审。若两个窗口会串件，必须修正[写入条件](./development/fields.md#review-implementation)。

**[Verify　判断开放准备](./development/verify.md#phase-verify)**　质量人员在作者改稿后查回原稿与附件，对照实际意见。核不出旧入口行为，就不能把它列入[已证范围](./development/fields.md#review-quality)。

**[Launch　开放与稳定](./development/launch.md#phase-launch)**　发布与支持人员查用户实际走哪条路径。若旧邀请仍取最新版，[放行决定与实际提供](./development/lifecycle.md#decision)必须分别重查。

**[Operate　持续履行](./development/operate.md#phase-operate)**　运行与支持人员追查谁可能已据错稿作出决定。修复链接后仍要处理[未结责任](./evolution/service.md#outstanding)。

**[Iterate　重议产品方向](./development/iterate.md#phase-iterate)**　产品负责一侧与团队按使用结果重估投入。若用户真正需要协作改稿，应重开调查。若固定送审仍有价值，须查[工程方法和岗位能力](./evolution/service.md#learning)哪里需要改变。

**横向读同一项工作。** [八种专业判断](./development/fields.md#review-promise)共同保护送审承诺。[谁能承担这些判断](./organization/team.md#professional-posts)取决于实际分工和能力。立项是治理决定的通称，可沿[产品、团队和临时项目](./development/product.md#initiation)查依据，不另占一个研发阶段。

**随书宣讲。** 通过[九阶段串读稿](./talks/web.md#talk-web)追问同一份依据在前后两项工作中能支持什么决定，发现解释不通的地方可以直接回到对应章节。

## 全书关系图 {#map}

![产品负责一侧给出探索方向与边界，专业团队提出选项和反证。独立维护的工程体系可供团队选用，团队反馈差异，用户所得反馈给两侧。](./public/system.svg)

图中实线沿着工作依赖来读。在探索中，产品负责一侧提出想要了解的处境与可以调查的范围，专业团队带回不同解释及其依据。形成承诺后，双方还要查明哪些利益必须保护，哪些实现办法可以改变。团队能交付什么，同时受工程条件、专业能力和实际分工约束。权力来自具体任职和授权，箭头只标明彼此需要什么。

通用工程体系画在团队之外，表示建设与维护可以独立设置，服务多支团队。即使本团队也参与维护，提供一种办法、决定在本产品采用、在当前环境用出效果，仍然是三项判断。团队有责任把适用差异反馈给维护者。

沿右侧虚线逆向看，用户仍受阻时，既要问原来的产品选择是否有价值，也要查工程上是否兑现了承诺。前者可能改变目标和投入，后者可能改变方法、分工或正在运行的服务。两种纠正可以同时发生。

**从组织和工程关系回到主线。** 从[个人协作](./organization/collaboration.md#collaboration)辨认[最初的愿望](./organization/collaboration.md#intent)，看[产品责任](./organization/owner.md#owner)与[团队职责](./organization/team.md#team)怎样分开。再以[谁受益](./development/product.md#beneficiaries)和[旧承诺](./development/product.md#change)选择[适用方法](./development/engineering.md#practice)。到现场后可倒查[用户所得](./evolution/service.md#effects)与[三类证据](./organization/team.md#evidence)，判断是[换任](./organization/team.md#succession)、[跨产品复用](./development/engineering.md#transfer)还是[自主范围](./evolution/autonomy.md#autonomy)出现了问题。

## 目录与选读 {#contents}

**第一篇　产品开发九阶段**　从 [Discover](./development/discover.md#phase-discover) 开始顺读，或在[九阶段主线](./index.md#routes)中选择任一章。后面三篇分别沿组织、工程与持续履行的关系展开，解释同一项专业工作赖以成立的条件。

**第二篇　产品责任与专业组织**　[Personal Agent 的协作设计](./organization/collaboration.md#collaboration)按产品负责工作的实际需要说明直接组织、限定辅助与受托代表各自的条件。[共同履责与主动提问](./organization/owner.md#owner)解释怎样形成产品选择、保留异议并从使用需要确定交付形态。[团队组织与独立判断](./organization/team.md#team)说明专业责任怎样落实，为什么要分别研究工程体系、团队建设和持续研发。

**第三篇　产品定义与开发体系**　同一项承诺要经受多种专业检验。从[产品模型](./development/product.md#product)辨认受益人和有效要求，在[工程体系](./development/engineering.md#system)中选择可用的方法。按[生命周期](./development/lifecycle.md#outcomes)看何时可以推进，按[专业领域](./development/fields.md#disciplines)看哪些早期假设会在实现和使用中被推翻。

**第四篇　持续履行与自主性**　实际开通以后，团队仍须确认哪些人得到了什么。[现场判断与恢复](./evolution/service.md#service)追到未完成的义务，[自主范围与能力保持](./evolution/autonomy.md#autonomy)据此判断何时可以放手、何时必须收回一部分工作。

**查阅与讲解**　[领域术语](./lookup/terms.md#terms)连接不同章节对同一对象的解释。[来源与取舍](./lookup/sources.md#scope)区分规范、行业样例和本书设计。当前安排一份[随书宣讲](./talks/web.md#talk-web)，先提供文字串读稿。演示题名、逐页设计与整份 PDF 待正文稳定后完成。
