"""Regression gates for student Practice Builder multi-LG and multi-level selection.
Run: python -m unittest discover -s student_practice_builder/tests -p 'test_practice_builder_multi_select_20261213.py'
These gates use only the Python standard library. Runtime Chrome/PDF tests are recorded in the QA audit.
"""
import re
import unittest
from pathlib import Path

INDEX = Path(__file__).resolve().parents[1] / 'index.html'


class PracticeBuilderCheckboxSelectionTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.text = INDEX.read_text(encoding='utf-8')
        cls.script = re.findall(r'<script(?:\s[^>]*)?>([\s\S]*?)</script>', cls.text)[-1]

    def test_goals_have_multi_checkbox_selection(self):
        self.assertIn('id="goals"', self.text)
        self.assertIn('type="checkbox" name="learning-goal"', self.script)
        self.assertIn('goals:new Set()', self.script)
        self.assertIn("state.goals.add(b.value)", self.script)
        self.assertIn("state.goals.delete(b.value)", self.script)
        self.assertNotIn('id="goal"', self.text)

    def test_levels_have_multi_checkbox_selection(self):
        self.assertIn('type="checkbox" name="practice-level"', self.script)
        self.assertIn("levels:new Set(['easy'])", self.script)
        self.assertIn('state.levels.add(b.value)', self.script)
        self.assertIn('state.levels.delete(b.value)', self.script)
        for level in ('easy', 'medium', 'hard', 'extension'):
            self.assertIn("'"+level+"'", self.script)

    def test_four_questions_per_goal_not_per_level(self):
        self.assertIn('for(const goal of chosenGoals())', self.script)
        self.assertIn('Array.from({length:4}', self.script)
        self.assertIn('for(let k=1;k<=3;k++)', self.script)
        self.assertIn("makeItem(practice,'practice'", self.script)
        self.assertIn("makeItem(choice,'assessment'", self.script)
        self.assertIn("status('Ready: '+(gs.length*4)", self.script)

    def test_reserved_assessment_and_family_separation_preserved(self):
        self.assertIn('pool(goal.id,level,\'assessment\')', self.script)
        self.assertIn('usedFamilies.add(choice.family_id)', self.script)
        self.assertIn('pool(item.goalId,item.level,item.source)', self.script)
        self.assertIn('data-source="${item.source}"', self.script)
        self.assertIn('data-goal="${escape(item.goalId)}"', self.script)
        self.assertIn('data-level="${escape(item.level)}"', self.script)

    def test_existing_question_buttons_preserved(self):
        for button in ('New Version', 'New Family', 'Solution'):
            self.assertIn(button, self.text)
        self.assertIn('function newVersion(item)', self.script)
        self.assertIn('function newFamily(item)', self.script)

    def test_two_questions_per_printed_page_with_dynamic_page_total(self):
        self.assertIn('const totalPages=state.items.length/2', self.script)
        self.assertIn('state.items.slice(start,start+2)', self.script)
        self.assertIn("page(i*2,i+1)", self.script)
        self.assertIn('grid-template-rows:minmax(0,1fr) minmax(0,1fr)', self.text)

    def test_other_ui_not_reintroduced(self):
        self.assertNotIn('id="count"', self.text)
        self.assertNotIn('Choose supporting skills', self.text)
        self.assertIn('id="print"', self.text)
        self.assertIn('id="share"', self.text)
        self.assertIn('printSheet(true)', self.script)
        self.assertIn('printSheet(false)', self.script)
        self.assertIn("fetch('./'+files[chapter],{cache:'no-store'})", self.script)

if __name__=='__main__':
    unittest.main()
