"""Check edition identities without checking out the frozen author tree."""
import json
import re
import shutil
import tempfile
import unittest
from unittest.mock import patch
import edition_book
import frozen_site
from io import BytesIO
from zipfile import ZipFile
from pathlib import Path

from edition_book import SOURCE, read_book, selected_cards


class FrozenSiteTest(unittest.TestCase):
    def test_legacy_copies_only_in_frozen_edition(self):
        names = {'downloads/dots-collaboration-improvement.zip',
                 'downloads/dots-delegate-collaboration.zip', 'team-development.pdf',
                 'downloads/lecture.pptx', 'downloads/lecture.ppt'}
        names.update(f'lecture/{n:02}.webp' for n in range(1, 145))
        self.assertEqual(frozen_site.FROZEN_ONLY, names)
        keep = {'diagram.svg', 'other.zip', 'other.pdf', 'other.webp'}
        data = BytesIO()
        with ZipFile(data, 'w') as z:
            for name in names | keep | {'index.html', 'chapter/index.html'}:
                z.writestr(name, name.encode())
        raw = data.getvalue()
        with tempfile.TemporaryDirectory() as tmp, patch.object(
                frozen_site, 'ARCHIVE', frozen_site.sha256(raw).hexdigest()), patch.object(
                frozen_site.subprocess, 'run') as probe, patch.object(
                frozen_site.subprocess, 'check_output', return_value=raw):
            probe.return_value.returncode = 0
            root = Path(tmp)
            (root/'2.0').mkdir()
            (root/'2.0/index.html').write_bytes(b'<head></head>')
            (root/'2.0/404.html').write_bytes(b'404')
            frozen_site.mount(root)
            for name in names | keep:
                self.assertEqual((root/'1.0'/name).read_bytes(), name.encode())
                self.assertEqual((root/name).exists(), name in keep)
            self.assertIn(b'/1.0/chapter/', (root/'chapter/index.html').read_bytes())


class HistoryTest(unittest.TestCase):
    def test_only_footer_links_to_history(self):
        from edition_reader import Reader
        for link, search in (('', []), ('<aside><a href="#build-x">版本</a></aside>', []),
                             ('', [['old-entry', '旧版说明', '']])):
            page = Reader()
            data = json.dumps(dict(search=search, groups=[], order=[], allheads={}))
            page.feed(link + '<main><section id="changes"><h2 id="build-x">版本</h2>'
                      '<h3 id="old-entry">以前</h3></section></main>'
                      '<footer><a href="#changes">记录</a><a href="#build-x">本版</a></footer>'
                      '<script id="data">' + data + '</script>')
            page.close()
            if link or search:
                with self.assertRaisesRegex(ValueError, 'outside footer'):
                    page.check_history('build-x')
            else:
                page.check_history('build-x')


class LookupTest(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.source = Path(temp.name)
        shutil.copytree(SOURCE/'chapters',self.source/'chapters')
        shutil.copy2(SOURCE/'contents.json',self.source)
        self.refs = self.source / 'references'
        shutil.copytree(SOURCE/'references',self.refs)

    def test_utf8_selected_chapter(self):
        chapter = self.source / 'chapters/intro.md'
        text = '# 阅读与接续\n\n委任、变更与实施 🧭'
        chapter.write_bytes(text.encode('utf-8'))
        self.assertEqual(read_book(self.source)['srcs']['intro'], text)
        chapter.write_bytes(text.encode('utf-8') + b'\xff')
        with self.assertRaises(UnicodeDecodeError):
            read_book(self.source)

    def test_groups_can_be_reordered_without_reassigning_an_owner(self):
        path = self.source/'contents.json'
        catalog = json.loads(path.read_text(encoding='utf-8'))
        catalog['groups'].reverse()
        path.write_text(json.dumps(catalog), encoding='utf-8')
        book = read_book(self.source)
        self.assertEqual(book['acts'][2]['link'],'valuem')
        self.assertEqual(book['acts'][26]['link'],'mand')
        self.assertEqual(book['cards'][245]['pr'],[2,26])

    def test_role_routes_use_identity_not_table_position(self):
        table = self.source/'chapters/rolesT.md'
        text = table.read_text(encoding='utf-8')
        rows = text.splitlines()
        a,b = [i for i,r in enumerate(rows) if r.startswith('| 设计 ') or r.startswith('| 规划 ')][:2]
        rows[a],rows[b]=rows[b],rows[a]
        table.write_text('\n'.join(rows), encoding='utf-8')
        cards=read_book(self.source)['cards']
        self.assertEqual(cards[245]['people'],[[1,'产品赞助人'],[2,'产品负责人'],[8,'项目经理']])
        self.assertEqual(cards[184]['people'][0],[5,'架构师'])
        self.assertEqual(cards[402]['people'],[[9,'开发人员']])
        self.assertEqual(cards[199]['people'],[])
        self.assertEqual(cards[605]['stage'],7)
        self.assertNotIn('/1.0/topics/roles/',str(cards))

    def test_missing_or_duplicate_stage_row(self):
        table = self.source/'chapters/rolesT.md'
        table.write_text(table.read_text(encoding='utf-8').replace('| 规划 ','| 设计 ',1), encoding='utf-8')
        with self.assertRaises(ValueError):
            read_book(self.source)

    def test_same_edition_primary_routes_cannot_use_a_foreign_role(self):
        file = self.refs / 'issued.json'
        original=json.loads(file.read_text(encoding='utf-8'))
        original['role-product-owner']='role-1'
        file.write_text(json.dumps(original), encoding='utf-8')
        with self.assertRaisesRegex(ValueError,'unexpected role or phase'):
            read_book(self.source)

    def test_wrong_phase_of_input_card(self):
        file = self.refs/'results.md'
        text = file.read_text(encoding='utf-8')
        fixed = text.replace('discover.html#aws-l119','design.html#aws-l119',1)
        self.assertNotEqual(text,fixed)
        file.write_text(fixed, encoding='utf-8')
        with self.assertRaisesRegex(ValueError,'Unknown result route'):
            read_book(self.source)

    def test_missing_or_rogue_manuscript(self):
        path=self.source/'chapters/req.md'
        path.rename(path.with_name('unregistered.md'))
        with self.assertRaisesRegex(ValueError,'Chapter source'):
            read_book(self.source)

    def test_wrong_stage_cannot_fall_back_to_old_edition(self):
        file = self.refs / "results.md"
        file.write_text(file.read_text(encoding='utf-8').replace("architect.html#aws-2-define",
                                                "architect.html#aws-3-design", 1), encoding='utf-8')
        with self.assertRaisesRegex(ValueError, "unexpected role or phase"):
            read_book(self.source)

    def test_shared_work_cannot_duplicate_a_primary_or_foreign_card(self):
        path = self.refs / "shared-work.json"
        original = path.read_text(encoding='utf-8')
        for n in (184, 175, 99999):
            with self.subTest(card=n):
                shared = json.loads(original)
                shared["responsible"]["Business Analyst"].append(n)
                path.write_text(json.dumps(shared), encoding='utf-8')
                with self.assertRaisesRegex(ValueError, "shared"):
                    read_book(self.source)

    def test_duplicate_role(self):
        page = self.source/'chapters/rolesT.md'
        page.write_text(page.read_text(encoding='utf-8').replace('## 项目经理（Project Manager）',
                                                 '## 产品负责人（Product Owner）',1), encoding='utf-8')
        with self.assertRaisesRegex(ValueError,'Role title'):
            read_book(self.source)

    def test_exchange_two_cards_with_the_same_owner(self):
        facts = json.loads((self.refs / "primary-owners.json").read_text(encoding='utf-8'))
        text = (self.refs / "results.md").read_text(encoding='utf-8')
        # Both results belong to the same role and phase. Keep the URLs in place.
        for prefix in ('id="aws-l', '流程表第 ', 'flow.md#L'):
            text = text.replace(prefix + '175', prefix + 'temp').replace(
                prefix + '176', prefix + '175').replace(prefix + 'temp', prefix + '176')
        with self.assertRaisesRegex(ValueError, "aws-l17[56] must identify"):
            selected_cards(text, facts)

    def test_book_without_lecture(self):
        with patch.object(edition_book, "SOURCE", self.source), patch.object(
                edition_book, "TALK", self.source / "absent"):
            (self.source / "publication.json").write_text('{"presentation":null}', encoding='utf-8')
            self.assertEqual(edition_book.selected_lecture(edition_book.lecture_title(), read_book(self.source)["srcs"]), {})
            with self.assertRaises(FileNotFoundError):
                edition_book.selected_lecture("选定宣讲", read_book(self.source)["srcs"])

    def test_changes_after_selection(self):
        folder = self.source / "sample"
        folder.mkdir()
        (folder / "presentation.pdf").write_bytes(b"example")
        lecture = '[["start","资料","intro","正文"]]'
        for name, value in (("publication", '{"presentation":"资料"}'), ("lecture", lecture)):
            (self.source / f"{name}.json").write_text(value, encoding='utf-8')
        with patch.object(edition_book, "SOURCE", self.source), patch.object(edition_book, "TALK", folder):
            book = read_book(self.source)['srcs']
            (folder / "manifest.json").write_text(json.dumps(edition_book.manifest(book)), encoding='utf-8')
            self.assertEqual(set(edition_book.selected_lecture("资料", book)), {"presentation.pdf"})
            with self.assertRaisesRegex(ValueError, "in-book lecture target"):
                edition_book.lecture_rows({})
            with self.assertRaisesRegex(ValueError, "changed"):
                edition_book.selected_lecture("资料", dict(book, index="修订"))
            (folder / "presentation.pdf").write_bytes(b"different")
            with self.assertRaisesRegex(ValueError, "changed"):
                edition_book.selected_lecture("资料", book)

    def test_reject_extra_lecture_artifacts(self):
        folder = self.source / "sample"
        folder.mkdir()
        with patch.object(edition_book, "TALK", folder):
            for name in ('01.webp', 'talk.ppt', 'talk.pptx', 'another.pdf'):
                extra = folder / name
                extra.touch()
                with self.assertRaisesRegex(ValueError, "Unexpected lecture artifact"):
                    edition_book.selected_lecture(None, {})
                extra.unlink()

    def test_unknown_result(self):
        path = self.refs / "practice-links.json"
        methods = json.loads(path.read_text(encoding='utf-8'))
        self.assertEqual(sum(len(v) for v in methods.values()), 425)
        self.assertEqual(set(methods["18"]), {175, 199, 265, 398, 484, 491, 492, 493})
        self.assertEqual({p for p, ids in methods.items() if 245 in ids}, {"02", "26"})
        methods["18"].append(9999)
        path.write_text(json.dumps(methods), encoding='utf-8')
        with self.assertRaisesRegex(ValueError, "P18.*aws-l9999"):
            read_book(self.source)


if __name__ == "__main__":
    unittest.main()
