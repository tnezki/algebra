"""Regression checks for global 1- or 2-question print pagination.

Runs with Python's standard unittest; the JS behavior test uses Node when available.
"""
import json
import re
import shutil
import subprocess
import unittest
from pathlib import Path

PAGE = Path(__file__).resolve().parents[1] / 'index.html'

class AdaptivePaginationTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.source = PAGE.read_text(encoding='utf-8')

    def test_original_selection_contract_stays_intact(self):
        s = self.source
        self.assertIn("const files={'3':'practice_pool_3_1plus3.json'", s)
        self.assertIn("const levels=[['easy','Level 1']", s)
        self.assertIn("function addSelection(goalId,level)", s)
        self.assertIn("if(isSelected(chapter,goalId,level)||!available(chapter,goalId,level))return", s)
        self.assertIn("for(const family of shuffle(assessment).slice(0,3))", s)
        self.assertIn("'practice',items.length+1,selection", s)
        self.assertIn("'assessment',items.length+1,selection", s)

    def test_one_question_page_layout_exists(self):
        s = self.source
        self.assertIn("page.classList.add('fw-page-single')", s)
        self.assertIn(".fw-page-single .fw-page-questions{grid-template-rows:minmax(0,1fr)}", s)
        self.assertIn("qs.length===1?'minmax(0,1fr)'", s)
        self.assertIn("const groups=groupQuestionPages(heights,available)", s)

    def test_rendered_height_not_question_type_drives_pagination(self):
        s = self.source
        self.assertIn("await typeset([measure]);await awaitQuestionImages(measure)", s)
        self.assertIn("questionNodes.map(q=>Math.ceil(q.getBoundingClientRect().height))", s)
        self.assertIn("groups=[],half=available*.50", s)
        self.assertIn("const sampleHead=sample.querySelector('.fw-sheet-head')", s)
        self.assertIn("const sampleFoot=sample.querySelector('.fw-print-foot')", s)
        self.assertIn("width:8.5in;height:11in", s)

    def test_actual_page_count_is_recomputed(self):
        s = self.source
        self.assertIn("Page ${p} of ${total}", s)
        self.assertIn("state.items.length+' questions · '+groups.length+' pages'", s)
        self.assertIn("count*4+' questions · at least '+count*2+' pages'", s)
        self.assertIn("state.items=items;$('worksheet').hidden=false;", s)
        self.assertNotIn("Array.from({length:totalPages}", s)

    def test_print_and_notability_use_same_layout(self):
        s = self.source
        self.assertIn("$('print').onclick=()=>printSheet(false)", s)
        self.assertIn("$('share').onclick=()=>printSheet(true)", s)
        self.assertIn("await typeset([$('worksheet')])", s)
        self.assertIn("window.addEventListener('beforeprint',fitForPrint)", s)
        self.assertIn("window.addEventListener('afterprint',()=>{", s)

    def test_print_keeps_math_and_graphs(self):
        s = self.source
        self.assertIn("const images=[...root.querySelectorAll('img')]", s)
        self.assertIn("function populateGrids(root)", s)
        self.assertIn("data:image/svg+xml;charset=utf-8", s)
        self.assertIn("safeHTML(v.prompt)", s)
        self.assertIn("awaitQuestionImages(measure)", s)

    def test_js_syntax(self):
        if not shutil.which('node'):
            self.skipTest('Node unavailable; JavaScript syntax verified in isolated Chromium QA')
        source = re.findall(r'<script(?:\s[^>]*)?>([\s\S]*?)</script>', self.source, re.I)[-1]
        result = subprocess.run(['node', '--check', '-'], input=source, text=True, capture_output=True)
        self.assertEqual(result.returncode, 0, result.stderr)

    def test_page_grouping_actual_javascript(self):
        if not shutil.which('node'):
            self.skipTest('Node unavailable; page grouping verified in isolated Chromium QA')
        m = re.search(r' function groupQuestionPages\(heights,available\)\{[\s\S]*?\n \}', self.source)
        self.assertIsNotNone(m)
        examples = [
            [[220,210], 900, [[0,1]]],
            [[220,620], 900, [[0],[1]]],
            [[600,210], 900, [[0],[1]]],
            [[480,400,100], 900, [[0],[1,2]]],
            [[180,180,180,180], 900, [[0,1],[2,3]]],
            [[700], 900, [[0]]],
            [[450,450], 900, [[0],[1]]],
        ]
        body = m.group(0) + '\nconst cases=' + json.dumps(examples) + ';console.log(JSON.stringify(cases.map(([heights,avail])=>groupQuestionPages(heights,avail))));'
        result = subprocess.run(['node','-e',body],capture_output=True,text=True)
        self.assertEqual(result.returncode, 0, result.stderr)
        got=json.loads(result.stdout)
        self.assertEqual(got,[x[2] for x in examples])

if __name__ == '__main__':
    unittest.main()
