import { useMemo, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Play,
  RotateCw,
  Shuffle
} from 'lucide-react';
import type { EpisodeId, FlashcardStatus, VocabItem } from './types';
import { ALL_VOCAB, VOCAB_CATEGORY_LABELS } from './vocabularyData';

interface FlashcardsViewProps {
  flashcardStatus: Record<string, FlashcardStatus>;
  favoriteVocabIds: string[];
  onSetStatus: (vocabId: string, status: FlashcardStatus) => void;
  onToggleFavoriteVocab: (vocabId: string) => void;
  onWatchScene: (episode: EpisodeId, start: number) => void;
}

type DeckFilter = 'all' | 'known' | 'review' | 'favorites';

export default function FlashcardsView({
  flashcardStatus,
  favoriteVocabIds,
  onSetStatus,
  onToggleFavoriteVocab,
  onWatchScene
}: FlashcardsViewProps) {
  const [epFilter, setEpFilter] = useState<'all' | EpisodeId>('all');
  const [deckFilter, setDeckFilter] = useState<DeckFilter>('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [shuffleSeed, setShuffleSeed] = useState(0);

  const deck = useMemo(() => {
    const filtered = ALL_VOCAB.filter((item) => {
      if (epFilter !== 'all' && item.episode !== epFilter) return false;
      const st = flashcardStatus[item.id] || 'unseen';
      if (deckFilter === 'known') return st === 'known';
      if (deckFilter === 'review') return st === 'review';
      if (deckFilter === 'favorites') return favoriteVocabIds.includes(item.id);
      return true;
    });

    if (shuffleSeed === 0) return filtered;
    const copy = [...filtered];
    let seed = shuffleSeed;
    for (let i = copy.length - 1; i > 0; i--) {
      seed = (seed * 9301 + 49297) % 233280;
      const j = seed % (i + 1);
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }, [epFilter, deckFilter, flashcardStatus, favoriteVocabIds, shuffleSeed]);

  const safeIndex = deck.length > 0 ? Math.min(currentIndex, deck.length - 1) : 0;
  const card: VocabItem | null = deck.length > 0 ? deck[safeIndex] : null;

  const knownCount = ALL_VOCAB.filter((v) => flashcardStatus[v.id] === 'known').length;
  const reviewCount = ALL_VOCAB.filter((v) => flashcardStatus[v.id] === 'review').length;

  const goNext = () => {
    if (deck.length === 0) return;
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % deck.length);
  };

  const goPrev = () => {
    if (deck.length === 0) return;
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + deck.length) % deck.length);
  };

  const handleMark = (status: FlashcardStatus) => {
    if (!card) return;
    onSetStatus(card.id, status);
    if (deck.length > 1) {
      setIsFlipped(false);
      setCurrentIndex((prev) => (prev + 1) % deck.length);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#7A1628]/15 pb-5">
        <div>
          <p className="text-xs font-medium text-[#A8731A]">
            Tarjetas de memoria
          </p>
          <h2 className="mt-1 font-editorial text-3xl text-[#3A0A16]">
            Tarjetas interactivas
          </h2>
          <p className="mt-1 text-sm text-[#551020]/80">
            Tocá la tarjeta para darla vuelta y ver la traducción al armenio del vocabulario real de los capítulos 29 y 30.
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs text-[#551020] tabular-nums">
          <span>Lo sé: <strong>{knownCount}</strong></span>
          <span aria-hidden="true">·</span>
          <span>Repasar: <strong>{reviewCount}</strong></span>
          <span aria-hidden="true">·</span>
          <span>Favoritos: <strong>{favoriteVocabIds.length}</strong></span>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1 rounded-xl bg-[#F2E4CC] p-1">
          {(
            [
              ['all', 'Todos'],
              [29, 'Capítulo 29'],
              [30, 'Capítulo 30']
            ] as const
          ).map(([val, label]) => (
            <button
              key={String(val)}
              type="button"
              onClick={() => {
                setEpFilter(val);
                setCurrentIndex(0);
                setIsFlipped(false);
              }}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                epFilter === val
                  ? 'bg-[#7A1628] text-[#FAF3E6] shadow-sm'
                  : 'text-[#551020] hover:bg-white/60'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex flex-wrap items-center gap-1 rounded-xl bg-[#F2E4CC] p-1">
            {(
              [
                ['all', 'Todas'],
                ['known', 'Lo sé'],
                ['review', 'Repasar'],
                ['favorites', 'Favoritos']
              ] as [DeckFilter, string][]
            ).map(([val, label]) => (
              <button
                key={val}
                type="button"
                onClick={() => {
                  setDeckFilter(val);
                  setCurrentIndex(0);
                  setIsFlipped(false);
                }}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  deckFilter === val
                    ? 'bg-white text-[#3A0A16] shadow-sm'
                    : 'text-[#551020]/80 hover:text-[#3A0A16]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              setShuffleSeed((s) => s + 1);
              setCurrentIndex(0);
              setIsFlipped(false);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#7A1628]/20 bg-white px-3.5 py-2 text-xs font-medium text-[#551020] hover:bg-[#FAF3E6] whitespace-nowrap shrink-0"
          >
            <Shuffle className="h-3.5 w-3.5" />
            <span>Mezclar</span>
          </button>
        </div>
      </div>

      {/* 3D Flashcard Stage */}
      {!card ? (
        <div className="rounded-2xl border border-[#7A1628]/15 bg-[#FFFDF8] p-12 text-center">
          <p className="font-editorial text-xl text-[#3A0A16]">
            No hay tarjetas en esta categoría todavía.
          </p>
          <button
            type="button"
            onClick={() => setDeckFilter('all')}
            className="mt-4 rounded-lg bg-[#7A1628] px-5 py-2.5 text-sm font-semibold text-[#FAF3E6] hover:bg-[#551020]"
          >
            Ver todas las tarjetas
          </button>
        </div>
      ) : (
        <div className="mx-auto max-w-2xl space-y-5">
          <div className="flex items-center justify-between text-xs text-[#7A1628]/80 tabular-nums">
            <span>
              Tarjeta {safeIndex + 1} de {deck.length}
            </span>
            <span>
              Capítulo {card.episode} · {VOCAB_CATEGORY_LABELS[card.category].es}
            </span>
          </div>

          <div
            className="flashcard-scene h-[370px] w-full cursor-pointer sm:h-[390px]"
            onClick={() => setIsFlipped((f) => !f)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setIsFlipped((f) => !f);
              }
            }}
          >
            <div className={`flashcard-inner ${isFlipped ? 'is-flipped' : ''}`}>
              {/* FRONT */}
              <div className="flashcard-face flex flex-col justify-between rounded-2xl border border-[#E0AC43]/45 bg-gradient-to-br from-[#3A0A16] via-[#4D0F1F] to-[#24060D] p-7 text-[#FAF3E6] shadow-xl sm:p-9">
                <div>
                  <div className="film-strip-edge mb-4 h-1.5 w-full opacity-55" />
                  <div className="flex items-center justify-between text-xs text-[#F3C969]">
                    <span>Español</span>
                    <span className="font-mono tabular-nums">Cap. {card.episode} · {card.timecode}</span>
                  </div>
                </div>

                <div className="my-auto text-center">
                  <p className="font-editorial text-3xl leading-tight text-[#FAF3E6] sm:text-4xl">
                    {card.es}
                  </p>
                  <p className="mt-4 text-xs text-[#F3C969]/80">
                    {VOCAB_CATEGORY_LABELS[card.category].es}
                  </p>
                </div>

                <div className="flex items-center justify-center gap-2 text-xs text-[#F3C969]">
                  <RotateCw className="h-3.5 w-3.5" />
                  <span>Tocá para ver la traducción al armenio</span>
                </div>
              </div>

              {/* BACK */}
              <div className="flashcard-face flashcard-back flex flex-col justify-between rounded-2xl border border-[#7A1628]/25 bg-[#FFFDF8] p-7 text-[#2A0B12] shadow-xl sm:p-8">
                <div>
                  <div className="flex items-center justify-between text-xs text-[#A8731A]">
                    <span>Traducción al armenio</span>
                    <span className="font-mono tabular-nums">Cap. {card.episode} · {card.timecode}</span>
                  </div>
                  <p className="mt-2 font-editorial text-2xl font-bold text-[#7A1628] sm:text-3xl">
                    {card.hy}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#2A0B12]/85">
                    {card.explanationHy}
                  </p>
                </div>

                <div className="rounded-xl border border-[#7A1628]/12 bg-[#FAF3E6] p-4">
                  <p className="text-xs font-semibold text-[#7A1628]">
                    Ejemplo de la serie
                  </p>
                  <p className="mt-1 font-editorial text-base text-[#2A0B12]">«{card.exampleEs}»</p>
                  <p className="mt-1 text-sm text-[#551020]/85">{card.exampleHy}</p>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onWatchScene(card.episode, card.start);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7A1628] hover:underline"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    <span>Ver escena ({card.timecode})</span>
                  </button>
                  <span className="text-xs text-[#7A1628]/60">Tocá para volver</span>
                </div>
              </div>
            </div>
          </div>

          {/* Learning Category Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={goPrev}
              className="inline-flex h-11 items-center gap-1.5 rounded-xl border border-[#7A1628]/20 bg-white px-4 text-sm font-medium text-[#551020] hover:bg-[#F2E4CC] whitespace-nowrap shrink-0"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>Anterior</span>
            </button>

            <div className="flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => handleMark('known')}
                className={`inline-flex h-11 items-center gap-2 rounded-xl border px-4 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  flashcardStatus[card.id] === 'known'
                    ? 'border-[#1E6B47] bg-[#1E6B47] text-white'
                    : 'border-[#1E6B47]/35 bg-[#1E6B47]/10 text-[#175437] hover:bg-[#1E6B47] hover:text-white'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>Lo sé</span>
              </button>

              <button
                type="button"
                onClick={() => handleMark('review')}
                className={`inline-flex h-11 items-center gap-2 rounded-xl border px-4 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  flashcardStatus[card.id] === 'review'
                    ? 'border-[#D46522] bg-[#D46522] text-white'
                    : 'border-[#D46522]/35 bg-[#D46522]/10 text-[#9C4410] hover:bg-[#D46522] hover:text-white'
                }`}
              >
                <RotateCw className="h-4 w-4" />
                <span>Necesito repasar</span>
              </button>

              <button
                type="button"
                onClick={() => onToggleFavoriteVocab(card.id)}
                className={`inline-flex h-11 items-center gap-2 rounded-xl border px-4 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  favoriteVocabIds.includes(card.id)
                    ? 'border-[#C88E26] bg-[#C88E26] text-[#24060D]'
                    : 'border-[#C88E26]/40 bg-[#C88E26]/10 text-[#7A510F] hover:bg-[#C88E26] hover:text-[#24060D]'
                }`}
              >
                <Bookmark
                  className={`h-4 w-4 ${favoriteVocabIds.includes(card.id) ? 'fill-current' : ''}`}
                />
                <span>Favorito</span>
              </button>
            </div>

            <button
              type="button"
              onClick={goNext}
              className="inline-flex h-11 items-center gap-1.5 rounded-xl border border-[#7A1628]/20 bg-white px-4 text-sm font-medium text-[#551020] hover:bg-[#F2E4CC] whitespace-nowrap shrink-0"
            >
              <span>Siguiente</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
