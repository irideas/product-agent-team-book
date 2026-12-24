"""Check edition identities without checking out the frozen author tree."""
import json
import re
import shutil
import tempfile
import unittest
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
        (self.source / "p18.md").rename(self.source / "evaluation.md")
        cards = read_book(self.source)["cards"]
        for fragment in ("design-sponsor", "design-po", "design-pm"):
            self.assertIn(f"./roles.md#{fragment}", cards.split("{#aws-l245}")[1].split("### ")[0])
        self.assertEqual(cards.count("./evaluation.md#practice-18"), 8)

    def test_duplicate_role(self):
        page = self.source / "roles.md"
        page.write_text(page.read_text().replace('id="design-pm"', 'id="design-po"'))
        with self.assertRaisesRegex(ValueError, "design-po"):
            read_book(self.source)

    def test_exchange_two_cards_with_the_same_owner(self):
        facts = json.loads((self.refs / "primary-owners.json").read_text())
        text = (self.refs / "results.md").read_text()
        # L176 is not in this increment. Exchange the ID and flow link of L175
        # with that real source row while keeping L175's actual URL and class.
        for prefix in ('id="aws-l', '流程表第 ', 'flow.md#L'):
            text = text.replace(prefix + '175', prefix + '176')
        with self.assertRaisesRegex(ValueError, "aws-l176.*data-inventory-classification"):
            selected_cards(text, facts)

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
