import { useMemo, useState } from 'react';
import {
  Award,
  Bookmark,
  CheckCircle2,
  Eye,
  MessageSquare,
  Play,
  RotateCcw,
  Search,
  Trash2,
  XCircle
} from 'lucide-react';
import { CHARACTERS } from './charactersData';
import { COMPREHENSION_BY_EPISODE } from './comprehensionData';
import { CONVERSATION_BY_EPISODE } from './conversationData';
import { EPISODES, formatTime, SUBTITLES_BY_EPISODE } from './episodesData';
import { ACHIEVEMENTS, computeEpisodeCompletion } from './storage';
import type { EpisodeId, UserProgress, VocabCategory } from './types';
import { ALL_VOCAB, VOCAB_BY_EPISODE, VOCAB_CATEGORY_LABELS } from './vocabularyData';

/* ==================== VOCABULARIO ==================== */

interface VocabViewProps {
  learnedVocabIds: string[];
  favoriteVocabIds: string[];
  onToggleLearned: (id: string) => void;
  onToggleFavorite: (id: string) => void;
  onWatchScene: (episode: EpisodeId, start: number) => void;
}

export function VocabularioView({
  learnedVocabIds,
  favoriteVocabIds,
  onToggleLearned,
  onToggleFavorite,
  onWatchScene
}: VocabViewProps) {
  const [episode, setEpisode] = useState<EpisodeId>(29);
  const [category, setCategory] = useState<'all' | VocabCategory>('all');
  const [search, setSearch] = useState('');
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [showAllHy, setShowAllHy] = useState(false);

  const toggleReveal = (id: string) =>
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));

  const items = VOCAB_BY_EPISODE[episode];
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (!q) return true;
      return (
        item.es.toLowerCase().includes(q) ||
        item.hy.toLowerCase().includes(q) ||
        item.exampleEs.toLowerCase().includes(q)
      );
    });
  }, [items, category, search]);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#7A1628]/15 pb-5">
        <div>
          <p className="text-xs font-medium text-[#A8731A]">
            Diccionario real de los diálogos
          </p>
          <h2 className="mt-1 font-editorial text-3xl text-[#3A0A16]">
            Vocabulario
          </h2>
          <p className="mt-1 text-sm text-[#551020]/80 tabular-nums">
            Capítulo 29: {VOCAB_BY_EPISODE[29].length} palabras · Capítulo 30: {VOCAB_BY_EPISODE[30].length} palabras
          </p>
        </div>

        <div className="flex items-center gap-1 rounded-xl bg-[#F2E4CC] p-1">
          {([29, 30] as EpisodeId[]).map((ep) => (
            <button
              key={ep}
              type="button"
              onClick={() => setEpisode(ep)}
              className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                episode === ep
                  ? 'bg-[#7A1628] text-[#FAF3E6] shadow-sm'
                  : 'text-[#551020] hover:bg-white/60'
              }`}
            >
              Capítulo {ep}
            </button>
          ))}
        </div>
      </div>

      {/* Category & search controls */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#7A1628]/60" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar palabra o expresión en español..."
            className="w-full rounded-xl border border-[#7A1628]/20 bg-white py-2.5 pr-4 pl-10 text-sm text-[#2A0B12] placeholder:text-[#7A1628]/45 focus:border-[#7A1628] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setCategory('all')}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                category === 'all'
                  ? 'bg-[#3A0A16] text-[#FAF3E6]'
                  : 'bg-[#F2E4CC]/80 text-[#551020] hover:bg-[#E5CFAF]'
              }`}
            >
              Todas ({items.length})
            </button>
            {(Object.keys(VOCAB_CATEGORY_LABELS) as VocabCategory[]).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  category === cat
                    ? 'bg-[#7A1628] text-[#FAF3E6]'
                    : 'bg-[#F2E4CC]/80 text-[#551020] hover:bg-[#E5CFAF]'
                }`}
              >
                {VOCAB_CATEGORY_LABELS[cat].es}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setShowAllHy((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#7A1628]/25 bg-white px-3 py-1.5 text-xs font-semibold text-[#7A1628] hover:bg-[#FAF3E6] whitespace-nowrap shrink-0"
          >
            <Eye className="h-3.5 w-3.5" />
            <span>
              {showAllHy ? 'Ocultar armenio' : 'Mostrar todo en armenio'}
            </span>
          </button>
        </div>
      </div>

      {/* Vocabulary Grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {filtered.map((item) => {
          const isLearned = learnedVocabIds.includes(item.id);
          const isFav = favoriteVocabIds.includes(item.id);
          const isRevealed = showAllHy || Boolean(revealedIds[item.id]);
          return (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-[#7A1628]/15 bg-[#FFFDF8] p-5 transition-colors hover:border-[#C88E26]/60"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-[#A8731A]">
                  <span>
                    {VOCAB_CATEGORY_LABELS[item.category].es}
                  </span>
                  <span className="font-mono tabular-nums">{item.timecode}</span>
                </div>

                <button
                  type="button"
                  onClick={() => toggleReveal(item.id)}
                  className="mt-2 block w-full text-left group"
                >
                  <h3 className="font-editorial text-2xl text-[#3A0A16] transition-colors group-hover:text-[#7A1628] sm:text-3xl">
                    {item.es}
                  </h3>
                  <p className="mt-2.5 font-editorial text-base italic text-[#2A0B12]/90">
                    «{item.exampleEs}»
                  </p>
                  {!isRevealed && (
                    <p className="mt-2 text-xs font-medium text-[#A8731A]">
                      Tocá para ver la traducción al armenio →
                    </p>
                  )}
                </button>

                {isRevealed && (
                  <div className="mt-3.5 space-y-2 border-t border-[#7A1628]/12 pt-3">
                    <p className="text-lg font-semibold text-[#7A1628]">{item.hy}</p>
                    <p className="text-sm leading-relaxed text-[#2A0B12]/85">
                      {item.explanationHy}
                    </p>
                    <p className="text-sm text-[#551020]/90">{item.exampleHy}</p>
                  </div>
                )}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#7A1628]/10 pt-3">
                <button
                  type="button"
                  onClick={() => onWatchScene(item.episode, item.start)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7A1628] hover:underline whitespace-nowrap shrink-0"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  <span>Ver escena ({item.timecode})</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onToggleLearned(item.id)}
                    className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      isLearned
                        ? 'border-[#1E6B47] bg-[#1E6B47] text-white'
                        : 'border-[#7A1628]/20 bg-white text-[#551020] hover:bg-[#FAF3E6]'
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>{isLearned ? 'Aprendida' : 'Lo sé'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleFavorite(item.id)}
                    className={`flex h-7 w-7 items-center justify-center rounded-lg border transition-colors ${
                      isFav
                        ? 'border-[#C88E26] bg-[#C88E26]/20 text-[#7A1628]'
                        : 'border-[#7A1628]/20 bg-white text-[#551020]/70 hover:bg-[#FAF3E6]'
                    }`}
                    aria-label="Favorito"
                  >
                    <Bookmark className={`h-3.5 w-3.5 ${isFav ? 'fill-current' : ''}`} />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

/* ==================== COMPRENSIÓN ==================== */

interface ComprehensionViewProps {
  answers: Record<string, { selected: number; correct: boolean }>;
  onAnswer: (questionId: string, selected: number, correct: boolean) => void;
  onWatchScene: (episode: EpisodeId, start: number) => void;
}

export function ComprensionView({
  answers,
  onAnswer,
  onWatchScene
}: ComprehensionViewProps) {
  const [episode, setEpisode] = useState<EpisodeId>(29);
  const [openHyQ, setOpenHyQ] = useState<Record<string, boolean>>({});
  const questions = COMPREHENSION_BY_EPISODE[episode];

  const correctCount = questions.filter((q) => answers[q.id]?.correct).length;
  const answeredCount = questions.filter((q) => answers[q.id] !== undefined).length;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#7A1628]/15 pb-5">
        <div>
          <p className="text-xs font-medium text-[#A8731A]">
            Preguntas sobre la trama · Tocá cualquier pregunta para traducirla al armenio
          </p>
          <h2 className="mt-1 font-editorial text-3xl text-[#3A0A16]">
            Comprensión
          </h2>
          <p className="mt-1 text-sm text-[#551020]/80 tabular-nums">
            Respondidas: {answeredCount}/{questions.length} · Correctas: {correctCount}
          </p>
        </div>

        <div className="flex items-center gap-1 rounded-xl bg-[#F2E4CC] p-1">
          {([29, 30] as EpisodeId[]).map((ep) => (
            <button
              key={ep}
              type="button"
              onClick={() => setEpisode(ep)}
              className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                episode === ep
                  ? 'bg-[#7A1628] text-[#FAF3E6] shadow-sm'
                  : 'text-[#551020] hover:bg-white/60'
              }`}
            >
              Capítulo {ep} (25)
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-5">
        {questions.map((q, idx) => {
          const saved = answers[q.id];
          const isAnswered = saved !== undefined;
          const showQHy = Boolean(openHyQ[q.id]);
          return (
            <div
              key={q.id}
              className="rounded-2xl border border-[#7A1628]/15 bg-[#FFFDF8] p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#A8731A] tabular-nums">
                <span>Pregunta {idx + 1} de {questions.length}</span>
                <span className="font-mono">Cap. {q.episode} · {q.timecode}</span>
              </div>

              <button
                type="button"
                onClick={() =>
                  setOpenHyQ((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                }
                className="mt-2 block w-full text-left font-editorial text-2xl leading-snug text-[#3A0A16] transition-colors hover:text-[#7A1628]"
              >
                {q.questionEs}
              </button>
              {showQHy && (
                <p className="mt-1.5 text-base text-[#7A1628]">{q.questionHy}</p>
              )}

              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {q.options.map((opt, optIdx) => {
                  let style =
                    'border-[#7A1628]/20 bg-[#FAF3E6]/50 text-[#2A0B12] hover:bg-[#F2E4CC]';
                  if (isAnswered) {
                    if (optIdx === q.correctIndex) {
                      style = 'border-[#1E6B47] bg-[#1E6B47]/15 text-[#144B31] font-semibold';
                    } else if (optIdx === saved.selected) {
                      style = 'border-[#961E33] bg-[#961E33]/15 text-[#7A1628]';
                    }
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => onAnswer(q.id, optIdx, optIdx === q.correctIndex)}
                      className={`rounded-xl border px-4 py-3 text-left text-sm transition-colors ${style}`}
                    >
                      <span className="mr-2 font-mono text-xs opacity-70">
                        {String.fromCharCode(65 + optIdx)}.
                      </span>
                      {opt}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div
                  className={`mt-4 flex flex-col justify-between gap-3 rounded-xl p-4 sm:flex-row sm:items-center ${
                    saved.correct
                      ? 'bg-[#1E6B47]/12 text-[#144B31]'
                      : 'bg-[#961E33]/12 text-[#7A1628]'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    {saved.correct ? (
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
                    ) : (
                      <XCircle className="mt-0.5 h-5 w-5 shrink-0" />
                    )}
                    <div>
                      <p className="text-sm font-semibold">
                        {saved.correct ? '¡Respuesta correcta!' : 'Respuesta incorrecta'}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed">{q.explanationHy}</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onWatchScene(q.episode, q.start)}
                    className="inline-flex items-center gap-1.5 self-start rounded-lg bg-[#7A1628] px-3.5 py-2 text-xs font-semibold text-[#FAF3E6] transition-colors hover:bg-[#551020] sm:self-center whitespace-nowrap shrink-0"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    <span>Ver escena ({q.timecode})</span>
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ==================== CONVERSACIÓN ==================== */

export function ConversacionView() {
  const [episode, setEpisode] = useState<EpisodeId>(29);
  const [openHy, setOpenHy] = useState<Record<string, boolean>>({});
  const [openAns, setOpenAns] = useState<Record<string, boolean>>({});

  const prompts = CONVERSATION_BY_EPISODE[episode];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#7A1628]/15 pb-5">
        <div>
          <p className="text-xs font-medium text-[#A8731A]">
            Expresión oral y debate
          </p>
          <h2 className="mt-1 font-editorial text-3xl text-[#3A0A16]">
            Conversación
          </h2>
          <p className="mt-1 text-sm text-[#551020]/80">
            Tocá cualquier pregunta para ver su traducción al armenio y abrí un modelo de respuesta completa.
          </p>
        </div>

        <div className="flex items-center gap-1 rounded-xl bg-[#F2E4CC] p-1">
          {([29, 30] as EpisodeId[]).map((ep) => (
            <button
              key={ep}
              type="button"
              onClick={() => setEpisode(ep)}
              className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                episode === ep
                  ? 'bg-[#7A1628] text-[#FAF3E6] shadow-sm'
                  : 'text-[#551020] hover:bg-white/60'
              }`}
            >
              Capítulo {ep} (25)
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {prompts.map((item, idx) => {
          const hyShown = Boolean(openHy[item.id]);
          const ansShown = Boolean(openAns[item.id]);
          return (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-[#7A1628]/15 bg-[#FFFDF8] p-6"
            >
              <div>
                <p className="text-xs font-medium text-[#A8731A] tabular-nums">
                  Tema {idx + 1} · Cap. {item.episode}
                </p>

                <button
                  type="button"
                  onClick={() =>
                    setOpenHy((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                  }
                  className="mt-2 block text-left font-editorial text-xl leading-snug text-[#3A0A16] transition-colors hover:text-[#7A1628]"
                >
                  {item.questionEs}
                </button>

                {hyShown ? (
                  <p className="mt-2 text-sm leading-relaxed text-[#7A1628]">{item.questionHy}</p>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      setOpenHy((prev) => ({ ...prev, [item.id]: true }))
                    }
                    className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-[#A8731A] hover:underline"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>Tocá para ver en armenio</span>
                  </button>
                )}

                <div className="mt-3 text-xs text-[#551020]/70">
                  Frases útiles: {item.usefulPhrases.join(' · ')}
                </div>
              </div>

              <div className="mt-5 border-t border-[#7A1628]/10 pt-4">
                <button
                  type="button"
                  onClick={() =>
                    setOpenAns((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                  }
                  className="inline-flex items-center gap-2 rounded-lg border border-[#7A1628]/25 bg-[#FAF3E6] px-4 py-2 text-xs font-semibold text-[#551020] transition-colors hover:bg-[#7A1628] hover:text-[#FAF3E6] whitespace-nowrap shrink-0"
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  <span>
                    {ansShown ? 'Ocultar respuesta' : 'Ver respuesta'}
                  </span>
                </button>

                {ansShown && (
                  <div className="mt-3 space-y-2 rounded-xl border border-[#C88E26]/30 bg-[#FAF3E6] p-4">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenHy((prev) => ({
                          ...prev,
                          [`ans-${item.id}`]: !prev[`ans-${item.id}`]
                        }))
                      }
                      className="block w-full text-left text-base leading-relaxed text-[#2A0B12] hover:text-[#7A1628]"
                    >
                      <strong className="text-[#7A1628]">Español:</strong> {item.sampleAnswerEs}
                    </button>
                    {openHy[`ans-${item.id}`] ? (
                      <p className="text-base leading-relaxed text-[#551020]">
                        <strong className="text-[#A8731A]">Armenio:</strong> {item.sampleAnswerHy}
                      </p>
                    ) : (
                      <p className="text-xs text-[#A8731A]">
                        Tocá la respuesta en español para verla en armenio
                      </p>
                    )}
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

/* ==================== PERSONAJES ==================== */

export function PersonajesView() {
  const [focusCap, setFocusCap] = useState<EpisodeId>(29);
  const [openCharHy, setOpenCharHy] = useState<Record<string, boolean>>({});

  const toggleChar = (key: string) =>
    setOpenCharHy((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#7A1628]/15 pb-5">
        <div>
          <p className="text-xs font-medium text-[#A8731A]">
            Elenco y relaciones sin spoilers · Tocá el texto en español para ver la traducción
          </p>
          <h2 className="mt-1 font-editorial text-3xl text-[#3A0A16]">
            Personajes ({CHARACTERS.length})
          </h2>
          <p className="mt-1 text-sm text-[#551020]/80">
            Solo acontecimientos de los capítulos 29 y 30, sin adelantar capítulos futuros.
          </p>
        </div>

        <div className="flex items-center gap-1 rounded-xl bg-[#F2E4CC] p-1">
          {([29, 30] as EpisodeId[]).map((ep) => (
            <button
              key={ep}
              type="button"
              onClick={() => setFocusCap(ep)}
              className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                focusCap === ep
                  ? 'bg-[#7A1628] text-[#FAF3E6] shadow-sm'
                  : 'text-[#551020] hover:bg-white/60'
              }`}
            >
              Rol en Cap. {ep}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {CHARACTERS.map((ch) => {
          const showAll = Boolean(openCharHy[ch.id]);
          return (
            <article
              key={ch.id}
              className="overflow-hidden rounded-2xl border border-[#7A1628]/15 bg-[#FFFDF8]"
            >
              <button
                type="button"
                onClick={() => toggleChar(ch.id)}
                className="flex w-full items-center gap-4 border-b border-[#7A1628]/10 bg-[#FAF3E6] p-5 text-left transition-colors hover:bg-[#F2E4CC]/70"
              >
                <div
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl font-editorial text-xl font-bold text-[#FAF3E6] shadow-sm"
                  style={{ backgroundColor: ch.accentColor }}
                >
                  {ch.initials}
                </div>
                <div className="min-w-0">
                  <h3 className="font-editorial text-2xl text-[#3A0A16]">
                    {ch.name}{' '}
                    {ch.nickname && (
                      <span className="text-base font-normal text-[#A8731A]">
                        ({ch.nickname})
                      </span>
                    )}
                  </h3>
                  <p className="text-sm font-medium text-[#7A1628]">{ch.roleEs}</p>
                  {showAll && (
                    <p className="mt-0.5 text-sm text-[#551020]/85">{ch.roleHy}</p>
                  )}
                </div>
              </button>

              <div
                onClick={() => toggleChar(ch.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleChar(ch.id);
                  }
                }}
                className="cursor-pointer space-y-4 p-5 text-base"
              >
                <div>
                  <p className="text-xs font-semibold text-[#A8731A]">Carácter</p>
                  <p className="mt-1 text-[#2A0B12]">{ch.personalityEs}</p>
                  {showAll && (
                    <p className="mt-1 text-[#551020]/90">{ch.personalityHy}</p>
                  )}
                </div>

                <div>
                  <p className="text-xs font-semibold text-[#A8731A]">Relaciones</p>
                  <p className="mt-1 text-[#2A0B12]">{ch.relationshipsEs}</p>
                  {showAll && (
                    <p className="mt-1 text-[#551020]/90">{ch.relationshipsHy}</p>
                  )}
                </div>

                <div className="rounded-xl border border-[#7A1628]/12 bg-[#FAF3E6]/75 p-4">
                  <p className="text-xs font-semibold text-[#7A1628]">
                    Capítulo {focusCap}
                  </p>
                  <p className="mt-1 text-[#2A0B12]">
                    {focusCap === 29 ? ch.cap29RoleEs : ch.cap30RoleEs}
                  </p>
                  {showAll && (
                    <p className="mt-1.5 text-[#551020]/90">
                      {focusCap === 29 ? ch.cap29RoleHy : ch.cap30RoleHy}
                    </p>
                  )}
                </div>

                {!showAll && (
                  <p className="text-xs font-medium text-[#A8731A]">
                    Tocá el texto en español para abrir la traducción al armenio →
                  </p>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

/* ==================== FAVORITOS ==================== */

interface FavoritosViewProps {
  favoriteLineIds: string[];
  favoriteVocabIds: string[];
  onToggleFavoriteLine: (id: string) => void;
  onToggleFavoriteVocab: (id: string) => void;
  onWatchScene: (episode: EpisodeId, start: number) => void;
}

export function FavoritosView({
  favoriteLineIds,
  favoriteVocabIds,
  onToggleFavoriteLine,
  onToggleFavoriteVocab,
  onWatchScene
}: FavoritosViewProps) {
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const toggleReveal = (id: string) =>
    setRevealed((prev) => ({ ...prev, [id]: !prev[id] }));

  const savedLines = useMemo(() => {
    const all = [...SUBTITLES_BY_EPISODE[29], ...SUBTITLES_BY_EPISODE[30]];
    return all.filter((l) => favoriteLineIds.includes(l.id));
  }, [favoriteLineIds]);

  const savedVocab = useMemo(
    () => ALL_VOCAB.filter((v) => favoriteVocabIds.includes(v.id)),
    [favoriteVocabIds]
  );

  return (
    <div className="space-y-10">
      <div className="border-b border-[#7A1628]/15 pb-5">
        <p className="text-xs font-medium text-[#A8731A]">
          Tu colección personal · Tocá cada frase en español para ver la traducción
        </p>
        <h2 className="mt-1 font-editorial text-3xl text-[#3A0A16]">
          Favoritos
        </h2>
        <p className="mt-1 text-sm text-[#551020]/80 tabular-nums">
          {savedLines.length} réplicas guardadas · {savedVocab.length} expresiones del vocabulario
        </p>
      </div>

      {/* Saved Subtitle Lines */}
      <section className="space-y-4">
        <h3 className="font-editorial text-2xl text-[#3A0A16]">
          Réplicas de los capítulos ({savedLines.length})
        </h3>
        {savedLines.length === 0 ? (
          <div className="rounded-2xl border border-[#7A1628]/15 bg-[#FFFDF8] p-8 text-center text-sm text-[#7A1628]/75">
            Todavía no guardaste réplicas. Tocá el ícono de marcador en los subtítulos o en la transcripción.
          </div>
        ) : (
          <div className="divide-y divide-[#7A1628]/10 overflow-hidden rounded-2xl border border-[#7A1628]/15 bg-[#FFFDF8]">
            {savedLines.map((line) => {
              const open = Boolean(revealed[line.id]);
              return (
                <div
                  key={line.id}
                  className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center sm:px-6"
                >
                  <button
                    type="button"
                    onClick={() => toggleReveal(line.id)}
                    className="min-w-0 flex-1 text-left"
                  >
                    <p className="font-mono text-xs text-[#A8731A] tabular-nums">
                      Capítulo {line.episode} · {line.timecode}
                    </p>
                    <p className="mt-1 font-editorial text-xl text-[#2A0B12] hover:text-[#7A1628]">
                      {line.es}
                    </p>
                    {open && (
                      <p className="mt-1 text-base text-[#7A1628]">{line.hy}</p>
                    )}
                  </button>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onWatchScene(line.episode, line.start)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#7A1628] px-3.5 py-2 text-xs font-semibold text-[#FAF3E6] hover:bg-[#551020] whitespace-nowrap shrink-0"
                    >
                      <Play className="h-3.5 w-3.5 fill-current" />
                      <span>Ver escena</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleFavoriteLine(line.id)}
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#7A1628]/20 text-[#7A1628] hover:bg-[#FAF3E6]"
                      aria-label="Quitar de favoritos"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Saved Vocabulary */}
      <section className="space-y-4">
        <h3 className="font-editorial text-2xl text-[#3A0A16]">
          Expresiones y palabras ({savedVocab.length})
        </h3>
        {savedVocab.length === 0 ? (
          <div className="rounded-2xl border border-[#7A1628]/15 bg-[#FFFDF8] p-8 text-center text-sm text-[#7A1628]/75">
            Guardá palabras desde Vocabulario o Tarjetas para repasarlas aquí.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {savedVocab.map((v) => {
              const open = Boolean(revealed[v.id]);
              return (
                <div
                  key={v.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#7A1628]/15 bg-[#FFFDF8] p-5"
                >
                  <button
                    type="button"
                    onClick={() => toggleReveal(v.id)}
                    className="block w-full text-left"
                  >
                    <p className="font-mono text-xs text-[#A8731A] tabular-nums">
                      Cap. {v.episode} · {v.timecode}
                    </p>
                    <p className="mt-1 font-editorial text-2xl text-[#3A0A16] hover:text-[#7A1628]">
                      {v.es}
                    </p>
                    {open ? (
                      <div className="mt-2 space-y-1">
                        <p className="text-base font-semibold text-[#7A1628]">{v.hy}</p>
                        <p className="text-sm text-[#2A0B12]/80">{v.explanationHy}</p>
                      </div>
                    ) : (
                      <p className="mt-1.5 text-xs text-[#A8731A]">
                        Tocá para ver la traducción al armenio →
                      </p>
                    )}
                  </button>
                  <div className="mt-4 flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => onWatchScene(v.episode, v.start)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7A1628] hover:underline"
                    >
                      <Play className="h-3.5 w-3.5 fill-current" />
                      <span>Ver escena</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleFavoriteVocab(v.id)}
                      className="text-xs text-[#7A1628]/75 hover:text-[#7A1628]"
                    >
                      Quitar
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

/* ==================== MI PROGRESO ==================== */

interface ProgresoViewProps {
  progress: UserProgress;
  onResumeEpisode: (episode: EpisodeId, start: number) => void;
  onResetProgress: () => void;
}

export function ProgresoView({
  progress,
  onResumeEpisode,
  onResetProgress
}: ProgresoViewProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  const cap29Pct = computeEpisodeCompletion(
    29,
    progress,
    VOCAB_BY_EPISODE[29].length,
    COMPREHENSION_BY_EPISODE[29].length
  );
  const cap30Pct = computeEpisodeCompletion(
    30,
    progress,
    VOCAB_BY_EPISODE[30].length,
    COMPREHENSION_BY_EPISODE[30].length
  );

  const quizCorrect = Object.values(progress.comprehensionAnswers).filter((a) => a.correct).length;
  const quizTotal = Object.keys(progress.comprehensionAnswers).length;

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#7A1628]/15 pb-5">
        <div>
          <p className="text-xs font-medium text-[#A8731A]">
            Guardado automáticamente en tu navegador
          </p>
          <h2 className="mt-1 font-editorial text-3xl text-[#3A0A16]">
            Mi progreso
          </h2>
        </div>

        <div>
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#7A1628]/25 bg-white px-3.5 py-2 text-xs font-medium text-[#7A1628] hover:bg-[#FAF3E6] whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reiniciar progreso</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                }}
                className="rounded-lg bg-[#961E33] px-3.5 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0"
              >
                Confirmar
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-lg border border-[#7A1628]/20 bg-white px-3.5 py-2 text-xs font-medium text-[#551020] whitespace-nowrap shrink-0"
              >
                Cancelar
              </button>
            </div>
          )}
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { labelEs: 'Puntos totales', val: progress.points },
          {
            labelEs: 'Palabras aprendidas',
            val: `${progress.learnedVocabIds.length} / ${ALL_VOCAB.length}`
          },
          {
            labelEs: 'Réplicas exploradas',
            val: progress.viewedSubtitles.length
          },
          {
            labelEs: 'Comprensión correcta',
            val: `${quizCorrect} / ${Math.max(quizTotal, 50)}`
          }
        ].map((kpi) => (
          <div
            key={kpi.labelEs}
            className="rounded-2xl border border-[#7A1628]/15 bg-[#FFFDF8] p-5"
          >
            <p className="text-xs font-medium text-[#A8731A]">{kpi.labelEs}</p>
            <p className="mt-3 font-editorial text-3xl font-bold text-[#3A0A16] tabular-nums">
              {kpi.val}
            </p>
          </div>
        ))}
      </div>

      {/* Episode completion cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {([
          [29, cap29Pct],
          [30, cap30Pct]
        ] as [EpisodeId, number][]).map(([ep, pct]) => (
          <div
            key={ep}
            className="rounded-2xl border border-[#7A1628]/15 bg-[#FFFDF8] p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#A8731A]">
                  Capítulo {ep}
                </p>
                <h3 className="mt-1 font-editorial text-xl text-[#3A0A16]">
                  {EPISODES[ep].titleEs}
                </h3>
                <p className="mt-1 font-mono text-xs text-[#551020]/75 tabular-nums">
                  Último momento visto: {formatTime(progress.lastTime[ep] || 0)}
                </p>
              </div>
              <span className="font-editorial text-3xl font-bold text-[#7A1628] tabular-nums">
                {pct}%
              </span>
            </div>

            <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-[#F2E4CC]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#7A1628] to-[#C88E26] transition-all"
                style={{ width: `${pct}%` }}
              />
            </div>

            <button
              type="button"
              onClick={() => onResumeEpisode(ep, progress.lastTime[ep] || 0)}
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#7A1628] px-4 py-2 text-xs font-semibold text-[#FAF3E6] hover:bg-[#551020]"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>Continuar desde {formatTime(progress.lastTime[ep] || 0)}</span>
            </button>
          </div>
        ))}
      </div>

      {/* Achievements */}
      <section className="space-y-4">
        <h3 className="font-editorial text-2xl text-[#3A0A16]">
          Logros ({progress.unlockedAchievements.length} / {ACHIEVEMENTS.length})
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ACHIEVEMENTS.map((ach) => {
            const unlocked = progress.unlockedAchievements.includes(ach.id);
            return (
              <div
                key={ach.id}
                className={`rounded-2xl border p-5 transition-colors ${
                  unlocked
                    ? 'border-[#C88E26] bg-gradient-to-b from-[#FAF3E6] to-[#FFFDF8]'
                    : 'border-[#7A1628]/12 bg-[#FFFDF8]/60 opacity-65'
                }`}
              >
                <div className="flex items-center justify-between">
                  <Award
                    className={`h-6 w-6 ${unlocked ? 'text-[#C88E26]' : 'text-[#7A1628]/35'}`}
                  />
                  <span className="text-xs font-medium text-[#7A1628]">
                    {unlocked ? 'Desbloqueado' : 'Pendiente'}
                  </span>
                </div>
                <p className="mt-3 font-editorial text-lg text-[#3A0A16]">{ach.titleEs}</p>
                <p className="mt-2 text-xs leading-relaxed text-[#551020]/80">{ach.descEs}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Games Best Scores */}
      <section className="space-y-4">
        <h3 className="font-editorial text-2xl text-[#3A0A16]">
          Mejores puntajes en juegos
        </h3>
        {Object.keys(progress.gameBestScores).length === 0 ? (
          <p className="text-sm text-[#551020]/75">
            Jugá en la sección Juegos para registrar tus puntajes máximos.
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {Object.entries(progress.gameBestScores).map(([gameKey, score]) => (
              <div
                key={gameKey}
                className="rounded-xl border border-[#7A1628]/15 bg-[#FFFDF8] p-4"
              >
                <p className="text-xs font-medium text-[#A8731A]">{gameKey}</p>
                <p className="mt-1 font-editorial text-2xl font-bold text-[#3A0A16] tabular-nums">
                  {score} pts
                </p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
