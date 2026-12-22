"""Regression gates for Safari/iPad Practice Builder question reroll scroll stability.

No browser dependencies; verified additionally in Chromium desktop + touch QA.
"""
from pathlib import Path
import re
import unittest

PAGE = Path(__file__).resolve().parents[1] / 'index.html'


class SafariQuestionScrollTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.source = PAGE.read_text(encoding='utf-8')

    def test_measurement_never_blanks_visible_worksheet(self):
        s = self.source
        self.assertIn("$('questions').appendChild(measure);populateGrids(measure)", s)
        self.assertNotIn("$('questions').replaceChildren(measure)", s)
        self.assertIn("await typeset([measure]);await awaitQuestionImages(measure)", s)
        self.assertIn("$('questions').replaceChildren(pages)", s)

    def test_anchor_restores_position_after_page_layout(self):
        s = self.source
        self.assertIn('function questionAnchor(button,item)', s)
        self.assertIn('top:card.getBoundingClientRect().top', s)
        self.assertIn('window.scrollTo(window.scrollX,window.scrollY+delta)', s)
        self.assertIn('requestAnimationFrame(restore)', s)
        self.assertIn('nextButton.focus({preventScroll:true})', s)
        self.assertRegex(s, re.compile(r"\$\('questions'\)\.replaceChildren\(pages\);\s*restoreQuestionAnchor\(anchor\);"))

    def test_all_three_question_buttons_keep_anchor(self):
        s = self.source
        self.assertIn('const anchor=questionAnchor(button,item)', s)
        self.assertIn('function newVersion(item,anchor)', s)
        self.assertIn('function newFamily(item,anchor)', s)
        self.assertIn('renderQuestions(anchor)', s)
        self.assertIn('button.blur()', s)

    def test_multiple_fast_rerolls_do_not_publish_stale_layout(self):
        s = self.source
        self.assertIn('const renderId=++renderSequence', s)
        self.assertIn('if(renderId!==renderSequence){measure.remove();return;}', s)

    def test_question_source_and_print_logic_unchanged(self):
        s = self.source
        self.assertIn('for(const family of shuffle(assessment).slice(0,3))', s)
        self.assertIn("'practice',items.length+1,selection", s)
        self.assertIn("'assessment',items.length+1,selection", s)
        self.assertIn("window.addEventListener('beforeprint',fitForPrint)", s)
        self.assertIn("window.addEventListener('afterprint',()=>{", s)


if __name__ == '__main__':
    unittest.main()
