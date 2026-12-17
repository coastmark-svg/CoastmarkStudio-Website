/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Award,
  Battery,
  BatteryLow,
  Briefcase,
  Calendar,
  ChevronDown,
  ChevronUp,
  Coffee,
  Coins,
  FileSpreadsheet,
  HelpCircle,
  Megaphone,
  Minus,
  Plus,
  RotateCcw,
  Settings2,
  TrendingUp,
  Users,
  X,
} from 'lucide-react';
import {
  advanceFromSummary,
  beginMonth,
  clampMeter,
  completeMonthAllocation,
  createInitialGameState,
  DELEGATION_UNLOCK_MONTH,
  EMPTY_ALLOCATION,
  getBiggestCashDrain,
  getClientWorkEnergyCost,
  getClientWorkPayout,
  getHatPreview,
  getOwnerArchetype,
  getSupportMonthlyCost,
  getTotalMonthlyOverhead,
  HAT_DEFINITIONS,
  resolveCurveball,
  SUPPORT_CARDS,
  toggleSupportCard,
  TOKENS_PER_MONTH,
  type HatId,
  type SupportCardId,
  type TokenAllocation,
  type TooManyHatsState,
} from '../utils/tooManyHats';
import { HatWatermark } from './HatWatermark';

interface TooManyHatsModalProps {
  onClose: () => void;
}

const COASTMARK_LOCKUP_LOGO = './assets/aistudio/Coastmark-logo_horizontal_transparent_25460f42.png';

function HatIcon({ id, className = 'w-5 h-5' }: { id: HatId; className?: string }) {
  switch (id) {
    case 'client-work':
      return <Briefcase className={className} aria-hidden="true" />;
    case 'marketing':
      return <Megaphone className={className} aria-hidden="true" />;
    case 'admin-finance':
      return <FileSpreadsheet className={className} aria-hidden="true" />;
    case 'systems-growth':
      return <Settings2 className={className} aria-hidden="true" />;
    case 'rest':
      return <Coffee className={className} aria-hidden="true" />;
  }
}

function formatSignedCurrency(amount: number): string {
  if (amount === 0) return '$0';
  return amount > 0 ? `+$${amount.toLocaleString()}` : `-$${Math.abs(amount).toLocaleString()}`;
}

function formatSignedNumber(value: number): string {
  if (value === 0) return '0';
  return value > 0 ? `+${value}` : `${value}`;
}

export function TooManyHatsModal({ onClose }: TooManyHatsModalProps) {
  const [game, setGame] = useState<TooManyHatsState>(() => createInitialGameState());
  const [allocation, setAllocation] = useState<TokenAllocation>({ ...EMPTY_ALLOCATION });
  const [showHowToPlay, setShowHowToPlay] = useState(false);
  const [showSupportPanel, setShowSupportPanel] = useState(false);
  const [showActivityLog, setShowActivityLog] = useState(false);
  const [hoveredHat, setHoveredHat] = useState<HatId | null>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (showHowToPlay) {
        setShowHowToPlay(false);
      } else if (showSupportPanel) {
        setShowSupportPanel(false);
      } else {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, showHowToPlay, showSupportPanel]);

  const tokensUsed = useMemo(
    () =>
      allocation['client-work'] +
      allocation.marketing +
      allocation['admin-finance'] +
      allocation['systems-growth'] +
      allocation.rest,
    [allocation]
  );

  const tokensRemaining = TOKENS_PER_MONTH - tokensUsed;
  const delegationUnlocked = game.month >= DELEGATION_UNLOCK_MONTH;
  const totalOverhead = getTotalMonthlyOverhead(game);
  const supportCost = getSupportMonthlyCost(game.activeSupportIds);

  // Live projection of token allocation before committing "End Month"
  const projectedImpact = useMemo(() => {
    let cashDelta = game.systemsLevel * 75;
    let energyDelta = 0;
    let momentumDelta = 0;

    if (allocation['client-work'] > 0) {
      cashDelta +=
        allocation['client-work'] *
        getClientWorkPayout(game.momentum, game.systemsLevel, game.activeSupportIds);
      energyDelta -=
        allocation['client-work'] *
        getClientWorkEnergyCost(game.systemsLevel, game.activeSupportIds);
    }
    if (allocation.marketing > 0) {
      momentumDelta += allocation.marketing * 14;
      energyDelta -= allocation.marketing * 16;
    }
    if (allocation['admin-finance'] > 0) {
      if (game.delayedInvoices > 0) {
        cashDelta += game.delayedInvoices;
      } else if (game.adminDebt === 0) {
        cashDelta += allocation['admin-finance'] * 110;
      }
      energyDelta -= allocation['admin-finance'] * 10;
    }
    if (allocation['systems-growth'] > 0) {
      energyDelta -= allocation['systems-growth'] * 16;
    }
    if (allocation.rest > 0) {
      energyDelta += allocation.rest * 35;
    }

    if (
      allocation.marketing === 0 &&
      !game.activeSupportIds.includes('social-media-manager')
    ) {
      momentumDelta -= 4;
    }

    const projectedEnergy = clampMeter(game.energy + energyDelta);
    const projectedCash = game.cash + cashDelta;
    const projectedMomentum = clampMeter(game.momentum + momentumDelta);
    const burnoutRisk = projectedEnergy <= 0;
    const adminRisk =
      !game.activeSupportIds.includes('admin-assistant') &&
      allocation['admin-finance'] === 0 &&
      game.monthsWithoutAdmin + 1 >= 2;

    return {
      cashDelta,
      energyDelta: projectedEnergy - game.energy,
      momentumDelta: projectedMomentum - game.momentum,
      projectedCash,
      projectedEnergy,
      projectedMomentum,
      burnoutRisk,
      adminRisk,
    };
  }, [allocation, game]);

  const handleStartYear = () => {
    setAllocation({ ...EMPTY_ALLOCATION });
    setGame((prev) => beginMonth(prev));
  };

  const handlePlayAgain = () => {
    setAllocation({ ...EMPTY_ALLOCATION });
    setShowSupportPanel(false);
    setShowActivityLog(false);
    const fresh = createInitialGameState();
    setGame(beginMonth(fresh));
  };

  const handleResolveCurveball = (optionId?: string) => {
    setAllocation({ ...EMPTY_ALLOCATION });
    setGame((prev) => resolveCurveball(prev, optionId));
  };

  const handleAdjustToken = (hatId: HatId, delta: 1 | -1) => {
    setAllocation((prev) => {
      if (delta === 1 && tokensRemaining <= 0) return prev;
      if (delta === -1 && prev[hatId] <= 0) return prev;
      return {
        ...prev,
        [hatId]: prev[hatId] + delta,
      };
    });
  };

  const handleEndMonth = () => {
    setShowSupportPanel(false);
    setGame((prev) => completeMonthAllocation(prev, allocation, false));
    setAllocation({ ...EMPTY_ALLOCATION });
  };

  const handleAdvanceMonth = () => {
    setAllocation({ ...EMPTY_ALLOCATION });
    setGame((prev) => advanceFromSummary(prev));
  };

  const handleToggleSupport = (cardId: SupportCardId) => {
    setGame((prev) => toggleSupportCard(prev, cardId));
  };

  // Status severity helpers (color ALWAYS paired with explicit text labels)
  const cashCritical = game.cash <= 350;
  const cashLow = !cashCritical && game.cash <= 800;
  const energyCritical = game.energy <= 15;
  const energyLow = !energyCritical && game.energy <= 35;

  const archetype = useMemo(() => getOwnerArchetype(game), [game]);
  const biggestDrain = useMemo(() => getBiggestCashDrain(game.drain), [game.drain]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="too-many-hats-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-[#032D51]/82"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[1120px] max-h-[94vh] rounded-2xl bg-[#FFFFFF] border border-[#032D51]/20 shadow-2xl overflow-hidden flex flex-col text-[#032D51]"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Clean White Top Header Bar with Primary Brand Logo Lockup (Top-Left) */}
        <header className="bg-[#FFFFFF] border-b border-[#DCE5EE] px-4 sm:px-6 py-3 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            <img
              src={COASTMARK_LOCKUP_LOGO}
              alt="Coastmark Business Studio"
              referrerPolicy="no-referrer"
              className="h-8 sm:h-9 w-auto object-contain shrink-0"
            />
            <div className="hidden sm:block h-6 w-px bg-[#DCE5EE] shrink-0" aria-hidden="true" />
            <div className="min-w-0">
              <p className="font-handwritten text-xs text-[#048B9B] leading-none">
                Want to play a game?
              </p>
              <h2
                id="too-many-hats-modal-title"
                className="font-display text-base sm:text-lg font-bold tracking-tight text-[#032D51] truncate leading-tight mt-0.5"
              >
                Too Many Hats
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {game.phase !== 'ONBOARDING' && delegationUnlocked && game.phase !== 'VICTORY' && game.phase !== 'GAME_OVER' && (
              <button
                type="button"
                onClick={() => setShowSupportPanel((prev) => !prev)}
                className={`min-h-[38px] px-3 py-1.5 inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold rounded-lg border transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#048B9B] ${
                  showSupportPanel
                    ? 'bg-[#D4A74C] text-[#032D51] border-[#D4A74C]'
                    : 'bg-[#FFFBF2] text-[#032D51] border-[#D4A74C] hover:bg-[#D4A74C]/20'
                }`}
              >
                <Users className="w-4 h-4 shrink-0 text-[#032D51]" aria-hidden="true" />
                <span>
                  Hire Support{game.activeSupportIds.length > 0 ? ` (${game.activeSupportIds.length})` : ''}
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setShowHowToPlay(true)}
              className="min-h-[38px] px-3 py-1.5 inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium rounded-lg text-[#032D51] border border-[#CBD8E4] hover:border-[#048B9B] hover:text-[#048B9B] transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#048B9B]"
            >
              <HelpCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">How to Play</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close Too Many Hats game"
              className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-[#4B6680] hover:text-[#032D51] hover:bg-[#F1F6FA] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#032D51]"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </header>

        {/* Vital Meters Top Dashboard Bar (visible during active play) */}
        {game.phase !== 'ONBOARDING' && (
          <div className="bg-[#F7FAFC] border-b border-[#DCE5EE] px-4 sm:px-6 py-3 shrink-0">
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
              {/* 1. Month Progress */}
              <div className="rounded-xl bg-[#FFFFFF] border border-[#DCE5EE] px-3.5 py-2.5">
                <div className="flex items-center justify-between text-xs text-[#4B6680]">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <Calendar className="w-3.5 h-3.5 text-[#048B9B]" aria-hidden="true" />
                    Month
                  </span>
                  <span className="font-bold text-[#032D51] tabular-nums">
                    {game.month} / {game.maxMonths}
                  </span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-[#E5EEF5] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#048B9B] transition-all duration-300"
                    style={{ width: `${(game.month / game.maxMonths) * 100}%` }}
                  />
                </div>
                <p className="mt-1 text-[11px] text-[#5B748C] truncate">
                  {delegationUnlocked
                    ? 'Delegation unlocked'
                    : `Support unlocks Month ${DELEGATION_UNLOCK_MONTH}`}
                </p>
              </div>

              {/* 2. Cash (Compass Gold highlight) */}
              <div
                className={`rounded-xl bg-[#FFFFFF] border px-3.5 py-2.5 ${
                  cashCritical
                    ? 'border-[#DC2626]'
                    : cashLow
                      ? 'border-[#D97706]'
                      : 'border-[#D4A74C]/70'
                }`}
              >
                <div className="flex items-center justify-between text-xs text-[#4B6680]">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <Coins
                      className={`w-3.5 h-3.5 ${
                        cashCritical ? 'text-[#DC2626]' : cashLow ? 'text-[#D97706]' : 'text-[#D4A74C]'
                      }`}
                      aria-hidden="true"
                    />
                    Cash
                  </span>
                  {cashCritical ? (
                    <span className="text-[11px] font-semibold text-[#DC2626]">Critical</span>
                  ) : cashLow ? (
                    <span className="text-[11px] font-semibold text-[#B45309]">Low</span>
                  ) : (
                    <span className="text-[11px] font-medium text-[#8A6820]">Reserve</span>
                  )}
                </div>
                <p
                  className={`mt-1 text-lg sm:text-xl font-bold tabular-nums leading-tight ${
                    cashCritical ? 'text-[#DC2626]' : cashLow ? 'text-[#B45309]' : 'text-[#9A711D]'
                  }`}
                >
                  ${game.cash.toLocaleString()}
                </p>
                <p className="mt-0.5 text-[11px] text-[#5B748C] tabular-nums truncate">
                  Overhead: ${totalOverhead}/mo
                </p>
              </div>

              {/* 3. Energy (Sea Glass #5CBAC0 bar) */}
              <div
                className={`rounded-xl bg-[#FFFFFF] border px-3.5 py-2.5 ${
                  energyCritical
                    ? 'border-[#DC2626]'
                    : energyLow
                      ? 'border-[#D97706]'
                      : 'border-[#DCE5EE]'
                }`}
              >
                <div className="flex items-center justify-between text-xs text-[#4B6680]">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    {energyCritical || energyLow ? (
                      <BatteryLow
                        className={`w-3.5 h-3.5 ${energyCritical ? 'text-[#DC2626]' : 'text-[#D97706]'}`}
                        aria-hidden="true"
                      />
                    ) : (
                      <Battery className="w-3.5 h-3.5 text-[#5CBAC0]" aria-hidden="true" />
                    )}
                    Energy
                  </span>
                  <span
                    className={`font-bold tabular-nums ${
                      energyCritical
                        ? 'text-[#DC2626]'
                        : energyLow
                          ? 'text-[#B45309]'
                          : 'text-[#032D51]'
                    }`}
                  >
                    {game.energy} / 100
                  </span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-[#E5EEF5] overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      energyCritical
                        ? 'bg-[#DC2626]'
                        : energyLow
                          ? 'bg-[#D97706]'
                          : 'bg-[#5CBAC0]'
                    }`}
                    style={{ width: `${game.energy}%` }}
                  />
                </div>
                <p className="mt-1 text-[11px] text-[#5B748C] truncate">
                  {energyCritical
                    ? 'Burnout warning (0 skips turn)'
                    : energyLow
                      ? 'Running low — consider Rest'
                      : 'Steady stamina'}
                </p>
              </div>

              {/* 4. Momentum (Coastal Teal #048B9B bar) */}
              <div className="rounded-xl bg-[#FFFFFF] border border-[#DCE5EE] px-3.5 py-2.5">
                <div className="flex items-center justify-between text-xs text-[#4B6680]">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <TrendingUp className="w-3.5 h-3.5 text-[#048B9B]" aria-hidden="true" />
                    Momentum
                  </span>
                  <span className="font-bold text-[#032D51] tabular-nums">
                    {game.momentum} / 100
                  </span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-[#E5EEF5] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#048B9B] transition-all duration-300"
                    style={{ width: `${game.momentum}%` }}
                  />
                </div>
                <p className="mt-1 text-[11px] text-[#5B748C] tabular-nums truncate">
                  Client Work: $
                  {getClientWorkPayout(game.momentum, game.systemsLevel, game.activeSupportIds)}/token
                </p>
              </div>

              {/* 5. Admin Debt & Systems Status */}
              {(() => {
                const isAdminCovered = game.activeSupportIds.includes('admin-assistant');
                return (
                  <div
                    className={`col-span-2 lg:col-span-1 rounded-xl bg-[#FFFFFF] border px-3.5 py-2.5 ${
                      isAdminCovered
                        ? 'border-[#5CBAC0]/70'
                        : game.adminDebt >= 2
                          ? 'border-[#DC2626]'
                          : game.adminDebt === 1 || game.delayedInvoices > 0
                            ? 'border-[#D97706]'
                            : 'border-[#DCE5EE]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs text-[#4B6680]">
                      <span className="inline-flex items-center gap-1.5 font-medium">
                        <AlertTriangle
                          className={`w-3.5 h-3.5 ${
                            isAdminCovered
                              ? 'text-[#5CBAC0]'
                              : game.adminDebt >= 2
                                ? 'text-[#DC2626]'
                                : game.adminDebt === 1 || game.delayedInvoices > 0
                                  ? 'text-[#D97706]'
                                  : 'text-[#5CBAC0]'
                          }`}
                          aria-hidden="true"
                        />
                        Admin Debt
                      </span>
                      <span
                        className={`font-bold tabular-nums ${
                          isAdminCovered
                            ? 'text-[#048B9B]'
                            : game.adminDebt >= 2
                              ? 'text-[#DC2626]'
                              : game.adminDebt === 1
                                ? 'text-[#B45309]'
                                : 'text-[#048B9B]'
                        }`}
                      >
                        {isAdminCovered
                          ? 'Covered'
                          : game.adminDebt === 0
                            ? 'Clear'
                            : `Level ${game.adminDebt}`}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[11px] leading-snug text-[#4B6680]">
                      {isAdminCovered
                        ? 'Auto-handled by Admin Assistant'
                        : game.delayedInvoices > 0
                          ? `$${game.delayedInvoices} unpaid invoice waiting`
                          : game.adminDebt >= 2
                            ? 'Late fees active — run Admin'
                            : game.monthsWithoutAdmin === 1
                              ? 'Skipped 1 mo · Watch next turn'
                              : `Systems Lv.${game.systemsLevel} (+$${game.systemsLevel * 75}/mo)`}
                    </p>
                  </div>
                );
              })()}
            </div>
          </div>
        )}

        {/* Scrollable Main Stage */}
        <div className="flex-1 min-h-0 overflow-y-auto px-4 sm:px-6 py-5 sm:py-6 bg-[#FFFFFF]">
          {/* PHASE 0: ONBOARDING ("Want to play a game?" + How to Play) */}
          {game.phase === 'ONBOARDING' && (
            <div className="max-w-3xl mx-auto py-2 sm:py-4 space-y-6">
              <div className="text-center space-y-2">
                <p className="font-handwritten text-lg sm:text-xl text-[#048B9B]">
                  Want to play a game?
                </p>
                <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#032D51] text-balance">
                  Too Many Hats
                </h3>
                <p className="text-sm sm:text-base text-[#36536E] max-w-xl mx-auto leading-relaxed">
                  You just launched your small business with <strong className="text-[#032D51]">$2,500</strong> in the bank and <strong className="text-[#032D51]">$600/month</strong> in fixed overhead. Can you juggle every role and survive all 12 months of Year 1?
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl bg-[#F7FAFC] border border-[#DCE5EE] p-4 space-y-1.5">
                  <p className="text-xs font-semibold text-[#048B9B]">01. Spend 3 Time Tokens Each Month</p>
                  <p className="text-sm text-[#36536E] leading-relaxed">
                    Assign your 3 tokens across <strong>Client Work</strong>, <strong>Marketing</strong>, <strong>Admin &amp; Finance</strong>, <strong>Systems &amp; Growth</strong>, or <strong>Rest</strong>. Stack tokens or spread them out.
                  </p>
                </div>

                <div className="rounded-xl bg-[#F7FAFC] border border-[#DCE5EE] p-4 space-y-1.5">
                  <p className="text-xs font-semibold text-[#048B9B]">02. Handle Monthly Curveballs</p>
                  <p className="text-sm text-[#36536E] leading-relaxed">
                    Every month opens with overhead plus a realistic small business Curveball Card—from ghosted invoices to surprise referrals.
                  </p>
                </div>

                <div className="rounded-xl bg-[#F7FAFC] border border-[#DCE5EE] p-4 space-y-1.5">
                  <p className="text-xs font-semibold text-[#B45309]">03. Watch Burnout &amp; Admin Debt</p>
                  <p className="text-sm text-[#36536E] leading-relaxed">
                    Hit <strong>$0 Cash</strong> and it&apos;s bankruptcy. Hit <strong>0 Energy</strong> and Burnout forces you to lose next month&apos;s actions. Ignore Admin for 2+ months and surprise fees pile up.
                  </p>
                </div>

                <div className="rounded-xl bg-[#FFFBF2] border border-[#D4A74C]/65 p-4 space-y-1.5">
                  <p className="text-xs font-semibold text-[#8A6820]">04. Unlock Delegation in Month 4</p>
                  <p className="text-sm text-[#36536E] leading-relaxed">
                    Starting Month 4, subscribe to <strong>Support Cards</strong> to automate Admin, keep Momentum growing, and protect your Energy.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 border-t border-[#E6EEF5]">
                <p className="font-handwritten text-sm sm:text-base text-[#4B6680]">
                  Founder tip: Momentum makes Client Work pay way more—and Rest isn&apos;t optional!
                </p>
                <button
                  type="button"
                  onClick={handleStartYear}
                  className="w-full sm:w-auto min-h-[44px] px-7 py-2.5 text-sm font-semibold rounded-lg bg-[#032D51] text-white hover:bg-[#048B9B] transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#048B9B]"
                >
                  Start Year 1
                </button>
              </div>
            </div>
          )}

          {/* PHASE 1: START OF MONTH & CURVEBALL CARD */}
          {game.phase === 'CURVEBALL' && game.currentCurveball && (
            <div className="max-w-2xl mx-auto py-2 space-y-5">
              {/* Month Start Accounting Notice */}
              {game.monthStartSnapshot && (
                <div className="rounded-xl bg-[#F7FAFC] border border-[#DCE5EE] px-4 py-3 text-xs sm:text-sm text-[#36536E] flex flex-wrap items-center justify-between gap-2">
                  <span>
                    <strong className="text-[#032D51]">Month {game.month} opened:</strong> Paid{' '}
                    <span className="font-semibold tabular-nums text-[#032D51]">
                      ${game.monthStartSnapshot.overheadPaid}
                    </span>{' '}
                    overhead
                    {game.monthStartSnapshot.supportPaid > 0 && (
                      <>
                        {' '}
                        +{' '}
                        <span className="font-semibold tabular-nums text-[#8A6820]">
                          ${game.monthStartSnapshot.supportPaid}
                        </span>{' '}
                        support
                      </>
                    )}
                    {game.monthStartSnapshot.adminPenaltyPaid > 0 && (
                      <>
                        {' '}
                        +{' '}
                        <span className="font-semibold tabular-nums text-[#DC2626]">
                          ${game.monthStartSnapshot.adminPenaltyPaid} Admin Debt penalty
                        </span>
                      </>
                    )}
                    .
                  </span>
                  {game.monthStartSnapshot.supportNotes.length > 0 && (
                    <span className="text-xs font-medium text-[#048B9B]">
                      {game.monthStartSnapshot.supportNotes.join(' · ')}
                    </span>
                  )}
                </div>
              )}

              {game.burnedOutThisMonth && (
                <div className="rounded-xl bg-[#FEF2F2] border border-[#DC2626]/40 px-4 py-3 text-sm text-[#991B1B]">
                  <strong>Burnout Recovery Month:</strong> Your Energy hit 0 last month. After handling this Curveball, you&apos;ll automatically skip Time Token allocation this month to recover +45 Energy.
                </div>
              )}

              {/* Curveball Card */}
              <div className="rounded-2xl bg-[#FFFFFF] border-2 border-[#032D51] shadow-[0_12px_28px_-10px_rgba(3,45,81,0.16)] overflow-hidden">
                <div className="bg-[#032D51] px-5 sm:px-6 py-4 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium text-[#5CBAC0]">
                      Month {game.month} Curveball · {game.currentCurveball.category}
                    </p>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white mt-0.5">
                      {game.currentCurveball.title}
                    </h3>
                  </div>
                </div>

                <div className="p-5 sm:p-6 space-y-5">
                  <p className="text-sm sm:text-base leading-relaxed text-[#1F3A54]">
                    {game.currentCurveball.description}
                  </p>

                  <p className="font-handwritten text-sm sm:text-[15px] text-[#048B9B] bg-[#F4FAFB] border border-[#5CBAC0]/40 rounded-lg px-4 py-2.5">
                    “{game.currentCurveball.founderNote}”
                  </p>

                  {game.currentCurveball.kind === 'choice' && game.currentCurveball.options ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      {game.currentCurveball.options.map((option) => (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => handleResolveCurveball(option.id)}
                          className="text-left rounded-xl border border-[#CBD8E4] bg-[#F7FAFC] hover:bg-[#032D51] hover:border-[#032D51] group p-4 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#048B9B]"
                        >
                          <p className="text-sm font-semibold text-[#032D51] group-hover:text-white">
                            {option.label}
                          </p>
                          <p className="mt-1.5 text-xs font-medium text-[#048B9B] group-hover:text-[#5CBAC0] tabular-nums">
                            {option.effectHint}
                          </p>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="pt-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                      <p className="text-xs sm:text-sm font-medium text-[#4B6680]">
                        {game.currentCurveball.immediateEffect?.cleanAdminCashDelta !== undefined &&
                        game.adminDebt === 0
                          ? game.currentCurveball.immediateEffect.cleanAdminOutcomeText
                          : game.currentCurveball.immediateEffect?.supportedEnergyDelta !==
                                undefined && game.activeSupportIds.length > 0
                            ? game.currentCurveball.immediateEffect.supportedOutcomeText
                            : game.currentCurveball.immediateEffect?.outcomeText}
                      </p>
                      <button
                        type="button"
                        onClick={() => handleResolveCurveball()}
                        className="min-h-[42px] px-5 py-2 text-sm font-semibold rounded-lg bg-[#032D51] text-white hover:bg-[#048B9B] transition-colors duration-150 whitespace-nowrap cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#048B9B]"
                      >
                        {game.burnedOutThisMonth ? 'Rest & View Summary' : 'Continue to Month'}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* PHASE 2: TIME TOKEN ALLOCATION (5 HATS + LIVE PREVIEW) */}
          {game.phase === 'ALLOCATION' && (
            <div className="space-y-5">
              {/* Month 4 Unlock Callout / Delegation Prompt */}
              {game.month === DELEGATION_UNLOCK_MONTH && game.activeSupportIds.length === 0 && (
                <div className="rounded-xl bg-[#FFFBF2] border border-[#D4A74C] px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-[#032D51]">
                      Month 4 Milestone: Delegation Unlocked!
                    </p>
                    <p className="text-xs text-[#4B6680] mt-0.5">
                      You can now subscribe to Support Cards to take Admin, Social Media, or Operations off your plate each month.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowSupportPanel(true)}
                    className="min-h-[38px] px-4 py-1.5 text-xs sm:text-sm font-semibold rounded-lg bg-[#D4A74C] text-[#032D51] hover:bg-[#C6983D] transition-colors duration-150 whitespace-nowrap cursor-pointer shrink-0"
                  >
                    View Support Cards
                  </button>
                </div>
              )}

              {/* Token Bar Header */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#032D51]">
                    Assign Your 3 Time Tokens
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4B6680] mt-0.5">
                    Stack tokens on one Hat or spread them across your priorities for Month {game.month}.
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <div className="flex items-center gap-1.5" aria-label={`${tokensRemaining} of ${TOKENS_PER_MONTH} tokens remaining`}>
                    {Array.from({ length: TOKENS_PER_MONTH }).map((_, index) => {
                      const available = index < tokensRemaining;
                      return (
                        <span
                          key={index}
                          className={`w-7 h-7 rounded-full border-2 flex items-center justify-center text-xs font-bold tabular-nums transition-all duration-150 ${
                            available
                              ? 'bg-[#D4A74C] border-[#032D51] text-[#032D51] scale-100'
                              : 'bg-[#EEF3F7] border-[#CBD8E4] text-[#94A8BA] scale-95'
                          }`}
                        >
                          {available ? '1' : '✓'}
                        </span>
                      );
                    })}
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-[#032D51] tabular-nums whitespace-nowrap">
                    {tokensRemaining} left
                  </span>
                  {tokensUsed > 0 && (
                    <button
                      type="button"
                      onClick={() => setAllocation({ ...EMPTY_ALLOCATION })}
                      className="text-xs font-medium text-[#048B9B] hover:text-[#032D51] underline underline-offset-2 cursor-pointer whitespace-nowrap"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>

              {/* 5 Hats + Live Projected Outcome Card (Balanced 3x2 Grid) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch">
                {HAT_DEFINITIONS.map((hat) => {
                  const count = allocation[hat.id];
                  const preview = getHatPreview(hat.id, game);
                  const isActive = count > 0;
                  const isCoveredByAssistant =
                    hat.id === 'admin-finance' &&
                    game.activeSupportIds.includes('admin-assistant');

                  return (
                    <div
                      key={hat.id}
                      onMouseEnter={() => setHoveredHat(hat.id)}
                      onMouseLeave={() => setHoveredHat((prev) => (prev === hat.id ? null : prev))}
                      className={`relative overflow-hidden rounded-xl border p-4 flex flex-col justify-between transition-all duration-150 ${
                        isActive
                          ? 'bg-[#F3FAFB] border-[#048B9B] shadow-sm'
                          : 'bg-[#F7FAFC] border-[#DCE5EE] hover:border-[#5CBAC0]'
                      }`}
                    >
                      <HatWatermark id={hat.id} active={isActive} />

                      <div className="relative z-10">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div
                              className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors duration-150 ${
                                isActive
                                  ? 'bg-[#032D51] text-white'
                                  : 'bg-[#FFFFFF] border border-[#DCE5EE] text-[#032D51]'
                              }`}
                            >
                              <HatIcon id={hat.id} className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                              <h4 className="font-semibold text-sm sm:text-[15px] text-[#032D51] leading-snug">
                                {hat.name}
                              </h4>
                              <p className="text-[11px] text-[#5B748C] truncate">
                                {isCoveredByAssistant ? 'Covered by Admin Assistant' : hat.tagline}
                              </p>
                            </div>
                          </div>

                          <span className="text-xs font-bold text-[#048B9B] tabular-nums shrink-0">
                            {count > 0 ? `${count} token${count > 1 ? 's' : ''}` : '0'}
                          </span>
                        </div>

                        <p className="mt-2.5 text-xs leading-relaxed text-[#36536E]">
                          {hat.description}
                        </p>

                        {/* Clear Per-Token Tooltip / Effect Preview */}
                        <p className="mt-2 text-xs font-semibold text-[#032D51] tabular-nums bg-[#FFFFFF]/90 border border-[#E2EBF2] rounded-lg px-2.5 py-1.5">
                          Per token: {preview.summaryLine}
                        </p>
                      </div>

                      <div className="relative z-10 mt-3.5 flex items-center justify-between gap-2 pt-2 border-t border-[#E2EBF2]">
                        <button
                          type="button"
                          onClick={() => handleAdjustToken(hat.id, -1)}
                          disabled={count === 0}
                          aria-label={`Remove token from ${hat.name}`}
                          className="w-10 h-10 rounded-lg border border-[#CBD8E4] bg-[#FFFFFF] text-[#032D51] inline-flex items-center justify-center hover:border-[#032D51] disabled:opacity-35 disabled:pointer-events-none transition-colors duration-150 cursor-pointer"
                        >
                          <Minus className="w-4 h-4" aria-hidden="true" />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleAdjustToken(hat.id, 1)}
                          disabled={tokensRemaining === 0}
                          aria-label={`Add token to ${hat.name}`}
                          className="flex-1 min-h-[40px] px-3 py-2 rounded-lg text-xs font-semibold bg-[#FFFFFF] border border-[#032D51]/25 text-[#032D51] hover:bg-[#032D51] hover:text-white disabled:opacity-40 disabled:pointer-events-none inline-flex items-center justify-center gap-1.5 transition-colors duration-150 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Assign Token</span>
                        </button>
                      </div>
                    </div>
                  );
                })}

                {/* 6th Grid Slot: Projected Month-End Preview & End Month Action */}
                <div className="rounded-xl border-2 border-[#032D51]/20 bg-[#FFFFFF] p-4 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-semibold text-[#048B9B]">
                      Month {game.month} Forecast
                    </p>
                    <h4 className="font-display text-lg font-bold text-[#032D51] mt-0.5">
                      Projected Outcome
                    </h4>

                    <dl className="mt-3 space-y-2 text-xs sm:text-sm">
                      <div className="flex items-center justify-between">
                        <dt className="text-[#4B6680]">Cash change</dt>
                        <dd
                          className={`font-bold tabular-nums ${
                            projectedImpact.cashDelta >= 0 ? 'text-[#8A6820]' : 'text-[#DC2626]'
                          }`}
                        >
                          {formatSignedCurrency(projectedImpact.cashDelta)}
                        </dd>
                      </div>
                      <div className="flex items-center justify-between">
                        <dt className="text-[#4B6680]">Ending Energy</dt>
                        <dd
                          className={`font-bold tabular-nums ${
                            projectedImpact.burnoutRisk
                              ? 'text-[#DC2626]'
                              : projectedImpact.projectedEnergy <= 30
                                ? 'text-[#B45309]'
                                : 'text-[#032D51]'
                          }`}
                        >
                          {projectedImpact.projectedEnergy} / 100
                        </dd>
                      </div>
                      <div className="flex items-center justify-between">
                        <dt className="text-[#4B6680]">Ending Momentum</dt>
                        <dd className="font-bold text-[#048B9B] tabular-nums">
                          {projectedImpact.projectedMomentum} / 100
                        </dd>
                      </div>
                    </dl>

                    {projectedImpact.burnoutRisk && (
                      <p className="mt-2.5 text-xs font-semibold text-[#DC2626]">
                        Warning: 0 Energy will trigger Burnout next month!
                      </p>
                    )}
                    {!projectedImpact.burnoutRisk && projectedImpact.adminRisk && (
                      <p className="mt-2.5 text-xs font-medium text-[#B45309]">
                        Skipping Admin again will add Admin Debt.
                      </p>
                    )}
                    {!projectedImpact.burnoutRisk && !projectedImpact.adminRisk && hoveredHat && (
                      <p className="mt-2.5 font-handwritten text-xs text-[#4B6680]">
                        Hovering: {HAT_DEFINITIONS.find((h) => h.id === hoveredHat)?.name}
                      </p>
                    )}
                  </div>

                  <div className="mt-4 space-y-2">
                    <button
                      type="button"
                      onClick={handleEndMonth}
                      disabled={tokensRemaining > 0}
                      className="w-full min-h-[44px] px-4 py-2.5 text-sm font-semibold rounded-lg bg-[#032D51] text-white hover:bg-[#048B9B] disabled:bg-[#CBD8E4] disabled:text-[#667D92] disabled:cursor-not-allowed transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#048B9B]"
                    >
                      End Month {game.month}
                    </button>

                    {tokensRemaining > 0 && (
                      <button
                        type="button"
                        onClick={handleEndMonth}
                        className="w-full text-center text-xs font-medium text-[#5B748C] hover:text-[#032D51] underline underline-offset-2 cursor-pointer"
                      >
                        Forfeit {tokensRemaining} unused token{tokensRemaining > 1 ? 's' : ''} &amp; end month
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* PHASE 3: MONTH-END SUMMARY */}
          {game.phase === 'MONTH_SUMMARY' && game.lastSummary && (
            <div className="max-w-2xl mx-auto py-2 space-y-5">
              <div className="rounded-2xl bg-[#FFFFFF] border border-[#DCE5EE] shadow-sm overflow-hidden">
                <div className="bg-[#F7FAFC] border-b border-[#DCE5EE] px-5 sm:px-6 py-4 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-[#048B9B]">
                      Month {game.lastSummary.month} Complete
                    </p>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#032D51]">
                      Month-End Recap
                    </h3>
                  </div>
                  <span className="text-xs font-medium text-[#5B748C] tabular-nums">
                    {game.maxMonths - game.month} {game.maxMonths - game.month === 1 ? 'month' : 'months'} remaining
                  </span>
                </div>

                <div className="p-5 sm:p-6 space-y-4">
                  {/* Metric Delta Row */}
                  <div className="grid grid-cols-3 gap-3">
                    <div className="rounded-xl bg-[#FFFBF2] border border-[#D4A74C]/50 p-3.5 text-center">
                      <p className="text-xs text-[#6B5728]">Net Cash</p>
                      <p
                        className={`mt-1 text-lg sm:text-xl font-bold tabular-nums ${
                          game.lastSummary.cashDelta >= 0 ? 'text-[#8A6820]' : 'text-[#DC2626]'
                        }`}
                      >
                        {formatSignedCurrency(game.lastSummary.cashDelta)}
                      </p>
                    </div>

                    <div className="rounded-xl bg-[#F4FAFB] border border-[#5CBAC0]/50 p-3.5 text-center">
                      <p className="text-xs text-[#36536E]">Energy</p>
                      <p
                        className={`mt-1 text-lg sm:text-xl font-bold tabular-nums ${
                          game.lastSummary.energyDelta >= 0 ? 'text-[#048B9B]' : 'text-[#B45309]'
                        }`}
                      >
                        {formatSignedNumber(game.lastSummary.energyDelta)}
                      </p>
                    </div>

                    <div className="rounded-xl bg-[#F4FAFB] border border-[#048B9B]/35 p-3.5 text-center">
                      <p className="text-xs text-[#36536E]">Momentum</p>
                      <p
                        className={`mt-1 text-lg sm:text-xl font-bold tabular-nums ${
                          game.lastSummary.momentumDelta >= 0 ? 'text-[#048B9B]' : 'text-[#B45309]'
                        }`}
                      >
                        {formatSignedNumber(game.lastSummary.momentumDelta)}
                      </p>
                    </div>
                  </div>

                  {/* Narrative Highlights */}
                  <ul className="space-y-2 text-sm text-[#2A496B]">
                    {game.lastSummary.burnedOutThisMonth && (
                      <li className="text-[#991B1B] font-medium">
                        • Burnout recovery month: Token actions were skipped while recovering +45 Energy.
                      </li>
                    )}
                    {game.lastSummary.curveballOutcome && (
                      <li>
                        • <strong className="text-[#032D51]">{game.lastSummary.curveballTitle}:</strong>{' '}
                        {game.lastSummary.curveballOutcome}
                      </li>
                    )}
                    {game.lastSummary.passiveSystemsIncome > 0 && (
                      <li>
                        • Systems &amp; Growth efficiency earned{' '}
                        <strong className="text-[#032D51]">
                          +${game.lastSummary.passiveSystemsIncome}
                        </strong>{' '}
                        passive cash.
                      </li>
                    )}
                    {game.lastSummary.delayedInvoicesCollected > 0 && (
                      <li>
                        • Collected{' '}
                        <strong className="text-[#032D51]">
                          +${game.lastSummary.delayedInvoicesCollected}
                        </strong>{' '}
                        in delayed invoices.
                      </li>
                    )}
                    {game.lastSummary.supportNotes.map((note) => (
                      <li key={note} className="text-[#048B9B] font-medium">
                        • {note}
                      </li>
                    ))}
                    {game.lastSummary.triggeredBurnoutNextMonth && (
                      <li className="text-[#DC2626] font-semibold">
                        • Burnout triggered! Energy reached 0 — next month&apos;s token allocation will be skipped for recovery.
                      </li>
                    )}
                    {game.lastSummary.adminWarning && (
                      <li className="text-[#B45309] font-medium">
                        • {game.lastSummary.adminWarning}
                      </li>
                    )}
                  </ul>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[#E6EEF5]">
                    {game.month + 1 >= DELEGATION_UNLOCK_MONTH && game.month < game.maxMonths ? (
                      <button
                        type="button"
                        onClick={() => setShowSupportPanel(true)}
                        className="text-xs sm:text-sm font-semibold text-[#8A6820] hover:text-[#032D51] underline underline-offset-4 cursor-pointer"
                      >
                        Manage Support Cards ({game.activeSupportIds.length} active · ${supportCost}/mo)
                      </button>
                    ) : (
                      <span className="font-handwritten text-sm text-[#5B748C]">
                        Keep your eye on Cash and Energy!
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={handleAdvanceMonth}
                      className="min-h-[44px] px-6 py-2.5 text-sm font-semibold rounded-lg bg-[#032D51] text-white hover:bg-[#048B9B] transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#048B9B]"
                    >
                      {game.month >= game.maxMonths
                        ? 'View Year 1 Report Card'
                        : `Start Month ${game.month + 1}`}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* PHASE 4: VICTORY — YEAR 1 REPORT CARD */}
          {game.phase === 'VICTORY' && (
            <div className="max-w-2xl mx-auto py-2 space-y-5">
              <div className="rounded-2xl bg-[#FFFFFF] border-2 border-[#D4A74C] shadow-[0_14px_34px_-12px_rgba(3,45,81,0.18)] overflow-hidden">
                <div className="bg-[#032D51] px-6 py-5 text-center space-y-1.5">
                  <div className="mx-auto w-11 h-11 rounded-full bg-[#D4A74C]/20 border border-[#D4A74C] flex items-center justify-center text-[#D4A74C]">
                    <Award className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <p className="text-xs font-semibold text-[#D4A74C]">
                    Survived All 12 Months
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                    Year 1 Report Card
                  </h3>
                </div>

                <div className="p-6 space-y-5">
                  <div className="text-center space-y-2 pb-4 border-b border-[#E6EEF5]">
                    <p className="text-xs font-medium text-[#5B748C]">Business Owner Archetype</p>
                    <h4 className="font-display text-2xl font-bold text-[#032D51]">
                      {archetype.title}
                    </h4>
                    <p className="text-sm text-[#36536E] max-w-lg mx-auto leading-relaxed">
                      {archetype.summary}
                    </p>
                    <p className="font-handwritten text-sm text-[#048B9B] pt-1">
                      “{archetype.founderNote}”
                    </p>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                    <div className="rounded-xl bg-[#FFFBF2] border border-[#D4A74C]/60 p-3">
                      <p className="text-xs text-[#6B5728]">Ending Cash</p>
                      <p className="mt-1 text-lg font-bold text-[#8A6820] tabular-nums">
                        ${game.cash.toLocaleString()}
                      </p>
                    </div>
                    <div className="rounded-xl bg-[#F7FAFC] border border-[#DCE5EE] p-3">
                      <p className="text-xs text-[#4B6680]">Ending Energy</p>
                      <p className="mt-1 text-lg font-bold text-[#032D51] tabular-nums">
                        {game.energy} / 100
                      </p>
                    </div>
                    <div className="rounded-xl bg-[#F7FAFC] border border-[#DCE5EE] p-3">
                      <p className="text-xs text-[#4B6680]">Momentum</p>
                      <p className="mt-1 text-lg font-bold text-[#048B9B] tabular-nums">
                        {game.momentum} / 100
                      </p>
                    </div>
                    <div className="rounded-xl bg-[#F7FAFC] border border-[#DCE5EE] p-3">
                      <p className="text-xs text-[#4B6680]">Systems Level</p>
                      <p className="mt-1 text-lg font-bold text-[#032D51] tabular-nums">
                        Lv. {game.systemsLevel}
                      </p>
                    </div>
                  </div>

                  <div className="text-xs text-[#4B6680] flex flex-wrap items-center justify-center gap-x-4 gap-y-1 tabular-nums">
                    <span>Peak Cash: ${game.stats.peakCash.toLocaleString()}</span>
                    <span aria-hidden="true">·</span>
                    <span>Burnouts: {game.stats.burnouts}</span>
                    <span aria-hidden="true">·</span>
                    <span>Support Months: {game.stats.supportMonthsUsed}</span>
                  </div>

                  <div className="pt-2 flex justify-center">
                    <button
                      type="button"
                      onClick={handlePlayAgain}
                      className="min-h-[44px] px-7 py-2.5 inline-flex items-center gap-2 text-sm font-semibold rounded-lg bg-[#032D51] text-white hover:bg-[#048B9B] transition-colors duration-150 cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" aria-hidden="true" />
                      <span>Play Again</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* PHASE 5: GAME OVER (BANKRUPTCY) */}
          {game.phase === 'GAME_OVER' && (
            <div className="max-w-xl mx-auto py-4">
              <div className="rounded-2xl bg-[#FFFFFF] border-2 border-[#DC2626]/55 shadow-sm overflow-hidden">
                <div className="bg-[#FEF2F2] border-b border-[#DC2626]/25 px-6 py-5 text-center space-y-1">
                  <p className="text-xs font-semibold text-[#DC2626]">
                    Bankruptcy in Month {game.month}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#032D51]">
                    Out of Operating Cash
                  </h3>
                </div>

                <div className="p-6 space-y-5">
                  <p className="text-sm text-[#36536E] leading-relaxed text-center">
                    Cash fell to <strong className="text-[#DC2626] tabular-nums">${game.cash.toLocaleString()}</strong> in Month {game.month}. Your biggest cash drain was{' '}
                    <strong className="text-[#032D51]">{biggestDrain.label}</strong> (
                    <span className="font-semibold tabular-nums">
                      ${biggestDrain.amount.toLocaleString()}
                    </span>
                    ).
                  </p>

                  <div className="rounded-xl bg-[#F7FAFC] border border-[#DCE5EE] p-4 space-y-2 text-xs sm:text-sm">
                    <div className="flex justify-between">
                      <span className="text-[#4B6680]">Monthly Fixed Overhead</span>
                      <span className="font-semibold text-[#032D51] tabular-nums">
                        ${game.drain.overhead.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#4B6680]">Support Card Retainers</span>
                      <span className="font-semibold text-[#032D51] tabular-nums">
                        ${game.drain.support.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#4B6680]">Curveball Emergencies</span>
                      <span className="font-semibold text-[#032D51] tabular-nums">
                        ${game.drain.curveballs.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#4B6680]">Admin Debt Late Fees</span>
                      <span className="font-semibold text-[#032D51] tabular-nums">
                        ${game.drain.adminPenalties.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <p className="font-handwritten text-sm text-[#048B9B] text-center">
                    “Every seasoned owner learns cash flow the hard way once. Ready for round two?”
                  </p>

                  <div className="flex justify-center">
                    <button
                      type="button"
                      onClick={handlePlayAgain}
                      className="min-h-[44px] px-7 py-2.5 inline-flex items-center gap-2 text-sm font-semibold rounded-lg bg-[#032D51] text-white hover:bg-[#048B9B] transition-colors duration-150 cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" aria-hidden="true" />
                      <span>Try Again</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Collapsible Activity Log */}
          {game.history.length > 0 && (
            <div className="mt-6 border-t border-[#E6EEF5] pt-4">
              <button
                type="button"
                onClick={() => setShowActivityLog((prev) => !prev)}
                className="w-full flex items-center justify-between text-xs sm:text-sm font-semibold text-[#032D51] hover:text-[#048B9B] transition-colors cursor-pointer"
              >
                <span>
                  Activity Log · {game.history.length}{' '}
                  {game.history.length === 1 ? 'month' : 'months'} recorded
                </span>
                {showActivityLog ? (
                  <ChevronUp className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-4 h-4" aria-hidden="true" />
                )}
              </button>

              {showActivityLog && (
                <div className="mt-3 space-y-2 max-h-48 overflow-y-auto pr-1">
                  {game.history.map((entry) => (
                    <div
                      key={entry.month}
                      className="rounded-lg bg-[#F7FAFC] border border-[#E2EBF2] px-3.5 py-2.5 text-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5"
                    >
                      <div className="text-[#2A496B]">
                        <strong className="text-[#032D51]">Month {entry.month}:</strong>{' '}
                        {entry.burnedOutThisMonth ? 'Burnout recovery' : entry.curveballTitle}
                      </div>
                      <div className="flex items-center gap-3 tabular-nums text-[#4B6680] shrink-0">
                        <span
                          className={
                            entry.cashDelta >= 0 ? 'font-semibold text-[#8A6820]' : 'font-semibold text-[#DC2626]'
                          }
                        >
                          Cash {formatSignedCurrency(entry.cashDelta)}
                        </span>
                        <span>Energy {formatSignedNumber(entry.energyDelta)}</span>
                        <span>Mom. {formatSignedNumber(entry.momentumDelta)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Sub-Modal: Hire Support (Delegation, Unlocks Month 4) */}
        {showSupportPanel && delegationUnlocked && (
          <div
            className="absolute inset-0 z-30 flex items-center justify-center p-3 sm:p-4 bg-[#032D51]/70"
            onClick={() => setShowSupportPanel(false)}
          >
            <div
              className="w-full max-w-2xl max-h-[88vh] flex flex-col rounded-2xl bg-[#FFFFFF] border-2 border-[#D4A74C] shadow-2xl overflow-hidden"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="bg-[#032D51] px-5 py-4 flex items-center justify-between gap-3 shrink-0">
                <div>
                  <p className="text-xs font-semibold text-[#D4A74C]">
                    Delegation · Recurring Monthly Support Cards
                  </p>
                  <h3 className="font-display text-xl font-bold text-white">
                    Hire Support
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowSupportPanel(false)}
                  aria-label="Close Hire Support panel"
                  className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-white/80 hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <div className="p-5 space-y-3.5 overflow-y-auto flex-1 min-h-0">
                <p className="text-xs sm:text-sm text-[#36536E]">
                  Subscribe or cancel anytime from Month 4 onward. Active retainers are billed alongside fixed overhead at the start of each month.
                </p>

                <div className="space-y-3">
                  {SUPPORT_CARDS.map((card) => {
                    const isHired = game.activeSupportIds.includes(card.id);
                    return (
                      <div
                        key={card.id}
                        className={`rounded-xl border p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 transition-colors ${
                          isHired
                            ? 'bg-[#FFFBF2] border-[#D4A74C]'
                            : 'bg-[#F7FAFC] border-[#DCE5EE]'
                        }`}
                      >
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h4 className="font-semibold text-sm sm:text-base text-[#032D51]">
                              {card.name}
                            </h4>
                            <span className="text-xs font-bold text-[#8A6820] tabular-nums">
                              ${card.monthlyCost}/mo
                            </span>
                            {isHired && (
                              <span className="text-xs font-semibold text-[#048B9B]">
                                · Active
                              </span>
                            )}
                          </div>
                          <p className="text-xs font-medium text-[#032D51]">{card.summary}</p>
                          <p className="text-xs text-[#4B6680]">{card.benefitDetail}</p>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleToggleSupport(card.id)}
                          aria-label={isHired ? `Cancel ${card.name}` : `Subscribe to ${card.name}`}
                          className={`min-h-[40px] px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                            isHired
                              ? 'bg-[#FFFFFF] text-[#032D51] border border-[#CBD8E4] hover:border-[#DC2626] hover:text-[#DC2626]'
                              : 'bg-[#032D51] text-white hover:bg-[#048B9B]'
                          }`}
                        >
                          {isHired ? 'Cancel Plan' : 'Subscribe'}
                        </button>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-2 border-t border-[#E6EEF5] flex items-center justify-between gap-3">
                  <span className="text-xs text-[#4B6680] tabular-nums">
                    Next month total overhead: <strong className="text-[#032D51]">${totalOverhead}/mo</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowSupportPanel(false)}
                    className="min-h-[38px] px-5 py-1.5 text-sm font-semibold rounded-lg bg-[#032D51] text-white hover:bg-[#048B9B] cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Sub-Modal: How to Play (On-Demand Help Overlay) */}
        {showHowToPlay && (
          <div
            className="absolute inset-0 z-40 flex items-center justify-center p-3 sm:p-4 bg-[#032D51]/70"
            onClick={() => setShowHowToPlay(false)}
          >
            <div
              className="w-full max-w-lg max-h-[88vh] flex flex-col rounded-2xl bg-[#FFFFFF] border border-[#DCE5EE] shadow-2xl overflow-hidden"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="bg-[#032D51] px-5 py-4 flex items-center justify-between gap-3 shrink-0">
                <h3 className="font-display text-lg font-bold text-white">
                  How to Play Too Many Hats
                </h3>
                <button
                  type="button"
                  onClick={() => setShowHowToPlay(false)}
                  aria-label="Close How to Play"
                  className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-white/80 hover:text-white hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
              <div className="p-5 space-y-3 text-sm text-[#36536E] leading-relaxed overflow-y-auto flex-1 min-h-0">
                <p>
                  <strong className="text-[#032D51]">Goal:</strong> Survive all 12 months without letting Cash hit $0.
                </p>
                <p>
                  <strong className="text-[#032D51]">Each Month:</strong> Pay fixed overhead ($600+ support), handle a Curveball Card, then assign 3 Time Tokens across your 5 Hats.
                </p>
                <p>
                  <strong className="text-[#032D51]">Burnout &amp; Admin Debt:</strong> Hitting 0 Energy skips your next month&apos;s tokens (while still paying overhead). Skipping Admin &amp; Finance for 2+ months builds Admin Debt and late fees.
                </p>
                <p>
                  <strong className="text-[#032D51]">Month 4 Delegation:</strong> Unlock Support Cards to automate Admin, grow Momentum passively, or make Client Work easier and more profitable.
                </p>
                <div className="pt-2 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setShowHowToPlay(false)}
                    className="min-h-[40px] px-5 py-2 text-sm font-semibold rounded-lg bg-[#032D51] text-white hover:bg-[#048B9B] cursor-pointer"
                  >
                    Got It
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
