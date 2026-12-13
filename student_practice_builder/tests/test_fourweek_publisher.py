"""Focused regression tests for Four-Week Student Practice Builder publication.

No network, no student data, no Git operations. Run after the local exporter has
been invoked (automatically when the Four-Week app is opened).
"""
import hashlib
import json
import re
import unittest
from pathlib import Path

WORKSPACE = Path(__file__).resolve().parents[3]
SITE = WORKSPACE / 'algebra' / 'student_practice_builder'
LOCAL = WORKSPACE / 'Algebra1_FourWeek_Tool'

class PublicPracticeTests(unittest.TestCase):
    def test_exported_sources_match_canonical_banks(self):
        manifest = json.loads((SITE / 'practice_public_manifest.json').read_text())
        self.assertEqual(manifest['schema'], 'fourweek-practice-publication/1')
        for ch, name in {'3':'ALG1_CH03_FAMILY_SETS_V2.json',
                         '4a':'ALG1_CH4A_FAMILY_SETS_V1.json',
                         '5a':'ALG1_CH5A_FAMILY_SETS_V1.json'}.items():
            local_sha = hashlib.sha256((LOCAL / 'banks' / 'data' / name).read_bytes()).hexdigest()
            self.assertEqual(local_sha, manifest['chapters'][ch]['source_sha256'])

    def test_every_level_has_exact_mix_and_protected_reserves(self):
        for ch, expected_goals in {'3':3,'4a':3,'5a':2}.items():
            pool = json.loads((SITE / ('practice_pool_'+ch+'_1plus3.json')).read_text())
            self.assertEqual(pool['schema'],'algebra1-fourweek-independent-practice/1')
            self.assertEqual(len(pool['goals']),expected_goals)
            for goal in pool['goals']:
                self.assertEqual(set(goal['levels']), {'easy','medium','hard','extension'})
                for tier, pools in goal['levels'].items():
                    self.assertGreaterEqual(len(pools['practice']),1)
                    self.assertGreaterEqual(len(pools['assessment']),3)
                    all_families = pools['practice']+pools['assessment']
                    self.assertEqual(len({f['family_id'] for f in all_families}),len(all_families))
                    for f in all_families:
                        self.assertEqual(f['level'],tier)
                        variants=f['variants']
                        self.assertEqual(len(variants),20 if f['source']=='practice' else 12)
                        self.assertEqual(len({v['variant_id'] for v in variants}),len(variants))
                        if f['source']=='assessment':
                            for v in variants:
                                self.assertRegex(v['variant_id'],r'-V(?:1[3-9]|2[0-4])$')
                        for v in variants:
                            for attr in ('prompt','answer','solution'):
                                self.assertTrue(v[attr])
                            self.assertNotIn('/banks/assets/review_graphs/',v['prompt'])

    def test_every_public_graph_exists_and_is_exact_content_hash(self):
        manifest=json.loads((SITE / 'practice_public_manifest.json').read_text())
        files=manifest['graph_asset_files']
        self.assertEqual(len(files),manifest['total_public_graphs'])
        for file in files:
            self.assertRegex(file,r'^[0-9a-f]{32}\.svg$')
            raw=(SITE / 'graphs' / file).read_bytes()
            self.assertIn(b'<svg',raw[:4096]);self.assertIn(b'</svg>',raw[-1000:])
            self.assertEqual(hashlib.sha256(raw).hexdigest()[:32]+'.svg',file)

    def test_new_version_new_family_and_two_per_page_wiring(self):
        html=(SITE/'index.html').read_text()
        self.assertIn('data-version-for',html)
        self.assertIn('data-family-for',html)
        self.assertIn('data-answer-for',html)
        self.assertIn('page(0,1)+page(2,2)',html)
        self.assertIn('grid-template-rows:minmax(0,1fr) minmax(0,1fr)',html)
        self.assertNotIn('id="count"',html)
        self.assertNotIn('id="skills"',html)

if __name__ == '__main__':
    unittest.main()
