import type { EpisodeId, FlashcardStatus, UserProgress } from './types';

const STORAGE_KEY = 'muneca_brava_es_hy_progress_v1';

export interface AchievementDef {
  id: string;
  titleEs: string;
  titleHy: string;
  descEs: string;
  descHy: string;
  check: (p: UserProgress) => boolean;
}

export const ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'first_sub',
    titleEs: 'Primera escena',
    titleHy: 'Առաջին տեսարանը',
    descEs: 'Abriste tu primera traducción interactiva de subtítulos',
    descHy: 'Բացել ես ենթագրերի քո առաջին ինտերակտիվ թարգմանությունը',
    check: (p) => p.viewedSubtitles.length >= 1
  },
  {
    id: 'curious_watcher',
    titleEs: 'Espectador atento',
    titleHy: 'Ուշադիր դիտող',
    descEs: 'Exploraste 20 o más réplicas de la serie',
    descHy: 'Ուսումնասիրել ես սերիալի 20 կամ ավելի ռեպլիկ',
    check: (p) => p.viewedSubtitles.length >= 20
  },
  {
    id: 'vocab_10',
    titleEs: 'Coleccionista de palabras',
    titleHy: 'Բառերի հավաքորդ',
    descEs: 'Dominaste 10 palabras o expresiones del vocabulario',
    descHy: 'Յուրացրել ես բառապաշարի 10 բառ կամ արտահայտություն',
    check: (p) => p.learnedVocabIds.length >= 10
  },
  {
    id: 'vocab_30',
    titleEs: 'Maestro del lunfardo',
    titleHy: 'Արգենտինյան խոսքի վարպետ',
    descEs: 'Dominaste 30 o más palabras y expresiones rioplatenses',
    descHy: 'Յուրացրել ես 30 կամ ավելի արգենտինյան բառ և արտահայտություն',
    check: (p) => p.learnedVocabIds.length >= 30
  },
  {
    id: 'grammar_5',
    titleEs: 'Mente gramatical',
    titleHy: 'Քերականական միտք',
    descEs: 'Completaste 5 ejercicios de gramática',
    descHy: 'Կատարել ես քերականության 5 վարժություն',
    check: (p) => p.completedGrammarIds.length >= 5
  },
  {
    id: 'quiz_10',
    titleEs: 'Experto en la trama',
    titleHy: 'Սյուժեի գիտակ',
    descEs: 'Respondiste correctamente 10 preguntas de comprensión',
    descHy: 'Ճիշտ ես պատասխանել ըմբռնման 10 հարցի',
    check: (p) =>
      Object.values(p.comprehensionAnswers).filter((a) => a.correct).length >= 10
  },
  {
    id: 'gamer_3',
    titleEs: 'Jugador estrella',
    titleHy: 'Աստղային խաղացող',
    descEs: 'Jugaste al menos 3 juegos interactivos distintos',
    descHy: 'Խաղացել ես առնվազն 3 տարբեր ինտերակտիվ խաղ',
    check: (p) => Object.keys(p.gameBestScores).length >= 3
  },
  {
    id: 'points_500',
    titleEs: 'Corazón argentino',
    titleHy: 'Արգենտինյան սիրտ',
    descEs: 'Alcanzaste 500 puntos en la plataforma',
    descHy: 'Հավաքել ես 500 միավոր հարթակում',
    check: (p) => p.points >= 500
  }
];

export const DEFAULT_PROGRESS: UserProgress = {
  lastTime: { 29: 0, 30: 0 },
  viewedSubtitles: [],
  learnedVocabIds: [],
  flashcardStatus: {},
  favoriteLineIds: [],
  favoriteVocabIds: [],
  completedGrammarIds: [],
  comprehensionAnswers: {},
  gameBestScores: {},
  points: 0,
  unlockedAchievements: []
};

export function loadProgress(): UserProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PROGRESS };
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      lastTime: { ...DEFAULT_PROGRESS.lastTime, ...(parsed.lastTime || {}) },
      flashcardStatus: { ...(parsed.flashcardStatus || {}) },
      comprehensionAnswers: { ...(parsed.comprehensionAnswers || {}) },
      gameBestScores: { ...(parsed.gameBestScores || {}) }
    };
  } catch {
    return { ...DEFAULT_PROGRESS };
  }
}

export function saveProgress(progress: UserProgress): UserProgress {
  const unlocked = ACHIEVEMENTS.filter((a) => a.check(progress)).map((a) => a.id);
  const merged: UserProgress = {
    ...progress,
    unlockedAchievements: Array.from(new Set([...progress.unlockedAchievements, ...unlocked]))
  };
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
  } catch {
    // Ignore quota errors cleanly
  }
  return merged;
}

export function computeEpisodeCompletion(
  episode: EpisodeId,
  progress: UserProgress,
  totalVocabForEpisode: number,
  totalQuizForEpisode: number
): number {
  const prefix = `c${episode}-`;
  const viewedCount = progress.viewedSubtitles.filter((id) => id.startsWith(prefix)).length;
  const vocabPrefix = `v${episode}-`;
  const learnedVocab = progress.learnedVocabIds.filter((id) => id.startsWith(vocabPrefix)).length;
  const quizPrefix = `q${episode}-`;
  const solvedQuiz = Object.entries(progress.comprehensionAnswers).filter(
    ([id, a]) => id.startsWith(quizPrefix) && a.correct
  ).length;
  const watchProgress = Math.min(1, (progress.lastTime[episode] || 0) / 2100);
  const subProgress = Math.min(1, viewedCount / 40);
  const vocabProgress = totalVocabForEpisode > 0 ? Math.min(1, learnedVocab / totalVocabForEpisode) : 0;
  const quizProgress = totalQuizForEpisode > 0 ? Math.min(1, solvedQuiz / totalQuizForEpisode) : 0;
  return Math.round((watchProgress * 0.3 + subProgress * 0.2 + vocabProgress * 0.25 + quizProgress * 0.25) * 100);
}

export function updateFlashcardInProgress(
  prev: UserProgress,
  vocabId: string,
  status: FlashcardStatus
): UserProgress {
  const nextStatus = { ...prev.flashcardStatus, [vocabId]: status };
  const learnedSet = new Set(prev.learnedVocabIds);
  let bonus = 0;
  if (status === 'known' && !learnedSet.has(vocabId)) {
    learnedSet.add(vocabId);
    bonus = 10;
  } else if (status !== 'known') {
    learnedSet.delete(vocabId);
  }
  return {
    ...prev,
    flashcardStatus: nextStatus,
    learnedVocabIds: Array.from(learnedSet),
    points: prev.points + bonus
  };
}
