import { useState } from 'react';
import {
  BookOpen,
  Captions,
  CheckCircle2,
  FileText,
  Film,
  Gamepad2,
  GraduationCap,
  HelpCircle,
  Layers,
  MessageCircle,
  Play,
  Sparkles,
  Users
} from 'lucide-react';
import { CHARACTERS } from './charactersData';
import { COMPREHENSION_BY_EPISODE } from './comprehensionData';
import { CONVERSATION_BY_EPISODE } from './conversationData';
import { EPISODE_LIST, formatTime } from './episodesData';
import { GRAMMAR_TOPICS } from './grammarData';
import { computeEpisodeCompletion } from './storage';
import type { EpisodeId, NavSection, UserProgress } from './types';
import { ALL_VOCAB, VOCAB_BY_EPISODE } from './vocabularyData';

interface HomeViewProps {
  progress: UserProgress;
  onNavigate: (section: NavSection) => void;
  onOpenEpisode: (episode: EpisodeId, seekSeconds?: number) => void;
}

const DEMO_LINES = [
  {
    es: '¿Qué te parece la novedad?',
    hy: 'Ի՞նչ կարծիք ունես այս նորության մասին։',
    noteHy: '«¿Qué te parece...?» — շատ տարածված արտահայտություն կարծիք հարցնելու համար։',
    grammarHy: 'Բառացի նշանակում է «Ի՞նչ է քեզ թվում...»։ Անուղղակի խնդիր՝ te + բայ՝ parece։',
    episode: 29 as EpisodeId,
    timecode: '06:06',
    start: 366
  },
  {
    es: 'No te preocupes, yo sé lo que hago.',
    hy: 'Մի՛ անհանգստացիր, ես գիտեմ, թե ինչ եմ անում։',
    noteHy: '«No te preocupes» — հանգստացնելու ամենաբնական ձևը իսպաներենում։',
    grammarHy: 'Ժխտական հրամայական (subjuntivo՝ no te preocupes) + չեզոք հոդ «lo que» («այն, ինչ»)։',
    episode: 29 as EpisodeId,
    timecode: '02:27',
    start: 147
  }
];

export default function HomeView({
  progress,
  onNavigate,
  onOpenEpisode
}: HomeViewProps) {
  const [activeDemoIdx, setActiveDemoIdx] = useState<number>(0);
  const [demoRevealed, setDemoRevealed] = useState<boolean>(false);
  const [heroHyOpen, setHeroHyOpen] = useState<boolean>(false);
  const [openSynopsis, setOpenSynopsis] = useState<Record<number, boolean>>({});

  const demo = DEMO_LINES[activeDemoIdx];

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

  const modules: {
    id: NavSection;
    titleEs: string;
    titleHy: string;
    meta: string;
    descEs: string;
    icon: typeof BookOpen;
  }[] = [
    {
      id: 'subtitulos',
      titleEs: 'Subtítulos interactivos',
      titleHy: 'Ինտերակտիվ ենթագրեր',
      meta: '1.532 réplicas',
      descEs: 'Tocá cualquier línea o palabra para pausar el video y abrir la traducción al armenio.',
      icon: Captions
    },
    {
      id: 'transcripcion',
      titleEs: 'Transcripción completa',
      titleHy: 'Ամբողջական տեքստ',
      meta: 'Cap. 29 (763) · Cap. 30 (769)',
      descEs: 'Todos los diálogos de ambos capítulos con buscador, códigos de tiempo y audio original.',
      icon: FileText
    },
    {
      id: 'vocabulario',
      titleEs: 'Vocabulario',
      titleHy: 'Բառապաշար',
      meta: `${ALL_VOCAB.length} expresiones`,
      descEs: 'Palabras reales, modismos y expresiones argentinas tomadas directamente de las escenas.',
      icon: BookOpen
    },
    {
      id: 'gramatica',
      titleEs: 'Gramática',
      titleHy: 'Քերականություն',
      meta: `${GRAMMAR_TOPICS.length} temas · voseo`,
      descEs: '18 temas gramaticales con ejemplos reales de la serie, tabla de voseo y ejercicios.',
      icon: GraduationCap
    },
    {
      id: 'comprension',
      titleEs: 'Comprensión',
      titleHy: 'Ըմբռնում',
      meta: `${COMPREHENSION_BY_EPISODE[29].length + COMPREHENSION_BY_EPISODE[30].length} preguntas`,
      descEs: '25 preguntas por capítulo sobre la trama con explicaciones y enlace a la escena.',
      icon: HelpCircle
    },
    {
      id: 'conversacion',
      titleEs: 'Conversación',
      titleHy: 'Զրույց',
      meta: `${CONVERSATION_BY_EPISODE[29].length + CONVERSATION_BY_EPISODE[30].length} temas`,
      descEs: 'Preguntas abiertas para debatir la historia con modelos de respuesta completos.',
      icon: MessageCircle
    },
    {
      id: 'juegos',
      titleEs: 'Juegos interactivos',
      titleHy: 'Ինտերակտիվ խաղեր',
      meta: '10 juegos',
      descEs: '¿Quién lo dijo?, Millonario, Memory, Español argentino, Escucha y elige y más.',
      icon: Gamepad2
    },
    {
      id: 'tarjetas',
      titleEs: 'Tarjetas (Flashcards)',
      titleHy: 'Քարտեր',
      meta: `${ALL_VOCAB.length} tarjetas · 3D`,
      descEs: 'Tarjetas interactivas giratorias para repasar vocabulario y marcar tu dominio.',
      icon: Layers
    },
    {
      id: 'personajes',
      titleEs: 'Personajes',
      titleHy: 'Հերոսներ',
      meta: `${CHARACTERS.length} protagonistas`,
      descEs: 'Milagros, Ivo, Federico, Angélica y todo el elenco sin spoilers de capítulos futuros.',
      icon: Users
    }
  ];

  return (
    <div className="space-y-12">
      {/* Cinematic Telenovela Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-[#C88E26]/35 bg-gradient-to-br from-[#24060D] via-[#3A0A16] to-[#551020] text-[#FAF3E6] shadow-xl">
        {/* Top 35mm film strip */}
        <div className="film-strip-edge h-4 w-full opacity-80" aria-hidden="true" />

        {/* Subtle warm stage spotlight */}
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#C88E26]/15 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 left-10 h-72 w-72 rounded-full bg-[#D46522]/12 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative grid grid-cols-1 gap-8 px-6 py-9 sm:px-10 sm:py-12 lg:grid-cols-12 lg:items-center">
          {/* Left Hero Editorial Copy */}
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-wide text-[#F3C969]">
              Buenos Aires · 1998 · Español rioplatense
            </p>
            <h1 className="mt-3 font-editorial text-4xl font-bold leading-[1.08] tracking-tight text-[#FFFDF8] sm:text-5xl">
              Muñeca Brava
            </h1>
            <p className="mt-2 font-editorial text-xl italic text-[#F3C969] sm:text-2xl">
              Aprende español con los capítulos 29 y 30
            </p>
            <button
              type="button"
              onClick={() => setHeroHyOpen((v) => !v)}
              className="mt-4 block max-w-2xl text-left"
              title="Tocá para ver la traducción al armenio"
            >
              <p className="text-base leading-relaxed text-[#FAF3E6]/90 transition-colors hover:text-[#FFFDF8]">
                Mirá los capítulos 29 y 30 de la famosa telenovela argentina con subtítulos sincronizados en español. Tocá cualquier frase o palabra individual para pausar el video automáticamente y abrir su traducción completa al armenio con explicación gramatical.
              </p>
              {heroHyOpen && (
                <p className="mt-2.5 border-t border-[#F3C969]/25 pt-2.5 text-sm leading-relaxed text-[#F3C969]">
                  Դիտիր սիրված արգենտինյան սերիալի 29-րդ և 30-րդ սերիաները իսպաներեն համաժամանակյա ենթագրերով։ Սեղմիր ցանկացած արտահայտության կամ առանձին բառի վրա՝ վիդեոն ավտոմատ կկանգնի և կբացվի ամբողջական հայերեն թարգմանությունն ու քերականական բացատրությունը։
                </p>
              )}
            </button>

            {/* Primary CTA Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenEpisode(29, progress.lastTime[29] || 0)}
                className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#C88E26] to-[#E0AC43] px-6 py-3.5 text-sm font-bold text-[#24060D] shadow-lg transition-transform hover:-translate-y-0.5 hover:from-[#D89C2E] hover:to-[#F3C969] whitespace-nowrap shrink-0"
              >
                <Play className="h-4 w-4 fill-current" />
                <span>
                  {progress.lastTime[29] > 10
                    ? `Continuar Cap. 29 (${formatTime(progress.lastTime[29])})`
                    : 'Ver Capítulo 29'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onOpenEpisode(30, progress.lastTime[30] || 0)}
                className="inline-flex items-center gap-2 rounded-xl border border-[#F3C969]/45 bg-[#24060D]/60 px-5 py-3.5 text-sm font-semibold text-[#FAF3E6] transition-colors hover:border-[#F3C969] hover:bg-[#551020] whitespace-nowrap shrink-0"
              >
                <Film className="h-4 w-4 text-[#F3C969]" />
                <span>
                  {progress.lastTime[30] > 10
                    ? `Continuar Cap. 30 (${formatTime(progress.lastTime[30])})`
                    : 'Ver Capítulo 30'}
                </span>
              </button>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#FAF3E6]/75 tabular-nums">
              <span>1.532 réplicas traducidas</span>
              <span>·</span>
              <span>124 expresiones clave</span>
              <span>·</span>
              <span>18 temas de gramática</span>
              <span>·</span>
              <span>10 juegos interactivos</span>
            </div>
          </div>

          {/* Right Column: Live Interactive Subtitle Demo Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#C88E26]/35 bg-[#24060D]/85 p-5 shadow-inner backdrop-blur-sm sm:p-6">
              <div className="flex items-center justify-between gap-2 text-xs text-[#F3C969]">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Probá un subtítulo interactivo</span>
                </span>
                <div className="flex items-center gap-1">
                  {DEMO_LINES.map((d, idx) => (
                    <button
                      key={d.es}
                      type="button"
                      onClick={() => {
                        setActiveDemoIdx(idx);
                        setDemoRevealed(false);
                      }}
                      className={`rounded px-2 py-0.5 font-mono text-[11px] transition-colors ${
                        idx === activeDemoIdx
                          ? 'bg-[#C88E26] font-bold text-[#24060D]'
                          : 'bg-white/10 text-[#FAF3E6]/75 hover:bg-white/20'
                      }`}
                    >
                      0{idx + 1}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setDemoRevealed((prev) => !prev)}
                className="mt-4 block w-full rounded-xl border border-[#C88E26]/40 bg-[#3A0A16] px-5 py-4 text-left transition-colors hover:border-[#F3C969] hover:bg-[#490E1D]"
              >
                <p className="font-mono text-[11px] text-[#F3C969]/80 tabular-nums">
                  Cap. {demo.episode} · {demo.timecode} · Tocá la frase
                </p>
                <p className="mt-2 font-editorial text-xl font-semibold leading-snug text-[#FFFDF8]">
                  {demo.es}
                </p>
                {!demoRevealed && (
                  <p className="mt-2 text-xs text-[#F3C969]">
                    Click para pausar y abrir la traducción armenia →
                  </p>
                )}
              </button>

              {demoRevealed ? (
                <div className="mt-4 space-y-3 rounded-xl border border-[#C88E26]/25 bg-[#FAF3E6] p-4 text-[#2A0B12]">
                  <div>
                    <p className="text-[11px] font-semibold text-[#A8731A]">
                      Traducción al armenio
                    </p>
                    <p className="mt-0.5 text-base font-semibold text-[#3A0A16]">{demo.hy}</p>
                  </div>
                  <p className="text-xs leading-relaxed text-[#551020]">{demo.noteHy}</p>
                  <p className="text-xs leading-relaxed text-[#551020]/85">{demo.grammarHy}</p>
                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => onOpenEpisode(demo.episode, demo.start)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#7A1628] px-3 py-1.5 text-xs font-semibold text-[#FAF3E6] hover:bg-[#551020]"
                    >
                      <Play className="h-3 w-3 fill-current" />
                      <span>Escuchar en el capítulo</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="mt-4 space-y-2 text-xs text-[#FAF3E6]/75">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F3C969]" />
                    <span>El video se pausa automáticamente al tocar cualquier línea o palabra.</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F3C969]" />
                    <span>Al cerrar la ventana, el capítulo continúa desde el mismo instante.</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom 35mm film strip */}
        <div className="film-strip-edge h-4 w-full opacity-80" aria-hidden="true" />
      </section>

      {/* Featured Episodes: Capítulo 29 & Capítulo 30 */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#7A1628]/15 pb-4">
          <div>
            <p className="text-xs font-medium text-[#A8731A]">
              Episodios completos con subtítulos sincronizados
            </p>
            <h2 className="mt-1 font-editorial text-3xl text-[#3A0A16]">
              Capítulos 29 y 30
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('progreso')}
            className="text-xs font-semibold text-[#7A1628] hover:underline whitespace-nowrap shrink-0"
          >
            Ver todo mi progreso →
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {EPISODE_LIST.map((ep) => {
            const pct = ep.id === 29 ? cap29Pct : cap30Pct;
            const lastSec = progress.lastTime[ep.id] || 0;
            return (
              <article
                key={ep.id}
                className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#7A1628]/18 bg-[#FFFDF8] shadow-sm transition-shadow hover:shadow-md"
              >
                {/* Episode Cinema Header */}
                <button
                  type="button"
                  onClick={() =>
                    setOpenSynopsis((prev) => ({ ...prev, [ep.id]: !prev[ep.id] }))
                  }
                  className="block w-full bg-gradient-to-r from-[#3A0A16] via-[#551020] to-[#7A1628] px-6 py-5 text-left text-[#FAF3E6]"
                >
                  <div className="flex items-center justify-between gap-3 font-mono text-xs text-[#F3C969] tabular-nums">
                    <span>CAPÍTULO {ep.id}</span>
                    <span>
                      {ep.durationLabel} · {ep.totalLines} líneas
                    </span>
                  </div>
                  <h3 className="mt-2 font-editorial text-2xl font-bold text-[#FFFDF8]">
                    {ep.titleEs.replace(`Capítulo ${ep.id} — `, '')}
                  </h3>
                  {openSynopsis[ep.id] && (
                    <p className="mt-1 text-base text-[#F3C969]/95">
                      {ep.titleHy.replace(`Սերիա ${ep.id} — `, '')}
                    </p>
                  )}
                </button>

                {/* Synopsis & Progress */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenSynopsis((prev) => ({ ...prev, [ep.id]: !prev[ep.id] }))
                    }
                    className="block w-full space-y-3 text-left"
                  >
                    <p className="text-base leading-relaxed text-[#2A0B12] hover:text-[#7A1628]">
                      {ep.synopsisEs}
                    </p>
                    {openSynopsis[ep.id] ? (
                      <p className="border-t border-[#7A1628]/12 pt-3 text-base leading-relaxed text-[#551020]/90">
                        {ep.synopsisHy}
                      </p>
                    ) : (
                      <p className="text-xs font-medium text-[#A8731A]">
                        Tocá la sinopsis en español para verla en armenio →
                      </p>
                    )}
                  </button>

                  <div className="mt-6 space-y-4">
                    <div>
                      <div className="flex items-center justify-between text-xs text-[#7A1628] tabular-nums">
                        <span>
                          Progreso del capítulo
                          {lastSec > 0 ? ` · ${formatTime(lastSec)}` : ''}
                        </span>
                        <span className="font-semibold">{pct}%</span>
                      </div>
                      <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#F2E4CC]">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#7A1628] to-[#C88E26] transition-all"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 pt-1">
                      <button
                        type="button"
                        onClick={() => onOpenEpisode(ep.id, lastSec)}
                        className="inline-flex items-center gap-2 rounded-xl bg-[#7A1628] px-5 py-2.5 text-xs font-semibold text-[#FAF3E6] transition-colors hover:bg-[#551020] whitespace-nowrap shrink-0"
                      >
                        <Play className="h-3.5 w-3.5 fill-current" />
                        <span>
                          {lastSec > 10
                            ? `Continuar (${formatTime(lastSec)})`
                            : `Ver Capítulo ${ep.id}`}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onOpenEpisode(ep.id, 0)}
                        className="rounded-xl border border-[#7A1628]/20 bg-[#FAF3E6] px-4 py-2.5 text-xs font-semibold text-[#551020] transition-colors hover:bg-[#F2E4CC] whitespace-nowrap shrink-0"
                      >
                        Desde el inicio
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Study Modules Directory */}
      <section className="space-y-5">
        <div className="border-b border-[#7A1628]/15 pb-4">
          <p className="text-xs font-medium text-[#A8731A]">
            Plataforma integral de aprendizaje
          </p>
          <h2 className="mt-1 font-editorial text-3xl text-[#3A0A16]">
            Explorá todas las secciones
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {modules.map((m) => {
            const Icon = m.icon;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => onNavigate(m.id)}
                className="group flex flex-col justify-between rounded-2xl border border-[#7A1628]/15 bg-[#FFFDF8] p-5 text-left transition-all hover:-translate-y-0.5 hover:border-[#C88E26] hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FAF3E6] text-[#7A1628] transition-colors group-hover:bg-[#7A1628] group-hover:text-[#F3C969]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-[11px] text-[#A8731A] tabular-nums">
                      {m.meta}
                    </span>
                  </div>
                  <h3 className="mt-4 font-editorial text-xl font-semibold text-[#3A0A16] group-hover:text-[#7A1628]">
                    {m.titleEs}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#551020]/85">{m.descEs}</p>
                </div>
                <p className="mt-4 text-xs font-semibold text-[#7A1628]">
                  Abrir sección →
                </p>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
