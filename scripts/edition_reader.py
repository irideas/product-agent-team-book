"""Compile both script-free reading modes from the actual 2.0 rendering."""
from base64 import b64encode
from functools import lru_cache
from html import escape, unescape
from html.parser import HTMLParser
import json
from mimetypes import guess_type
from pathlib import Path
import re
from urllib.parse import urljoin, urlsplit, unquote
from zipfile import ZipFile, ZIP_DEFLATED, ZipInfo


ORIGIN = 'https://product-agent-team.irideas.pro'
TITLE = '探索 Personal Agent 组织 Agent Team 开展自主产品开发'
STYLE = '''
*{box-sizing:border-box}html{scroll-padding-top:4.2em}
body{font-family:system-ui,"Microsoft YaHei",sans-serif;color:#172d38;background:#f9faf7;margin:0}
main,header,nav{max-width:49rem;margin:auto;padding:0 1.3rem}
p,li,td,blockquote{font-size:1.07rem;line-height:1.93}
h1,h2,h3{text-wrap:balance;line-height:1.5;text-wrap:balance;color:#113944}h1{font-size:clamp(1.6rem,4vw,2.3rem)}
h2{padding-top:.9em;border-top:1px solid #c0d0ce;margin-top:1.9em}
.real-case{background:#f6f2ff;border-left:4px solid #9973ce;padding:.25rem 1rem 1rem}
a{color:#075e99;text-underline-offset:.22em;overflow-wrap:anywhere}
article{margin:3.2rem 0}article+article{border-top:4px solid #155990;padding-top:2rem}
blockquote{border-left:4px solid #3a776b;margin:.7em;padding:0 1em}
.bar{background:#113944;padding:.8rem 1rem;color:white;position:sticky;top:0;z-index:2}
.bar a{color:white;font-weight:bold}header{padding-top:1.8rem}
nav a,.chapter-links a{display:inline-block;padding:.5rem .45rem .5rem 0}
nav h3{margin-bottom:.2rem}.chapter-links{margin-bottom:1rem}
:target:not(article),tr:has(:target){background:#feebbe}
table{border-collapse:collapse;width:100%;min-width:34rem}td,th{padding:.5em;border:1px solid #afc7c4;text-align:left}
th:first-child,td:first-child{min-width:7.5rem}td{vertical-align:top}td span[id]{scroll-margin:1rem}
th{background:#e0edeb}.scroll,p:has(>img){overflow:auto;max-width:100%}
img{display:block;width:100%;min-width:36rem}img[src^="data:image/webp"]{min-width:41rem}
pre{overflow:auto}code{overflow-wrap:anywhere}summary{cursor:pointer}
@media screen{
#contributions .scroll{scroll-padding-inline-start:11em}
#contributions :is(th,td){white-space:nowrap;padding:.36rem}
#contributions :is(th,td):first-child{position:sticky;left:0;background:#e0edeb;z-index:1;box-shadow:1px 0 #afc7c4}
#contributions td a{display:inline-block;min-width:2em}
}
@media print{.bar{display:none}article{break-before:page}table,img{min-width:0!important}p,td{font-size:11pt}}
'''
BY_CHAPTER = '''
@supports selector(article:has(:target)){
  body:has(article:target,article :target) article:not(:target):not(:has(:target)){display:none}
  body:has(article:target,article :target) :is(header,nav){display:none}
}
'''


class Links(HTMLParser):
    def __init__(self, source):
        super().__init__()
        self.ids = set()
        self.refs = set()
        self.feed(source)

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if 'id' in attrs:
            key = attrs['id']
            if key in self.ids:
                raise ValueError('Repeated id '+key)
            self.ids.add(key)
        if tag == 'a' and attrs.get('href'):
            self.refs.add(attrs['href'])


def wrap_tables(body):
    # VitePress adds tabindex to its tables. Move that tab stop to the
    # scrolling element and retain the table's attributes, headings and anchors.
    def viewport(match):
        attrs = match[1].replace(' tabindex="0"', '', 1)
        return f'<div class="scroll" tabindex="0"><table{attrs}>{match[2]}</table></div>'

    return re.sub(r'<table\b([^>]*)>(.*?)</table>', viewport, body, flags=re.S)


def export(site, review):
    src = Path('build/edition-2')
    edition = site/'2.0'
    current = json.loads((edition/'build.json').read_text())
    contents = json.loads((src/'contents.json').read_text())
    lecture = current['presentation']
    if lecture is not None:
        contents.append(['同版宣讲', [['presentation', escape(lecture)]]])
    labels = {key: label for _, rows in contents for key, label in rows}
    nav = ''.join('<h3>'+group+'</h3>'+''.join(f'<a href="#{key}">{label}</a>　' for key, label in rows)
                  for group, rows in contents)
    labels['changes'] = '本版变更记录'
    bar = f'<div class="bar"><a href="#toc">2.0 目录</a>　·　<a href="#changes--{current["anchor"]}">{current["label"]}</a></div>'
    intro = (f'<header><h1>{TITLE}</h1><p>图表可横向滑动。本读本可离线阅读，'
             '原始出处及 <a href="'+ORIGIN+'/1.0/">1.0 冻结版</a> 需要联网。'
             + ('同版宣讲 PDF 可单独打开。' if lecture is not None else '')
             + '</p></header><nav id="toc">'+nav+'</nav>')

    @lru_cache(None)
    def legacy_targets(file):
        return set(re.findall(r'\bid="([^"]+)"', file.read_text()))

    def section(key):
        base = '/2.0/'+key+'.html'
        text = (edition/(key+'.html')).read_text()
        body = re.search(r'<main\b[^>]*>(.*?)</main>', text, re.S)[1]
        body = re.sub(r'<a class="header-anchor".*?</a>|<!--.*?-->', '', body, flags=re.S)
        body = re.sub(r' data-v-[\da-f]+| tabindex="-1"', '', body)
        if '**' in body or '<script' in body:
            raise ValueError('Read rendered content of '+key)

        def local_link(match):
            raw = unescape(match[1])
            parsed = urlsplit(urljoin(base, raw))
            if parsed.netloc or parsed.scheme:
                return match[0]
            path = unquote(parsed.path)
            target = site/path[1:]
            if path.endswith('/'):
                target /= 'index.html'
            frag = unquote(parsed.fragment)
            if path == '/2.0/downloads/reading.zip':
                return 'href="#toc"'
            if not target.is_file():
                raise ValueError(f'{key}: missing {target}')
            if path.startswith('/2.0/downloads/'):
                return f'href="{target.name}"'
            if not path.startswith('/2.0/'):
                if frag and frag not in legacy_targets(target):
                    raise ValueError(f'{key}: missing frozen {path}#{frag}')
                return 'href="'+escape(ORIGIN+raw)+'"'
            new = target.stem+('--'+frag if frag else '')
            return 'href="#'+escape(new)+'"'

        def image(match):
            path = site/urljoin(base, match[1])[1:]
            typ = 'image/svg+xml' if path.suffix == '.svg' else guess_type(path.name)[0]
            if path.suffix == '.webp':
                typ = 'image/webp'
            return 'src="data:'+typ+';base64,'+b64encode(path.read_bytes()).decode()+'"'

        body = re.sub(r'\bid="([^"]+)"', lambda m:'id="'+key+'--'+m[1]+'"', body)
        body = re.sub(r'aria-labelledby="([^"]+)"', lambda m: 'aria-labelledby="'+key+'--'+m[1]+'"', body)
        body = re.sub(r'href="([^"]+)"', local_link, body)
        body = re.sub(r'src="([^"]+)"', image, body)
        body = re.sub(r'<details class="previous-citations".*?</details>', '', body, flags=re.S)
        body = wrap_tables(body)
        # The site offers an archive. Its offline equivalent navigates in this file.
        body = re.sub(r'<a\b(?=[^>]*\bhref="#toc")[^>]*>',
                      lambda m: re.sub(r'\sdownload(?:="[^"]*")?(?=\s|>)', '', m[0]), body)
        body = body.replace('取得离线读本 ZIP', '返回本读本目录')
        anchors = re.findall(r'<h2 id="([^"]+)"[^>]*>(.*?)</h2>', body, re.S)
        context = ''.join(f'<a href="#{k}">{re.sub("<[^>]+>", "", t).strip()}</a>　' for k,t in anchors)
        body = body.replace('</h1>', '</h1><div class="chapter-links">'+context+'</div>', 1)
        return f'<article id="{key}">{body}<p><a href="#toc">返回目录</a></p></article>'

    chapters = ''.join(section(key) for key in labels)
    if lecture is not None:
        (review/'presentation.pdf').write_bytes((edition/'downloads/presentation.pdf').read_bytes())
    for file, css, title in [('book', '', '连续阅读'), ('chapters', BY_CHAPTER, '按章阅读')]:
        doc = ('<!doctype html><html lang="zh-CN"><meta charset="utf-8">'
               '<meta name="viewport" content="width=device-width,initial-scale=1">'
               f'<title>{TITLE} · 2.0 · {title}</title><style>{STYLE}{css}</style><body>'
               f'{bar}{intro}<main>{chapters}</main></body></html>')
        links = Links(doc)
        missing = {href[1:] for href in links.refs if href.startswith('#')} - links.ids
        if missing:
            raise ValueError(f'Unresolved anchors in {file}: {missing}')
        (review/(file+'.html')).write_bytes(doc.encode())
        print(file, len(links.refs), 'distinct links,', len(links.ids), 'targets')
    with ZipFile(edition/'downloads/reading.zip', 'w') as archive:
        paths = [review/'book.html', review/'chapters.html', edition/'build.json']
        if lecture is not None:
            paths.append(review/'presentation.pdf')
        for path in paths:
            archive.writestr(ZipInfo(path.name), path.read_bytes(), compress_type=ZIP_DEFLATED)
