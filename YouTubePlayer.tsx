import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Eye,
  EyeOff,
  Languages,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  Repeat
} from 'lucide-react';
import { EPISODES, formatTime } from './episodesData';
import SubtitleModal from './SubtitleModal';
import type { EpisodeId, SubtitleLine } from './types';
import { cleanToken } from './wordDictionary';

declare global {
  interface Window {
    YT?: {
      Player: new (
        element: HTMLElement | string,
        options: {
          videoId: string;
          width?: string | number;
          height?: string | number;
          playerVars?: Record<string, string | number>;
          events?: {
            onReady?: (event: { target: YTPlayerInstance }) => void;
            onStateChange?: (event: { data: number; target: YTPlayerInstance }) => void;
            onError?: (event: { data: number }) => void;
          };
        }
      ) => YTPlayerInstance;
      PlayerState: {
        UNSTARTED: number;
        ENDED: number;
        PLAYING: number;
        PAUSED: number;
        BUFFERING: number;
        CUED: number;
      };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

export interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  getPlayerState: () => number;
  setPlaybackRate: (rate: number) => void;
  loadVideoById: (args: { videoId: string; startSeconds?: number }) => void;
  destroy: () => void;
}

interface YouTubePlayerProps {
  episode: EpisodeId;
  subtitles: SubtitleLine[];
  initialSeekSeconds?: number | null;
  seekTrigger?: number;
  favoriteLineIds: string[];
  onToggleFavorite: (lineId: string) => void;
  onSubtitleViewed: (lineId: string) => void;
  onTimeUpdate?: (episode: EpisodeId, seconds: number) => void;
  onActiveLineChange?: (line: SubtitleLine | null) => void;
}

const SPEEDS = [0.5, 0.75, 1, 1.25, 1.5];

let ytApiPromise: Promise<void> | null = null;

function ensureYouTubeApi(): Promise<void> {
  if (typeof window === 'undefined') return Promise.resolve();
  if (window.YT && window.YT.Player) return Promise.resolve();
  if (ytApiPromise) return ytApiPromise;

  ytApiPromise = new Promise<void>((resolve) => {
    const prevCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (prevCallback) prevCallback();
      resolve();
    };
    const existing = document.querySelector('script[src*="youtube.com/iframe_api"]');
    if (!existing) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      tag.async = true;
      document.head.appendChild(tag);
    } else if (window.YT && window.YT.Player) {
      resolve();
    }
  });
  return ytApiPromise;
}

export default function YouTubePlayer({
  episode,
  subtitles,
  initialSeekSeconds,
  seekTrigger,
  favoriteLineIds,
  onToggleFavorite,
  onSubtitleViewed,
  onTimeUpdate,
  onActiveLineChange
}: YouTubePlayerProps) {
  const meta = EPISODES[episode];
  const containerRef = useRef<HTMLDivElement | null>(null);
  const playerHostRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YTPlayerInstance | null>(null);
  const playerReadyRef = useRef(false);
  const wasPlayingBeforeModalRef = useRef(false);
  const loopStopAtRef = useRef<number | null>(null);
  const lastSavedSecRef = useRef(0);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(initialSeekSeconds || 0);
  const [duration, setDuration] = useState(2220);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [showSubtitles, setShowSubtitles] = useState(true);
  const [alwaysShowArmenian, setAlwaysShowArmenian] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [embedError, setEmbedError] = useState<number | null>(null);

  const [modalLine, setModalLine] = useState<SubtitleLine | null>(null);
  const [modalWord, setModalWord] = useState<string | null>(null);

  // Determine currently active subtitle line
  const activeIndex = useMemo(() => {
    if (subtitles.length === 0) return -1;
    // Exact active match
    for (let i = 0; i < subtitles.length; i++) {
      if (currentTime >= subtitles[i].start - 0.15 && currentTime < subtitles[i].end) {
        return i;
      }
    }
    // Otherwise show the most recent line up to currentTime so user always sees context
    let lastPassed = 0;
    for (let i = 0; i < subtitles.length; i++) {
      if (subtitles[i].start <= currentTime) {
        lastPassed = i;
      } else {
        break;
      }
    }
    return lastPassed;
  }, [subtitles, currentTime]);

  const activeLine = activeIndex >= 0 ? subtitles[activeIndex] : null;
  const isStrictlySynced = Boolean(
    activeLine && currentTime >= activeLine.start - 0.25 && currentTime <= activeLine.end + 0.5
  );

  useEffect(() => {
    if (onActiveLineChange) onActiveLineChange(activeLine);
  }, [activeLine, onActiveLineChange]);

  // Mount & switch YouTube player
  useEffect(() => {
    let cancelled = false;
    setEmbedError(null);
    setModalLine(null);
    setModalWord(null);
    loopStopAtRef.current = null;

    ensureYouTubeApi().then(() => {
      if (cancelled || !playerHostRef.current || !window.YT?.Player) return;

      if (playerRef.current && playerReadyRef.current) {
        try {
          playerRef.current.loadVideoById({
            videoId: meta.youtubeId,
            startSeconds: Math.floor(initialSeekSeconds || 0)
          });
          setCurrentTime(initialSeekSeconds || 0);
          return;
        } catch {
          // Recreate player if needed
        }
      }

      if (playerRef.current) {
        try {
          playerRef.current.destroy();
        } catch {
          // ignore
        }
        playerRef.current = null;
        playerReadyRef.current = false;
      }

      playerHostRef.current.innerHTML = '';
      const mountEl = document.createElement('div');
      playerHostRef.current.appendChild(mountEl);

      playerRef.current = new window.YT.Player(mountEl, {
        videoId: meta.youtubeId,
        width: '100%',
        height: '100%',
        playerVars: {
          rel: 0,
          modestbranding: 1,
          playsinline: 1,
          cc_load_policy: 0,
          iv_load_policy: 3,
          start: Math.floor(initialSeekSeconds || 0),
          origin: window.location.origin
        },
        events: {
          onReady: (ev) => {
            playerReadyRef.current = true;
            const dur = ev.target.getDuration();
            if (dur && dur > 0) setDuration(dur);
            if (initialSeekSeconds && initialSeekSeconds > 0) {
              ev.target.seekTo(initialSeekSeconds, true);
              setCurrentTime(initialSeekSeconds);
            }
          },
          onStateChange: (ev) => {
            const playing = ev.data === 1;
            setIsPlaying(playing);
            const dur = ev.target.getDuration();
            if (dur && dur > 0) setDuration(dur);
          },
          onError: (ev) => {
            setEmbedError(ev.data);
            setIsPlaying(false);
          }
        }
      });
    });

    return () => {
      cancelled = true;
    };
  }, [meta.youtubeId]);

  // Handle external seek triggers (e.g. clicking a timecode in Transcript / Vocab / Comprehension)
  useEffect(() => {
    if (seekTrigger && initialSeekSeconds !== null && initialSeekSeconds !== undefined) {
      setCurrentTime(initialSeekSeconds);
      if (playerRef.current && playerReadyRef.current) {
        playerRef.current.seekTo(initialSeekSeconds, true);
        playerRef.current.playVideo();
      }
    }
  }, [seekTrigger, initialSeekSeconds]);

  // Poll YouTube current time at 150ms for crisp subtitle sync
  useEffect(() => {
    const interval = window.setInterval(() => {
      if (!playerRef.current || !playerReadyRef.current) return;
      try {
        const t = playerRef.current.getCurrentTime();
        if (typeof t === 'number' && !Number.isNaN(t)) {
          setCurrentTime(t);
          if (Math.abs(t - lastSavedSecRef.current) >= 4) {
            lastSavedSecRef.current = t;
            if (onTimeUpdate) onTimeUpdate(episode, t);
          }
          if (loopStopAtRef.current !== null && t >= loopStopAtRef.current) {
            loopStopAtRef.current = null;
            playerRef.current.pauseVideo();
            setIsPlaying(false);
          }
        }
      } catch {
        // ignore transient iframe read error
      }
    }, 150);
    return () => window.clearInterval(interval);
  }, [episode, onTimeUpdate]);

  // Cleanup player on unmount
  useEffect(() => {
    return () => {
      if (playerRef.current) {
        try {
          playerRef.current.destroy();
        } catch {
          // ignore
        }
        playerRef.current = null;
        playerReadyRef.current = false;
      }
    };
  }, []);

  // Fullscreen state listener
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const togglePlay = useCallback(() => {
    if (!playerRef.current || !playerReadyRef.current) return;
    loopStopAtRef.current = null;
    const state = playerRef.current.getPlayerState();
    if (state === 1) {
      playerRef.current.pauseVideo();
      setIsPlaying(false);
    } else {
      playerRef.current.playVideo();
      setIsPlaying(true);
    }
  }, []);

  const seekBy = useCallback(
    (delta: number) => {
      loopStopAtRef.current = null;
      const target = Math.max(0, Math.min(duration, currentTime + delta));
      setCurrentTime(target);
      if (playerRef.current && playerReadyRef.current) {
        playerRef.current.seekTo(target, true);
      }
    },
    [currentTime, duration]
  );

  const jumpToLine = useCallback((line: SubtitleLine, stopAfterLine = false) => {
    setCurrentTime(line.start);
    if (playerRef.current && playerReadyRef.current) {
      loopStopAtRef.current = stopAfterLine ? line.end + 0.15 : null;
      playerRef.current.seekTo(line.start, true);
      playerRef.current.playVideo();
      setIsPlaying(true);
    }
  }, []);

  const handleSpeedChange = useCallback((rate: number) => {
    setPlaybackRate(rate);
    if (playerRef.current && playerReadyRef.current) {
      playerRef.current.setPlaybackRate(rate);
    }
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  // CRITICAL REQUIREMENT: Clicking ANY Spanish subtitle pauses the REAL YouTube video,
  // opens the Armenian translation modal, and resumes playback when closed if it was playing!
  const openSubtitleModal = useCallback(
    (line: SubtitleLine, clickedWord?: string) => {
      let wasPlaying = false;
      if (playerRef.current && playerReadyRef.current) {
        try {
          const state = playerRef.current.getPlayerState();
          wasPlaying = state === 1 || state === 3;
          playerRef.current.pauseVideo();
        } catch {
          wasPlaying = isPlaying;
        }
      } else {
        wasPlaying = isPlaying;
      }
      wasPlayingBeforeModalRef.current = wasPlaying;
      loopStopAtRef.current = null;
      setIsPlaying(false);
      setModalLine(line);
      setModalWord(clickedWord || null);
      onSubtitleViewed(line.id);
    },
    [isPlaying, onSubtitleViewed]
  );

  const closeSubtitleModal = useCallback(() => {
    setModalLine(null);
    setModalWord(null);
    if (wasPlayingBeforeModalRef.current && playerRef.current && playerReadyRef.current) {
      try {
        playerRef.current.playVideo();
        setIsPlaying(true);
      } catch {
        // ignore
      }
    }
    wasPlayingBeforeModalRef.current = false;
  }, []);

  const replayFromModal = useCallback(
    (line: SubtitleLine) => {
      wasPlayingBeforeModalRef.current = false;
      setModalLine(null);
      setModalWord(null);
      jumpToLine(line, true);
    },
    [jumpToLine]
  );

  const prevLine = activeIndex > 0 ? subtitles[activeIndex - 1] : null;
  const nextLine =
    activeIndex >= 0 && activeIndex < subtitles.length - 1 ? subtitles[activeIndex + 1] : null;

  return (
    <div
      ref={containerRef}
      className={`overflow-hidden rounded-2xl border border-[#E0AC43]/35 bg-[#24060D] text-[#FAF3E6] shadow-xl ${
        isFullscreen ? 'flex h-screen flex-col justify-between rounded-none' : ''
      }`}
    >
      {/* Film-strip cinema header */}
      <div className="border-b border-[#E0AC43]/20 bg-[#1B0409] px-4 py-2.5 sm:px-6">
        <div className="film-strip-edge mb-2 h-1 w-full opacity-55" />
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#F3C969]">
          <div className="flex items-center gap-2 font-medium">
            <span>{meta.titleEs}</span>
          </div>
          <a
            href={meta.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[#F3C969] transition-colors hover:text-white whitespace-nowrap shrink-0"
          >
            <span>YouTube</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Video viewport */}
      <div className={`relative w-full bg-black ${isFullscreen ? 'flex-1' : 'aspect-video'}`}>
        <div ref={playerHostRef} className="h-full w-full" />

        {embedError !== null && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#24060D]/95 p-6 text-center">
            <AlertTriangle className="mb-3 h-10 w-10 text-[#F3C969]" />
            <h3 className="font-editorial text-xl text-[#FAF3E6]">
              Reproducción integrada restringida por YouTube
            </h3>
            <p className="mt-3 max-w-md text-xs leading-relaxed text-[#FAF3E6]/80">
              Podés ver el video directamente en YouTube y seguir usando todos los subtítulos interactivos y la transcripción completa aquí debajo.
            </p>
            <a
              href={`${meta.youtubeUrl}&t=${Math.floor(currentTime)}s`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#C88E26] px-5 py-2.5 text-sm font-semibold text-[#24060D] transition-colors hover:bg-[#E0AC43]"
            >
              <span>Abrir video en YouTube</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        )}
      </div>

      {/* INTERACTIVE SUBTITLES STAGE (Right below video!) */}
      {showSubtitles && (
        <div className="border-t border-[#E0AC43]/25 bg-gradient-to-b from-[#2E0812] to-[#24060D] px-4 py-5 sm:px-6">
          {activeLine ? (
            <div className="mx-auto max-w-4xl">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs text-[#F3C969]/85">
                <div className="flex items-center gap-2 tabular-nums">
                  <span className="font-mono">{activeLine.timecode}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {activeIndex + 1} / {subtitles.length}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#FAF3E6]/75">
                    {isStrictlySynced
                      ? 'Tocá la frase o una palabra'
                      : 'Última réplica sincronizada'}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleFavorite(activeLine.id)}
                  className="inline-flex items-center gap-1 text-xs text-[#F3C969] hover:text-white whitespace-nowrap shrink-0"
                >
                  <Bookmark
                    className={`h-3.5 w-3.5 ${
                      favoriteLineIds.includes(activeLine.id) ? 'fill-current' : ''
                    }`}
                  />
                  <span>
                    {favoriteLineIds.includes(activeLine.id)
                      ? 'Guardada'
                      : 'Favorito'}
                  </span>
                </button>
              </div>

              {/* Clickable Spanish subtitle bar */}
              <div
                onClick={() => openSubtitleModal(activeLine)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openSubtitleModal(activeLine);
                  }
                }}
                className={`group cursor-pointer rounded-xl border p-4 text-center transition-all sm:p-5 ${
                  isStrictlySynced
                    ? 'border-[#E0AC43]/60 bg-[#3A0A16] shadow-lg'
                    : 'border-[#E0AC43]/25 bg-[#3A0A16]/65 hover:border-[#E0AC43]/50'
                }`}
              >
                <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1.5 font-editorial text-2xl leading-snug text-[#FAF3E6] sm:text-3xl lg:text-[2.1rem]">
                  {activeLine.es.split(/\s+/).map((word, idx) => (
                    <span
                      key={`${activeLine.id}-${idx}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        openSubtitleModal(activeLine, cleanToken(word));
                      }}
                      className="rounded px-1.5 py-0.5 transition-colors hover:bg-[#E0AC43] hover:text-[#24060D]"
                    >
                      {word}
                    </span>
                  ))}
                </div>

                {alwaysShowArmenian && (
                  <p className="mt-3.5 border-t border-[#E0AC43]/20 pt-3.5 text-lg font-medium text-[#F3C969] sm:text-xl">
                    {activeLine.hy}
                  </p>
                )}

                {!alwaysShowArmenian && (
                  <p className="mt-3 text-xs text-[#F3C969]/80 group-hover:text-[#F3C969]">
                    Tocá el texto en español para ver la traducción al armenio
                  </p>
                )}
              </div>
            </div>
          ) : (
            <p className="text-center text-sm text-[#FAF3E6]/70">
              Reproducí el video para ver los subtítulos sincronizados.
            </p>
          )}
        </div>
      )}

      {/* Playback Controls Bar */}
      <div className="border-t border-[#E0AC43]/20 bg-[#1B0409] px-4 py-3.5 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Primary transport */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={togglePlay}
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#C88E26] px-4 text-sm font-semibold text-[#24060D] transition-colors hover:bg-[#E0AC43] whitespace-nowrap shrink-0"
              aria-label={isPlaying ? 'Pausar' : 'Reproducir'}
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              <span>{isPlaying ? 'Pausar' : 'Reproducir'}</span>
            </button>

            <button
              type="button"
              onClick={() => seekBy(-10)}
              className="inline-flex h-10 items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2.5 text-xs font-medium text-[#FAF3E6] hover:bg-white/15 tabular-nums whitespace-nowrap shrink-0"
              title="Retroceder 10s"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>-10s</span>
            </button>
            <button
              type="button"
              onClick={() => seekBy(-5)}
              className="inline-flex h-10 items-center rounded-lg border border-white/15 bg-white/5 px-2.5 text-xs font-medium text-[#FAF3E6] hover:bg-white/15 tabular-nums whitespace-nowrap shrink-0"
              title="Retroceder 5s"
            >
              -5s
            </button>
            <button
              type="button"
              onClick={() => seekBy(5)}
              className="inline-flex h-10 items-center rounded-lg border border-white/15 bg-white/5 px-2.5 text-xs font-medium text-[#FAF3E6] hover:bg-white/15 tabular-nums whitespace-nowrap shrink-0"
              title="Avanzar 5s"
            >
              +5s
            </button>
            <button
              type="button"
              onClick={() => seekBy(10)}
              className="inline-flex h-10 items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2.5 text-xs font-medium text-[#FAF3E6] hover:bg-white/15 tabular-nums whitespace-nowrap shrink-0"
              title="Avanzar 10s"
            >
              <span>+10s</span>
              <RotateCw className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Line navigation & repeat */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              disabled={!prevLine}
              onClick={() => prevLine && jumpToLine(prevLine)}
              className="inline-flex h-10 items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-3 text-xs font-medium text-[#FAF3E6] transition-colors hover:bg-white/15 disabled:opacity-40 whitespace-nowrap shrink-0"
              title="Réplica anterior"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>Anterior</span>
            </button>

            <button
              type="button"
              disabled={!activeLine}
              onClick={() => activeLine && jumpToLine(activeLine, true)}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#E0AC43]/40 bg-[#E0AC43]/15 px-3 text-xs font-medium text-[#F3C969] transition-colors hover:bg-[#E0AC43]/25 disabled:opacity-40 whitespace-nowrap shrink-0"
              title="Repetir réplica actual"
            >
              <Repeat className="h-3.5 w-3.5" />
              <span>Repetir</span>
            </button>

            <button
              type="button"
              disabled={!nextLine}
              onClick={() => nextLine && jumpToLine(nextLine)}
              className="inline-flex h-10 items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-3 text-xs font-medium text-[#FAF3E6] transition-colors hover:bg-white/15 disabled:opacity-40 whitespace-nowrap shrink-0"
              title="Siguiente réplica"
            >
              <span>Siguiente</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Second row: time, playback speed, subtitle visibility, Armenian toggle, fullscreen */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs text-[#F3C969] tabular-nums">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>

            {/* Speed selector */}
            <div className="flex items-center gap-1 rounded-lg bg-white/5 p-1">
              {SPEEDS.map((spd) => (
                <button
                  key={spd}
                  type="button"
                  onClick={() => handleSpeedChange(spd)}
                  className={`rounded-md px-2 py-1 text-xs font-medium tabular-nums transition-colors whitespace-nowrap shrink-0 ${
                    playbackRate === spd
                      ? 'bg-[#C88E26] text-[#24060D]'
                      : 'text-[#FAF3E6]/75 hover:text-white'
                  }`}
                >
                  {spd}x
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowSubtitles((s) => !s)}
              className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                showSubtitles
                  ? 'border-[#E0AC43]/40 bg-[#E0AC43]/15 text-[#F3C969]'
                  : 'border-white/15 bg-white/5 text-[#FAF3E6]/70 hover:text-white'
              }`}
            >
              {showSubtitles ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
              <span>{showSubtitles ? 'Subtítulos' : 'Ocultos'}</span>
            </button>

            <button
              type="button"
              onClick={() => setAlwaysShowArmenian((a) => !a)}
              className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                alwaysShowArmenian
                  ? 'border-[#E0AC43] bg-[#C88E26] text-[#24060D]'
                  : 'border-white/15 bg-white/5 text-[#FAF3E6]/80 hover:text-white'
              }`}
            >
              <Languages className="h-3.5 w-3.5" />
              <span>
                {alwaysShowArmenian
                  ? 'Armenio: siempre visible'
                  : 'Armenio: al tocar'}
              </span>
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 text-xs font-medium text-[#FAF3E6] hover:bg-white/15 whitespace-nowrap shrink-0"
              title="Pantalla completa"
            >
              {isFullscreen ? (
                <Minimize2 className="h-3.5 w-3.5" />
              ) : (
                <Maximize2 className="h-3.5 w-3.5" />
              )}
              <span>{isFullscreen ? 'Salir' : 'Pantalla completa'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Subtitle Translation Modal */}
      <SubtitleModal
        line={modalLine}
        initialWord={modalWord}
        isFavorite={Boolean(modalLine && favoriteLineIds.includes(modalLine.id))}
        onToggleFavorite={onToggleFavorite}
        onReplayLine={replayFromModal}
        onClose={closeSubtitleModal}
      />
    </div>
  );
}
