import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  Bookmark,
  BookOpen,
  Captions,
  FileText,
  Film,
  Gamepad2,
  GraduationCap,
  HelpCircle,
  Home,
  Layers,
  Menu,
  MessageCircle,
  Play,
  Users,
  X
} from 'lucide-react';
import { EPISODES, formatTime, SUBTITLES_BY_EPISODE } from './episodesData';
import FlashcardsView from './FlashcardsView';
import GamesHub from './GamesHub';
import GrammarView from './GrammarView';
import HomeView from './HomeView';
import {
  ComprensionView,
  ConversacionView,
  FavoritosView,
  PersonajesView,
  ProgresoView,
  VocabularioView
} from './PracticeViews';
import {
  DEFAULT_PROGRESS,
  loadProgress,
  saveProgress,
  updateFlashcardInProgress
} from './storage';
import SubtitleModal from './SubtitleModal';
import TranscriptView from './TranscriptView';
import type {
  EpisodeId,
  FlashcardStatus,
  NavSection,
  SubtitleLine,
  UserProgress
} from './types';
import YouTubePlayer from './YouTubePlayer';

interface NavItemDef {
  id: NavSection;
  labelEs: string;
  labelHy: string;
  icon: typeof Home;
}

const NAV_ITEMS: NavItemDef[] = [
  { id: 'inicio', labelEs: 'Inicio', labelHy: '', icon: Home },
  { id: 'cap29', labelEs: 'Capítulo 29', labelHy: '', icon: Film },
  { id: 'cap30', labelEs: 'Capítulo 30', labelHy: '', icon: Film },
  { id: 'subtitulos', labelEs: 'Subtítulos', labelHy: '', icon: Captions },
  { id: 'transcripcion', labelEs: 'Transcripción', labelHy: '', icon: FileText },
  { id: 'vocabulario', labelEs: 'Vocabulario', labelHy: '', icon: BookOpen },
  { id: 'gramatica', labelEs: 'Gramática', labelHy: '', icon: GraduationCap },
  { id: 'comprension', labelEs: 'Comprensión', labelHy: '', icon: HelpCircle },
  { id: 'conversacion', labelEs: 'Conversación', labelHy: '', icon: MessageCircle },
  { id: 'juegos', labelEs: 'Juegos', labelHy: '', icon: Gamepad2 },
  { id: 'tarjetas', labelEs: 'Tarjetas', labelHy: '', icon: Layers },
  { id: 'personajes', labelEs: 'Personajes', labelHy: '', icon: Users },
  { id: 'favoritos', labelEs: 'Favoritos', labelHy: '', icon: Bookmark },
  { id: 'progreso', labelEs: 'Mi progreso', labelHy: '', icon: Award }
];

export default function App() {
  const [section, setSection] = useState<NavSection>('inicio');
  const [studioEpisode, setStudioEpisode] = useState<EpisodeId>(29);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showEpisodeHy, setShowEpisodeHy] = useState(false);

  const [seekState, setSeekState] = useState<{ seconds: number | null; nonce: number }>({
    seconds: null,
    nonce: 0
  });
  const [activeLineId, setActiveLineId] = useState<string | null>(null);
  const [inspectedLine, setInspectedLine] = useState<SubtitleLine | null>(null);

  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());
  const lastSavedTimeRef = useRef<Record<EpisodeId, number>>({ 29: 0, 30: 0 });

  const updateProgress = useCallback((updater: (prev: UserProgress) => UserProgress) => {
    setProgress((prev) => saveProgress(updater(prev)));
  }, []);

  // Keep studioEpisode synced when switching directly to cap29 or cap30
  const handleNavigate = useCallback((target: NavSection) => {
    setSection(target);
    if (target === 'cap29') setStudioEpisode(29);
    if (target === 'cap30') setStudioEpisode(30);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenEpisode = useCallback((episode: EpisodeId, seekSeconds?: number) => {
    setStudioEpisode(episode);
    setSection(episode === 29 ? 'cap29' : 'cap30');
    setMobileMenuOpen(false);
    if (typeof seekSeconds === 'number') {
      setSeekState((prev) => ({ seconds: seekSeconds, nonce: prev.nonce + 1 }));
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleWatchScene = useCallback(
    (episode: EpisodeId, start: number) => {
      setInspectedLine(null);
      handleOpenEpisode(episode, start);
    },
    [handleOpenEpisode]
  );

  const handleJumpInCurrentPlayer = useCallback(
    (episode: EpisodeId, start: number) => {
      if (section === 'transcripcion') {
        handleOpenEpisode(episode, start);
        return;
      }
      setStudioEpisode(episode);
      setSeekState((prev) => ({ seconds: start, nonce: prev.nonce + 1 }));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [section, handleOpenEpisode]
  );

  const handleTimeUpdate = useCallback((episode: EpisodeId, seconds: number) => {
    const floored = Math.floor(seconds);
    if (Math.abs(floored - (lastSavedTimeRef.current[episode] || 0)) < 4) return;
    lastSavedTimeRef.current[episode] = floored;
    setProgress((prev) =>
      saveProgress({
        ...prev,
        lastTime: { ...prev.lastTime, [episode]: floored }
      })
    );
  }, []);

  const handleSubtitleViewed = useCallback(
    (lineId: string) => {
      updateProgress((prev) => {
        if (prev.viewedSubtitles.includes(lineId)) return prev;
        return {
          ...prev,
          viewedSubtitles: [...prev.viewedSubtitles, lineId],
          points: prev.points + 5
        };
      });
    },
    [updateProgress]
  );

  const handleToggleFavoriteLine = useCallback(
    (lineId: string) => {
      updateProgress((prev) => {
        const exists = prev.favoriteLineIds.includes(lineId);
        return {
          ...prev,
          favoriteLineIds: exists
            ? prev.favoriteLineIds.filter((id) => id !== lineId)
            : [...prev.favoriteLineIds, lineId]
        };
      });
    },
    [updateProgress]
  );

  const handleToggleFavoriteVocab = useCallback(
    (vocabId: string) => {
      updateProgress((prev) => {
        const exists = prev.favoriteVocabIds.includes(vocabId);
        return {
          ...prev,
          favoriteVocabIds: exists
            ? prev.favoriteVocabIds.filter((id) => id !== vocabId)
            : [...prev.favoriteVocabIds, vocabId]
        };
      });
    },
    [updateProgress]
  );

  const handleToggleLearnedVocab = useCallback(
    (vocabId: string) => {
      updateProgress((prev) => {
        const exists = prev.learnedVocabIds.includes(vocabId);
        const nextStatus: FlashcardStatus = exists ? 'review' : 'known';
        return updateFlashcardInProgress(prev, vocabId, nextStatus);
      });
    },
    [updateProgress]
  );

  const handleSetFlashcardStatus = useCallback(
    (vocabId: string, status: FlashcardStatus) => {
      updateProgress((prev) => updateFlashcardInProgress(prev, vocabId, status));
    },
    [updateProgress]
  );

  const handleCompleteGrammarExercise = useCallback(
    (exerciseId: string) => {
      updateProgress((prev) => {
        if (prev.completedGrammarIds.includes(exerciseId)) return prev;
        return {
          ...prev,
          completedGrammarIds: [...prev.completedGrammarIds, exerciseId],
          points: prev.points + 15
        };
      });
    },
    [updateProgress]
  );

  const handleAnswerComprehension = useCallback(
    (questionId: string, selected: number, correct: boolean) => {
      updateProgress((prev) => {
        const alreadyCorrect = prev.comprehensionAnswers[questionId]?.correct;
        const bonus = correct && !alreadyCorrect ? 15 : 0;
        return {
          ...prev,
          comprehensionAnswers: {
            ...prev.comprehensionAnswers,
            [questionId]: { selected, correct }
          },
          points: prev.points + bonus
        };
      });
    },
    [updateProgress]
  );

  const handleRecordGameScore = useCallback(
    (gameKey: string, score: number) => {
      updateProgress((prev) => {
        const prevBest = prev.gameBestScores[gameKey] ?? 0;
        const delta = Math.max(10, Math.min(80, Math.round(score / 4)));
        return {
          ...prev,
          gameBestScores: {
            ...prev.gameBestScores,
            [gameKey]: Math.max(prevBest, score)
          },
          points: prev.points + delta
        };
      });
    },
    [updateProgress]
  );

  const handleResetProgress = useCallback(() => {
    const fresh = saveProgress({ ...DEFAULT_PROGRESS });
    lastSavedTimeRef.current = { 29: 0, 30: 0 };
    setProgress(fresh);
  }, []);

  // Close mobile drawer on Escape
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileMenuOpen]);

  const currentEpisode: EpisodeId =
    section === 'cap29' ? 29 : section === 'cap30' ? 30 : studioEpisode;

  const currentSubtitles = useMemo(
    () => SUBTITLES_BY_EPISODE[currentEpisode],
    [currentEpisode]
  );

  const currentMeta = EPISODES[currentEpisode];

  const resumeEp: EpisodeId =
    (progress.lastTime[30] || 0) > (progress.lastTime[29] || 0) ? 30 : 29;

  return (
    <div className="min-h-screen bg-[#FAF3E6] text-[#2A0B12]">
      {/* Clean 3-Zone Top Header */}
      <header className="sticky top-0 z-40 border-b border-[#C88E26]/30 bg-[#24060D]/95 text-[#FAF3E6] backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6">
          {/* Left: Mobile Drawer Button + Brand Wordmark */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#C88E26]/30 text-[#F3C969] hover:bg-white/10 lg:hidden shrink-0"
              aria-label="Abrir menú"
            >
              <Menu className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() => handleNavigate('inicio')}
              className="flex items-center gap-2.5 text-left min-w-0"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#C88E26] to-[#961E33] font-editorial text-lg font-bold text-[#FFFDF8] shadow-sm">
                M
              </span>
              <span className="min-w-0">
                <span className="block truncate font-editorial text-lg font-bold leading-tight text-[#FFFDF8]">
                  Muñeca Brava
                </span>
                <span className="block truncate text-[11px] text-[#F3C969]/90">
                  Español rioplatense · Cap. 29–30
                </span>
              </span>
            </button>
          </div>

          {/* Center: Core Desktop Quick Links */}
          <nav
            aria-label="Navegación rápida"
            className="hidden items-center gap-1 md:flex"
          >
            {(
              [
                ['inicio', 'Inicio'],
                ['cap29', 'Cap. 29'],
                ['cap30', 'Cap. 30'],
                ['juegos', 'Juegos'],
                ['progreso', 'Mi progreso']
              ] as [NavSection, string][]
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => handleNavigate(id)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  section === id
                    ? 'bg-[#7A1628] text-[#F3C969]'
                    : 'text-[#FAF3E6]/80 hover:bg-white/10 hover:text-white'
                }`}
              >
                {label}
              </button>
            ))}
          </nav>

          {/* Right: Single Primary Action */}
          <div className="flex items-center gap-3 shrink-0">
            <span className="hidden font-mono text-xs text-[#F3C969] tabular-nums sm:inline">
              {progress.points} pts
            </span>
            <button
              type="button"
              onClick={() => handleOpenEpisode(resumeEp, progress.lastTime[resumeEp] || 0)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#C88E26] to-[#E0AC43] px-3.5 py-2 text-xs font-bold text-[#24060D] transition-colors hover:from-[#D89C2E] hover:to-[#F3C969] whitespace-nowrap shrink-0"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>
                Cap. {resumeEp}
                {progress.lastTime[resumeEp] > 5
                  ? ` · ${formatTime(progress.lastTime[resumeEp])}`
                  : ''}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Over Drawer (All 14 Menu Items) */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menú principal"
        >
          <div
            className="fixed inset-0 bg-[#1A050A]/75 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative z-10 flex h-full w-80 max-w-[85vw] flex-col bg-[#24060D] text-[#FAF3E6] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#C88E26]/25 px-5 py-4">
              <div>
                <p className="font-editorial text-lg font-bold text-[#FFFDF8]">Muñeca Brava</p>
                <p className="text-[11px] text-[#F3C969]">Menú principal (14)</p>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-[#FAF3E6] hover:bg-white/10"
                aria-label="Cerrar menú"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="cinema-scroll flex-1 overflow-y-auto px-3 py-4 space-y-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = section === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavigate(item.id)}
                    className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-xs transition-colors ${
                      active
                        ? 'bg-[#7A1628] font-semibold text-[#F3C969]'
                        : 'text-[#FAF3E6]/85 hover:bg-white/10'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0 text-[#E0AC43]" />
                    <span className="truncate">{item.labelEs}</span>
                  </button>
                );
              })}
            </nav>
          </aside>
        </div>
      )}

      {/* Main Workspace: Persistent Desktop 14-Item Sidebar + Content Stage */}
      <div className="mx-auto flex max-w-[1440px] gap-6 px-4 py-6 sm:px-6 lg:py-8">
        {/* Desktop Sidebar */}
        <aside className="hidden w-64 shrink-0 lg:block">
          <div className="sticky top-22 overflow-hidden rounded-2xl border border-[#7A1628]/15 bg-[#FFFDF8] shadow-sm">
            <div className="border-b border-[#7A1628]/12 bg-[#3A0A16] px-4 py-3 text-[#FAF3E6]">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#F3C969]">
                Estudio
              </p>
              <p className="mt-0.5 text-xs text-[#FAF3E6]/80 tabular-nums">
                {progress.points} pts · {progress.favoriteLineIds.length + progress.favoriteVocabIds.length} favoritos
              </p>
            </div>
            <nav
              aria-label="Secciones de la plataforma"
              className="p-2 space-y-0.5"
            >
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = section === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavigate(item.id)}
                    className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-xs transition-colors ${
                      active
                        ? 'bg-[#7A1628] font-semibold text-[#FAF3E6] shadow-xs'
                        : 'text-[#3A0A16] hover:bg-[#FAF3E6]'
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        active ? 'text-[#F3C969]' : 'text-[#A8731A]'
                      }`}
                    />
                    <span className="truncate">{item.labelEs}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </aside>

        {/* Active Section Stage */}
        <main className="min-w-0 flex-1 pb-16">
          {section === 'inicio' && (
            <HomeView
              progress={progress}
              onNavigate={handleNavigate}
              onOpenEpisode={handleOpenEpisode}
            />
          )}

          {(section === 'cap29' || section === 'cap30') && (
            <div className="space-y-8">
              {/* Episode Header */}
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#7A1628]/15 pb-5">
                <button
                  type="button"
                  onClick={() => setShowEpisodeHy((v) => !v)}
                  className="max-w-3xl text-left"
                >
                  <p className="font-mono text-xs font-medium text-[#A8731A] tabular-nums">
                    Muñeca Brava · Capítulo {currentEpisode} · {currentMeta.durationLabel} · {currentMeta.totalLines} réplicas sincronizadas
                  </p>
                  <h1 className="mt-1 font-editorial text-3xl text-[#3A0A16] hover:text-[#7A1628]">
                    {currentMeta.titleEs}
                  </h1>
                  <p className="mt-2 text-base leading-relaxed text-[#2A0B12]/90">
                    {currentMeta.synopsisEs}
                  </p>
                  {showEpisodeHy ? (
                    <div className="mt-3 border-t border-[#7A1628]/12 pt-3">
                      <p className="text-base font-semibold text-[#7A1628]">
                        {currentMeta.titleHy}
                      </p>
                      <p className="mt-1 text-base leading-relaxed text-[#551020]/90">
                        {currentMeta.synopsisHy}
                      </p>
                    </div>
                  ) : (
                    <p className="mt-2 text-xs font-medium text-[#A8731A]">
                      Tocá el texto en español para ver la traducción al armenio →
                    </p>
                  )}
                </button>

                <div className="flex items-center gap-1 rounded-xl bg-[#F2E4CC] p-1">
                  {([29, 30] as EpisodeId[]).map((ep) => (
                    <button
                      key={ep}
                      type="button"
                      onClick={() => handleNavigate(ep === 29 ? 'cap29' : 'cap30')}
                      className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        currentEpisode === ep
                          ? 'bg-[#7A1628] text-[#FAF3E6] shadow-xs'
                          : 'text-[#551020] hover:bg-white/60'
                      }`}
                    >
                      Capítulo {ep}
                    </button>
                  ))}
                </div>
              </div>

              {/* Synchronized YouTube Player + Interactive Subtitles */}
              <YouTubePlayer
                episode={currentEpisode}
                subtitles={currentSubtitles}
                initialSeekSeconds={seekState.seconds}
                seekTrigger={seekState.nonce}
                favoriteLineIds={progress.favoriteLineIds}
                onToggleFavorite={handleToggleFavoriteLine}
                onSubtitleViewed={handleSubtitleViewed}
                onTimeUpdate={handleTimeUpdate}
                onActiveLineChange={(line) => setActiveLineId(line?.id ?? null)}
              />

              {/* Quick Study Bar for this Episode */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#7A1628]/15 bg-[#FFFDF8] px-5 py-4">
                <p className="text-xs text-[#551020]">
                  Practicá lo visto en el Capítulo {currentEpisode}:
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  {(
                    [
                      ['vocabulario', 'Vocabulario'],
                      ['gramatica', 'Gramática'],
                      ['comprension', 'Comprensión'],
                      ['juegos', 'Juegos']
                    ] as [NavSection, string][]
                  ).map(([target, label]) => (
                    <button
                      key={target}
                      type="button"
                      onClick={() => handleNavigate(target)}
                      className="rounded-lg border border-[#7A1628]/20 bg-[#FAF3E6] px-3 py-1.5 text-xs font-semibold text-[#551020] transition-colors hover:bg-[#7A1628] hover:text-[#FAF3E6] whitespace-nowrap shrink-0"
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Synchronized Interactive Transcript */}
              <TranscriptView
                episode={currentEpisode}
                subtitles={currentSubtitles}
                activeLineId={activeLineId}
                favoriteLineIds={progress.favoriteLineIds}
                compactMode
                onJumpToLine={handleJumpInCurrentPlayer}
                onInspectLine={(line) => {
                  handleSubtitleViewed(line.id);
                  setInspectedLine(line);
                }}
                onToggleFavorite={handleToggleFavoriteLine}
              />
            </div>
          )}

          {section === 'subtitulos' && (
            <div className="space-y-8">
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#7A1628]/15 pb-5">
                <div className="max-w-3xl">
                  <p className="text-xs font-medium text-[#A8731A]">
                    Modo estudio con pausa automática
                  </p>
                  <h1 className="mt-1 font-editorial text-3xl text-[#3A0A16]">
                    Subtítulos interactivos
                  </h1>
                  <p className="mt-1 text-sm leading-relaxed text-[#551020]/85">
                    Tocá cualquier línea completa o una palabra individual debajo del video para pausar automáticamente el capítulo, ver su traducción al armenio y su explicación gramatical.
                  </p>
                </div>

                <div className="flex items-center gap-1 rounded-xl bg-[#F2E4CC] p-1">
                  {([29, 30] as EpisodeId[]).map((ep) => (
                    <button
                      key={ep}
                      type="button"
                      onClick={() => setStudioEpisode(ep)}
                      className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        studioEpisode === ep
                          ? 'bg-[#7A1628] text-[#FAF3E6] shadow-xs'
                          : 'text-[#551020] hover:bg-white/60'
                      }`}
                    >
                      Capítulo {ep}
                    </button>
                  ))}
                </div>
              </div>

              <YouTubePlayer
                episode={studioEpisode}
                subtitles={SUBTITLES_BY_EPISODE[studioEpisode]}
                initialSeekSeconds={seekState.seconds}
                seekTrigger={seekState.nonce}
                favoriteLineIds={progress.favoriteLineIds}
                onToggleFavorite={handleToggleFavoriteLine}
                onSubtitleViewed={handleSubtitleViewed}
                onTimeUpdate={handleTimeUpdate}
                onActiveLineChange={(line) => setActiveLineId(line?.id ?? null)}
              />
            </div>
          )}

          {section === 'transcripcion' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#7A1628]/15 pb-5">
                <div>
                  <p className="text-xs font-medium text-[#A8731A]">
                    Guion completo sincronizado
                  </p>
                  <h1 className="mt-1 font-editorial text-3xl text-[#3A0A16]">
                    Transcripción completa
                  </h1>
                  <p className="mt-1 text-sm text-[#551020]/80 tabular-nums">
                    Capítulo 29: {SUBTITLES_BY_EPISODE[29].length} réplicas · Capítulo 30: {SUBTITLES_BY_EPISODE[30].length} réplicas
                  </p>
                </div>

                <div className="flex items-center gap-1 rounded-xl bg-[#F2E4CC] p-1">
                  {([29, 30] as EpisodeId[]).map((ep) => (
                    <button
                      key={ep}
                      type="button"
                      onClick={() => setStudioEpisode(ep)}
                      className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        studioEpisode === ep
                          ? 'bg-[#7A1628] text-[#FAF3E6] shadow-xs'
                          : 'text-[#551020] hover:bg-white/60'
                      }`}
                    >
                      Capítulo {ep} ({SUBTITLES_BY_EPISODE[ep].length})
                    </button>
                  ))}
                </div>
              </div>

              <TranscriptView
                episode={studioEpisode}
                subtitles={SUBTITLES_BY_EPISODE[studioEpisode]}
                activeLineId={activeLineId}
                favoriteLineIds={progress.favoriteLineIds}
                compactMode={false}
                onJumpToLine={handleWatchScene}
                onInspectLine={(line) => {
                  handleSubtitleViewed(line.id);
                  setInspectedLine(line);
                }}
                onToggleFavorite={handleToggleFavoriteLine}
              />
            </div>
          )}

          {section === 'vocabulario' && (
            <VocabularioView
              learnedVocabIds={progress.learnedVocabIds}
              favoriteVocabIds={progress.favoriteVocabIds}
              onToggleLearned={handleToggleLearnedVocab}
              onToggleFavorite={handleToggleFavoriteVocab}
              onWatchScene={handleWatchScene}
            />
          )}

          {section === 'gramatica' && (
            <GrammarView
              completedGrammarIds={progress.completedGrammarIds}
              onCompleteGrammarExercise={handleCompleteGrammarExercise}
              onWatchScene={handleWatchScene}
            />
          )}

          {section === 'comprension' && (
            <ComprensionView
              answers={progress.comprehensionAnswers}
              onAnswer={handleAnswerComprehension}
              onWatchScene={handleWatchScene}
            />
          )}

          {section === 'conversacion' && <ConversacionView />}

          {section === 'juegos' && (
            <GamesHub
              bestScores={progress.gameBestScores}
              onRecordScore={handleRecordGameScore}
            />
          )}

          {section === 'tarjetas' && (
            <FlashcardsView
              flashcardStatus={progress.flashcardStatus}
              favoriteVocabIds={progress.favoriteVocabIds}
              onSetStatus={handleSetFlashcardStatus}
              onToggleFavoriteVocab={handleToggleFavoriteVocab}
              onWatchScene={handleWatchScene}
            />
          )}

          {section === 'personajes' && <PersonajesView />}

          {section === 'favoritos' && (
            <FavoritosView
              favoriteLineIds={progress.favoriteLineIds}
              favoriteVocabIds={progress.favoriteVocabIds}
              onToggleFavoriteLine={handleToggleFavoriteLine}
              onToggleFavoriteVocab={handleToggleFavoriteVocab}
              onWatchScene={handleWatchScene}
            />
          )}

          {section === 'progreso' && (
            <ProgresoView
              progress={progress}
              onResumeEpisode={handleOpenEpisode}
              onResetProgress={handleResetProgress}
            />
          )}
        </main>
      </div>

      {/* Footer */}
      <footer className="border-t border-[#7A1628]/15 bg-[#24060D] text-[#FAF3E6]/75">
        <div className="film-strip-edge h-3 w-full opacity-70" aria-hidden="true" />
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-4 py-6 text-xs sm:px-6">
          <div>
            <span className="font-editorial text-sm font-semibold text-[#F3C969]">
              Muñeca Brava
            </span>{' '}
            · Aprende español rioplatense con traducciones al armenio · Capítulos 29 y 30
          </div>
          <div className="text-[#FAF3E6]/60">
            Progreso guardado localmente en este navegador
          </div>
        </div>
      </footer>

      {/* Global Subtitle Inspection Modal (opened from TranscriptView) */}
      <SubtitleModal
        line={inspectedLine}
        isFavorite={inspectedLine ? progress.favoriteLineIds.includes(inspectedLine.id) : false}
        onToggleFavorite={handleToggleFavoriteLine}
        onReplayLine={(line) => handleWatchScene(line.episode, line.start)}
        onClose={() => setInspectedLine(null)}
      />
    </div>
  );
}
