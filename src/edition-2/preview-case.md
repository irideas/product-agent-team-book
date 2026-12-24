# 真实案例　为何读本能单独交付，首页却一度缺图 {#preview-case}

<section class="real-case" aria-labelledby="selection">

## 真实案例　把正文从宣讲制作中分出来 {#selection}

本书 2.0 重组正文时，配套宣讲须待正文稳定后再制作。编辑需要立即交出可以阅读和接替维护的内容。若仍要求每次改稿都备齐宣讲制作环境，交件就会被一项暂时用不到的工作挡住。若直接沿用旧讲稿，读者会把过去的参阅当作当前说明。

### 同一项需要怎样改变工程工作

产品负责侧明确了当前范围。Product Agent Team 在[工作项 #9](https://github.com/irideas/product-agent-team-book/issues/9)承接出版改变。对执行人员，要求是未选用宣讲时可以直接组装正文，将来选用时须能说明宣讲依据的是哪一版正文。对维护程序的人，[出版设计](https://github.com/irideas/product-agent-team-book/blob/51f72c7648c14b4ccd7b6f4cc03489c86164f076/docs/design/publishing.md)还要解释按什么决定取件、遇到什么差异应拒绝组装。

这一版的[出版选择](https://github.com/irideas/product-agent-team-book/blob/51f72c7648c14b4ccd7b6f4cc03489c86164f076/src/edition-2/publication.json)明确没有选用宣讲。工程人员在另一份不含讲稿与宣讲制品的源码中重建。两份 HTML 和读本 ZIP 分别与交出的同名文件逐字节一致。换了工作目录，站点部分样式标记和资源名称有差异。因此独立评价仍指向所交候选及其清单。仅凭相同源提交，无法把两套站点文件逐一等同。

[团队执行规范](https://github.com/irideas/product-agent-team-book/blob/51f72c7648c14b4ccd7b6f4cc03489c86164f076/docs/standards/change.md)要求核对分支、写入责任、工作条件和适用依据。[出版操作](https://github.com/irideas/product-agent-team-book/blob/51f72c7648c14b4ccd7b6f4cc03489c86164f076/docs/operations/publishing.md)交代如何准备和运行选定版本。此次工作使用了获准的本地工作树及仅供本机访问的预览实例。具体位置和临时授权留在当次工作记录，下一位接手者仍须取得自己的实际工作条件。

### 为什么还要从根地址再读一次 {#access}

在本地预览中，从网站根地址进入时，浏览器能显示文字，首页图却没有加载。直接进入正文地址，又能取得同一幅图。浏览器记录显示字体、脚本和图片并发请求期间出现连接被拒绝。此时如果只检查图文件是否存在，两种使用经历都会得到同一份“正常”结论。

工程人员调整了[本机预览服务的连接队列](https://github.com/irideas/product-agent-team-book/blob/51f72c7648c14b4ccd7b6f4cc03489c86164f076/scripts/preview.py)，再经原来的入口访问，连续四个新的浏览上下文均能显示图片和键盘操作按钮。这支持保留本机预览调整。没有独立测量证明队列是唯一成因，也没有据此判断公开站出现过同一故障。其他维护者可按[该版的操作说明](https://github.com/irideas/product-agent-team-book/blob/51f72c7648c14b4ccd7b6f4cc03489c86164f076/docs/operations/publishing.md)取件，使用自己获准的工作树和服务入口。

### 接收者可以据此继续什么

工程人员实际下载读本，断网并禁用脚本，在窄窗里从角色进入成果再返回原行。独立接收者取得评阅包，核对了两份 HTML、嵌入图、表格、内部片段和冻结版的对应关系。旧地址在禁用脚本时仍需手动进入原章。

[限定接收结论](https://github.com/irideas/product-agent-team-book/issues/9#issuecomment-8029945698)允许合编者沿用正文独立交付机制。明确选用宣讲后，缺件、正文依据错配和 PDF 错配会阻止组装。匹配路径使用了测试替身，尚须在正文稳定后用真实新宣讲完成交付。当时的[书稿工作记录](https://github.com/irideas/product-agent-team-book/issues/8)另存内容取舍。出版机制的接收没有覆盖书稿的专业判断。

### 怎样追溯采用依据 {#bases}

本书另一条[工程体系研究记录](https://github.com/irideas/product-agent-team-book/blob/v1.0/src/book/topics/engineering/assets.md?plain=1#L258)区分了《研发规范与实践》0.1、面向 0.2 的 C1–C17 缺口研究，以及 12 月 11 日项目复盘的四个查漏方向。复盘分别关心专业活动时序、原型开发与调试、真实环境与工作树接续、配置与交付治理。这里借其中的环境接续问题回看预览故障，能看出为何应从读者实际入口重试。这种分析没有证明两次工作发生了同一种故障，也不能把研究中的建议当作已经发布的规范。

</section>

[回到建设中的交件](./build.md#receipt)　·　[回到评价依据](./verify.md#reuse)　·　[体系怎样在项目中生效](./engineering-system.md#fit)　·　[工作如何接续](./work-management.md#record)
