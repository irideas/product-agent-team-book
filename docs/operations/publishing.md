# 出版操作

在仓库根执行。先依[出版设计](../design/publishing.md)找维护原件和受影响的制品。按版本范围确定是否选用宣讲。普通书稿修改直接组装当前正文，无须演示制作环境。

## 本地制作与预览

本地和 CI 采用开发主机的共享工具基准（当前为 Node 24.22.1 及其自带的 npm 11.19.1）。在干净检出上使用 Python 3.10 以上及 UTF-8。执行依赖安装前核对实际工具版本和锁定依赖的兼容范围。如有包要求更高版本，先暂停安装，向人类负责人报告包名、版本、原因和兼容替代方案。未经其明确同意，不得安装该包或升级工具，改选兼容的包。不要为本项目另装一套 Node 或 npm。

普通完整克隆含独立的 1.0 版址适配件。浅克隆或单分支缺少该提交时，先在仓库根取固定对象 `git fetch --no-tags --depth=1 origin 4aa21aa4f42780fff1c5b1c9256879fa6d32e909`。组装时校验整包 SHA-256。构建会重新生成 build/edition-2 和 build/review，两处不可放入手改原件。

```sh
npm ci --ignore-scripts
npm run build
npm run preview
```

Windows 若 Python 命令为 python，在仓库根依次运行下列命令，每步成功后继续。

```powershell
$env:PYTHONUTF8 = '1'
python scripts/edition_book.py
node node_modules/vitepress/bin/vitepress.js build build/edition-2
python scripts/edition_book.py --finish
python scripts/preview.py
```

从 http://127.0.0.1:4173/ 进入本次候选。按受影响的场景使用目录、搜索、正文和回链，核对页脚、独立图及旧版引用。取用本次实际选定的附件和离线包，解压到一起，断网分别打开 book.html 和 chapters.html。build/review/SHA256SUMS 包含评阅件和网站文件。部署只选 site/ 下的内容。

### 在独立目录核对未发布的输入

保留另一个校读件时，使用以下等价的本地路径。三步制作须连续使用同一输入。正式工作流仍走上面的标准目录。选用正确的现成 Python、Node 和测试环境中已获准的 Playwright。最后一步从评阅目录启动可见 Chrome，临时服务只绑定本机，截图及运行证据留在该目录的 `evidence/`，不会随站点打包。

```powershell
$env:PYTHONUTF8 = '1'
python scripts/test_lookup.py
python scripts/edition_book.py --local=review-a
node node_modules/vitepress/bin/vitepress.js build build/local-review-a/edition-2
python scripts/edition_book.py --local=review-a --finish
Push-Location build/local-review-a/review
node ../../../scripts/check_reading.mjs $env:PW26
Pop-Location
```

为每次取件换用一个新名称，组装、VitePress、收尾和实测共用同一名称。上述示例为 `review-a`。名称只用小写字母、数字和内部连字符。已完成的同名评阅目录不可覆盖。旧命令 `--local` 会重建默认目录，保留旧证时务必显式命名。

核对中文复产时，固定同一输入。先在未设置 `PYTHONUTF8` 的新进程执行，再按上例启用 UTF-8，分别记录 `python -c "import sys, locale; print(sys.flags.utf8_mode, locale.getpreferredencoding(False))"`。核中文样本与错误编码拒绝行为，再比较两份 SHA256SUMS 及其所列文件。若实际编码相同，仍需在不同默认编码环境补证。不要修改系统代码页。

`PW26` 指向已核的 Playwright 模块。核对清单前保留本次输入的本地修订与源摘要。站点为 `site/`，读本位于其 2.0 版目录和评阅目录，证据和测试数据不进入站点。使用新目录重新制作时，逐一对照当版网页、两份读本、附件与冻结分发摘要。本地候选不占用正式 Build 编号。

## 重制或更换选件

开发分支的 [publication.json](../../src/edition-2/publication.json) 决定本次选择。`presentation` 为 `null` 时，当前导航与正文不得指向旧宣讲。组装不读取讲稿、演示清单和旧 PDF。下载包包含两种读本、同版阅读模型与构建身份。历史交付源及其完整旧清单按对应提交追溯。

最终正文稳定后再更新讲稿、图和参阅位置，将 `presentation` 设为正式题名。讲稿第三项填当前章节或标题的精确 ID，例如 `intro`。在有可见 Chrome、微软雅黑、Pillow、ReportLab 及 Node Playwright 的 Windows 制作机上执行 `python scripts/edition_lecture.py`。如有需要，PW26 可指定已安装的 Playwright 模块路径。图像只在内存中传给 PDF 制作程序。核对每页讲解及正文落点，原位更新 `artifacts/editions/2.0/presentation.pdf` 和 `manifest.json`，不保留逐页图、其他演示格式或平行副本。普通 CI 仅校验并选用固定 PDF。确认站内入口只指向该文件，离线包仍含两读本、构建身份和随章模型。

1.0 只按[固定适配件](https://github.com/irideas/product-agent-team-book/tree/4aa21aa4f42780fff1c5b1c9256879fa6d32e909)组装，不用 2.0 的站点生成器回写旧稿。首次切换或分流改变时，实际验证旧地址、旧图、旧锚点、下载和旧页脚，区别旧首页分流与原始字节。保留原始来源及清单。

## 构建、选取与发布

仅在具备发布授权、拟发布内容已作为完整批次进入远端 main 时操作。用 `git ls-remote origin refs/heads/main` 取得完整提交并与拟发布源比对。下列 shell 变量都取自这次实际操作。不凭最近一次运行推断身份。

```sh
gh workflow run build.yml --ref main -f reviewed_sha="$sha"
gh run list --workflow build.yml --branch main --commit "$sha"
gh run view "$run"
```

确认 [build.yml](../../.github/workflows/build.yml) 对该 SHA 成功。取对应运行摘要中的 Artifact、Archive、Manifest。Archive 是包含单一 `artifact.tar` 的 ZIP 的 SHA-256，Manifest 是站点相对路径按文件名排序后的散列清单摘要。两个值使用 64 个十六进制字符，不互换。按实际发布范围检查选定制品。Actions 中该归档保留 7 天。

```sh
gh workflow run pages.yml --ref main -f reviewed_sha="$sha" -f build_run="$run" -f artifact_id="$id" -f artifact_sha256="$archive" -f manifest_sha256="$manifest"
gh run list --workflow pages.yml --branch main --commit "$sha"
gh run view "$deploy"
```

[部署脚本](../../scripts/pages.py)核对仓库、运行、主干、制品和摘要，按原制品 ID 部署。确认 [pages.yml](../../.github/workflows/pages.yml) 的实际结果，再从[公开站](https://product-agent-team.irideas.pro/)按读者路径回读受影响的页面、Build 链接和下载。比较下载字节与选定文件，记录真实范围。仅能读到上版时如实报告。

**中断或恢复。** 先查运行与线上现状，避免重复触发。主干未变且原归档仍有效时可重用确切制品。若已过期，须重新构建并记录新身份。主干已推进则重新判断适用源，不能绕过主干约束。需要恢复旧内容时基于当前主干形成保留历史的修复提交，按正常流程发布。不得强推、改写已交付文件或把旧 Build 时间赋给新构建。
