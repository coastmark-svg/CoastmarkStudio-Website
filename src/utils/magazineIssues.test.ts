/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  getCurrentMagazineIssue,
  getPastMagazineIssues,
  MAGAZINE_ISSUES,
  type MagazineIssue,
} from './magazineIssues';

test('MAGAZINE_ISSUES includes January 2027 PDF edition with valid public assets', () => {
  assert.ok(MAGAZINE_ISSUES.length >= 1);
  const current = getCurrentMagazineIssue();
  assert.ok(current);
  assert.equal(current.monthLabel, 'January 2027');
  assert.equal(current.issueLabel, 'Monthly Edition');
  assert.equal(current.pageCount, 16);
  assert.ok(current.thumbnailSrc.startsWith('/assets/aistudio/'));
  assert.ok(current.pdfSrc.startsWith('/assets/aistudio/'));
  assert.ok(current.pdfSrc.endsWith('.pdf'));

  const thumbPath = path.resolve(process.cwd(), 'public', current.thumbnailSrc.replace(/^\//, ''));
  const pdfPath = path.resolve(process.cwd(), 'public', current.pdfSrc.replace(/^\//, ''));
  assert.ok(fs.existsSync(thumbPath), `Missing thumbnail at ${thumbPath}`);
  assert.ok(fs.existsSync(pdfPath), `Missing PDF at ${pdfPath}`);
});

test('getCurrentMagazineIssue and getPastMagazineIssues split current from archive cleanly', () => {
  const sample: MagazineIssue[] = [
    { ...MAGAZINE_ISSUES[0], id: 'feb-2027', monthLabel: 'February 2027' },
    { ...MAGAZINE_ISSUES[0], id: 'jan-2027', monthLabel: 'January 2027' },
    { ...MAGAZINE_ISSUES[0], id: 'dec-2026', monthLabel: 'December 2026' },
  ];
  assert.equal(getCurrentMagazineIssue(sample)?.id, 'feb-2027');
  assert.deepEqual(
    getPastMagazineIssues(sample).map((i) => i.id),
    ['jan-2027', 'dec-2026']
  );
  assert.equal(getCurrentMagazineIssue([]), null);
  assert.deepEqual(getPastMagazineIssues([]), []);
});
