export type EpisodeId = 29 | 30;

export type NavSection =
  | 'inicio'
  | 'cap29'
  | 'cap30'
  | 'subtitulos'
  | 'transcripcion'
  | 'vocabulario'
  | 'gramatica'
  | 'comprension'
  | 'conversacion'
  | 'juegos'
  | 'tarjetas'
  | 'personajes'
  | 'favoritos'
  | 'progreso';

export interface SubtitleLine {
  id: string;
  episode: EpisodeId;
  timecode: string;
  start: number;
  end: number;
  es: string;
  hy: string;
  unclear?: boolean;
  note?: string;
  grammar?: string;
}

export interface EpisodeMeta {
  id: EpisodeId;
  titleEs: string;
  titleHy: string;
  subtitleEs: string;
  subtitleHy: string;
  youtubeId: string;
  youtubeUrl: string;
  durationLabel: string;
  totalLines: number;
  synopsisEs: string;
  synopsisHy: string;
}

export type VocabCategory =
  | 'sustantivo'
  | 'verbo'
  | 'adjetivo'
  | 'coloquial'
  | 'modismo'
  | 'argentinismo'
  | 'emocional'
  | 'cotidiano';

export interface VocabItem {
  id: string;
  episode: EpisodeId;
  es: string;
  hy: string;
  category: VocabCategory;
  explanationHy: string;
  exampleEs: string;
  exampleHy: string;
  timecode: string;
  start: number;
}

export interface GrammarExercise {
  id: string;
  promptEs: string;
  promptHy: string;
  options: string[];
  correctIndex: number;
  explanationHy: string;
}

export interface GrammarExample {
  es: string;
  hy: string;
  episode: EpisodeId;
  timecode: string;
  start: number;
}

export interface GrammarTopic {
  id: string;
  titleEs: string;
  titleHy: string;
  summaryHy: string;
  formula: string;
  argentineFocus?: boolean;
  examples: GrammarExample[];
  exercises: GrammarExercise[];
}

export interface ComprehensionQuestion {
  id: string;
  episode: EpisodeId;
  questionEs: string;
  questionHy: string;
  options: string[];
  correctIndex: number;
  explanationHy: string;
  timecode: string;
  start: number;
}

export interface ConversationPrompt {
  id: string;
  episode: EpisodeId;
  questionEs: string;
  questionHy: string;
  sampleAnswerEs: string;
  sampleAnswerHy: string;
  usefulPhrases: string[];
}

export interface CharacterProfile {
  id: string;
  name: string;
  nickname?: string;
  roleEs: string;
  roleHy: string;
  personalityEs: string;
  personalityHy: string;
  relationshipsEs: string;
  relationshipsHy: string;
  cap29RoleEs: string;
  cap29RoleHy: string;
  cap30RoleEs: string;
  cap30RoleHy: string;
  accentColor: string;
  initials: string;
}

export type FlashcardStatus = 'known' | 'review' | 'unseen';

export interface FavoriteLineItem {
  id: string;
  episode: EpisodeId;
  timecode: string;
  start: number;
  es: string;
  hy: string;
}

export interface UserProgress {
  lastTime: Record<EpisodeId, number>;
  viewedSubtitles: string[];
  learnedVocabIds: string[];
  flashcardStatus: Record<string, FlashcardStatus>;
  favoriteLineIds: string[];
  favoriteVocabIds: string[];
  completedGrammarIds: string[];
  comprehensionAnswers: Record<string, { selected: number; correct: boolean }>;
  gameBestScores: Record<string, number>;
  points: number;
  unlockedAchievements: string[];
}
