"""Check edition identities without checking out the frozen author tree."""
import json
import re
import shutil
import tempfile
import unittest
from unittest.mock import patch
import edition_book
from pathlib import Path

from edition_book import SOURCE, read_book, selected_cards


class LookupTest(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.source = Path(temp.name)
        for p in SOURCE.glob("*.md"):
            shutil.copy2(p, self.source / p.name)
        self.refs = self.source / "references"
        shutil.copytree(SOURCE / "references", self.refs)

    def test_reorder_and_relocate(self):
        roles = self.source / "roles.md"
        rows = roles.read_text().splitlines(keepends=True)
        first, second, *_ = [i for i, line in enumerate(rows) if 'id="design-' in line]
        rows[first], rows[second] = rows[second], rows[first]
        roles.write_text("".join(rows))
        (self.source / "p02.md").rename(self.source / "scope.md")
        cards = read_book(self.source)["cards"]
        for fragment in ("design-sponsor", "design-po", "design-pm"):
            self.assertIn(f"./roles.md#{fragment}", cards.split("{#aws-l245}")[1].split("### ")[0])
        self.assertEqual(cards.count("./scope.md#practice-02"), 14)

    def relocate_owner(self):
        # A temporary name must not overwrite an actual chapter on POSIX.
        target = self.source / "relocated-po-in-test.md"
        self.assertFalse(target.exists())
        (self.source / "role-product-owner.md").rename(target)

    def test_professional_routes_follow_role_and_phase(self):
        self.relocate_owner()
        book = read_book(self.source)
        table = book["contributions"]
        self.assertIn("[0 / 3](./relocated-po-in-test.md#design)", table)
        self.assertIn("[9 / 2](./role-business-analyst.md#define)", table)
        def card(n):
            return book["cards"].split("{#aws-l%d}" % n)[1].split("### ")[0]
        self.assertIn("./relocated-po-in-test.md#design", card(245))
        self.assertIn("./role-product-sponsor.md#design", card(245))
        self.assertIn("./role-business-analyst.md#define", card(184))
        self.assertNotIn("](./role-", card(199))
        self.assertIn("./role-developer.md#build", card(402))

    def test_first_role_links_use_this_edition(self):
        self.relocate_owner()
        cards = read_book(self.source)["cards"]
        self.assertNotRegex(cards, r'/1\.0/topics/roles/[^)]+#aws-\d+-')
        def first(n):
            return cards.split("{#aws-l%d}" % n)[1].split("回到正文")[0]
        self.assertIn("./role-architect.md#define", first(184))
        self.assertIn("./role-business-analyst.md#define", first(184))
        self.assertIn("./relocated-po-in-test.md#design", first(245))
        self.assertIn("./role-product-sponsor.md#operate", first(605))
        self.assertNotIn("](./role-", first(199))

    def test_wrong_stage_cannot_fall_back_to_old_edition(self):
        file = self.refs / "results.md"
        file.write_text(file.read_text().replace("architect.html#aws-2-define",
                                                "architect.html#aws-3-design", 1))
        with self.assertRaisesRegex(ValueError, "unexpected role or phase"):
            read_book(self.source)

    def test_shared_work_cannot_duplicate_a_primary_or_foreign_card(self):
        path = self.refs / "shared-work.json"
        original = path.read_text()
        for n in (184, 175, 99999):
            with self.subTest(card=n):
                shared = json.loads(original)
                shared["responsible"]["Business Analyst"].append(n)
                path.write_text(json.dumps(shared))
                with self.assertRaisesRegex(ValueError, "shared"):
                    read_book(self.source)

    def test_duplicate_role(self):
        page = self.source / "roles.md"
        page.write_text(page.read_text().replace('id="design-pm"', 'id="design-po"'))
        with self.assertRaisesRegex(ValueError, "design-po"):
            read_book(self.source)

    def test_exchange_two_cards_with_the_same_owner(self):
        facts = json.loads((self.refs / "primary-owners.json").read_text())
        text = (self.refs / "results.md").read_text()
        # Both results belong to the same role and phase. Keep the URLs in place.
        for prefix in ('id="aws-l', '流程表第 ', 'flow.md#L'):
            text = text.replace(prefix + '175', prefix + 'temp').replace(
                prefix + '176', prefix + '175').replace(prefix + 'temp', prefix + '176')
        with self.assertRaisesRegex(ValueError, "aws-l17[56] must identify"):
            selected_cards(text, facts)

    def test_book_without_lecture(self):
        with patch.object(edition_book, "SOURCE", self.source), patch.object(
                edition_book, "TALK", self.source / "absent"):
            (self.source / "publication.json").write_text('{"presentation":null}')
            self.assertEqual(edition_book.selected_lecture(edition_book.lecture_title(), read_book(self.source)), {})
            with self.assertRaises(FileNotFoundError):
                edition_book.selected_lecture("选定宣讲", read_book(self.source))

    def test_changes_after_selection(self):
        folder = self.source / "sample"
        (folder / "slides").mkdir(parents=True)
        (folder / "slides/01.webp").write_bytes(b"example")
        (folder / "presentation.pdf").write_bytes(b"example")
        for name, value in (("publication", '{"presentation":"资料"}'), ("lecture", '[[]]'), ("contents", '[]')):
            (self.source / f"{name}.json").write_text(value)
        with patch.object(edition_book, "SOURCE", self.source), patch.object(edition_book, "TALK", folder):
            book = read_book(self.source)
            (folder / "manifest.json").write_text(json.dumps(edition_book.manifest(book)))
            self.assertEqual(len(edition_book.selected_lecture("资料", book)), 2)
            with self.assertRaisesRegex(ValueError, "changed"):
                edition_book.selected_lecture("资料", dict(book, index="修订"))
            (folder / "presentation.pdf").write_bytes(b"different")
            with self.assertRaisesRegex(ValueError, "changed"):
                edition_book.selected_lecture("资料", book)

    def test_unknown_result(self):
        path = self.refs / "practice-links.json"
        methods = json.loads(path.read_text())
        self.assertEqual(sum(len(v) for v in methods.values()), 425)
        self.assertEqual(set(methods["18"]), {175, 199, 265, 398, 484, 491, 492, 493})
        self.assertEqual({p for p, ids in methods.items() if 245 in ids}, {"02", "26"})
        methods["18"].append(9999)
        path.write_text(json.dumps(methods))
        with self.assertRaisesRegex(ValueError, "P18.*aws-l9999"):
            read_book(self.source)


if __name__ == "__main__":
    unittest.main()
