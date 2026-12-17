/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type HatId = 'client-work' | 'marketing' | 'admin-finance' | 'systems-growth' | 'rest';

export type SupportCardId = 'admin-assistant' | 'social-media-manager' | 'operations-specialist';

export type GamePhase =
  | 'ONBOARDING'
  | 'CURVEBALL'
  | 'ALLOCATION'
  | 'MONTH_SUMMARY'
  | 'VICTORY'
  | 'GAME_OVER';

export interface HatDefinition {
  id: HatId;
  name: string;
  tagline: string;
  description: string;
}

export interface SupportCardDefinition {
  id: SupportCardId;
  name: string;
  monthlyCost: number;
  summary: string;
  benefitDetail: string;
}

export interface CurveballOption {
  id: string;
  label: string;
  effectHint: string;
  cashDelta?: number;
  energyDelta?: number;
  momentumDelta?: number;
  overheadDelta?: number;
  delayedInvoicesDelta?: number;
  adminDebtDelta?: number;
  outcomeText: string;
}

export interface CurveballCard {
  id: string;
  title: string;
  category: string;
  description: string;
  founderNote: string;
  kind: 'immediate' | 'choice';
  immediateEffect?: {
    cashDelta?: number;
    cleanAdminCashDelta?: number;
    energyDelta?: number;
    supportedEnergyDelta?: number;
    momentumDelta?: number;
    delayedInvoicesDelta?: number;
    outcomeText: string;
    cleanAdminOutcomeText?: string;
    supportedOutcomeText?: string;
  };
  options?: readonly [CurveballOption, CurveballOption];
}

export type TokenAllocation = Record<HatId, number>;

export interface MonthDeltaSummary {
  month: number;
  burnedOutThisMonth: boolean;
  triggeredBurnoutNextMonth: boolean;
  overheadPaid: number;
  supportPaid: number;
  curveballTitle: string;
  curveballOutcome: string;
  cashDelta: number;
  energyDelta: number;
  momentumDelta: number;
  adminPenaltyPaid: number;
  delayedInvoicesCollected: number;
  passiveSystemsIncome: number;
  supportNotes: string[];
  adminWarning: string | null;
  allocations: TokenAllocation;
  endingCash: number;
  endingEnergy: number;
  endingMomentum: number;
}

export interface DrainBreakdown {
  overhead: number;
  support: number;
  curveballs: number;
  adminPenalties: number;
}

export interface GameStats {
  totalEarned: number;
  totalSpent: number;
  burnouts: number;
  peakCash: number;
  supportMonthsUsed: number;
  tokensByHat: Record<HatId, number>;
}

export interface TooManyHatsState {
  phase: GamePhase;
  month: number;
  maxMonths: number;
  cash: number;
  baseOverhead: number;
  energy: number;
  momentum: number;
  adminDebt: number;
  monthsWithoutAdmin: number;
  delayedInvoices: number;
  systemsLevel: number;
  activeSupportIds: SupportCardId[];
  burnedOutThisMonth: boolean;
  burnedOutNextMonth: boolean;
  deckQueue: string[];
  currentCurveball: CurveballCard | null;
  monthStartSnapshot: {
    cash: number;
    energy: number;
    momentum: number;
    overheadPaid: number;
    supportPaid: number;
    adminPenaltyPaid: number;
    supportNotes: string[];
    curveballOutcome: string;
  } | null;
  lastSummary: MonthDeltaSummary | null;
  history: MonthDeltaSummary[];
  drain: DrainBreakdown;
  stats: GameStats;
}

export const MAX_MONTHS = 12;
export const TOKENS_PER_MONTH = 3;
export const STARTING_CASH = 2500;
export const STARTING_OVERHEAD = 600;
export const STARTING_ENERGY = 80;
export const STARTING_MOMENTUM = 40;
export const DELEGATION_UNLOCK_MONTH = 4;

export const EMPTY_ALLOCATION: TokenAllocation = {
  'client-work': 0,
  marketing: 0,
  'admin-finance': 0,
  'systems-growth': 0,
  rest: 0,
};

export const HAT_DEFINITIONS: readonly HatDefinition[] = [
  {
    id: 'client-work',
    name: 'Client Work',
    tagline: 'Billable delivery',
    description: 'Generates Cash scaled by your Momentum, but drains Energy.',
  },
  {
    id: 'marketing',
    name: 'Marketing',
    tagline: 'Pipeline & visibility',
    description: 'Builds Momentum so future Client Work pays noticeably more.',
  },
  {
    id: 'admin-finance',
    name: 'Admin & Finance',
    tagline: 'Books, inbox & invoices',
    description: 'Clears Admin Debt, collects delayed invoices, and stops surprise fees.',
  },
  {
    id: 'systems-growth',
    name: 'Systems & Growth',
    tagline: 'Templates & workflows',
    description: 'Permanently boosts monthly efficiency and lowers Client Work drain.',
  },
  {
    id: 'rest',
    name: 'Rest',
    tagline: 'Recharge & reset',
    description: 'Restores +35 Energy so you avoid costly Burnout months. Earns $0.',
  },
];

export const SUPPORT_CARDS: readonly SupportCardDefinition[] = [
  {
    id: 'admin-assistant',
    name: 'Admin Assistant',
    monthlyCost: 300,
    summary: 'Auto-handles Admin & Finance every turn.',
    benefitDetail: 'Prevents Admin Debt and automatically collects delayed invoices each month.',
  },
  {
    id: 'social-media-manager',
    name: 'Social Media Manager',
    monthlyCost: 350,
    summary: 'Auto-adds +12 Momentum every turn.',
    benefitDetail: 'Keeps your pipeline warm without spending a Time Token on Marketing.',
  },
  {
    id: 'operations-specialist',
    name: 'Operations Specialist',
    monthlyCost: 400,
    summary: 'Boosts Client Work pay & cuts Energy drain.',
    benefitDetail: 'Adds +$110 per Client Work token and reduces its Energy cost by 6.',
  },
];

export const CURVEBALL_DECK: readonly CurveballCard[] = [
  {
    id: 'ghosted-invoice',
    title: 'The Ghosted Invoice',
    category: 'Cash Flow',
    description:
      'A completed $450 project is two weeks past due and your client has gone quiet on email.',
    founderNote: 'Friendly follow-ups beat awkward silence every single time.',
    kind: 'choice',
    options: [
      {
        id: 'chase-now',
        label: 'Follow up personally now',
        effectHint: '+$450 Cash, -14 Energy',
        cashDelta: 450,
        energyDelta: -14,
        outcomeText: 'Two polite calls later, the $450 payment landed in your account.',
      },
      {
        id: 'queue-admin',
        label: 'Log it for Admin & Finance',
        effectHint: '$450 moved to Delayed Invoices',
        delayedInvoicesDelta: 450,
        outcomeText: 'You flagged the $450 invoice to collect on your next Admin & Finance turn.',
      },
    ],
  },
  {
    id: 'algorithm-shift',
    title: 'Algorithm Shift',
    category: 'Marketing',
    description:
      'Social platforms quietly changed their feeds overnight, cutting organic reach in half.',
    founderNote: 'Never rent your whole audience from one platform.',
    kind: 'choice',
    options: [
      {
        id: 'boost-campaign',
        label: 'Run a targeted local boost',
        effectHint: '-$220 Cash, +4 Momentum',
        cashDelta: -220,
        momentumDelta: 4,
        outcomeText: 'A small paid push kept inquiries steady while everyone else stalled.',
      },
      {
        id: 'ride-it-out',
        label: 'Save cash and ride it out',
        effectHint: '-12 Momentum',
        momentumDelta: -12,
        outcomeText: 'You protected cash, though fewer new leads discovered your business this month.',
      },
    ],
  },
  {
    id: 'good-problem',
    title: 'Good Problem to Have',
    category: 'Opportunity',
    description:
      'A longtime contact wants an urgent rush project wrapped before Friday.',
    founderNote: 'Saying yes to everything is the fastest road to burnout.',
    kind: 'choice',
    options: [
      {
        id: 'take-rush',
        label: 'Work late and take the rush fee',
        effectHint: '+$620 Cash, -24 Energy',
        cashDelta: 620,
        energyDelta: -24,
        outcomeText: 'You delivered early and banked a hefty $620 rush fee—though your battery took a hit.',
      },
      {
        id: 'refer-gracefully',
        label: 'Refer to a trusted peer',
        effectHint: '+9 Momentum',
        momentumDelta: 9,
        outcomeText: 'They loved your honesty and sent two new referrals your way.',
      },
    ],
  },
  {
    id: 'tech-breakdown',
    title: 'Tech Breakdown',
    category: 'Operations',
    description:
      'Your primary laptop fan sounds like a small propeller plane right before a client deadline.',
    founderNote: 'Backups only feel boring until the screen goes black.',
    kind: 'choice',
    options: [
      {
        id: 'repair-now',
        label: 'Pay for same-day repair',
        effectHint: '-$320 Cash',
        cashDelta: -320,
        outcomeText: 'Ouch on the wallet, but you were back online by mid-afternoon.',
      },
      {
        id: 'workaround',
        label: 'Juggle a loaner & cloud backups',
        effectHint: '-16 Energy, -5 Momentum',
        energyDelta: -16,
        momentumDelta: -5,
        outcomeText: 'You saved $320, though clunky workarounds slowed down your week.',
      },
    ],
  },
  {
    id: 'surprise-tax-bill',
    title: 'Surprise Tax Bill',
    category: 'Finance',
    description:
      'Quarterly estimated taxes and local business fees came due sooner than expected.',
    founderNote: 'Clean books turn tax week from a crisis into a checkbox.',
    kind: 'immediate',
    immediateEffect: {
      cashDelta: -320,
      cleanAdminCashDelta: -140,
      outcomeText: 'Disorganized receipts cost extra prep fees (-$320 Cash).',
      cleanAdminOutcomeText:
        'Because your Admin & Finance books were tidy, deductions trimmed the bill to -$140.',
    },
  },
  {
    id: 'referral-surge',
    title: 'Referral Surge',
    category: 'Growth',
    description:
      'A thrilled client bragged about your work in a local business group!',
    founderNote: 'Consistent follow-through is still the best marketing channel.',
    kind: 'immediate',
    immediateEffect: {
      cashDelta: 260,
      momentumDelta: 14,
      outcomeText: 'Word-of-mouth brought a quick $260 retainer deposit and +14 Momentum.',
    },
  },
  {
    id: 'software-price-hike',
    title: 'Software Price Hike',
    category: 'Overhead',
    description:
      'Your core billing and scheduling suite just raised its subscription tier.',
    founderNote: 'Tiny subscriptions quietly add up when nobody audits them.',
    kind: 'choice',
    options: [
      {
        id: 'keep-suite',
        label: 'Keep current tools',
        effectHint: '+$60/mo Overhead',
        overheadDelta: 60,
        outcomeText: 'No disruption to your workflow, though monthly overhead rose by $60.',
      },
      {
        id: 'migrate-tools',
        label: 'Migrate to a leaner alternative',
        effectHint: '-15 Energy',
        energyDelta: -15,
        outcomeText: 'A long evening of setup kept your monthly overhead right where it belongs.',
      },
    ],
  },
  {
    id: 'sick-day',
    title: 'Unexpected Sick Day',
    category: 'Well-being',
    description:
      'A stubborn seasonal bug knocked you out for two full workdays right mid-month.',
    founderNote: 'Your business needs a healthy owner more than an extra late night.',
    kind: 'immediate',
    immediateEffect: {
      energyDelta: -20,
      supportedEnergyDelta: -8,
      outcomeText: 'Catching up solo after being sick drained -20 Energy.',
      supportedOutcomeText:
        'Your Support team kept clients updated while you rested—only -8 Energy lost.',
    },
  },
  {
    id: 'local-press-feature',
    title: 'Local Press Feature',
    category: 'Visibility',
    description:
      'A coastal community magazine wants to spotlight your small business in next month’s issue.',
    founderNote: 'Showing up consistently puts luck on your calendar.',
    kind: 'choice',
    options: [
      {
        id: 'full-feature',
        label: 'Prep photos & full Q&A',
        effectHint: '+18 Momentum, -14 Energy',
        momentumDelta: 18,
        energyDelta: -14,
        outcomeText: 'The feature looked sharp and sent inquiries jumping (+18 Momentum).',
      },
      {
        id: 'short-blurb',
        label: 'Send a quick bio blurb',
        effectHint: '+8 Momentum',
        momentumDelta: 8,
        outcomeText: 'You protected your schedule and still gained a steady +8 Momentum.',
      },
    ],
  },
  {
    id: 'scope-creep',
    title: 'Scope Creep Alert',
    category: 'Clients',
    description:
      'A client asks for "just one tiny extra revision" that will realistically take half a day.',
    founderNote: 'Clear boundaries protect both your profit and your client relationships.',
    kind: 'choice',
    options: [
      {
        id: 'send-change-order',
        label: 'Send a polite change order',
        effectHint: '+$280 Cash, -3 Momentum',
        cashDelta: 280,
        momentumDelta: -3,
        outcomeText: 'They respected your professionalism and approved the $280 add-on.',
      },
      {
        id: 'absorb-work',
        label: 'Comp it as a goodwill gesture',
        effectHint: '+7 Momentum, -16 Energy',
        momentumDelta: 7,
        energyDelta: -16,
        outcomeText: 'They were delighted (+7 Momentum), though the extra hours drained Energy.',
      },
    ],
  },
  {
    id: 'seasonal-slowdown',
    title: 'Seasonal Slowdown',
    category: 'Market',
    description:
      'Foot traffic and inbox inquiries dipped during a quiet stretch in the calendar.',
    founderNote: 'Quiet months are the best time to sharpen systems and plant seeds.',
    kind: 'immediate',
    immediateEffect: {
      momentumDelta: -9,
      outcomeText: 'A slower market cooled pipeline momentum by -9.',
    },
  },
  {
    id: 'client-renewal',
    title: 'Loyal Client Renewal',
    category: 'Retention',
    description:
      'One of your favorite clients just signed on for another quarter and prepaid early.',
    founderNote: 'Keeping a happy client beats chasing five cold leads.',
    kind: 'immediate',
    immediateEffect: {
      cashDelta: 420,
      momentumDelta: 6,
      outcomeText: 'Early renewal added +$420 Cash and +6 Momentum.',
    },
  },
  {
    id: 'vendor-overcharge',
    title: 'Vendor Billing Mix-Up',
    category: 'Finance',
    description:
      'You spotted a duplicate $240 charge buried in last month’s supplier statement.',
    founderNote: 'Five minutes checking statements can pay better than an hour of hustle.',
    kind: 'choice',
    options: [
      {
        id: 'dispute-charge',
        label: 'Audit receipts and dispute it',
        effectHint: '+$240 Cash, -10 Energy',
        cashDelta: 240,
        energyDelta: -10,
        outcomeText: 'Credit issued! You recovered $240 back into your operating account.',
      },
      {
        id: 'skip-dispute',
        label: 'Leave it and protect your focus',
        effectHint: '-$120 Cash',
        cashDelta: -120,
        outcomeText: 'You stayed on client deadlines, though the uncontested fee cost $120.',
      },
    ],
  },
  {
    id: 'chamber-coffee',
    title: 'Local Chamber Coffee',
    category: 'Community',
    description:
      'Local small business owners are hosting a morning roundtable right down the street.',
    founderNote: 'Small towns remember who shows up with genuine curiosity.',
    kind: 'choice',
    options: [
      {
        id: 'attend-coffee',
        label: 'Sponsor pastries & attend',
        effectHint: '-$65 Cash, -8 Energy, +13 Momentum',
        cashDelta: -65,
        energyDelta: -8,
        momentumDelta: 13,
        outcomeText: 'Great conversations sparked three warm intros (+13 Momentum).',
      },
      {
        id: 'quiet-morning',
        label: 'Take a quiet morning instead',
        effectHint: '+12 Energy',
        energyDelta: 12,
        outcomeText: 'A slow morning recharge gave you +12 Energy for the month ahead.',
      },
    ],
  },
];

export function clampMeter(value: number, min = 0, max = 100): number {
  return Math.max(min, Math.min(max, Math.round(value)));
}

export function getSupportMonthlyCost(activeSupportIds: readonly SupportCardId[]): number {
  return activeSupportIds.reduce((sum, id) => {
    const card = SUPPORT_CARDS.find((item) => item.id === id);
    return sum + (card ? card.monthlyCost : 0);
  }, 0);
}

export function getTotalMonthlyOverhead(state: Pick<TooManyHatsState, 'baseOverhead' | 'activeSupportIds'>): number {
  return state.baseOverhead + getSupportMonthlyCost(state.activeSupportIds);
}

export function getClientWorkPayout(
  momentum: number,
  systemsLevel: number,
  activeSupportIds: readonly SupportCardId[]
): number {
  const hasOps = activeSupportIds.includes('operations-specialist');
  return Math.round(320 + momentum * 4.5 + systemsLevel * 45 + (hasOps ? 110 : 0));
}

export function getClientWorkEnergyCost(
  systemsLevel: number,
  activeSupportIds: readonly SupportCardId[]
): number {
  const hasOps = activeSupportIds.includes('operations-specialist');
  return Math.max(10, 24 - Math.min(12, systemsLevel * 3) - (hasOps ? 6 : 0));
}

export function getHatPreview(
  hatId: HatId,
  state: Pick<TooManyHatsState, 'momentum' | 'systemsLevel' | 'activeSupportIds' | 'adminDebt' | 'delayedInvoices'>
): {
  cashDelta: number;
  energyDelta: number;
  momentumDelta: number;
  summaryLine: string;
} {
  switch (hatId) {
    case 'client-work': {
      const cash = getClientWorkPayout(state.momentum, state.systemsLevel, state.activeSupportIds);
      const energy = -getClientWorkEnergyCost(state.systemsLevel, state.activeSupportIds);
      return {
        cashDelta: cash,
        energyDelta: energy,
        momentumDelta: 0,
        summaryLine: `+$${cash} Cash · ${energy} Energy`,
      };
    }
    case 'marketing':
      return {
        cashDelta: 0,
        energyDelta: -16,
        momentumDelta: 14,
        summaryLine: '+14 Momentum · -16 Energy',
      };
    case 'admin-finance': {
      const bonus = state.delayedInvoices > 0 ? state.delayedInvoices : state.adminDebt === 0 ? 110 : 0;
      return {
        cashDelta: bonus,
        energyDelta: -10,
        momentumDelta: 0,
        summaryLine:
          state.delayedInvoices > 0
            ? `Clears Debt · Collects +$${state.delayedInvoices} · -10 Energy`
            : state.adminDebt > 0
              ? 'Clears Admin Debt · -10 Energy'
              : 'Prevents Debt · +$110 Savings · -10 Energy',
      };
    }
    case 'systems-growth':
      return {
        cashDelta: 0,
        energyDelta: -16,
        momentumDelta: 0,
        summaryLine: '+$75/mo Passive & -3 Client Drain · -16 Energy',
      };
    case 'rest':
      return {
        cashDelta: 0,
        energyDelta: 35,
        momentumDelta: 0,
        summaryLine: '+35 Energy · $0 Cash',
      };
  }
}

export function shuffleCardIds(rng: () => number = Math.random): string[] {
  const ids = CURVEBALL_DECK.map((c) => c.id);
  for (let i = ids.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = ids[i];
    ids[i] = ids[j];
    ids[j] = tmp;
  }
  return ids;
}

export function createInitialGameState(rng: () => number = Math.random): TooManyHatsState {
  return {
    phase: 'ONBOARDING',
    month: 1,
    maxMonths: MAX_MONTHS,
    cash: STARTING_CASH,
    baseOverhead: STARTING_OVERHEAD,
    energy: STARTING_ENERGY,
    momentum: STARTING_MOMENTUM,
    adminDebt: 0,
    monthsWithoutAdmin: 0,
    delayedInvoices: 0,
    systemsLevel: 0,
    activeSupportIds: [],
    burnedOutThisMonth: false,
    burnedOutNextMonth: false,
    deckQueue: shuffleCardIds(rng),
    currentCurveball: null,
    monthStartSnapshot: null,
    lastSummary: null,
    history: [],
    drain: {
      overhead: 0,
      support: 0,
      curveballs: 0,
      adminPenalties: 0,
    },
    stats: {
      totalEarned: 0,
      totalSpent: 0,
      burnouts: 0,
      peakCash: STARTING_CASH,
      supportMonthsUsed: 0,
      tokensByHat: { ...EMPTY_ALLOCATION },
    },
  };
}

function drawNextCurveball(
  deckQueue: readonly string[],
  rng: () => number
): { card: CurveballCard; nextQueue: string[] } {
  const queue = deckQueue.length > 0 ? [...deckQueue] : shuffleCardIds(rng);
  const nextId = queue.shift()!;
  const card = CURVEBALL_DECK.find((c) => c.id === nextId) ?? CURVEBALL_DECK[0];
  return { card, nextQueue: queue };
}

/**
 * Starts the active month: deducts fixed overhead + support retainers, applies recurring Support Card
 * passive perks, evaluates any pending Admin Debt penalty, and draws this month's Curveball Card.
 */
export function beginMonth(
  state: TooManyHatsState,
  rng: () => number = Math.random
): TooManyHatsState {
  const startCash = state.cash;
  const startEnergy = state.energy;
  const startMomentum = state.momentum;

  const overheadPaid = state.baseOverhead;
  const supportPaid = getSupportMonthlyCost(state.activeSupportIds);
  const supportNotes: string[] = [];

  let cash = state.cash - overheadPaid - supportPaid;
  let momentum = state.momentum;
  let adminDebt = state.adminDebt;
  let monthsWithoutAdmin = state.monthsWithoutAdmin;
  let delayedInvoices = state.delayedInvoices;
  let adminPenaltyPaid = 0;

  let totalEarned = state.stats.totalEarned;
  const totalSpent = state.stats.totalSpent + overheadPaid + supportPaid;

  // Apply recurring Support Card automation
  if (state.activeSupportIds.includes('admin-assistant')) {
    adminDebt = 0;
    monthsWithoutAdmin = 0;
    if (delayedInvoices > 0) {
      cash += delayedInvoices;
      totalEarned += delayedInvoices;
      supportNotes.push(`Admin Assistant collected $${delayedInvoices} in delayed invoices.`);
      delayedInvoices = 0;
    } else {
      supportNotes.push('Admin Assistant kept your books and inbox clear.');
    }
  }

  if (state.activeSupportIds.includes('social-media-manager')) {
    momentum = clampMeter(momentum + 12);
    supportNotes.push('Social Media Manager added +12 Momentum.');
  }

  if (state.activeSupportIds.includes('operations-specialist')) {
    supportNotes.push('Operations Specialist boosted Client Work efficiency.');
  }

  // Trigger surprise Admin Debt late fee if Admin Debt is already >= 2
  if (adminDebt >= 2) {
    adminPenaltyPaid = 150 + (adminDebt - 2) * 75;
    cash -= adminPenaltyPaid;
  }

  const nextDrain: DrainBreakdown = {
    ...state.drain,
    overhead: state.drain.overhead + overheadPaid,
    support: state.drain.support + supportPaid,
    adminPenalties: state.drain.adminPenalties + adminPenaltyPaid,
  };

  const supportMonthsUsed =
    state.stats.supportMonthsUsed + (state.activeSupportIds.length > 0 ? 1 : 0);

  if (cash <= 0) {
    return {
      ...state,
      phase: 'GAME_OVER',
      cash,
      momentum,
      adminDebt,
      monthsWithoutAdmin,
      delayedInvoices,
      drain: nextDrain,
      stats: {
        ...state.stats,
        totalEarned,
        totalSpent: totalSpent + adminPenaltyPaid,
        supportMonthsUsed,
      },
      currentCurveball: null,
    };
  }

  const { card, nextQueue } = drawNextCurveball(state.deckQueue, rng);

  return {
    ...state,
    phase: 'CURVEBALL',
    cash,
    momentum,
    adminDebt,
    monthsWithoutAdmin,
    delayedInvoices,
    burnedOutThisMonth: state.burnedOutNextMonth,
    burnedOutNextMonth: false,
    deckQueue: nextQueue,
    currentCurveball: card,
    monthStartSnapshot: {
      cash: startCash,
      energy: startEnergy,
      momentum: startMomentum,
      overheadPaid,
      supportPaid,
      adminPenaltyPaid,
      supportNotes,
      curveballOutcome: '',
    },
    drain: nextDrain,
    stats: {
      ...state.stats,
      totalEarned,
      totalSpent: totalSpent + adminPenaltyPaid,
      peakCash: Math.max(state.stats.peakCash, cash),
      supportMonthsUsed,
    },
  };
}

/**
 * Resolves the active Curveball Card (either immediate acknowledgement or a 2-option choice).
 * If the player suffered Burnout last month, automatically skips token allocation and moves to Month Summary.
 */
export function resolveCurveball(
  state: TooManyHatsState,
  optionId?: string
): TooManyHatsState {
  if (!state.currentCurveball || !state.monthStartSnapshot) return state;

  const card = state.currentCurveball;
  let cashDelta = 0;
  let energyDelta = 0;
  let momentumDelta = 0;
  let overheadDelta = 0;
  let delayedInvoicesDelta = 0;
  let outcomeText = '';

  if (card.kind === 'choice' && card.options) {
    const chosen = card.options.find((o) => o.id === optionId) ?? card.options[0];
    cashDelta = chosen.cashDelta ?? 0;
    energyDelta = chosen.energyDelta ?? 0;
    momentumDelta = chosen.momentumDelta ?? 0;
    overheadDelta = chosen.overheadDelta ?? 0;
    delayedInvoicesDelta = chosen.delayedInvoicesDelta ?? 0;
    outcomeText = chosen.outcomeText;
  } else if (card.immediateEffect) {
    const eff = card.immediateEffect;
    const hasCleanAdmin = state.adminDebt === 0;
    const hasSupport = state.activeSupportIds.length > 0;

    if (hasCleanAdmin && eff.cleanAdminCashDelta !== undefined) {
      cashDelta = eff.cleanAdminCashDelta;
      outcomeText = eff.cleanAdminOutcomeText ?? eff.outcomeText;
    } else if (hasSupport && eff.supportedEnergyDelta !== undefined) {
      energyDelta = eff.supportedEnergyDelta;
      outcomeText = eff.supportedOutcomeText ?? eff.outcomeText;
    } else {
      cashDelta = eff.cashDelta ?? 0;
      energyDelta = eff.energyDelta ?? 0;
      outcomeText = eff.outcomeText;
    }
    momentumDelta = eff.momentumDelta ?? 0;
    delayedInvoicesDelta = eff.delayedInvoicesDelta ?? 0;
  }

  const nextCash = state.cash + cashDelta;
  const nextEnergy = clampMeter(state.energy + energyDelta);
  const nextMomentum = clampMeter(state.momentum + momentumDelta);
  const nextOverhead = Math.max(300, state.baseOverhead + overheadDelta);
  const nextDelayedInvoices = Math.max(0, state.delayedInvoices + delayedInvoicesDelta);

  const nextDrain: DrainBreakdown = {
    ...state.drain,
    curveballs: state.drain.curveballs + (cashDelta < 0 ? Math.abs(cashDelta) : 0),
  };

  const nextStats: GameStats = {
    ...state.stats,
    totalEarned: state.stats.totalEarned + (cashDelta > 0 ? cashDelta : 0),
    totalSpent: state.stats.totalSpent + (cashDelta < 0 ? Math.abs(cashDelta) : 0),
    peakCash: Math.max(state.stats.peakCash, nextCash),
  };

  if (nextCash <= 0) {
    return {
      ...state,
      phase: 'GAME_OVER',
      cash: nextCash,
      energy: nextEnergy,
      momentum: nextMomentum,
      baseOverhead: nextOverhead,
      delayedInvoices: nextDelayedInvoices,
      drain: nextDrain,
      stats: nextStats,
    };
  }

  const updatedState: TooManyHatsState = {
    ...state,
    cash: nextCash,
    energy: nextEnergy,
    momentum: nextMomentum,
    baseOverhead: nextOverhead,
    delayedInvoices: nextDelayedInvoices,
    monthStartSnapshot: {
      ...state.monthStartSnapshot,
      curveballOutcome: outcomeText,
    },
    drain: nextDrain,
    stats: nextStats,
  };

  // Burnout Penalty: automatically skip token allocation this month while recovering partial Energy
  if (updatedState.burnedOutThisMonth) {
    return completeMonthAllocation(updatedState, EMPTY_ALLOCATION, true);
  }

  return {
    ...updatedState,
    phase: 'ALLOCATION',
  };
}

/**
 * Toggles a Support Card subscription (available Month 4+ during Allocation or before next month starts).
 */
export function toggleSupportCard(
  state: TooManyHatsState,
  cardId: SupportCardId
): TooManyHatsState {
  if (state.month < DELEGATION_UNLOCK_MONTH) return state;
  const exists = state.activeSupportIds.includes(cardId);
  const activeSupportIds = exists
    ? state.activeSupportIds.filter((id) => id !== cardId)
    : [...state.activeSupportIds, cardId];

  return {
    ...state,
    activeSupportIds,
  };
}

/**
 * Resolves the player's Time Token allocation (or Burnout recovery month), computes Month-End Summary,
 * updates Admin Debt and Burnout flags, and checks Bankruptcy.
 */
export function completeMonthAllocation(
  state: TooManyHatsState,
  allocation: TokenAllocation,
  isBurnoutSkip = false
): TooManyHatsState {
  const snapshot = state.monthStartSnapshot ?? {
    cash: state.cash,
    energy: state.energy,
    momentum: state.momentum,
    overheadPaid: 0,
    supportPaid: 0,
    adminPenaltyPaid: 0,
    supportNotes: [],
    curveballOutcome: '',
  };

  let cash = state.cash;
  let energy = state.energy;
  let momentum = state.momentum;
  let systemsLevel = state.systemsLevel;
  let adminDebt = state.adminDebt;
  let monthsWithoutAdmin = state.monthsWithoutAdmin;
  let delayedInvoices = state.delayedInvoices;
  let delayedInvoicesCollected = 0;

  let monthCashEarned = 0;

  // Passive income from permanent Systems & Growth upgrades
  const passiveSystemsIncome = systemsLevel * 75;
  if (passiveSystemsIncome > 0) {
    cash += passiveSystemsIncome;
    monthCashEarned += passiveSystemsIncome;
  }

  const effectiveAlloc: TokenAllocation = isBurnoutSkip
    ? { ...EMPTY_ALLOCATION }
    : { ...allocation };

  if (isBurnoutSkip) {
    // Burnout recovery month: no token allocation, recover partial Energy (+45)
    energy = clampMeter(energy + 45);
  } else {
    // 1. Apply Marketing first so same-month Client Work reflects momentum if desired?
    // Keep sequential predictable order matching card preview:
    // Systems & Growth
    const systemsTokens = effectiveAlloc['systems-growth'];
    if (systemsTokens > 0) {
      systemsLevel += systemsTokens;
      energy = clampMeter(energy - systemsTokens * 16);
    }

    // Marketing
    const marketingTokens = effectiveAlloc.marketing;
    if (marketingTokens > 0) {
      momentum = clampMeter(momentum + marketingTokens * 14);
      energy = clampMeter(energy - marketingTokens * 16);
    }

    // Client Work (scales with current Momentum, Systems, and Operations Specialist)
    const clientTokens = effectiveAlloc['client-work'];
    if (clientTokens > 0) {
      const payoutPerToken = getClientWorkPayout(
        state.momentum,
        state.systemsLevel,
        state.activeSupportIds
      );
      const drainPerToken = getClientWorkEnergyCost(state.systemsLevel, state.activeSupportIds);
      const earned = clientTokens * payoutPerToken;
      cash += earned;
      monthCashEarned += earned;
      energy = clampMeter(energy - clientTokens * drainPerToken);
    }

    // Admin & Finance
    const adminTokens = effectiveAlloc['admin-finance'];
    if (adminTokens > 0) {
      if (delayedInvoices > 0) {
        delayedInvoicesCollected = delayedInvoices;
        cash += delayedInvoices;
        monthCashEarned += delayedInvoices;
        delayedInvoices = 0;
      } else if (adminDebt === 0) {
        const savings = adminTokens * 110;
        cash += savings;
        monthCashEarned += savings;
      }
      adminDebt = 0;
      monthsWithoutAdmin = 0;
      energy = clampMeter(energy - adminTokens * 10);
    }

    // Rest
    const restTokens = effectiveAlloc.rest;
    if (restTokens > 0) {
      energy = clampMeter(energy + restTokens * 35);
    }
  }

  // Update Admin Debt if Admin & Finance was skipped and no Admin Assistant is active
  const hasAdminAssistant = state.activeSupportIds.includes('admin-assistant');
  let adminWarning: string | null = null;
  if (!hasAdminAssistant && effectiveAlloc['admin-finance'] === 0) {
    monthsWithoutAdmin += 1;
    if (monthsWithoutAdmin >= 2) {
      adminDebt += 1;
      adminWarning =
        adminDebt >= 2
          ? `Admin Debt is critical (${adminDebt}): expect late fees next month unless you spend a token on Admin & Finance.`
          : 'Admin & Finance has been skipped 2 months in a row—Admin Debt is building up.';
    }
  }

  // Gentle natural momentum decay if neither Marketing nor Social Media Manager ran this month
  if (
    !isBurnoutSkip &&
    effectiveAlloc.marketing === 0 &&
    !state.activeSupportIds.includes('social-media-manager')
  ) {
    momentum = clampMeter(momentum - 4);
  }

  // Check Burnout trigger: if Energy hit 0 this month
  const triggeredBurnoutNextMonth = !isBurnoutSkip && energy <= 0;
  const nextBurnouts = state.stats.burnouts + (triggeredBurnoutNextMonth ? 1 : 0);

  const nextTokensByHat: Record<HatId, number> = {
    'client-work': state.stats.tokensByHat['client-work'] + effectiveAlloc['client-work'],
    marketing: state.stats.tokensByHat.marketing + effectiveAlloc.marketing,
    'admin-finance': state.stats.tokensByHat['admin-finance'] + effectiveAlloc['admin-finance'],
    'systems-growth': state.stats.tokensByHat['systems-growth'] + effectiveAlloc['systems-growth'],
    rest: state.stats.tokensByHat.rest + effectiveAlloc.rest,
  };

  const summary: MonthDeltaSummary = {
    month: state.month,
    burnedOutThisMonth: isBurnoutSkip,
    triggeredBurnoutNextMonth,
    overheadPaid: snapshot.overheadPaid,
    supportPaid: snapshot.supportPaid,
    curveballTitle: state.currentCurveball?.title ?? 'Monthly Operations',
    curveballOutcome: snapshot.curveballOutcome,
    cashDelta: cash - snapshot.cash,
    energyDelta: energy - snapshot.energy,
    momentumDelta: momentum - snapshot.momentum,
    adminPenaltyPaid: snapshot.adminPenaltyPaid,
    delayedInvoicesCollected,
    passiveSystemsIncome,
    supportNotes: snapshot.supportNotes,
    adminWarning,
    allocations: effectiveAlloc,
    endingCash: cash,
    endingEnergy: energy,
    endingMomentum: momentum,
  };

  const nextStats: GameStats = {
    ...state.stats,
    totalEarned: state.stats.totalEarned + monthCashEarned,
    burnouts: nextBurnouts,
    peakCash: Math.max(state.stats.peakCash, cash),
    tokensByHat: nextTokensByHat,
  };

  if (cash <= 0) {
    return {
      ...state,
      phase: 'GAME_OVER',
      cash,
      energy,
      momentum,
      systemsLevel,
      adminDebt,
      monthsWithoutAdmin,
      delayedInvoices,
      burnedOutNextMonth: triggeredBurnoutNextMonth,
      lastSummary: summary,
      history: [summary, ...state.history],
      stats: nextStats,
    };
  }

  return {
    ...state,
    phase: 'MONTH_SUMMARY',
    cash,
    energy,
    momentum,
    systemsLevel,
    adminDebt,
    monthsWithoutAdmin,
    delayedInvoices,
    burnedOutNextMonth: triggeredBurnoutNextMonth,
    lastSummary: summary,
    history: [summary, ...state.history],
    stats: nextStats,
  };
}

/**
 * Advances from Month Summary to the next month (or to Victory Year 1 Report Card after Month 12).
 */
export function advanceFromSummary(
  state: TooManyHatsState,
  rng: () => number = Math.random
): TooManyHatsState {
  if (state.month >= state.maxMonths) {
    return {
      ...state,
      phase: 'VICTORY',
    };
  }

  return beginMonth(
    {
      ...state,
      month: state.month + 1,
      burnedOutThisMonth: false,
    },
    rng
  );
}

export interface OwnerArchetype {
  title: string;
  summary: string;
  founderNote: string;
}

export function getOwnerArchetype(state: TooManyHatsState): OwnerArchetype {
  if (state.stats.burnouts >= 2 || state.energy <= 20) {
    return {
      title: 'The Burned-Out Hustler',
      summary:
        'You muscled through Year 1 on grit alone, proving you can survive—but delegating earlier will save your energy in Year 2.',
      founderNote: 'You built something real. Now let someone share the load.',
    };
  }

  if (
    state.cash >= 5500 &&
    (state.activeSupportIds.length >= 2 || state.stats.supportMonthsUsed >= 5)
  ) {
    return {
      title: 'The Scaled CEO',
      summary:
        'You balanced cash flow, hired timely support, and built repeatable momentum—finishing Year 1 with healthy energy and strong reserves.',
      founderNote: 'Working ON the business instead of only IN it paid off.',
    };
  }

  if (state.systemsLevel >= 4) {
    return {
      title: 'The Systems Architect',
      summary:
        'You invested heavily in clean workflows and automation, turning everyday chaos into a lean, efficient operation.',
      founderNote: 'Good systems quietly buy back hours every single week.',
    };
  }

  if (state.cash >= 4000 && state.energy >= 55) {
    return {
      title: 'The Steady Captain',
      summary:
        'Calm under pressure, financially disciplined, and intentional with your pace—you steered smoothly through every curveball.',
      founderNote: 'Steady wins the long game.',
    };
  }

  return {
    title: 'The Scrappy Survivor',
    summary:
      'You wore every hat, adapted to surprises on the fly, and kept the lights on through all 12 months of Year 1.',
    founderNote: 'Year 1 is in the books—and Year 2 gets even smarter.',
  };
}

export function getBiggestCashDrain(drain: DrainBreakdown): {
  label: string;
  amount: number;
} {
  const entries = [
    { label: 'Monthly Fixed Overhead', amount: drain.overhead },
    { label: 'Support Card Retainers', amount: drain.support },
    { label: 'Curveball Emergencies', amount: drain.curveballs },
    { label: 'Admin Debt Late Fees', amount: drain.adminPenalties },
  ];
  entries.sort((a, b) => b.amount - a.amount);
  return entries[0];
}
