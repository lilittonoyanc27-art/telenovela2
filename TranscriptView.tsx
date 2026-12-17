import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bookmark,
  Eye,
  EyeOff,
  Play,
  Search,
  Sparkles,
  Volume2,
  X
} from 'lucide-react';
import type { EpisodeId, SubtitleLine } from './types';

interface TranscriptViewProps {
  episode: EpisodeId;
  subtitles: SubtitleLine[];
  activeLineId?: string | null;
  favoriteLineIds: string[];
  compactMode?: boolean;
  onJumpToLine: (episode: EpisodeId, start: number) => void;
  onInspectLine: (line: SubtitleLine) => void;
  onToggleFavorite: (lineId: string) => void;
}

export default function TranscriptView({
  episode,
  subtitles,
  activeLineId,
  favoriteLineIds,
  compactMode = false,
  onJumpToLine,
  onInspectLine,
  onToggleFavorite
}: TranscriptViewProps) {
  const [query, setQuery] = useState('');
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [showAllArmenian, setShowAllArmenian] = useState(false);
  const [autoScroll, setAutoScroll] = useState(true);
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  const listRef = useRef<HTMLDivElement | null>(null);
  const rowRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return subtitles.filter((line) => {
      if (onlyFavorites && !favoriteLineIds.includes(line.id)) return false;
      if (!q) return true;
      return (
        line.es.toLowerCase().includes(q) ||
        line.hy.toLowerCase().includes(q) ||
        line.timecode.includes(q)
      );
    });
  }, [subtitles, query, onlyFavorites, favoriteLineIds]);

  // Smooth auto-scroll to active subtitle line inside the transcript container
  useEffect(() => {
    if (!autoScroll || !activeLineId || query.trim().length > 0) return;
    const row = rowRefs.current[activeLineId];
    const container = listRef.current;
    if (row && container) {
      const targetTop =
        row.offsetTop - container.offsetTop - container.clientHeight / 2 + row.clientHeight / 2;
      container.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
    }
  }, [activeLineId, autoScroll, query]);

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-[#7A1628]/15 bg-[#FFFDF8] shadow-sm">
      {/* Toolbar */}
      <div className="border-b border-[#7A1628]/12 bg-[#FAF3E6] p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-editorial text-xl text-[#3A0A16]">
              Transcripción completa (Cap. {episode})
            </h3>
            <p className="mt-0.5 text-xs text-[#7A1628]/80 tabular-nums">
              {filtered.length} / {subtitles.length} réplicas · Tocá cualquier frase para ver la traducción al armenio
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setAutoScroll((a) => !a)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                autoScroll
                  ? 'border-[#7A1628] bg-[#7A1628] text-[#FAF3E6]'
                  : 'border-[#7A1628]/20 bg-white text-[#551020] hover:bg-[#F2E4CC]'
              }`}
            >
              {autoScroll ? 'Auto-scroll: sí' : 'Auto-scroll: no'}
            </button>

            <button
              type="button"
              onClick={() => setShowAllArmenian((s) => !s)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                showAllArmenian
                  ? 'border-[#C88E26] bg-[#C88E26] text-[#24060D]'
                  : 'border-[#7A1628]/20 bg-white text-[#551020] hover:bg-[#F2E4CC]'
              }`}
            >
              {showAllArmenian ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
              <span>{showAllArmenian ? 'Ocultar armenio' : 'Ver armenio'}</span>
            </button>

            <button
              type="button"
              onClick={() => setOnlyFavorites((f) => !f)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                onlyFavorites
                  ? 'border-[#7A1628] bg-[#7A1628]/10 text-[#7A1628]'
                  : 'border-[#7A1628]/20 bg-white text-[#551020] hover:bg-[#F2E4CC]'
              }`}
            >
              <Bookmark className={`h-3.5 w-3.5 ${onlyFavorites ? 'fill-current' : ''}`} />
              <span>Favoritos</span>
            </button>
          </div>
        </div>

        {/* Search input */}
        <div className="relative mt-3">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#7A1628]/60" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar en español o por tiempo (ej. 14:42, secreto, bárbaro)..."
            className="w-full rounded-xl border border-[#7A1628]/20 bg-white py-2.5 pr-10 pl-10 text-sm text-[#2A0B12] placeholder:text-[#7A1628]/45 focus:border-[#7A1628] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="absolute top-1/2 right-3 -translate-y-1/2 rounded p-1 text-[#7A1628]/60 hover:text-[#7A1628]"
              aria-label="Limpiar búsqueda"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Scrollable full transcript list */}
      <div
        ref={listRef}
        className={`divide-y divide-[#7A1628]/10 overflow-y-auto cinema-scroll ${
          compactMode ? 'max-h-[540px]' : 'max-h-[72vh]'
        }`}
      >
        {filtered.length === 0 ? (
          <div className="p-10 text-center text-sm text-[#7A1628]/75">
            No se encontraron réplicas con ese criterio.
          </div>
        ) : (
          filtered.map((line) => {
            const isActive = activeLineId === line.id;
            const isFav = favoriteLineIds.includes(line.id);
            const isRevealed = showAllArmenian || Boolean(revealedIds[line.id]);

            return (
              <div
                key={line.id}
                ref={(el) => {
                  rowRefs.current[line.id] = el;
                }}
                className={`flex flex-col gap-2 px-4 py-3.5 transition-colors sm:flex-row sm:items-start sm:gap-4 sm:px-5 ${
                  isActive ? 'bg-[#F3C969]/25' : 'hover:bg-[#FAF3E6]/75'
                }`}
              >
                {/* Timecode jump button */}
                <button
                  type="button"
                  onClick={() => onJumpToLine(line.episode, line.start)}
                  className="inline-flex items-center gap-1.5 self-start rounded-md border border-[#7A1628]/20 bg-[#FAF3E6] px-2.5 py-1 font-mono text-xs font-semibold text-[#7A1628] tabular-nums transition-colors hover:bg-[#7A1628] hover:text-[#FAF3E6] whitespace-nowrap shrink-0"
                  title="Ir a este momento del video"
                >
                  <Play className="h-3 w-3 fill-current" />
                  <span>{line.timecode}</span>
                </button>

                {/* Spanish + click-to-reveal Armenian */}
                <div className="min-w-0 flex-1">
                  <button
                    type="button"
                    onClick={() => toggleReveal(line.id)}
                    className="block w-full text-left text-base font-medium leading-relaxed text-[#2A0B12] transition-colors hover:text-[#7A1628] sm:text-lg"
                    title="Tocá para ver u ocultar la traducción al armenio"
                  >
                    {line.es}
                  </button>

                  {isRevealed && (
                    <div className="mt-1.5 space-y-1 border-t border-[#7A1628]/10 pt-1.5">
                      <p className="text-base leading-relaxed text-[#551020]">
                        {line.hy}
                      </p>
                      {line.note && (
                        <p className="text-sm text-[#7A1628]/80">{line.note}</p>
                      )}
                    </div>
                  )}
                </div>

                {/* Row actions */}
                <div className="flex items-center gap-1.5 self-end sm:self-start shrink-0">
                  <button
                    type="button"
                    onClick={() => onJumpToLine(line.episode, line.start)}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#7A1628]/15 bg-white text-[#551020] transition-colors hover:bg-[#F2E4CC]"
                    title="Escuchar fragmento original"
                    aria-label="Escuchar fragmento"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onInspectLine(line)}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#7A1628]/15 bg-white text-[#A8731A] transition-colors hover:bg-[#F2E4CC]"
                    title="Ver gramática y palabras"
                    aria-label="Analizar frase"
                  >
                    <Sparkles className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleFavorite(line.id)}
                    className={`flex h-8 w-8 items-center justify-center rounded-lg border transition-colors ${
                      isFav
                        ? 'border-[#C88E26] bg-[#C88E26]/15 text-[#7A1628]'
                        : 'border-[#7A1628]/15 bg-white text-[#551020]/70 hover:bg-[#F2E4CC]'
                    }`}
                    title="Guardar en favoritos"
                    aria-label="Favorito"
                  >
                    <Bookmark className={`h-4 w-4 ${isFav ? 'fill-current' : ''}`} />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
