"""Generate the reader catalogue and public downloads from reviewed resources only."""
from pathlib import Path
import hashlib
import json
import re
import zipfile
import shutil

root = Path('resources')
dest = Path('docs/public/downloads')
dest.mkdir(parents=True, exist_ok=True)
shutil.copyfile('production/lecture.pptx', dest/'lecture.pptx')
page = ['# 随书实践资料 {#practice-resources}',
    '每份资料均可单独下载。解压后先读 README，按实际职责与权限选用。包内示例说明方法，未证明在你的项目中有效。版本号标识该份资料，和网站的构建时间分别维护。',
    '读者可以在自己的项目内部使用、复制、修改和组合随书原创资料。此项授权不包括对外再分发或再许可。第三方资料仍遵循各自的许可条款。']
groups = {'协作技能':'skills','工程方法与模板':'engineering-tools','产品工作页':'worksheets'}
group = ''
seen = set()
for item in json.loads((root/'catalog.json').read_text()):
    key, version = item['id'], item['version']
    if not re.fullmatch('[a-z][a-z0-9-]*',key) or not re.fullmatch(r'\d+\.\d+(\.\d+)?',version) or key in seen:
        raise ValueError(key)
    seen.add(key)
    if item['group'] != group:
        group = item['group']
        page.append('## '+group+' {#'+groups[group]+'}')
    archive = dest/f'{key}-{version}.zip'
    folder = root/key
    if folder.is_symlink() or not (folder/'README.md').is_file():
        raise ValueError(key)
    with zipfile.ZipFile(archive,'w') as z:
        for f in sorted(folder.rglob('*')):
            if f.is_symlink() or f.name.startswith('.'):
                raise ValueError(f)
            if f.is_dir():
                continue
            if f.suffix not in {'.md','.mmd','.cfg','.tla'}:
                raise ValueError(f)
            z.writestr(zipfile.ZipInfo(f.relative_to(root).as_posix()), f.read_text(encoding='utf-8').encode())
    digest=hashlib.sha256(archive.read_bytes()).hexdigest()
    src=item['source'].replace('#','.md#')
    page.extend([f"### {item['title']} {{#kit-{key}}}", item['use']+item['limits'],
        f"[下载 ZIP · {version} · {archive.stat().st_size:,} 字节](/downloads/{archive.name})　[阅读专业方法](../{src})",
        f"::: details 文件校验值\nSHA-256　`{digest}`\n:::"])
page.extend(['## 讲解与演示 {#resource-slides}',
    '[阅读逐页讲稿](../talks/web.md#talk-web)　[下载 PDF](/team-development.pdf)　<a href="/downloads/lecture.pptx" download="lecture.pptx">下载同版 PPTX</a>',
    '[返回资料库](../lookup/index.md#reading-aids)'])
out=Path('docs/resources/index.md')
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text('\n\n'.join(page)+'\n',encoding='utf-8')
