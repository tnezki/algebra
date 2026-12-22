"""Regression gates: live practice is HTML cards, paper layout is print-only.

Run from algebra/: python -m unittest discover -s student_practice_builder/tests
-p 'test_practice_builder_screen_print_separation_20261222.py'
Pure standard library; the parallel browser QA checks click/scroll/print behavior.
"""
import re
import shutil
import subprocess
import unittest
from pathlib import Path

PAGE=Path(__file__).resolve().parents[1]/'index.html'


class ScreenPrintSeparationTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.html=PAGE.read_text(encoding='utf-8')
        cls.script=re.findall(r'<script(?:\s[^>]*)?>([\s\S]*?)</script>',cls.html,re.I)[-1]

    def test_distinct_student_and_print_roots(self):
        self.assertIn('id="worksheet"',self.html)
        self.assertIn('id="questions" class="fw-screen-questions"',self.html)
        self.assertIn('id="print-worksheet" class="fw-print-worksheet"',self.html)
        self.assertIn('.fw-screen-questions{display:grid;gap:16px',self.html)
        self.assertIn('.fw-screen-questions .fw-workspace{display:none}',self.html)

    def test_no_print_pagination_during_practice_generation(self):
        self.assertIn("$('questions').innerHTML=items.map(questionHTML).join('');",self.script)
        self.assertIn("await typeset([$('questions')])",self.script)
        self.assertIn('state.needsPagination=true;',self.script)
        create=self.script.split(' async function create(){',1)[1].split(' function safeHTML(',1)[0]
        self.assertNotIn('buildPrintWorksheet',create)
        self.assertNotIn('groupQuestionPages',create)

    def test_current_question_and_its_buttons_are_not_removed_on_reroll(self):
        change=self.script.split(' function updateQuestionInPlace(item){',1)[1].split(' function newVersion(item){',1)[0]
        self.assertIn("card.querySelector('.fw-q-can').innerHTML",change)
        self.assertIn("prompt.innerHTML=fresh.querySelector('.fw-problem').innerHTML",change)
        self.assertIn("control.textContent=updated.textContent",change)
        self.assertIn('state.needsPagination=true;',change)
        self.assertNotIn("$('questions').replaceChildren",change)
        self.assertNotIn("card.outerHTML",change)
        self.assertNotIn("card.replaceWith",change)
        self.assertNotIn('buildPrintWorksheet',change)
        self.assertIn('function newVersion(item)',self.script)
        self.assertIn('function newFamily(item)',self.script)

    def test_print_build_isolated_and_late(self):
        assembly=self.script.split(' async function buildPrintWorksheet(){',1)[1].split(' // Student rerolls must NOT',1)[0]
        self.assertIn("const printRoot=$('print-worksheet');",assembly)
        self.assertIn('printRoot.replaceChildren(pages)',assembly)
        self.assertIn('groupQuestionPages(heights,available)',assembly)
        self.assertIn('await typeset([measure]);await awaitQuestionImages(measure)',assembly)
        self.assertNotIn("$('questions').replaceChildren",assembly)
        print_button=self.script.split('async function printSheet(notability){',1)[1].split("$('create').onclick",1)[0]
        self.assertIn('await buildPrintWorksheet()',print_button)
        self.assertIn('window.print()',print_button)
        self.assertNotIn('await renderQuestions()',print_button)

    def test_print_media_shows_only_print_root(self):
        media=self.html.split('@media print{',1)[1]
        self.assertIn('.fw-worksheet{display:none!important}',media)
        self.assertIn('.fw-print-worksheet{display:block!important',media)
        self.assertIn('width:8.5in;height:11in',media)
        self.assertIn('break-after:page',media)
        self.assertIn("Page ${p} of ${total}",self.html)

    def test_approved_bank_boundaries_and_1plus3_intact(self):
        self.assertIn("'practice_pool_3_1plus3.json'",self.script)
        self.assertIn("'practice_pool_4a_1plus3.json'",self.script)
        self.assertIn("'practice_pool_5a_1plus3.json'",self.script)
        self.assertIn("items.push(makeItem(shuffle(practice)[0],'practice'",self.script)
        self.assertIn('for(const family of shuffle(assessment).slice(0,3))',self.script)
        self.assertIn('family_id!==item.family.family_id',self.script)
        self.assertIn('MathJax',self.script)
        self.assertIn('function populateGrids(root)',self.script)

    def test_js_syntax(self):
        if not shutil.which('node'):
            self.skipTest('Node unavailable')
        check=subprocess.run(['node','--check','-'],input=self.script,capture_output=True,text=True)
        self.assertEqual(check.returncode,0,check.stderr)


if __name__=='__main__':unittest.main()
