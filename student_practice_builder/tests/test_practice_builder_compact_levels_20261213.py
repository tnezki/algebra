"""Portable regression tests for Student Practice Builder compact LG-level selection.

Run with: python -m unittest discover -s student_practice_builder/tests -p 'test_practice_builder_compact_levels_20261213.py'
No browser, GitHub access, or teacher evidence is required.
"""
from __future__ import annotations
import json
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


class CompactLevelSelectionTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.html = (ROOT / 'index.html').read_text(encoding='utf-8')

    def test_compact_lg_rows_and_level_buttons(self):
        page = self.html
        self.assertIn('id="chapter"', page)
        self.assertIn('id="goals" class="fw-goal-rows"', page)
        self.assertIn('fw-goal-heading', page)
        self.assertIn('escape(g.text)', page)
        self.assertIn('data-add-goal=', page)
        self.assertIn('data-add-level=', page)
        self.assertIn('aria-pressed="${added}"', page)
        self.assertNotIn('name="learning-goal"', page)
        self.assertNotIn('name="practice-level"', page)
        self.assertNotIn('Questions per skill', page)

    def test_exact_idempotent_group_selection(self):
        page = self.html
        self.assertIn("const selectedKey=(chapter,goalId,level)=>", page)
        self.assertIn('if(isSelected(chapter,goalId,level)||!available(chapter,goalId,level))return;', page)
        self.assertIn('state.selected.push({key,chapter,goalId,level})', page)
        self.assertIn("count*4+' questions · '+count*2+' pages'", page)
        self.assertIn('data-remove=', page)
        self.assertIn('id="clear-all"', page)

    def test_1plus3_assessment_reserve_selection(self):
        page = self.html
        self.assertIn("const practice=pool(selection.chapter,selection.goalId,selection.level,'practice')", page)
        self.assertIn("const assessment=pool(selection.chapter,selection.goalId,selection.level,'assessment')", page)
        self.assertIn("items.push(makeItem(shuffle(practice)[0],'practice'", page)
        self.assertIn("shuffle(assessment).slice(0,3)", page)
        self.assertIn("'assessment',items.length+1,selection", page)

    def test_question_controls_remain_scoped(self):
        page = self.html
        self.assertIn('data-version-for=', page)
        self.assertIn('data-family-for=', page)
        self.assertIn('data-answer-for=', page)
        self.assertIn('pool(item.chapter,item.goalId,item.level,item.source)', page)
        self.assertIn('data-chapter=', page)
        self.assertIn('currentGoal(item.chapter,item.goalId)', page)

    def test_two_questions_per_page_and_chapter_grid(self):
        page = self.html
        self.assertIn('const totalPages=state.items.length/2', page)
        self.assertIn('state.items.slice(start,start+2).map(questionHTML)', page)
        self.assertIn('data-page=', page)
        self.assertIn("state.pools.get(chapter)?.blank_grid_svg", page)
        self.assertIn("window.addEventListener('beforeprint',fitForPrint)", page)
        self.assertIn('window.print()', page)

    def test_all_published_levels_are_safe_and_complete(self):
        for chapter in ('3','4a','5a'):
            with self.subTest(chapter=chapter):
                file = ROOT / ('practice_pool_' + chapter + '_1plus3.json')
                data = json.loads(file.read_text(encoding='utf-8'))
                self.assertEqual(data['schema'],'algebra1-fourweek-independent-practice/1')
                self.assertEqual(str(data['chapter']),chapter)
                for goal in data['goals']:
                    for level in ('easy','medium','hard','extension'):
                        group = goal['levels'][level]
                        self.assertGreaterEqual(len(group['practice']),1)
                        self.assertGreaterEqual(len(group['assessment']),3)
                        self.assertEqual(len({f['family_id'] for f in group['assessment']}),len(group['assessment']))
                        for fam in group['assessment']:
                            for variant in fam['variants']:
                                match = re.search(r'-V(\d\d)$',variant['variant_id'])
                                self.assertIsNotNone(match)
                                self.assertIn(int(match.group(1)),range(13,25),'Assessment original leaked to Practice')
                                for k in ('prompt','answer','solution'):
                                    self.assertTrue(variant[k].strip())


if __name__ == '__main__':
    unittest.main()
