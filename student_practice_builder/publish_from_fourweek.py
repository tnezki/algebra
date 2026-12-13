#!/usr/bin/env python3
"""Publish approved, practice-only Four-Week question data into GitHub Pages worktree.

Local-only: reads Algebra1_FourWeek_Tool, writes derived assets under
algebra/student_practice_builder, never executes Git or uses the network.
Runs when the teacher updates a bank; teacher alone commits/pushes using Desktop.
"""
from __future__ import annotations

import argparse
import collections
import hashlib
import html
import json
import os
import re
import shutil
import sys
import tempfile
from pathlib import Path

BANKS = {
    '3': 'ALG1_CH03_FAMILY_SETS_V2.json',
    '4a': 'ALG1_CH4A_FAMILY_SETS_V1.json',
    '5a': 'ALG1_CH5A_FAMILY_SETS_V1.json',
}
LEVELS = ('easy', 'medium', 'hard', 'extension')
IMAGE_PATTERN = re.compile(r'(?P<prefix>\bsrc\s*=\s*["\'])(?P<url>[^"\']+)(?P<suffix>["\'])', re.IGNORECASE)
ASSET_PATH = re.compile(r'^/banks/assets/review_graphs/([a-zA-Z0-9][a-zA-Z0-9_.-]*\.svg)$')
NO_SRC = re.compile(r'<img\b[^>]*\bsrc\s*=', re.IGNORECASE)
RESERVE_ID = re.compile(r'-V(?:1[3-9]|2[0-4])$')


def digest(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def write_atomically(path: Path, data: bytes) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    fd, name = tempfile.mkstemp(prefix='.fourweek-publish-', dir=path.parent)
    try:
        with os.fdopen(fd, 'wb') as stream:
            stream.write(data)
            stream.flush()
            os.fsync(stream.fileno())
        os.replace(name, path)
    finally:
        if os.path.exists(name):
            os.unlink(name)


def is_approved_practice(f: dict, goal: str, level: str) -> bool:
    actual_goal = f.get('practice_lg_id') or (f.get('practice_curation') or {}).get('learning_goal_id') or f.get('adaptive_goal_id') or f.get('goal_id')
    return (f.get('bank') == 'practice' and actual_goal == goal and
            f.get('practice_category') == level and f.get('status') == 'TEACHER_APPROVED' and
            f.get('practice_visibility') == 'teacher_approved_active' and
            f.get('practice_eligible') is not False and
            f.get('category') in ('direct', 'extension') and
            not str(f.get('future_selection', '')).startswith('retired'))


def is_approved_assessment(f: dict, goal: str, level: str) -> bool:
    actual_goal = f.get('assessment_learning_goal_id') or f.get('adaptive_goal_id') or f.get('goal_id')
    return (f.get('bank') == 'assessment' and actual_goal == goal and
            f.get('difficulty') == level and f.get('status') == 'TEACHER_APPROVED' and
            f.get('assessment_eligible') is True and f.get('category') in ('core', 'extension'))


def build(workspace: Path, *, check_only: bool = False) -> dict:
    workspace = workspace.expanduser().resolve()
    local_root = (workspace / 'Algebra1_FourWeek_Tool').resolve()
    public = (workspace / 'algebra' / 'student_practice_builder').resolve()
    # Never resolve output from a bank record; all paths are fixed local siblings.
    if local_root.parent != workspace or public.parent.parent != workspace:
        raise ValueError('Unexpected local Four-Week/public repository layout')
    bank_data = local_root / 'banks' / 'data'
    graph_root = local_root / 'banks' / 'assets' / 'review_graphs'
    if not public.is_dir() or not bank_data.is_dir() or not graph_root.is_dir():
        raise FileNotFoundError('The canonical Four-Week banks, local graphs, or public algebra worktree are missing')

    plan_file = local_root / 'data' / 'fourweek_assessment_plans.json'
    plan = json.loads(plan_file.read_text(encoding='utf-8'))
    goal_texts = {g['id']: g['text'] for g in plan['learning_goals'] if isinstance(g, dict) and isinstance(g.get('id'), str)}
    outputs: dict[str, bytes] = {}
    images: dict[str, bytes] = {}
    stats = {'schema': 'fourweek-practice-publication/1', 'chapters': {}, 'total_public_graphs': 0}
    source_hashes = {}
    # Fast no-op when the canonical bank SHA values, exporter version, all
    # generated pools, and every previously published graph still match.
    if not check_only:
        marker = public / 'practice_public_manifest.json'
        try:
            prev = json.loads(marker.read_text(encoding='utf-8'))
            if (prev.get('exporter_sha256') == digest(Path(__file__).read_bytes())
                and all(prev['chapters'][ch]['source_sha256'] == digest((bank_data / file).read_bytes())
                        for ch, file in BANKS.items())
                and all((public / f'practice_pool_{ch}_1plus3.json').is_file() for ch in BANKS)
                and all((public / 'graphs' / file).is_file() for file in prev['graph_asset_files'])):
                return prev
        except (OSError, KeyError, ValueError, TypeError):
            pass

    def fix_images(prompt: str) -> str:
        # Preserve the exact approved SVG bytes; deduplicate only when bytes match.
        def swap(match: re.Match) -> str:
            url = html.unescape(match.group('url'))
            m = ASSET_PATH.fullmatch(url)
            if m is None:
                raise ValueError('Unpublishable or external instructional graphic: ' + url)
            src = graph_root / m.group(1)
            if not src.is_file():
                raise FileNotFoundError('Required approved graph is missing: ' + str(src))
            raw = src.read_bytes()
            if b'<svg' not in raw[:4096] or b'</svg>' not in raw[-1000:]:
                raise ValueError('Required graph is not a valid standalone SVG: ' + str(src))
            name = digest(raw)[:32] + '.svg'
            images[name] = raw
            return match.group('prefix') + 'graphs/' + name + match.group('suffix')
        # Only process actual <img> src values, never arbitrary page prose.
        def tag_swap(match: re.Match) -> str:
            return IMAGE_PATTERN.sub(swap, match.group(0))
        prompt = re.sub(r'<img\b[^>]*>', tag_swap, prompt, flags=re.I)
        if re.search(r'<img\b[^>]*\bsrc\s*=["\']/(?:banks|app)/', prompt, re.I):
            raise ValueError('Unpublished local image path still present')
        return prompt

    all_variant_ids = set()
    for chapter, file in BANKS.items():
        source = bank_data / file
        raw = source.read_bytes()
        source_hashes[chapter] = digest(raw)
        bank = json.loads(raw)
        goals = [id for id in goal_texts if id.startswith('ALG1-S'+chapter+'.')]
        if not goals:
            raise ValueError('Missing approved Learning Goals in canonical plan for ' + chapter)
        pool = {
            'schema': 'algebra1-fourweek-independent-practice/1', 'chapter': chapter,
            'source_bank_file': file, 'source_sha256': source_hashes[chapter],
            'policy': 'Q1 approved Practice; Q2-Q4 three distinct Assessment-family V13-V24 Practice-only reserves',
            'goals': [],
        }
        chapter_counts = collections.Counter()
        for goal in goals:
            row = {'id': goal, 'text': goal_texts[goal], 'levels': {}}
            for level in LEVELS:
                candidates = {'practice': [], 'assessment': []}
                for f in bank['families']:
                    if is_approved_practice(f, goal, level):
                        source_type = 'practice'
                        versions = f.get('variants') or []
                        if len(versions) != 20:
                            raise ValueError('Active Practice family needs 20 variants: ' + f['family_id'])
                    elif is_approved_assessment(f, goal, level):
                        source_type = 'assessment'
                        versions = f.get('practice_variants') or []
                        # Some approved families predate reserve expansion: do not
                        # use their original V01-V12 as a student fallback.
                        if len(versions) != 12:
                            continue
                        if any(not RESERVE_ID.search(str(v.get('variant_id', ''))) or
                               v.get('assessment_eligible') is not False for v in versions):
                            raise ValueError('Assessment reserve lacks Practice-only eligibility: ' + f['family_id'])
                    else:
                        continue
                    result_variants = []
                    for v in versions:
                        if not all(isinstance(v.get(k), str) and v[k].strip()
                                   for k in ('variant_id', 'student_html', 'answer', 'solution')):
                            raise ValueError('Incomplete approved variant: ' + f['family_id'])
                        if v['variant_id'] in all_variant_ids:
                            raise ValueError('Duplicate published variant ID: ' + v['variant_id'])
                        all_variant_ids.add(v['variant_id'])
                        prompt = fix_images(v['student_html'])
                        result_variants.append({'variant_id': v['variant_id'],
                                                'prompt': prompt, 'answer': v['answer'], 'solution': v['solution']})
                    candidates[source_type].append({'family_id': f['family_id'], 'title': f.get('title') or f['family_id'],
                                                    'source': source_type, 'level': level, 'variants': result_variants})
                    chapter_counts[source_type + '_families'] += 1
                    chapter_counts[source_type + '_versions'] += len(result_variants)
                for name in candidates:
                    candidates[name].sort(key=lambda x: x['family_id'])
                if len(candidates['practice']) < 1 or len(candidates['assessment']) < 3:
                    raise ValueError(f'Approved family shortfall at {goal}/{level}: {len(candidates["practice"])} Practice and {len(candidates["assessment"])} Assessment')
                row['levels'][level] = candidates
            pool['goals'].append(row)
        outputs[f'practice_pool_{chapter}_1plus3.json'] = (json.dumps(pool, ensure_ascii=False, separators=(',', ':')) + '\n').encode('utf-8')
        stats['chapters'][chapter] = dict(chapter_counts)
        stats['chapters'][chapter]['source_sha256'] = source_hashes[chapter]
    stats['total_public_graphs'] = len(images)
    stats['graph_asset_files'] = sorted(images)
    stats['exporter_sha256'] = digest(Path(__file__).read_bytes())
    stats['published_graph_bytes'] = sum(len(v) for v in images.values())
    stats['graph_deduplication'] = 'exact-SHA256-identical only; no redrawing or substitutions'
    manifest = (json.dumps(stats, sort_keys=True, indent=2) + '\n').encode('utf-8')
    outputs['practice_public_manifest.json'] = manifest
    if not check_only:
        # Never stamp a mixed snapshot if teacher approvals updated a bank
        # while the export was being prepared.
        for chapter, file in BANKS.items():
            if digest((bank_data / file).read_bytes()) != source_hashes[chapter]:
                raise ValueError('Canonical bank changed during publication; retry after the save completes')
        image_dir = public / 'graphs'
        image_dir.mkdir(exist_ok=True)
        # Install each immutable content-addressed SVG before updating question
        # pools. Never delete a graph that a prior public pool might reference.
        for name, data in images.items():
            destination = image_dir / name
            if destination.exists():
                if digest(destination.read_bytes()) != digest(data):
                    raise ValueError('Published SVG filename collision: ' + name)
            else:
                write_atomically(destination, data)
        for name, data in outputs.items():
            destination = public / name
            if not destination.exists() or destination.read_bytes() != data:
                write_atomically(destination, data)
    return stats


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--workspace', type=Path, default=Path(__file__).resolve().parents[2])
    parser.add_argument('--check-only', action='store_true')
    args = parser.parse_args()
    try:
        stats = build(args.workspace, check_only=args.check_only)
        print('Four-Week Practice publish ' + ('QA OK' if args.check_only else 'READY IN LOCAL ALGEBRA REPOSITORY'))
        for chapter, row in stats['chapters'].items():
            print(f'  Chapter {chapter}: {row["practice_families"]} Practice families, {row["assessment_families"]} Assessment reserve families; canonical SHA {row["source_sha256"][:12]}')
        print('  Verified published graph SVGs:', stats['total_public_graphs'])
        print('  GitHub remains unchanged until the teacher commits/pushes algebra via GitHub Desktop.')
        return 0
    except Exception as exc:
        print('Four-Week Practice publication FAILED CLOSED: ' + str(exc), file=sys.stderr)
        return 1


if __name__ == '__main__':
    sys.exit(main())
