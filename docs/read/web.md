# 一项 Web 改动需要几种证据？

一个界面能在现代浏览器中运行，是否值得立即换掉现有实现？先把问题拆开。浏览器支持某项技术、指南给出一种做法、团队有能力应用、用户能在约定条件下办成事，分别需要证据。

在领取凭据的门户里，学员认出自己的课程，选中一项记录，核对后发出请求。服务判断资格并生成文件，浏览器显示结果。一次“领不到”可能始于学员选错了记录，也可能始于服务已经作出决定而页面还不知道。要找出哪一层应改，先对齐同一人、同一事项和同一笔操作，再看每一层当时知道什么。下文用这个假设说明专业分工。

## 从浏览器支持到真实任务 {#baseline}

[WebDX Baseline](https://web-platform-dx.github.io/baseline/) 汇集核心浏览器集的特性可用性信息。它能帮助缩小技术选择范围。它不会告诉你这批学员手机里嵌入的浏览器版本、他们使用的辅助技术，或者登录后的服务究竟接回哪次请求。要作支持承诺，还要知道哪些人使用什么组合、在怎样的条件下能完成哪些任务。

Baseline 的核心集包括桌面及 Android 的 Chrome、Firefox，桌面 Edge，以及 macOS 和 iOS 的 Safari。尚未在整个核心集可用的特性属于 Limited availability；在核心集达到共同支持时进入 Newly available，进入 Widely available 则需共同支持至少 30 个月，并满足 [WebDX 完整定义](<https://github.com/web-platform-dx/web-features/blob/main/docs/baseline.md>)中的 Firefox ESR 截止条件。若同时维护两代长期支持版，比较的是较早那一代的初版发布日期。这是针对具体特性的兼容信息。页面同时依赖几项特性，要分别看。即使样式语法可解析，具体场合的行为仍可能不同。

以[带图选项](<https://github.com/GoogleChrome/modern-web-guidance/blob/f86bda736bdb4cf7391e097b74adb0c2c8b700d0/skills/modern-web-guidance/guides/forms/rich-media-picker.md#L163-L176>)为例。两条同名课程的图片在旧控件里消失。如果获准展示的期次和日期仍让人分得清，且送出的标识指向所选那一条，图片可以只是增强。若两行文字完全相同，服务收到正确的内部编号，也无法证明人表达了自己的选择。设计方需要找到可公开给本人的区分依据，业务方决定哪些资料允许显示。缺少这些依据时，不能靠缩减原先承诺的设备范围让检查通过。

[短对话框](./evidence.md#dialog)提供一个很小却有区分力的例子。旧指南已有渐进增强的说明，新版把支持前提也写进了预期。若产品承诺开框时背页不动，平台暂时不支持一条样式时，就应寻找可行替代、检验原承诺或提出取舍，不能直接把设备删出分母。

## 让不同专业观察同一次领取 {#disciplines}

| 观察方向 | 可影响方案的判断 | 一个能推翻原结论的观察 |
| --- | --- | --- |
| 体验 | 人能否分辨受理、生成与实际可取 | 提示写着“完成”，学员离开后才发现无文件 |
| 布局 | 视口变窄、文字放大后是否仍看得到必要信息 | 首屏能排下，软键盘打开后操作区被覆盖 |
| 性能 | 哪一段等待让人重复操作 | 首屏立即出现，点击后长时间没有与本次请求相关的反馈 |
| 表单与交互 | 拒绝、重试和恢复能否保住正确事项 | 错误后重新输入，旧请求和新请求都产生了效果 |
| 可访问性 | 使用者能否理解错误、找到待修内容并继续 | 错误在视觉上变红，使用键盘和读屏却无从定位 |
| 内置 AI | 建议失效或设备不支持时，是否仍有可靠路径 | 自动解释把“待审”写成“已通过”，人工查证入口又被隐藏 |

没有采用内置 AI 的产品，无须为了补齐一张表而引入它。各方向要接到业务规则、前后台契约、组合验证与运行反馈。双端分别通过的原件无法关联到同一请求，就保留各自事实，联合使用仍未知。

[Modern Web Guidance 的作者库](<https://github.com/GoogleChrome/modern-web-guidance-src/blob/473cb7037e079edfb101076a6e30c33c9d4050cd/README.md#L51-L82>)把相关经验概括为六个方向。下文各取一项，分别给出编写者希望解决的问题、作者版评测依据和分发给智能体的具体指导。**指南的预期限定了相应试题怎样得分，项目采用的约定才说明产品必须做到什么。** 领取服务的判据与分工是本书据此作的设计推导。

### 交互反馈要说明人刚做了什么 {#web-interaction}

按下、提交、服务受理和文件可取是四件事。**User Experience（用户体验）**关注人能否凭当下的反馈决定下一步。设计者可以用按下反馈让人立即知道操作已被感知，用独立的状态文字说明是否受理。键盘移动时也要看得出当前位置。核验时让服务延迟，检查反馈是否仍保留这种区别。

同一个[确认框](<https://github.com/GoogleChrome/modern-web-guidance/blob/f86bda736bdb4cf7391e097b74adb0c2c8b700d0/skills/modern-web-guidance/guides/ui-components/dialog.md#L112-L118>)连续打开两次。第一次确认领取，第二次换了课程并按退出键。若沿用上次关闭留下的值，两次读数可能相同。要按本次打开的对象、明确选择与真实请求判断有没有确认。关窗也无法撤回已发出的请求。

若动画被关闭，回执仍要出现。把回执挂在动画结束信号上，会让根本没有开始的动画挡住结果。[WCAG 2.2 第 2.3.3 条](https://www.w3.org/TR/WCAG22/#animation-from-interactions)属于 AAA，要求能停用由交互触发的运动动画，对功能或传达信息必不可少的情形除外。不能把这条写成所有 AA 项目的门槛。

[natural-interactions 指南](<https://github.com/GoogleChrome/modern-web-guidance-src/blob/473cb7037e079edfb101076a6e30c33c9d4050cd/guides/user-experience/natural-interactions/guide.md#L18-L38>) · [对应预期](<https://github.com/GoogleChrome/modern-web-guidance-src/blob/473cb7037e079edfb101076a6e30c33c9d4050cd/guides/user-experience/natural-interactions/expectations.md#L1-L9>) · [分发内容](<https://github.com/GoogleChrome/modern-web-guidance/blob/f86bda736bdb4cf7391e097b74adb0c2c8b700d0/skills/modern-web-guidance/guides/user-experience/natural-interactions.md>)

### 布局要保住内容和操作顺序 {#web-layout}

**CSS Layout（布局）**要解决组件在可用空间变化时怎样保持可读、可达。宽屏里的窄侧栏可能比手机正文还窄。只依据整页宽度决定是否并排放置课程、期次和按钮，就会错过侧栏内部的拥挤。容器查询让组件依据自身分得的空间选择布局。前端还须确认查询的容器确实约束该组件，缺少支持时基础排列仍能用。

对采用 [WCAG 2.2 第 1.4.10 条](https://www.w3.org/TR/WCAG22/#reflow)的产品，普通纵向滚动内容在相当于 320 CSS 像素宽时要保住信息与功能，避免要求两个方向滚动。为使用或理解确需二维布局的部分另论。设计者与核验者还要对照长名称、放大文字、软键盘弹起后的可见区域，按键盘次序确认仍能辨认正在领取哪一项。采用另一种布局办法也可以满足这项结果，能否满足指定组件的实现约定需要另查。

[css-layout 指南](<https://github.com/GoogleChrome/modern-web-guidance-src/blob/473cb7037e079edfb101076a6e30c33c9d4050cd/guides/css/css-layout/guide.md#L185-L203>) · [对应预期](<https://github.com/GoogleChrome/modern-web-guidance-src/blob/473cb7037e079edfb101076a6e30c33c9d4050cd/guides/css/css-layout/expectations.md#L16-L24>) · [分发内容](<https://github.com/GoogleChrome/modern-web-guidance/blob/f86bda736bdb4cf7391e097b74adb0c2c8b700d0/skills/modern-web-guidance/guides/css/css-layout.md>)

### 把第一帧反馈和业务等待分开量 {#web-performance}

**Performance（性能）**先要辨认时间花在哪里。[INP](https://web.dev/articles/inp) 关注一次访问中接近最慢的交互到下一次绘制的延迟。输入排队、事件处理和画面呈现都可能耗时。若主线程正忙于整理整批凭据，分段计算并让浏览器有机会处理输入可能有效。若慢在重新布局，就应缩小需要更新的页面范围。分段后还须核对，旧任务恢复时会不会覆盖学员刚换的课程。

[Web Vitals](https://web.dev/articles/vitals) 建议分开看移动和桌面访问的第 75 百分位。良好参考值为最大内容绘制 LCP 不超过 2.5 秒、交互延迟 INP 不超过 200 毫秒、累积布局偏移 CLS 不超过 0.1。主要内容出现得早，迟到的图片仍可能把另一行推到指尖下。按下后立即绘出“正在生成”，文件也可能始终取不到。运行方应将前端耗时和同笔业务等待分别交给相应负责人，并保留失败、超时与未知。

[break-up-long-tasks 指南](<https://github.com/GoogleChrome/modern-web-guidance-src/blob/473cb7037e079edfb101076a6e30c33c9d4050cd/guides/performance/break-up-long-tasks/guide.md#L8-L46>) · [对应预期](<https://github.com/GoogleChrome/modern-web-guidance-src/blob/473cb7037e079edfb101076a6e30c33c9d4050cd/guides/performance/break-up-long-tasks/expectations.md#L1-L6>) · [分发内容](<https://github.com/GoogleChrome/modern-web-guidance/blob/f86bda736bdb4cf7391e097b74adb0c2c8b700d0/skills/modern-web-guidance/guides/performance/break-up-long-tasks.md>)

### 表单里的一次回车有几种含义 {#web-forms}

**Forms & UI（表单与界面）**要把人的意图可靠地表达为动作。在约定回车发送的补充说明框里，中文输入者可能按回车选定候选字。若页面在输入法仍组合文字时发出请求，就会交出未完成的内容。前端需要根据实际输入事件区分选字、换行和发送，保留明确可用的提交按钮。指南还指出特定浏览器的组合结束与按键事件次序存在差异。

核验者在受支持的输入法和浏览器组合里对照三种行为，同时查字段值与收到的请求数。选字后文本正确但已发出半份申请，仍然失败。若产品约定回车只换行，则不应为通过该指南的发送试题改掉交互。提交后回告迟到，应回查原申请，不能把等待变成再次提交。

[ime-safe-enter-submit 指南](<https://github.com/GoogleChrome/modern-web-guidance-src/blob/473cb7037e079edfb101076a6e30c33c9d4050cd/guides/forms/ime-safe-enter-submit/guide.md#L8-L22>) · [对应预期](<https://github.com/GoogleChrome/modern-web-guidance-src/blob/473cb7037e079edfb101076a6e30c33c9d4050cd/guides/forms/ime-safe-enter-submit/expectations.md#L1-L4>) · [分发内容](<https://github.com/GoogleChrome/modern-web-guidance/blob/f86bda736bdb4cf7391e097b74adb0c2c8b700d0/skills/modern-web-guidance/guides/forms/ime-safe-enter-submit.md>)

### 错误提示要能找到、听懂和改正 {#web-accessibility}

**Accessibility（可访问性）**涉及从发现错误到重新完成任务的整条路径。依据 [WCAG 2.2 输入协助](https://www.w3.org/TR/WCAG22/#input-assistance)，3.3.2 要求在需要输入时提供标签或说明。若自动识别了错误，3.3.1 要求以文字写明出错项和问题。已知如何纠正时，3.3.3 要求给出建议，危及安全或破坏内容目的的情形除外。标记语言实现的内容中，属于[状态消息](https://www.w3.org/TR/WCAG22/#status-messages)的动态变化还须能由程序通过角色或属性辨认，供辅助技术无需移动焦点便能呈现。

空的必填框初次显示时就可能不满足输入约束。浏览器的 `:user-invalid` 还考虑交互时机。字段移出焦点后才出现错误，要让使用者当时能获知，回来也能找到对应说明。两栏都错时，只查获得焦点的第一栏会漏检第二栏。`aria-invalid` 表达无效状态，单靠它无法说清错在哪里。可把错误文字与相应字段关联，另行检查迟到的通知。格式改正后应解除过时的错误关联，同时保留原有填写限制。业务方另有针对本次选择的有效资格拒绝时，改正格式也不能清除那项决定。若迟到的拒绝指向上一次选择，则要查当前对象自己的依据。

前端负责同步可见内容与程序能读到的状态。质量人员用键盘和约定的读屏组合核对提示、回到字段、修正、重新提交及取回结果。若内部试用省去单独的设计评议，核验方又把读屏检查留给以后，真实使用者就成了首个发现问题的人。可以合并报告，已承诺的行为和核验条件仍须有证据。

[accessible-error-announcement 指南](<https://github.com/GoogleChrome/modern-web-guidance-src/blob/473cb7037e079edfb101076a6e30c33c9d4050cd/guides/accessibility/accessible-error-announcement/guide.md#L13-L31>) · [对应预期](<https://github.com/GoogleChrome/modern-web-guidance-src/blob/473cb7037e079edfb101076a6e30c33c9d4050cd/guides/accessibility/accessible-error-announcement/expectations.md#L1-L12>) · [分发内容](<https://github.com/GoogleChrome/modern-web-guidance/blob/f86bda736bdb4cf7391e097b74adb0c2c8b700d0/skills/modern-web-guidance/guides/accessibility/accessible-error-announcement.md>)

**标准与做法的效力不同。** [WCAG 2.2 的错误识别要求](https://www.w3.org/TR/WCAG22/#error-identification)要求在自动发现输入错误时，指出出错项并以文本说明错误。[W3C 的技术说明](https://www.w3.org/WAI/WCAG22/Understanding/understanding-techniques)提供可能的实现办法。另一个办法若能证明满足适用要求，不应仅因未列在示例里而判失败。若项目明确采用特定核验方法，还须另判是否履行。一次自动检查不能证明[完整流程（§5.2.3）](https://www.w3.org/TR/WCAG22/)或整套等级符合。

### 本机能生成摘要，谁保证结果可信 {#web-local-ai}

**Built-in AI（内置 AI）**可帮助学员读懂较长的说明。以浏览器的摘要能力为例，接口存在时，指定语言、输出选项和设备条件仍可能不满足。检查可用性和实际创建时应采用一致选项。需要下载模型时，用户触发、等待成本和失败后的去处都会影响设计。

实现者可交出同一配置下可用、下载中与不可用的观察。业务方另用原件核对摘要是否遗漏例外、期限或把待定误写成通过。即使每次调用都成功，若摘要遮住权威结果，仍不宜让人据此决定。保留可直接读取的原文和办理路径，资料允许怎样处理由相应责任方确定。若原本一句话就能说明状态，省掉摘要也许更合适。

[summarizer 指南](<https://github.com/GoogleChrome/modern-web-guidance-src/blob/473cb7037e079edfb101076a6e30c33c9d4050cd/guides/built-in-ai/summarizer/guide.md#L18-L34>) · [对应预期](<https://github.com/GoogleChrome/modern-web-guidance-src/blob/473cb7037e079edfb101076a6e30c33c9d4050cd/guides/built-in-ai/summarizer/expectations.md#L1-L5>) · [分发内容](<https://github.com/GoogleChrome/modern-web-guidance/blob/f86bda736bdb4cf7391e097b74adb0c2c8b700d0/skills/modern-web-guidance/guides/built-in-ai/summarizer.md>)

## 两端各自通过，联合结果仍需有人解释 {#web-integration}

[开发岗位的专业范围](./roles.md#profile)可以按前端、后端或全栈划分。前端能说明给定回复产生了什么呈现，后端能说明同一申请经过哪种判断、留下什么结果。跨端集成要确认这两件事在受支持的[实际组合](./release.md#contract)中能否同时成立。由哪一岗承担要查具体分工。全栈表示覆盖面，也要交出联合证据。外方不提供内部记录时，可以依约核其可见行为，缺少的保证仍须明确指出。

假设承诺“文件确实可取后才显示可取”。产品方先界定按哪一批不同申请计数，架构方说明如何识别同一次领取，开发方记录首次提示与文件可用的先后，核验者用延迟生成的情形检查记录能否揭露误告。发布方再比对实际路由，运行方追查漏报，支持人员据此找出需要补救的使用者。

若观察期已满的 100 笔受理事项中，90 笔有据排除提前提示，2 笔确定误告，8 笔缺少关联，已有证据足以推翻零误告的承诺。若分母完整，实际误告比例在 2% 至 10% 之间。漏掉旧页面的整批受理时，连这个界限也不能沿用。不能声称总体恰有 2% 误告，更不能推断其余 98 笔的申请人已经取得文件。

## 表格排对了，为什么仍漏了一条记录 {#web-sorting}

“本页按到期时间排列”和“本人全部可领凭据里最早到期的排第一”可以共用同一表头。第一项只需重排本页。第二项必须先确定有权查看的集合、截至时点、时区及同一时刻的稳定次序，再决定由谁排序。时区不同的两个“九点”未必同时。若业务允许并列，用来稳定翻页的技术次序不产生业务优先权。若下一页才有最早到期的记录，只重排当前页必然错。不能为方便排序，把无权查看的记录一起交给浏览器。

[W3C 可排序表格示例](https://www.w3.org/WAI/ARIA/apg/patterns/table/examples/sortable-table/)把排序按钮放在列标题内，用 `aria-sort` 在当前表头表达方向。换列后要移除旧方向，让键盘和读屏使用者可以继续判断。[指南试题](<https://github.com/GoogleChrome/modern-web-guidance-src/blob/473cb7037e079edfb101076a6e30c33c9d4050cd/guides/ui-behaviors/sortable-table/expectations.md#L1-L12>)还要求以特定命令机制触发、重排原有行节点。若兼容旧浏览器的点击处理与新命令同时响应，一次动作可能排序两次。要用能区分先后的数据，核一次操作后的实际次序、焦点和可读状态。选中一条后再排序，还须核对操作对象仍是原记录。即使行节点保留了，按旧行号打开也会选错。通过控件试题仍未检验跨页集合。

以 PostgreSQL 17 为例，[限制返回行数](https://www.postgresql.org/docs/17/queries-limit.html)时须规定唯一顺序才容易得到稳定子集。在[读已提交](https://www.postgresql.org/docs/17/transaction-iso.html)下，两次查询仍可能看到不同的数据。若原次序为甲、乙、丙，读完前两条后甲退出集合，下次从新集合跳过两条便漏了丙。要求复原查询开始时的集合，可保留当时的有序依据，显示时重核权限。要求随时反映最新状态，则要说明新增、更正及移到已读位置以前的记录怎样被发现。只记上一条的位置，无法自动满足这两种承诺。

## 指南、技能、成员和团队分别怎么评价 {#evaluation}

以 [Modern Web Guidance 的指南](<https://github.com/GoogleChrome/modern-web-guidance-src/blob/473cb7037e079edfb101076a6e30c33c9d4050cd/guides/ui-components/dialog/guide.md#L183-L189>) 和 [预期行为](<https://github.com/GoogleChrome/modern-web-guidance-src/blob/473cb7037e079edfb101076a6e30c33c9d4050cd/guides/ui-components/dialog/expectations.md#L10>) 为例，指南解释机制，预期指出可检查的行为。某项技能把这些知识提供给执行者，是否产生收益，取决于任务是否适用、实际有无取用、谁能发现失效。分发物和作者库还要核对修订。

沿用[项目公开评测的配对思路](https://googlechrome.github.io/modern-web-guidance-src/)，固定模型、请求和起始应用，改变是否提供指导。在相同浏览器环境里同时查行为与实现。两边各十项判据的通过数发生变化，只说明这些条件下的表现。若一对任务有一边超时，不能悄悄丢掉它，再声称所有任务都更可靠。给出可比较子集，同时保留原分配数与未交付的原因。

若要回答“组队值不值得”，比较单位应换成完整工作。让单个合格成员与团队在相同范围、资源和风险下交出可用结果，计入等待、合并、返工、独立发现和漏掉的关键判断。一个成员能解决的问题，组队可能更慢。独立复核能拦住单人会放过的关键错误时，才有具体收益可与成本比较。

## 怎样认出取用的是哪一份知识 {#web-revisions}

[作者库较早修订](<https://github.com/GoogleChrome/modern-web-guidance-src/blob/2dec81681c6730166f45a76ed27c0b202c148cf1/README.md#L86-L90>)与[后一次修订](<https://github.com/GoogleChrome/modern-web-guidance-src/blob/473cb7037e079edfb101076a6e30c33c9d4050cd/README.md#L86-L90>)的总说明相同，列有 284 项 Web 特性和 212 个开发用例。一个用例可能组合多项特性。同一特性也可能服务多个用例。六个专业方向、用例、特性和评测任务各自有不同的计数对象。

上文六个选样在两次作者修订中的指南和预期文件逐对相同。[对话框](./evidence.md#dialog)却是反例，修订后限定了短框和遮罩的滚动支持条件。仅看总说明或文件名会错过这一区别。作者稿可引用共享片段，[分发库](<https://github.com/GoogleChrome/modern-web-guidance/blob/f86bda736bdb4cf7391e097b74adb0c2c8b700d0/README.md>)提供实际可读内容。团队应按当时取得的包、展开后的说明和受支持环境解释旧结论，不能假定作者刚改的段落已到每个使用者手中。

[原项目评测说明](<https://github.com/GoogleChrome/modern-web-guidance-src/blob/473cb7037e079edfb101076a6e30c33c9d4050cd/README.md#L618-L657>)用参考实现与未经修改的起始应用校准检查，再用 Playwright 等检查生成代码和浏览器行为。某个试题若起始应用本就能通过，或可接受的实现无法通过，先查试题的区分能力。成员在指定指南下能做对、未提示时能识别错误假设、条件改变后能提出有效替代，也需要不同的工作证据。

本章以独立设计的业务条件解释上述资料。[作者库许可说明](<https://github.com/GoogleChrome/modern-web-guidance-src/blob/473cb7037e079edfb101076a6e30c33c9d4050cd/README.md#L700-L706>)与[分发库说明](<https://github.com/GoogleChrome/modern-web-guidance/blob/f86bda736bdb4cf7391e097b74adb0c2c8b700d0/README.md#L680-L686>)区分软件代码的 Apache-2.0 与指南文稿的 CC BY 4.0，并注明部分资料来自 MDN 和规范组织。复用具体文稿、示例或图像，仍须逐项核对适用声明、原作者、上游材料和改编条件。
