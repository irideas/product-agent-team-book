# 出版操作

在仓库根执行。先依[出版设计](../design/publishing.md)找维护原件和受影响的制品。普通书稿修改从第一节开始，无需另装演示制作环境。

## 本地制作与预览

使用 Node 24.24.0、npm 11.21.3、可用的 Python 3（命令名 `python3`）及锁文件。使用 UTF-8。若技能输入改变，先按下一节形成可选用的固定包。

```sh
npm ci --ignore-scripts
npm run build
npm run preview
```

从预览实际给出的地址进入改变的页面。断网检查时保留完整 `build/review/`，从 `book.html` 或 `chapters.html` 打开。只复制一个 HTML 会丢失附件。构建重建 `build/stage/` 和 `build/review/`，不要在那里修稿或留待交接的文件。

Windows 若只有 `python` 指向真实 Python 3，在 PowerShell 设置 `$env:PYTHONUTF8='1'`，把 `npm run build` 换成下列等价步骤。任一步失败就停止，避免把旧输出当成新制品。

```powershell
python scripts/assemble.py
if ($LASTEXITCODE) { throw '组装失败' }
node scripts/contents.mjs --write
if ($LASTEXITCODE) { throw '目录生成失败' }
python scripts/assemble.py --check-presentation-inputs
if ($LASTEXITCODE) { throw '演示文稿的输入已变化或缺失' }

node node_modules/vitepress/bin/vitepress.js build build/stage
if ($LASTEXITCODE) { throw '站点生成失败' }
node scripts/reader.mjs
if ($LASTEXITCODE) { throw '离线读本生成失败' }
```

## 只有独立制品变更时

**技能。** 在 `src/resources/catalog.json` 和 `SKILL.md` 中对齐稳定标识，列出实际 Markdown 文件。包随书刊发，无独立版本号。首次发布或包内容变更，按北京时间填入本次刊发日期；改期须在发布前校正。用 `npm run package:skills`（Windows 可用 `python scripts/skills.py --package`）更新固定包及清单。对照包内路径、字节及许可，在独立目录按实际用途走查代表场景，说明未验证的宿主条件。正常构建后从读者入口对照原文、下载与离线内容。旧包退出当前发布范围，不为其建立别名。

**Presentation。** 在 Linux 制作环境备好 Noto Sans CJK SC、librsvg、Cairo、Python 3、fontTools、python-pptx 1.0.2、PyMuPDF 1.26.6 和 Pillow。先单独执行组装和目录生成两步，到 `node scripts/contents.mjs --write` 为止。备妥 `build/stage/` 中所引章、图和组装生成的 `.vitepress/role-appendix.json`，后者同样列入输入清单。修改角色、实践定位或投影时，在仓库根执行 `python3 scripts/test_lookup.py` 对照移位前后的专业关系。用干净的 `build/presentation/` 位置执行 `npm run make:presentation`。

选用当次 `web.md`、`presentation.pdf`、`presentation.pptx` 和 `slides/`。按现行固定版的 `manifest.json` 结构，另行记录实际输入和输出文件相对路径与 SHA-256。常规构建在目录生成后逐项核对所选清单的输入。仅 Markdown、TXT、Python 和 SVG 文件的 LF 与 CRLF 可等价。若输入变化或缺失，查明原因，恢复误改或用实际输入重制整组。保留旧清单，不用现稿摘要覆盖旧清单。生成器不自动切换正式版。将完整文件组放进新的固定版目录，再切换 `current.json` 的 `edition` 并重建。网页、投影、PDF 和 PPTX 必须指向相同专业内容。当前脚本有 144 页约束，改变页数前要一并处理页序、引用和读本约束。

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
