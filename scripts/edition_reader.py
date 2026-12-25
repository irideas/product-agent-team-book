"""Verify offline parity, in-book routes and publication inputs before packaging."""
from base64 import b64decode
from html.parser import HTMLParser
from collections import Counter
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED
import json
import re
import shutil


class Reader(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = set()
        self.targets = set()
        self.in_footer = self.in_data = self.in_history = False
        self.history_ids, self.footer, self.outside = set(), set(), set()
        self.ui_data = []
        self.text = []
        self.images = []
        self.in_book = False
        self.in_case_table = False
        self.case_links = []
        self.routes = Counter()
        self.models = None
        self.pdf_links = 0

    def handle_starttag(self, tag, attrs):
        fields = dict(attrs)
        key = fields.get('id')
        if tag=='footer':
            self.in_footer = True
        if tag=='script' and key=='data':
            self.in_data = True
        if tag=='section':
            self.in_history = key=='changes'
        if key:
            if self.in_history:
                self.history_ids.add(key)
            if key in self.ids:
                raise ValueError(f'Duplicate anchor: {key}')
            self.ids.add(key)
        if tag=='main':
            self.in_book = True
        if tag=='section':
            self.chapter = key
        if tag=='table' and self.in_book and self.chapter=='casex':
            self.in_case_table = True
        if tag=='img' and self.in_book:
            if not fields.get('alt'):
                raise ValueError('Missing alternative text')
            self.images.append(fields['src'])
        if tag!='a':
            return
        href = fields.get('href','')
        if href == 'downloads/presentation.pdf':
            self.pdf_links += 1
        if href.startswith('data:application/zip;base64,'):
            self.models = b64decode(href.split(',',1)[1],validate=True)
        if href.startswith('#'):
            key = href[1:]
            self.targets.add(key)
            (self.footer if self.in_footer else self.outside).add(key)
            if self.in_case_table:
                self.case_links.append(key)
            if self.in_book:
                self.routes[self.chapter,key]+=1

    def handle_data(self, data):
        if self.in_data:
            self.ui_data.append(data)
        if self.in_book:
            self.text.append(data)

    def handle_endtag(self, tag):
        if tag=='footer':
            self.in_footer = False
        if tag=='section':
            self.in_history = False
        if tag=='script':
            self.in_data = False
        if tag=='main':
            self.in_book = False
        elif tag=='table':
            self.in_case_table = False

    def check_history(self,anchor):
        if not {'changes',anchor} <= (self.footer & self.history_ids):
            raise ValueError('Missing footer history link')
        data = json.loads(''.join(self.ui_data))
        nav = set(data['order']) | {k for _,_,keys in data['groups'] for k in keys}
        nav.update(row[0] for row in data['search'])
        nav.update(data['allheads'])
        nav.update(h[1] for rows in data['allheads'].values() for h in rows)
        leaked = self.history_ids & (self.outside | nav)
        if leaked:
            raise ValueError(f'History outside footer: {leaked}')

    def check(self,info):
        self.check_history(info['anchor'])
        if self.targets-self.ids:
            raise ValueError(f'Unbound targets: {self.targets-self.ids}')
        required = {info['anchor'],'build-51656038104-1','build-51586728431-1','build-51549499974-1',
                    'build-51537446919-1','casex','core','refs','glossary'}
        required.update(f'rr-{i}-{j}' for i in range(1,15) for j in range(9))
        required.update(f'phase-{n}' for n in range(1,10))
        required.update(f'method-P{n:02}' for n in range(1,31))
        if not required<=self.ids:
            raise ValueError('Missing anchors: '+repr(required-self.ids))
        case = {f'casex-h{i}' for i in [3,5,8,11,15,19]} | set(
            'valuem oper init phase-4 phase-5 phase-6 phase-7 config16-h3 config16-h13 risk17-h4 '
            'work auto req interaction writing01 orgm info'.split())
        if set(self.case_links)!=case:
            raise ValueError('Case entry routes changed: '+repr(set(self.case_links)^case))
        for line in [199,484,551]:
            if not self.routes['pdlc',f'L{line}']:
                raise ValueError('Missing source decision link: '+str(line))
        if sum(n for (k,t),n in self.routes.items() if k=='lookup' and t.startswith('rr-'))!=403:
            raise ValueError('Role route mismatch')
        if sum(n for (k,t),n in self.routes.items() if k=='practices' and re.fullmatch(r'L\d+',t))!=425:
            raise ValueError('Practice route mismatch')
        if sum(bool(re.fullmatch(r'L\d+',k)) for k in self.ids)!=286 or len(self.images)!=45:
            raise ValueError('Missing cards or figures')


def export(edition, review, info, lecture_targets):
    reader = None
    for filename in ['index.html','book.html','chapters.html']:
        page = Reader()
        raw = (edition/filename).read_text(encoding='utf8')
        if re.search(r'library-file:|Sentinel_|chatgpt\.com/space|page_[a-f0-9]{32}|C:\\Users\\|<script src=',raw,re.I):
            raise ValueError('Private or external executable content')
        page.feed(raw)
        page.close()
        page.check(info)
        if lecture_targets - page.ids:
            raise ValueError('Missing PDF targets: '+repr(lecture_targets-page.ids))
        if page.pdf_links != int(filename == 'index.html' and bool(info['presentation'])):
            raise ValueError('Lecture link and selection differ: '+filename)
        if reader is None:
            reader = page
            images = [(edition/x).read_bytes() for x in page.images]
        else:
            if page.text!=reader.text or page.ids!=reader.ids:
                raise ValueError('Edition text/anchors differ in '+filename)
            if page.models!=(edition/'versioned-reading.zip').read_bytes():
                raise ValueError('Missing companion bundle')
            if [b64decode(x.split(',',1)[1],validate=True) for x in page.images]!=images:
                raise ValueError('Different offline illustrations')
            shutil.copyfile(edition/filename,review/filename)
        print(filename,len(page.ids),'unique anchors',len(page.images),'illustrations')
    (edition/'downloads').mkdir(exist_ok=True)
    with ZipFile(edition/'downloads/reading.zip','w') as package:
        members=['book.html','chapters.html','build.json','versioned-reading.zip']
        for name in members:
            item = ZipInfo(name.split("/")[-1])
            item.create_system = 3
            package.writestr(item,(edition/name).read_bytes(),ZIP_DEFLATED)
