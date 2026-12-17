/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import {
  advanceFromSummary,
  beginMonth,
  completeMonthAllocation,
  createInitialGameState,
  CURVEBALL_DECK,
  EMPTY_ALLOCATION,
  getBiggestCashDrain,
  getClientWorkPayout,
  getOwnerArchetype,
  HAT_DEFINITIONS,
  resolveCurveball,
  STARTING_CASH,
  STARTING_ENERGY,
  STARTING_MOMENTUM,
  STARTING_OVERHEAD,
  SUPPORT_CARDS,
  toggleSupportCard,
} from './tooManyHats';

const deterministicRng = () => 0.42;

test('Too Many Hats initializes with exact starting vital meters, 5 Hats, 3 Support Cards, and 12+ Curveballs', () => {
  const state = createInitialGameState(deterministicRng);
  assert.equal(state.phase, 'ONBOARDING');
  assert.equal(state.month, 1);
  assert.equal(state.cash, STARTING_CASH);
  assert.equal(state.baseOverhead, STARTING_OVERHEAD);
  assert.equal(state.energy, STARTING_ENERGY);
  assert.equal(state.momentum, STARTING_MOMENTUM);
  assert.equal(HAT_DEFINITIONS.length, 5);
  assert.equal(SUPPORT_CARDS.length, 3);
  assert.ok(CURVEBALL_DECK.length >= 12);
});

test('Burnout at 0 Energy automatically skips next month token allocation while deducting overhead and recovering Energy', () => {
  let state = createInitialGameState(deterministicRng);
  state = { ...state, energy: 20, cash: 3000 };
  state = beginMonth(state, deterministicRng);
  state = resolveCurveball(state, state.currentCurveball?.options?.[1]?.id);

  // Spend 3 tokens on Client Work to push Energy to 0
  state = completeMonthAllocation(state, {
    ...EMPTY_ALLOCATION,
    'client-work': 3,
  });

  assert.equal(state.energy, 0);
  assert.equal(state.burnedOutNextMonth, true);
  assert.equal(state.stats.burnouts, 1);

  // Advance to Month 2: after resolving Curveball, Burnout skips allocation directly to MONTH_SUMMARY
  const cashBeforeM2 = state.cash;
  state = advanceFromSummary(state, deterministicRng);
  assert.equal(state.month, 2);
  assert.equal(state.burnedOutThisMonth, true);
  assert.equal(state.phase, 'CURVEBALL');

  state = resolveCurveball(state, state.currentCurveball?.options?.[1]?.id);
  assert.equal(state.phase, 'MONTH_SUMMARY');
  assert.equal(state.lastSummary?.burnedOutThisMonth, true);
  assert.equal(state.lastSummary?.overheadPaid, STARTING_OVERHEAD);
  assert.ok(state.energy > 0, 'Burnout month should recover partial energy');
  assert.ok(state.cash < cashBeforeM2, 'Fixed overhead is still deducted during burnout');
});

test('Admin Debt rises after ignoring Admin & Finance for 2+ months and Admin Assistant prevents it from Month 4+', () => {
  let state = createInitialGameState(deterministicRng);

  // Cannot hire support cards before Month 4
  state = toggleSupportCard(state, 'admin-assistant');
  assert.deepEqual(state.activeSupportIds, []);

  // Month 1 & Month 2 without Admin & Finance -> Admin Debt increments
  for (let m = 1; m <= 2; m++) {
    state = m === 1 ? beginMonth(state, deterministicRng) : advanceFromSummary(state, deterministicRng);
    state = resolveCurveball(state, state.currentCurveball?.options?.[1]?.id);
    if (state.phase === 'ALLOCATION') {
      state = completeMonthAllocation(state, {
        ...EMPTY_ALLOCATION,
        'client-work': 2,
        rest: 1,
      });
    }
  }

  assert.equal(state.monthsWithoutAdmin, 2);
  assert.equal(state.adminDebt, 1);

  // Month 3: spend 1 token on Admin & Finance -> clears debt
  state = advanceFromSummary(state, deterministicRng);
  state = resolveCurveball(state, state.currentCurveball?.options?.[1]?.id);
  state = completeMonthAllocation(state, {
    ...EMPTY_ALLOCATION,
    'client-work': 1,
    'admin-finance': 1,
    rest: 1,
  });
  assert.equal(state.adminDebt, 0);
  assert.equal(state.monthsWithoutAdmin, 0);

  // Month 4: Delegation unlocks! Hire Admin Assistant + Social Media Manager + Ops Specialist
  state = advanceFromSummary(state, deterministicRng);
  assert.equal(state.month, 4);
  const payoutBeforeOps = getClientWorkPayout(state.momentum, state.systemsLevel, state.activeSupportIds);
  state = toggleSupportCard(state, 'admin-assistant');
  state = toggleSupportCard(state, 'social-media-manager');
  state = toggleSupportCard(state, 'operations-specialist');
  assert.equal(state.activeSupportIds.length, 3);
  const payoutWithOps = getClientWorkPayout(state.momentum, state.systemsLevel, state.activeSupportIds);
  assert.equal(payoutWithOps, payoutBeforeOps + 110);
});

test('Bankruptcy triggers GAME_OVER with accurate biggest cash drain when Cash drops to $0 or below', () => {
  let state = createInitialGameState(deterministicRng);
  state = { ...state, cash: 500 }; // Less than $600 overhead
  state = beginMonth(state, deterministicRng);

  assert.equal(state.phase, 'GAME_OVER');
  assert.ok(state.cash <= 0);
  const drain = getBiggestCashDrain(state.drain);
  assert.equal(drain.label, 'Monthly Fixed Overhead');
  assert.equal(drain.amount, 600);
});

test('Surviving all 12 months transitions to VICTORY with a Year 1 Report Card archetype', () => {
  let state = createInitialGameState(deterministicRng);
  state = beginMonth(state, deterministicRng);

  for (let m = 1; m <= 12; m++) {
    if (state.phase === 'CURVEBALL') {
      state = resolveCurveball(state, state.currentCurveball?.options?.[0]?.id);
    }
    if (state.phase === 'ALLOCATION') {
      // Balanced strategy: Client Work + Rest + rotating Admin/Marketing/Systems
      const thirdHat = m % 3 === 0 ? 'admin-finance' : m % 3 === 1 ? 'marketing' : 'systems-growth';
      state = completeMonthAllocation(state, {
        ...EMPTY_ALLOCATION,
        'client-work': 1,
        rest: 1,
        [thirdHat]: 1,
      });
    }
    assert.equal(state.phase, 'MONTH_SUMMARY', `Expected MONTH_SUMMARY at month ${m}`);
    state = advanceFromSummary(state, deterministicRng);
  }

  assert.equal(state.phase, 'VICTORY');
  assert.equal(state.month, 12);
  assert.ok(state.cash > 0);
  const archetype = getOwnerArchetype(state);
  assert.ok(archetype.title.length > 0);
  assert.ok(archetype.summary.length > 0);
});
