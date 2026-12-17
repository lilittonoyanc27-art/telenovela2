import { useEffect, useMemo, useState } from 'react';
import { BookOpen, Bookmark, Play, RotateCcw, Sparkles, X } from 'lucide-react';
import type { SubtitleLine } from './types';
import { cleanToken, lookupSpanishWord, type WordLookupResult } from './wordDictionary';

interface SubtitleModalProps {
  line: SubtitleLine | null;
  initialWord?: string | null;
  isFavorite: boolean;
  onToggleFavorite: (lineId: string) => void;
  onReplayLine: (line: SubtitleLine) => void;
  onClose: () => void;
}

function inferFallbackGrammar(es: string): string {
  if (/^¿/.test(es)) {
    return 'Oración interrogativa — Հարցական նախադասություն. իսպաներենում հարցական նշանը դրվում է և՛ սկզբում (¿), և՛ վերջում (?)։';
  }
  if (/^¡/.test(es)) {
    return 'Oración exclamativa — Բացականչական նախադասություն. իսպաներենում բացականչական նշանը դրվում է երկու կողմից (¡...!)։';
  }
  if (/\bno\b/i.test(es)) {
    return 'Negación en español — Ժխտական կառույց. «no» մասնիկը միշտ դրվում է խոնարհված բայից կամ դերանունից անմիջապես առաջ։';
  }
  return 'Estructura conversacional rioplatense — Բնական արգենտինյան առօրյա խոսք. սեղմիր ցանկացած բառի վրա՝ նրա առանձին թարգմանությունը տեսնելու համար։';
}

export default function SubtitleModal({
  line,
  initialWord,
  isFavorite,
  onToggleFavorite,
  onReplayLine,
  onClose
}: SubtitleModalProps) {
  const [selectedWord, setSelectedWord] = useState<WordLookupResult | null>(null);

  useEffect(() => {
    if (!line) {
      setSelectedWord(null);
      return;
    }
    if (initialWord && cleanToken(initialWord)) {
      setSelectedWord(lookupSpanishWord(initialWord));
    } else {
      setSelectedWord(null);
    }
  }, [line, initialWord]);

  useEffect(() => {
    if (!line) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [line, onClose]);

  const tokens = useMemo(() => {
    if (!line) return [];
    return line.es.split(/\s+/).filter(Boolean);
  }, [line]);

  if (!line) return null;

  const grammarText = line.grammar || inferFallbackGrammar(line.es);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A0409]/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="subtitle-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-[#E0AC43]/40 bg-[#FFFDF8] text-[#2A0B12] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top film-strip bar */}
        <div className="bg-[#3A0A16] px-6 py-4 text-[#FAF3E6]">
          <div className="film-strip-edge mb-3 h-1.5 w-full opacity-70" />
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-[#F3C969] tabular-nums">
              <span>Capítulo {line.episode}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono">{line.timecode}</span>
              <span aria-hidden="true">·</span>
              <span>Traducción y análisis</span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="flex h-9 w-9 items-center justify-center rounded-lg text-[#FAF3E6]/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-[#F3C969]"
              aria-label="Cerrar"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="max-h-[75vh] space-y-6 overflow-y-auto p-6 cinema-scroll">
          {/* Original Spanish with clickable words */}
          <div>
            <p className="mb-2 text-xs font-medium text-[#7A1628]">
              Español · Tocá cualquier palabra para traducirla al armenio
            </p>
            <div
              id="subtitle-modal-title"
              className="flex flex-wrap gap-x-2 gap-y-2 rounded-xl border border-[#7A1628]/15 bg-[#FAF3E6] p-5 font-editorial text-2xl leading-relaxed text-[#2A0B12] sm:text-3xl"
            >
              {tokens.map((tok, idx) => {
                const cleaned = cleanToken(tok);
                const isSelected =
                  selectedWord &&
                  cleaned.toLowerCase() === selectedWord.word.toLowerCase();
                return (
                  <button
                    key={`${tok}-${idx}`}
                    type="button"
                    onClick={() => cleaned && setSelectedWord(lookupSpanishWord(tok))}
                    className={`rounded-md px-1.5 py-0.5 transition-colors focus-visible:outline-2 focus-visible:outline-[#7A1628] ${
                      isSelected
                        ? 'bg-[#7A1628] text-[#FAF3E6]'
                        : 'hover:bg-[#E0AC43]/30 hover:text-[#551020]'
                    }`}
                  >
                    {tok}
                  </button>
                );
              })}
            </div>
            {line.unclear && (
              <p className="mt-2 text-xs text-[#A8731A]">
                Nota: Fragmento de audio poco claro o musical en la grabación original.
              </p>
            )}
          </div>

          {/* Clicked word instant dictionary box */}
          {selectedWord && (
            <div className="rounded-xl border border-[#C88E26]/40 bg-[#FAF3E6]/90 p-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#A8731A]">
                    <span>Palabra seleccionada</span>
                    {selectedWord.posHy && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{selectedWord.posHy}</span>
                      </>
                    )}
                  </div>
                  <p className="mt-1 text-xl font-semibold text-[#551020]">
                    {selectedWord.word}{' '}
                    <span className="font-normal text-[#2A0B12]">— {selectedWord.hy}</span>
                  </p>
                  {selectedWord.noteHy && (
                    <p className="mt-1 text-base text-[#551020]/85">{selectedWord.noteHy}</p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedWord(null)}
                  className="rounded-md p-1 text-[#7A1628]/70 hover:bg-[#7A1628]/10 hover:text-[#7A1628]"
                  aria-label="Cerrar palabra"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {/* Full Armenian Translation */}
          <div>
            <p className="mb-1.5 text-xs font-medium text-[#7A1628]">
              Traducción al armenio
            </p>
            <p className="text-xl font-medium leading-relaxed text-[#24060D] sm:text-2xl">
              {line.hy}
            </p>
          </div>

          {/* Expressions & Lexical Notes */}
          {line.note && (
            <div className="border-t border-[#7A1628]/12 pt-4">
              <div className="mb-1.5 flex items-center gap-2 text-xs font-semibold text-[#A8731A]">
                <Sparkles className="h-4 w-4 shrink-0" />
                <span>Expresiones y vocabulario</span>
              </div>
              <p className="text-base leading-relaxed text-[#2A0B12]/90">{line.note}</p>
            </div>
          )}

          {/* Grammar Explanation */}
          <div className="border-t border-[#7A1628]/12 pt-4">
            <div className="mb-1.5 flex items-center gap-2 text-xs font-semibold text-[#7A1628]">
              <BookOpen className="h-4 w-4 shrink-0" />
              <span>Gramática</span>
            </div>
            <p className="text-base leading-relaxed text-[#2A0B12]/90">{grammarText}</p>
          </div>
        </div>

        {/* Footer actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#7A1628]/15 bg-[#FAF3E6] px-6 py-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onReplayLine(line)}
              className="inline-flex items-center gap-2 rounded-lg border border-[#7A1628]/25 bg-white px-4 py-2 text-sm font-medium text-[#551020] transition-colors hover:bg-[#F2E4CC] whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Escuchar de nuevo</span>
            </button>
            <button
              type="button"
              onClick={() => onToggleFavorite(line.id)}
              className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                isFavorite
                  ? 'border-[#C88E26] bg-[#C88E26]/15 text-[#7A1628]'
                  : 'border-[#7A1628]/25 bg-white text-[#551020] hover:bg-[#F2E4CC]'
              }`}
            >
              <Bookmark className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} />
              <span>{isFavorite ? 'En favoritos' : 'Guardar'}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 rounded-lg bg-[#7A1628] px-5 py-2 text-sm font-semibold text-[#FAF3E6] transition-colors hover:bg-[#551020] whitespace-nowrap shrink-0"
          >
            <Play className="h-4 w-4" />
            <span>Continuar video</span>
          </button>
        </div>
      </div>
    </div>
  );
}
