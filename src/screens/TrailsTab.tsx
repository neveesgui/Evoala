import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Star,
  Play,
  BookOpen,
  Check,
  Flame,
  Zap,
  FastForward,
} from 'lucide-react';
import {
  getPersonalizedUnits,
  getPersonalizedLessons,
  type CurriculumLesson,
  type CurriculumUnit,
} from '../data/curriculum';
import { useAppStore } from '../store/useAppStore';
import { useBoundStore } from '../stores/useBoundStore';
import { CoalaMascot } from '../components/CoalaMascot';
import { LessonNode, type NodeVisualType } from '../components/LessonNode';
import { Button } from '../components/ui/Button';
import { ChestOpeningModal } from '../components/modals/ChestOpeningModal';
import { UnitGuideModal } from '../components/modals/UnitGuideModal';
import { useSoundEffects } from '../hooks/useSoundEffects';
import type { MainRoute } from '../components/layout/LeftSidebar';

interface TrailsTabProps {
  onSelectLesson: (lesson: CurriculumLesson, unlockLessonIdsOnPass?: string[]) => void;
  onNavigate?: (route: MainRoute) => void;
}

/**
 * Mirrored S-curve paths so odd/even units open clear pockets for the Coala companion:
 * - Unit 1 (even): idx=2 swings LEFT (-52px), Coala stands on the RIGHT
 * - Unit 2 (odd): idx=2 swings RIGHT (+52px), Coala stands on the LEFT
 */
const S_CURVE_EVEN = [0, 44, -52, -62, -20, 44, 58, 36];
const S_CURVE_ODD = [0, -44, 52, 62, 20, -44, -58, -36];

/** Vibrant flat-cartoon unit palette (Blue Evoala -> Purple -> Emerald -> Green) */
const UNIT_THEMES = [
  { bg: '#1CB0F6', ledge: '#0369A1', borderClass: 'border-b-4 border-sky-700' },
  { bg: '#9B51E0', ledge: '#6B21A8', borderClass: 'border-b-4 border-purple-800' },
  { bg: '#00CD9C', ledge: '#047857', borderClass: 'border-b-4 border-emerald-700' },
  { bg: '#58CC02', ledge: '#3F8F00', borderClass: 'border-b-4 border-lime-700' },
];

export function TrailsTab({ onSelectLesson, onNavigate }: TrailsTabProps) {
  const { completedLessons, claimedChests, userArea, claimChest } = useAppStore();
  const boundCompletedIds = useBoundStore((s) => s.completedLessonIds);
  const streak = useBoundStore((s) => s.streak);
  const leaves = useBoundStore((s) => s.leaves);
  const addBoundXp = useBoundStore((s) => s.addXp);
  const recoverLeaf = useBoundStore((s) => s.recoverLeaf);
  const { playClick, playWrong } = useSoundEffects();

  const [previewLessonId, setPreviewLessonId] = useState<string | null>(null);
  const [guideUnit, setGuideUnit] = useState<CurriculumUnit | null>(null);
  const [activeChestModal, setActiveChestModal] = useState<{
    chestId: string;
    unitTitle: string;
    rewardXp: number;
  } | null>(null);

  const units = getPersonalizedUnits(userArea);
  const allLessons = getPersonalizedLessons(userArea);

  const allCompletedIds = Array.from(new Set([...completedLessons, ...boundCompletedIds]));

  const activeLesson =
    allLessons.find((l) => !allCompletedIds.includes(l.id)) || allLessons[allLessons.length - 1];

  const readyChestUnit = units.find((u) => {
    const doneCount = u.lessons.filter((l) => allCompletedIds.includes(l.id)).length;
    const isUnlocked = doneCount >= Math.max(1, u.lessons.length - 1);
    return isUnlocked && !claimedChests.includes(`chest-${u.id}`);
  });

  const handleChestClick = (unit: CurriculumUnit, unlocked: boolean, claimed: boolean) => {
    if (!unlocked) {
      playWrong();
      return;
    }
    if (claimed) {
      playClick();
      return;
    }
    playClick();
    setActiveChestModal({
      chestId: `chest-${unit.id}`,
      unitTitle: unit.title,
      rewardXp: unit.chestRewardXp,
    });
  };

  const handleClaimChestReward = () => {
    if (!activeChestModal) return;
    claimChest(activeChestModal.chestId, activeChestModal.rewardXp);
    addBoundXp(activeChestModal.rewardXp);
    if (leaves < 5) recoverLeaf(1);
  };

  const handleJumpToUnit = (unitIndex: number) => {
    const targetUnit = units[unitIndex];
    if (!targetUnit || targetUnit.lessons.length === 0) return;

    const previousLessonIds = units
      .slice(0, unitIndex)
      .flatMap((u) => u.lessons.map((l) => l.id));

    playClick();
    onSelectLesson(targetUnit.lessons[0], previousLessonIds);
  };

  const getVisualType = (lessonIndex: number, unitLength: number): NodeVisualType => {
    if (lessonIndex === unitLength - 1) return 'trophy';
    if (lessonIndex === 1) return 'book';
    if (lessonIndex === 2) return 'refresh';
    return 'star';
  };

  return (
    <div className="px-2 sm:px-4 pt-2 pb-14 relative">
      {units.map((unit, uIdx) => {
        const theme = UNIT_THEMES[uIdx % UNIT_THEMES.length];
        const offsets = uIdx % 2 === 0 ? S_CURVE_EVEN : S_CURVE_ODD;
        const coalaOnRight = uIdx % 2 === 0;

        const unitCompletedCount = unit.lessons.filter((l) =>
          allCompletedIds.includes(l.id)
        ).length;
        const unitAllDone = unitCompletedCount === unit.lessons.length;
        const unitProgress =
          unit.lessons.length > 0 ? Math.max(0.24, unitCompletedCount / unit.lessons.length) : 0.3;

        const chestId = `chest-${unit.id}`;
        const isChestClaimed = claimedChests.includes(chestId);
        const chestPlacementIndex = Math.max(1, unit.lessons.length - 2);
        const isChestUnlocked = unitCompletedCount > chestPlacementIndex || unitAllDone;

        const firstLessonGlobalIdx = allLessons.findIndex((l) => l.id === unit.lessons[0]?.id);
        const prevUnitLastLesson =
          firstLessonGlobalIdx > 0 ? allLessons[firstLessonGlobalIdx - 1] : null;
        const isUnitLocked =
          uIdx > 0 &&
          unitCompletedCount === 0 &&
          activeLesson.id !== unit.lessons[0]?.id &&
          prevUnitLastLesson !== null &&
          !allCompletedIds.includes(prevUnitLastLesson.id);

        return (
          <section key={unit.id} id={`unit-${unit.id}`} className="mb-12 relative">
            {/* Flat-Cartoon Unit Banner with Solid Bottom Border + GUIA Button */}
            <div
              className={`rounded-2xl mb-7 text-white overflow-hidden flex items-stretch ${theme.borderClass}`}
              style={{
                backgroundColor: theme.bg,
                borderBottomColor: theme.ledge,
              }}
            >
              <div className="flex-1 px-4 py-3.5 min-w-0">
                <span className="block text-[11px] font-black tracking-wider uppercase text-white/90 mb-0.5">
                  {unit.sectionLabel}
                </span>
                <h2 className="font-display text-lg font-black tracking-wide leading-tight text-white truncate">
                  {unit.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => {
                  playClick();
                  setGuideUnit(unit);
                }}
                aria-label={`Abrir guia da ${unit.title}`}
                className="px-4 border-l-2 border-black/15 flex flex-col items-center justify-center gap-0.5 shrink-0 hover:bg-black/10 active:bg-black/20 transition-colors cursor-pointer"
              >
                <BookOpen size={20} strokeWidth={3} className="text-white" />
                <span className="font-display text-[10px] font-black tracking-wider uppercase text-white">
                  GUIA
                </span>
              </button>
            </div>

            {/* "PULAR PARA CÁ?" Placement Button for Locked Future Units */}
            {isUnitLocked && (
              <div className="flex justify-center mb-6">
                <button
                  type="button"
                  onClick={() => handleJumpToUnit(uIdx)}
                  className="inline-flex items-center gap-2 bg-[#1B2B34] hover:bg-[#223540] border-2 border-[#2F424C] border-b-4 border-b-[#101A1F] active:border-b-0 active:translate-y-1 px-5 py-2.5 rounded-2xl cursor-pointer transition-all"
                >
                  <FastForward size={16} strokeWidth={3} style={{ color: theme.bg }} />
                  <span
                    className="font-display text-xs font-black uppercase tracking-wider"
                    style={{ color: theme.bg }}
                  >
                    PULAR PARA CÁ?
                  </span>
                </button>
              </div>
            )}

            {/* Path Area + Left Flat-Cartoon Quick Action Badges + Companion Coala */}
            <div className="relative flex flex-col items-center">
              {/* Left Side Flat-Cartoon Quick Badges on Unit 1 */}
              {uIdx === 0 && (
                <div className="absolute left-0 top-0 z-20 flex flex-col gap-3">
                  {/* Badge 1: Streak Days */}
                  <button
                    type="button"
                    onClick={() => {
                      playClick();
                      onNavigate?.('quests');
                    }}
                    className="group flex flex-col items-center cursor-pointer"
                    title="Ver sua ofensiva e metas"
                  >
                    <div className="w-13 h-13 rounded-2xl bg-[#FF4B4B] border-2 border-[#FF7070] border-b-4 border-b-[#B91C1C] group-active:border-b-0 group-active:translate-y-1 transition-all flex items-center justify-center">
                      <Flame size={26} strokeWidth={2.8} fill="#FFC800" className="text-[#FFE066]" />
                    </div>
                    <span className="-mt-2 px-2 py-0.5 rounded-lg bg-[#D32F2F] border-2 border-[#131F24] font-display text-[10px] font-black tracking-wide text-white">
                      {streak} {streak === 1 ? 'dia' : 'dias'}
                    </span>
                  </button>

                  {/* Badge 2: Gatekeeper IA with Alert Dot */}
                  <button
                    type="button"
                    onClick={() => {
                      playClick();
                      onNavigate?.('gatekeeper');
                    }}
                    className="group relative flex flex-col items-center cursor-pointer"
                    title="Treinar no Gatekeeper IA"
                  >
                    <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#FF4B4B] border-2 border-[#131F24] text-[10px] font-black text-white flex items-center justify-center z-10">
                      !
                    </span>
                    <div className="w-13 h-13 rounded-2xl bg-[#6366F1] border-2 border-[#818CF8] border-b-4 border-b-[#3730A3] group-active:border-b-0 group-active:translate-y-1 transition-all flex items-center justify-center">
                      <Zap size={25} strokeWidth={2.8} fill="#FFC800" className="text-[#FFE066]" />
                    </div>
                    <span className="-mt-2 px-2 py-0.5 rounded-lg bg-[#4338CA] border-2 border-[#131F24] font-display text-[10px] font-black tracking-wide text-white">
                      IA
                    </span>
                  </button>

                  {/* Badge 3: Chest Ready / Missions */}
                  <button
                    type="button"
                    onClick={() => {
                      playClick();
                      if (readyChestUnit) {
                        setActiveChestModal({
                          chestId: `chest-${readyChestUnit.id}`,
                          unitTitle: readyChestUnit.title,
                          rewardXp: readyChestUnit.chestRewardXp,
                        });
                      } else {
                        onNavigate?.('quests');
                      }
                    }}
                    className="group flex flex-col items-center cursor-pointer"
                    title={readyChestUnit ? 'Baú pronto para abrir!' : 'Ver missões diárias'}
                  >
                    <div className="w-13 h-13 rounded-2xl bg-[#9B51E0] border-2 border-[#B980EE] border-b-4 border-b-[#6B21A8] group-active:border-b-0 group-active:translate-y-1 transition-all flex items-center justify-center">
                      <MiniChestIcon />
                    </div>
                    <span className="-mt-2 px-2 py-0.5 rounded-lg bg-[#7E22CE] border-2 border-[#131F24] font-display text-[10px] font-black tracking-wide text-white">
                      {readyChestUnit ? 'Receber' : 'Missões'}
                    </span>
                  </button>
                </div>
              )}

              {/* Clean S-Curve Oval Nodes (No Fixed Text Labels Below Nodes) */}
              <div className="relative flex flex-col items-center gap-5 w-full">
                {unit.lessons.map((lesson, idx) => {
                  const isCompleted = allCompletedIds.includes(lesson.id);
                  const isCurrent = activeLesson.id === lesson.id;
                  const globalIndex = allLessons.findIndex((l) => l.id === lesson.id);
                  const prevLesson = globalIndex > 0 ? allLessons[globalIndex - 1] : null;
                  const isLocked =
                    !isCompleted &&
                    !isCurrent &&
                    prevLesson !== null &&
                    !allCompletedIds.includes(prevLesson.id);

                  const offsetX = offsets[idx % offsets.length];
                  const chestOffsetX = offsets[(idx + 1) % offsets.length];
                  const isPreviewOpen = previewLessonId === lesson.id;
                  const visualType = getVisualType(idx, unit.lessons.length);

                  return (
                    <div key={lesson.id} className="w-full flex flex-col items-center gap-5">
                      <div
                        className={`relative flex flex-col items-center w-full ${
                          isCurrent ? 'mt-10' : ''
                        }`}
                      >
                        {/* Oval Stepping Stone Node */}
                        <div
                          className="relative z-10 flex items-center justify-center"
                          style={{ transform: `translateX(${offsetX}px)` }}
                        >
                          <LessonNode
                            lessonId={lesson.id}
                            isCompleted={isCompleted}
                            isCurrent={isCurrent}
                            isLocked={isLocked}
                            isPreviewOpen={isPreviewOpen}
                            visualType={visualType}
                            accentColor={theme.bg}
                            shadowColor={theme.ledge}
                            ringProgress={unitProgress}
                            onClick={() => setPreviewLessonId(isPreviewOpen ? null : lesson.id)}
                          />
                        </div>

                        {/* Illustrated Coala Companion on Open Pocket Opposite Node 3 */}
                        {idx === 2 && (
                          <div
                            className={`absolute top-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-none select-none z-10 ${
                              coalaOnRight ? 'right-1 sm:right-6' : 'left-1 sm:left-6'
                            }`}
                          >
                            <CoalaMascot
                              mood={
                                unitAllDone
                                  ? 'happy'
                                  : uIdx % 2 === 0
                                    ? 'idle'
                                    : 'thinking'
                              }
                              size={96}
                            />
                            {/* Dark Oval Platform + 3 Progress Stars */}
                            <div className="w-[88px] h-[22px] bg-white/[0.06] rounded-[50%] -mt-3" />
                            <div className="flex items-center justify-center gap-1.5 mt-1.5">
                              {[0, 1, 2].map((starIdx) => {
                                const earned = unitCompletedCount > starIdx;
                                return (
                                  <Star
                                    key={starIdx}
                                    size={16}
                                    strokeWidth={3}
                                    fill={earned ? '#FFC800' : '#26353D'}
                                    stroke={earned ? '#CC9600' : '#37464F'}
                                  />
                                );
                              })}
                            </div>
                          </div>
                        )}

                        {/* Floating Popover Bubble on Click ("Lição X de Y" + "COMEÇAR +10 XP") */}
                        <AnimatePresence>
                          {isPreviewOpen && !isLocked && (
                            <motion.div
                              initial={{ opacity: 0, y: -6, scale: 0.94 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, y: -6, scale: 0.94 }}
                              transition={{ type: 'spring', stiffness: 450, damping: 26 }}
                              className="relative w-full max-w-[300px] mt-3 rounded-2xl p-4 z-30 border-2 border-b-4"
                              style={{
                                backgroundColor: theme.bg,
                                borderColor: theme.bg,
                                borderBottomColor: theme.ledge,
                              }}
                            >
                              <div
                                className="w-3.5 h-3.5 rotate-45 absolute left-1/2 -translate-x-1/2 -top-[8px]"
                                style={{ backgroundColor: theme.bg }}
                              />
                              <span className="block text-[11px] font-black uppercase tracking-wider text-white/90 mb-0.5">
                                Lição {idx + 1} de {unit.lessons.length}
                              </span>
                              <h3 className="font-display text-lg font-black tracking-wide text-white leading-snug mb-1">
                                {lesson.title}
                              </h3>
                              <p className="text-xs font-bold text-white/90 mb-4 leading-relaxed">
                                {lesson.subtitle}
                              </p>

                              <Button
                                variant="secondary"
                                size="md"
                                fullWidth
                                className="!bg-white !text-[#131F24] !border-white !border-b-slate-300 hover:!bg-slate-50 font-black tracking-wider"
                                onClick={() => {
                                  setPreviewLessonId(null);
                                  onSelectLesson(lesson);
                                }}
                              >
                                <Play size={15} fill="currentColor" strokeWidth={2.5} />
                                {isCompleted
                                  ? `PRATICAR +${lesson.xpReward} XP`
                                  : `COMEÇAR +${lesson.xpReward} XP`}
                              </Button>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      {/* Integrated Flat-Cartoon Treasure Chest Inside the S-Curve */}
                      {idx === chestPlacementIndex && (
                        <div
                          className="relative flex flex-col items-center py-1"
                          style={{ transform: `translateX(${chestOffsetX}px)` }}
                        >
                          <motion.button
                            type="button"
                            whileTap={{ scale: 0.92 }}
                            animate={
                              isChestUnlocked && !isChestClaimed
                                ? { y: [0, -4, 0], rotate: [-2, 2, -2] }
                                : undefined
                            }
                            transition={{ duration: 1.4, repeat: Infinity }}
                            onClick={() =>
                              handleChestClick(unit, isChestUnlocked, isChestClaimed)
                            }
                            className="relative cursor-pointer focus:outline-none"
                            title={
                              isChestClaimed
                                ? 'Baú já resgatado'
                                : isChestUnlocked
                                  ? `Abrir baú (+${unit.chestRewardXp} XP)`
                                  : 'Complete as lições anteriores para abrir'
                            }
                          >
                            <MetallicChestSvg
                              unlocked={isChestUnlocked}
                              claimed={isChestClaimed}
                            />
                            {isChestUnlocked && !isChestClaimed && (
                              <span className="absolute -top-2 -right-3 bg-[#FFC800] text-[#1C1200] border-2 border-[#131F24] text-[10px] font-black tracking-wide px-2 py-0.5 rounded-full">
                                +{unit.chestRewardXp}
                              </span>
                            )}
                            {isChestClaimed && (
                              <span className="absolute -top-1 -right-2 w-6 h-6 rounded-full bg-[#58CC02] border-2 border-[#131F24] text-white flex items-center justify-center">
                                <Check size={14} strokeWidth={3.5} />
                              </span>
                            )}
                          </motion.button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        );
      })}

      {/* Interactive 3-Step Chest Opening Modal */}
      <ChestOpeningModal
        isOpen={Boolean(activeChestModal)}
        unitTitle={activeChestModal?.unitTitle || ''}
        rewardXp={activeChestModal?.rewardXp || 40}
        bonusLeaf={leaves < 5}
        onClaim={handleClaimChestReward}
        onClose={() => setActiveChestModal(null)}
      />

      {/* Unit Guidebook Modal ("GUIA") */}
      <UnitGuideModal unit={guideUnit} onClose={() => setGuideUnit(null)} />
    </div>
  );
}

function MiniChestIcon() {
  return (
    <svg width="28" height="26" viewBox="0 0 36 36" fill="none">
      <rect
        x="5"
        y="11"
        width="26"
        height="18"
        rx="4"
        fill="#9A541C"
        stroke="#131F24"
        strokeWidth="1.8"
      />
      <rect
        x="5"
        y="8.5"
        width="26"
        height="8.5"
        rx="3"
        fill="#C4742E"
        stroke="#131F24"
        strokeWidth="1.8"
      />
      <rect x="6" y="9.5" width="4.5" height="19" rx="1.5" fill="#FFC800" />
      <rect x="25.5" y="9.5" width="4.5" height="19" rx="1.5" fill="#FFC800" />
      <rect
        x="14"
        y="13.5"
        width="8"
        height="8"
        rx="2"
        fill="#FFD54F"
        stroke="#7A4212"
        strokeWidth="1.2"
      />
    </svg>
  );
}

function MetallicChestSvg({ unlocked, claimed }: { unlocked: boolean; claimed: boolean }) {
  const body = claimed ? '#00A676' : unlocked ? '#D9822B' : '#435561';
  const lid = claimed ? '#10D998' : unlocked ? '#F5A623' : '#586D7A';
  const trim = claimed ? '#006B4B' : unlocked ? '#FFC800' : '#2C3A42';
  const shadow = claimed ? '#005239' : unlocked ? '#8D4E19' : '#243138';

  return (
    <svg width="74" height="62" viewBox="0 0 74 62" fill="none">
      <rect
        x="6"
        y="25"
        width="62"
        height="31"
        rx="8"
        fill={shadow}
        stroke="#131F24"
        strokeWidth="2.5"
      />
      <rect
        x="6"
        y="20"
        width="62"
        height="30"
        rx="8"
        fill={body}
        stroke="#131F24"
        strokeWidth="2.5"
      />
      <path
        d="M8 20 C8 10, 66 10, 66 20 L66 28 L8 28 Z"
        fill={lid}
        stroke="#131F24"
        strokeWidth="2.5"
      />
      <rect x="7" y="24" width="60" height="5.5" fill={trim} />
      <rect x="17" y="13" width="8" height="36" rx="2" fill={trim} />
      <rect x="49" y="13" width="8" height="36" rx="2" fill={trim} />
      <rect
        x="30"
        y="21"
        width="14"
        height="14"
        rx="3.5"
        fill={trim}
        stroke="#131F24"
        strokeWidth="2"
      />
      <circle cx="37" cy="27.5" r="2.6" fill="#131F24" />
    </svg>
  );
}
