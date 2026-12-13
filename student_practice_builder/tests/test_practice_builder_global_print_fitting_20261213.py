"""Regression checks for global two-question print fitting; stdlib-only."""
from pathlib import Path
import hashlib
import re
import unittest

SOURCE = Path(__file__).resolve().parents[1] / 'index.html'

class GlobalPrintFittingTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.text = SOURCE.read_text(encoding='utf-8')
        cls.print_script = cls.text.split(' function fitForPrint(){', 1)[1].split(" window.addEventListener('beforeprint'", 1)[0]

    def test_print_fitting_is_per_page_not_by_question_family(self):
        self.assertIn("document.querySelectorAll('.fw-print-page')", self.print_script)
        self.assertIn("grid.querySelectorAll(':scope > .fw-question')", self.print_script)
        self.assertIn('qs.length!==2', self.print_script)
        self.assertNotIn('LG4A1', self.print_script)
        self.assertNotIn('ALG1-S4a', self.print_script)

    def test_rows_fitted_to_measured_content(self):
        self.assertIn('grid.clientHeight', self.print_script)
        self.assertIn('b.scrollHeight', self.print_script)
        self.assertIn("grid.style.gridTemplateRows=first.toFixed(2)+'px minmax(0,1fr)'", self.print_script)
        self.assertIn('spare/2', self.print_script)

    def test_blank_workspace_reduced_before_zooming(self):
        self.assertLess(self.print_script.index("s.style.minHeight='24px'"), self.print_script.index('b.style.zoom=String(zoom)'))
        self.assertIn('if(need[0]+need[1]>available)', self.print_script)
        self.assertIn('available-padding[0]-padding[1]-6', self.print_script)

    def test_letter_print_preserves_two_questions_per_page(self):
        self.assertIn('@page{size:letter;margin:0}', self.text)
        self.assertIn('grid-template-rows:minmax(0,1fr) minmax(0,1fr)', self.text)
        self.assertIn('state.items.slice(start,start+2)', self.text)
        self.assertIn('const totalPages=state.items.length/2;', self.text)
        self.assertIn('break-after:page', self.text)

    def test_only_print_table_spacing_compacted(self):
        self.assertIn(' .fw-problem table :is(th,td){padding:5px 9px!important}', self.text)
        self.assertIn(' .fw-problem :is(table,.bk-math-table,.bk-generic-rectangle,.bk-grid){margin:6px auto!important;font-size:12pt}', self.text)
        self.assertIn(' .fw-problem p{margin:4px 0}', self.text)

    def test_print_cleanup_restores_screen_layout(self):
        self.assertIn("window.addEventListener('beforeprint',fitForPrint)", self.text)
        self.assertIn("window.addEventListener('afterprint'", self.text)
        self.assertIn("x.style.zoom=''", self.text)
        self.assertIn("style.gridTemplateRows=''", self.text)
        self.assertIn("x.style.minHeight=''", self.text)

    def test_student_approved_bank_guardrails_preserved(self):
        self.assertIn("'practice_pool_3_1plus3.json'", self.text)
        self.assertIn("'practice_pool_4a_1plus3.json'", self.text)
        self.assertIn("'practice_pool_5a_1plus3.json'", self.text)
        self.assertIn("source:'assessment'", self.text) if "source:'assessment'" in self.text else self.assertIn("'assessment',items.length+1",self.text)
        self.assertIn('data-version-for', self.text)
        self.assertIn('data-family-for', self.text)
        self.assertIn('data-answer-for', self.text)

if __name__=='__main__':
    unittest.main()
