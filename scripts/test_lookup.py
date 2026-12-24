"""Move real author sections in a disposable copy, without changing the book."""
import re
import shutil
import tempfile
import unittest
from pathlib import Path

from lookup import join_views, routes


def pairs(path):
    return {(method, card) for method, text in
            re.findall(r'\{#aws-p(\d+)\}(.*?)</details>', path.read_text(), re.S)
            for card in re.findall(r'#aws-l(\d+)', text)}


class LookupTest(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name)
        self.stage = self.root / 'stage'
        shutil.copytree('src/book', self.stage, ignore=shutil.ignore_patterns('public', 'materials'))
        (self.stage / '.vitepress').mkdir()
        shutil.copy('src/site/.vitepress/chapters.json', self.stage / '.vitepress')
        self.pages = routes(self.stage)
        self.overview = self.pages['role-overviews']
        self.methods = self.pages['practices']

    def test_reorder_and_relocate(self):
        original = self.root / 'original'
        shutil.copytree(self.stage, original)
        join_views(original)
        roles = self.overview.read_text().split('\n## ')
        po, pm = [next(i for i, s in enumerate(roles) if s.startswith(name+'（'))
                  for name in ('Product Owner', 'Project Manager')]
        roles[po], roles[pm] = roles[pm], roles[po]
        self.overview.write_text('\n## '.join(roles))

        text = self.methods.read_text()
        start, end = text.index('### 18　'), text.index('### 19　')
        target = self.stage / 'topics/engineering/testing.md'
        target.write_text(target.read_text().rstrip()+'\n\n'+text[start:end])
        self.methods.write_text(text[:start]+text[end:])
        join_views(self.stage)

        for key in ('role-reference', 'role-path-2', 'role-path-8'):
            page = self.pages[key]
            self.assertEqual(page.read_bytes(), (original / page.relative_to(self.stage)).read_bytes())
        appendix = '.vitepress/role-appendix.json'
        self.assertEqual((original / appendix).read_bytes(), (self.stage / appendix).read_bytes())
        index = self.pages['practice-reference']
        links = pairs(index)
        self.assertEqual(links, pairs(original / index.relative_to(self.stage)))
        self.assertEqual(len(links), 425)
        self.assertIn('testing.md#practice-18', index.read_text())
        self.assertIn('testing.html#practice-18', self.methods.read_text())
        self.assertEqual({k for n, k in links if n == '18'},
                         set('175 199 265 398 484 491 492 493'.split()))
        self.assertEqual({n for n, k in links if k == '245'}, {'02', '26'})

    def test_duplicate_role(self):
        self.overview.write_text(self.overview.read_text().replace('#role-overview-8}', '#role-overview-2}'))
        with self.assertRaisesRegex(ValueError, 'role-overview-2'):
            join_views(self.stage)

    def test_exchange_two_cards_with_the_same_owner(self):
        page = self.pages['roles-define']
        text = page.read_text()
        for prefix in ('id="aws-l', '流程表第 ', 'flow.md#L'):
            text = re.sub(re.escape(prefix)+r'(175|176)(?!\d)',
                          lambda m: prefix+('176' if m[1]=='175' else '175'), text)
        page.write_text(text)
        with self.assertRaisesRegex(ValueError, 'aws-l175.*testable-acceptance-criteria|aws-l176.*data-inventory-classification'):
            join_views(self.stage)

    def test_unknown_result(self):
        text = self.methods.read_text()
        start = text.index('### 18　')
        self.methods.write_text(text[:start]+text[start:].replace('aws-l265)', 'aws-l9999)', 1))
        with self.assertRaisesRegex(ValueError, 'aws-l9999 in P18'):
            join_views(self.stage)


if __name__ == '__main__':
    unittest.main()
