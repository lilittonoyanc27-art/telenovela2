import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  HelpCircle,
  Play,
  RotateCcw,
  Sparkles,
  Trophy,
  XCircle
} from 'lucide-react';
import {
  ARGENTINE_QUIZ_DATA,
  DIALOGUE_REBUILD_DATA,
  FILL_BLANK_DATA,
  GUESS_TRANSLATION_DATA,
  LISTEN_CHOOSE_DATA,
  MEMORY_PAIRS,
  MILLIONAIRE_DATA,
  TRUE_FALSE_DATA,
  WHO_SAID_IT_DATA,
  WORD_ORDER_DATA
} from './gamesData';

type GameId =
  | 'quien'
  | 'completa'
  | 'memory'
  | 'ordena'
  | 'vf'
  | 'millonario'
  | 'traduccion'
  | 'escucha'
  | 'argentino'
  | 'dialogo';

interface GameCardDef {
  id: GameId;
  num: string;
  titleEs: string;
  titleHy: string;
  descEs: string;
  descHy: string;
}

const GAMES_LIST: GameCardDef[] = [
  { id: 'quien', num: '01', titleEs: '¿Quién lo dijo?', titleHy: 'Ո՞վ ասաց սա', descEs: 'Adiviná qué personaje pronunció cada réplica real.', descHy: 'Գուշակիր, թե որ հերոսն է արտասանել իրական ռեպլիկը։' },
  { id: 'completa', num: '02', titleEs: 'Completa la frase', titleHy: 'Լրացրու նախադասությունը', descEs: 'Recuperá la palabra que falta en diálogos auténticos.', descHy: 'Վերականգնիր բաց թողնված բառը սերիալի ռեպլիկում։' },
  { id: 'memory', num: '03', titleEs: 'Memory', titleHy: 'Հիշողության խաղ', descEs: 'Encontrá los pares de expresiones en español y armenio.', descHy: 'Գտիր իսպաներեն և հայերեն արտահայտությունների զույգերը։' },
  { id: 'ordena', num: '04', titleEs: 'Ordena las palabras', titleHy: 'Դասավորիր բառերը', descEs: 'Armá la oración correcta tocando las palabras mezcladas.', descHy: 'Կազմիր ճիշտ նախադասությունը խառնված բառերից։' },
  { id: 'vf', num: '05', titleEs: 'Verdadero o falso', titleHy: 'Ճի՞շտ է, թե՞ սխալ', descEs: 'Decidí si cada afirmación coincide con la trama.', descHy: 'Որոշիր՝ արդյոք պնդումը համապատասխանում է սյուժեին։' },
  { id: 'millonario', num: '06', titleEs: '¿Quién quiere ser millonario?', titleHy: 'Ո՞վ է ուզում դառնալ միլիոնատեր', descEs: '15 niveles, premios progresivos y 3 comodines.', descHy: '15 հարց, բարդության մակարդակներ և 3 հուշում։' },
  { id: 'traduccion', num: '07', titleEs: 'Adivina la traducción', titleHy: 'Գուշակիր թարգմանությունը', descEs: 'Elegí la traducción armenia exacta de cada réplica.', descHy: 'Ընտրիր իսպաներեն ռեպլիկի ճիշտ հայերեն թարգմանությունը։' },
  { id: 'escucha', num: '08', titleEs: 'Escucha y elige', titleHy: 'Լսիր և ընտրիր', descEs: 'Escuchá el fragmento original y elegí la frase oída.', descHy: 'Լսիր սերիալի բնօրինակ հատվածը և ընտրիր լսածդ արտահայտությունը։' },
  { id: 'argentino', num: '09', titleEs: 'Español argentino', titleHy: 'Արգենտինյան իսպաներեն', descEs: 'Descubrí el significado del lunfardo y expresiones porteñas.', descHy: 'Գուշակիր արգենտինյան խոսակցական բառերի իմաստը։' },
  { id: 'dialogo', num: '10', titleEs: 'Reconstruye el diálogo', titleHy: 'Վերականգնիր երկխոսությունը', descEs: 'Ordená las réplicas en la secuencia correcta de la escena.', descHy: 'Դասավորիր հերոսների ռեպլիկները ճիշտ հերթականությամբ։' }
];

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

interface GamesHubProps {
  bestScores: Record<string, number>;
  onRecordScore: (gameKey: string, score: number) => void;
}

export default function GamesHub({ bestScores, onRecordScore }: GamesHubProps) {
  const [activeGame, setActiveGame] = useState<GameId | null>(null);

  if (!activeGame) {
    return (
      <div className="space-y-8">
        <div className="border-b border-[#7A1628]/15 pb-5">
          <p className="text-xs font-medium text-[#A8731A]">
            Aprendé jugando
          </p>
          <h2 className="mt-1 font-editorial text-3xl text-[#3A0A16]">
            Juegos interactivos (10)
          </h2>
          <p className="mt-1 text-sm text-[#551020]/80">
            Elegí cualquiera de los 10 juegos basados en los diálogos reales de los capítulos 29 y 30.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {GAMES_LIST.map((g) => {
            const best = bestScores[g.titleEs];
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => setActiveGame(g.id)}
                className="group flex flex-col justify-between rounded-2xl border border-[#7A1628]/15 bg-[#FFFDF8] p-6 text-left transition-all hover:-translate-y-0.5 hover:border-[#C88E26] hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#A8731A] tabular-nums">
                    <span className="font-mono font-semibold">Juego {g.num}</span>
                    {best !== undefined && (
                      <span className="font-semibold text-[#7A1628]">
                        Récord: {best} pts
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2 font-editorial text-2xl text-[#3A0A16] group-hover:text-[#7A1628]">
                    {g.titleEs}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#2A0B12]/80">{g.descEs}</p>
                </div>

                <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#7A1628] group-hover:translate-x-0.5 transition-transform">
                  <Play className="h-3.5 w-3.5 fill-current" />
                  <span>Jugar ahora</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  const currentMeta = GAMES_LIST.find((g) => g.id === activeGame)!;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#7A1628]/15 pb-4">
        <button
          type="button"
          onClick={() => setActiveGame(null)}
          className="inline-flex items-center gap-2 rounded-lg border border-[#7A1628]/20 bg-white px-4 py-2 text-xs font-semibold text-[#551020] hover:bg-[#FAF3E6] whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Todos los juegos</span>
        </button>

        <div className="text-right">
          <p className="font-editorial text-2xl text-[#3A0A16]">{currentMeta.titleEs}</p>
        </div>
      </div>

      {activeGame === 'quien' && (
        <QuizGameEngine
          gameKey={currentMeta.titleEs}
          items={WHO_SAID_IT_DATA.map((d) => ({
            promptEs: d.quote,
            promptHy: 'Ո՞ր հերոսն է ասել այս նախադասությունը։',
            options: d.options,
            correctIndex: d.options.indexOf(d.speaker),
            hintHy: d.hintHy,
            explainHy: d.explainHy
          }))}
          useTimer
          onFinish={(s) => onRecordScore(currentMeta.titleEs, s)}
        />
      )}

      {activeGame === 'completa' && (
        <QuizGameEngine
          gameKey={currentMeta.titleEs}
          items={FILL_BLANK_DATA.map((d) => ({
            promptEs: d.sentence,
            promptHy: d.hy,
            options: d.options,
            correctIndex: d.options.indexOf(d.answer),
            hintHy: 'Կարդա հայերեն թարգմանությունը և ընտրիր բաց թողնված բառը։',
            explainHy: d.explainHy
          }))}
          useTimer
          onFinish={(s) => onRecordScore(currentMeta.titleEs, s)}
        />
      )}

      {activeGame === 'memory' && (
        <MemoryGame onFinish={(s) => onRecordScore(currentMeta.titleEs, s)} />
      )}

      {activeGame === 'ordena' && (
        <WordOrderGame onFinish={(s) => onRecordScore(currentMeta.titleEs, s)} />
      )}

      {activeGame === 'vf' && (
        <QuizGameEngine
          gameKey={currentMeta.titleEs}
          items={TRUE_FALSE_DATA.map((d) => ({
            promptEs: d.statementEs,
            promptHy: d.statementHy,
            options: ['Verdadero', 'Falso'],
            correctIndex: d.isTrue ? 0 : 1,
            hintHy: 'Հիշիր 29-րդ և 30-րդ սերիաների իրական դեպքերը։',
            explainHy: d.explainHy
          }))}
          shuffleOptions={false}
          useTimer
          onFinish={(s) => onRecordScore(currentMeta.titleEs, s)}
        />
      )}

      {activeGame === 'millonario' && (
        <MillionaireGame onFinish={(s) => onRecordScore(currentMeta.titleEs, s)} />
      )}

      {activeGame === 'traduccion' && (
        <QuizGameEngine
          gameKey={currentMeta.titleEs}
          items={GUESS_TRANSLATION_DATA.map((d) => ({
            promptEs: `«${d.es}»`,
            promptHy: 'Ընտրիր ճիշտ հայերեն թարգմանությունը։',
            options: d.options,
            correctIndex: d.options.indexOf(d.correct),
            hintHy: 'Ուշադրություն դարձրու բայի ժամանակին և արտահայտության իմաստին։',
            explainHy: `Ճիշտ թարգմանությունը՝ «${d.correct}»։`
          }))}
          useTimer
          onFinish={(s) => onRecordScore(currentMeta.titleEs, s)}
        />
      )}

      {activeGame === 'escucha' && (
        <ListenChooseGame onFinish={(s) => onRecordScore(currentMeta.titleEs, s)} />
      )}

      {activeGame === 'argentino' && (
        <QuizGameEngine
          gameKey={currentMeta.titleEs}
          items={ARGENTINE_QUIZ_DATA.map((d) => ({
            promptEs: `«${d.term}»`,
            promptHy: `Ejemplo: ${d.example}`,
            options: d.options,
            correctIndex: d.options.indexOf(d.correct),
            hintHy: 'Հուշում. կարդա օրինակ նախադասությունը համատեքստը հասկանալու համար։',
            explainHy: `«${d.term}» արգենտինյան խոսքում նշանակում է «${d.correct}»։`
          }))}
          useTimer
          onFinish={(s) => onRecordScore(currentMeta.titleEs, s)}
        />
      )}

      {activeGame === 'dialogo' && (
        <DialogueRebuildGame onFinish={(s) => onRecordScore(currentMeta.titleEs, s)} />
      )}
    </div>
  );
}

/* ==================== SHARED QUIZ ENGINE (Games 1, 2, 5, 7, 9) ==================== */

interface QuizItem {
  promptEs: string;
  promptHy: string;
  options: string[];
  correctIndex: number;
  hintHy: string;
  explainHy: string;
}

function QuizGameEngine({
  gameKey,
  items,
  shuffleOptions = true,
  useTimer,
  onFinish
}: {
  gameKey: string;
  items: QuizItem[];
  shuffleOptions?: boolean;
  useTimer?: boolean;
  onFinish: (score: number) => void;
}) {
  const [playSeed, setPlaySeed] = useState(0);
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [showPromptHy, setShowPromptHy] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(25);
  const [finished, setFinished] = useState(false);

  const preparedItems = useMemo(() => {
    return items.map((item) => {
      if (!shuffleOptions) return item;
      const correctText = item.options[item.correctIndex];
      const shuffled = shuffleArray(item.options);
      return {
        ...item,
        options: shuffled,
        correctIndex: shuffled.indexOf(correctText)
      };
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gameKey, playSeed, shuffleOptions]);

  const current = preparedItems[idx];

  useEffect(() => {
    if (!useTimer || finished || selected !== null) return;
    if (secondsLeft <= 0) {
      setSelected(-1);
      return;
    }
    const t = window.setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(t);
  }, [useTimer, finished, selected, secondsLeft]);

  const handleChoose = (optIdx: number) => {
    if (selected !== null) return;
    setSelected(optIdx);
    if (optIdx === current.correctIndex) {
      const bonus = useTimer ? Math.max(10, secondsLeft) : 20;
      setScore((s) => s + bonus);
    }
  };

  const handleNext = () => {
    if (idx + 1 >= preparedItems.length) {
      setFinished(true);
      onFinish(score);
    } else {
      setIdx((i) => i + 1);
      setSelected(null);
      setShowHint(false);
      setShowPromptHy(false);
      setSecondsLeft(25);
    }
  };

  const restart = () => {
    setPlaySeed((s) => s + 1);
    setIdx(0);
    setScore(0);
    setSelected(null);
    setShowHint(false);
    setShowPromptHy(false);
    setSecondsLeft(25);
    setFinished(false);
  };

  if (finished) {
    return <GameResultCard title={gameKey} score={score} onRestart={restart} />;
  }

  const isCorrect = selected === current.correctIndex;

  return (
    <div className="mx-auto max-w-3xl rounded-2xl border border-[#7A1628]/15 bg-[#FFFDF8] p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#A8731A] tabular-nums">
        <span>Pregunta {idx + 1} / {items.length}</span>
        <div className="flex items-center gap-4">
          {useTimer && (
            <span className="inline-flex items-center gap-1 font-mono font-semibold text-[#7A1628]">
              <Clock className="h-3.5 w-3.5" />
              {secondsLeft}s
            </span>
          )}
          <span className="font-semibold text-[#3A0A16]">Puntos: {score}</span>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setShowPromptHy((v) => !v)}
        className="mt-4 block w-full text-left font-editorial text-2xl leading-snug text-[#3A0A16] transition-colors hover:text-[#7A1628] sm:text-3xl"
      >
        {current.promptEs}
      </button>
      {showPromptHy ? (
        <p className="mt-2 text-base text-[#7A1628]">{current.promptHy}</p>
      ) : (
        <p className="mt-1.5 text-xs text-[#A8731A]">
          Tocá la frase en español para ver la traducción al armenio
        </p>
      )}

      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {current.options.map((opt, oIdx) => {
          let cls = 'border-[#7A1628]/20 bg-[#FAF3E6]/60 text-[#2A0B12] hover:bg-[#F2E4CC]';
          if (selected !== null) {
            if (oIdx === current.correctIndex) {
              cls = 'border-[#1E6B47] bg-[#1E6B47]/15 text-[#144B31] font-semibold';
            } else if (oIdx === selected) {
              cls = 'border-[#961E33] bg-[#961E33]/15 text-[#7A1628]';
            }
          }
          return (
            <button
              key={opt}
              type="button"
              onClick={() => handleChoose(oIdx)}
              className={`rounded-xl border px-4 py-3.5 text-left text-sm transition-colors ${cls}`}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {selected === null && (
        <div className="mt-4">
          {!showHint ? (
            <button
              type="button"
              onClick={() => setShowHint(true)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A8731A] hover:underline"
            >
              <HelpCircle className="h-3.5 w-3.5" />
              <span>Ver pista</span>
            </button>
          ) : (
            <p className="rounded-lg bg-[#FAF3E6] p-3 text-xs text-[#551020]">{current.hintHy}</p>
          )}
        </div>
      )}

      {selected !== null && (
        <div className="mt-5 space-y-4">
          <div
            className={`flex items-start gap-2.5 rounded-xl p-4 text-sm ${
              isCorrect ? 'bg-[#1E6B47]/12 text-[#144B31]' : 'bg-[#961E33]/12 text-[#7A1628]'
            }`}
          >
            {isCorrect ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
            ) : (
              <XCircle className="mt-0.5 h-5 w-5 shrink-0" />
            )}
            <div>
              <p className="font-semibold">
                {selected === -1
                  ? '¡Se acabó el tiempo!'
                  : isCorrect
                  ? '¡Excelente!'
                  : 'No fue correcto'}
              </p>
              <p className="mt-1 text-xs leading-relaxed">{current.explainHy}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleNext}
            className="rounded-xl bg-[#7A1628] px-6 py-2.5 text-sm font-semibold text-[#FAF3E6] hover:bg-[#551020]"
          >
            {idx + 1 >= items.length ? 'Ver resultado' : 'Siguiente'}
          </button>
        </div>
      )}
    </div>
  );
}

/* ==================== GAME 3: MEMORY ==================== */

interface MemoryCard {
  uid: string;
  pairId: string;
  text: string;
  lang: 'es' | 'hy';
}

function MemoryGame({ onFinish }: { onFinish: (score: number) => void }) {
  const buildDeck = () =>
    shuffleArray<MemoryCard>(
      MEMORY_PAIRS.flatMap((p) => [
        { uid: `${p.id}-es`, pairId: p.id, text: p.es, lang: 'es' as const },
        { uid: `${p.id}-hy`, pairId: p.id, text: p.hy, lang: 'hy' as const }
      ])
    );

  const [cards, setCards] = useState<MemoryCard[]>(buildDeck);
  const [flipped, setFlipped] = useState<string[]>([]);
  const [matched, setMatched] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [elapsed, setElapsed] = useState(0);

  const isDone = matched.length === MEMORY_PAIRS.length;

  useEffect(() => {
    if (isDone) return;
    const t = window.setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => window.clearInterval(t);
  }, [isDone]);

  const handleCardClick = (card: MemoryCard) => {
    if (flipped.length === 2 || flipped.includes(card.uid) || matched.includes(card.pairId)) {
      return;
    }
    const nextFlipped = [...flipped, card.uid];
    setFlipped(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
      const first = cards.find((c) => c.uid === nextFlipped[0])!;
      const second = cards.find((c) => c.uid === nextFlipped[1])!;
      if (first.pairId === second.pairId && first.lang !== second.lang) {
        const nextMatched = [...matched, first.pairId];
        setMatched(nextMatched);
        setFlipped([]);
        if (nextMatched.length === MEMORY_PAIRS.length) {
          const finalScore = Math.max(40, 220 - moves * 6 - Math.floor(elapsed / 2));
          onFinish(finalScore);
        }
      } else {
        window.setTimeout(() => setFlipped([]), 800);
      }
    }
  };

  const restart = () => {
    setCards(buildDeck());
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setElapsed(0);
  };

  if (isDone) {
    const finalScore = Math.max(40, 220 - moves * 6 - Math.floor(elapsed / 2));
    return <GameResultCard title="Memory" score={finalScore} onRestart={restart} />;
  }

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#7A1628]/15 bg-[#FFFDF8] px-5 py-3 text-xs text-[#551020] tabular-nums">
        <span>Pares: <strong>{matched.length} / {MEMORY_PAIRS.length}</strong></span>
        <span>Movimientos: <strong>{moves}</strong></span>
        <span>Tiempo: <strong className="font-mono">{elapsed}s</strong></span>
        <button
          type="button"
          onClick={restart}
          className="inline-flex items-center gap-1 font-semibold text-[#7A1628] hover:underline"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reiniciar</span>
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {cards.map((card) => {
          const isOpen = flipped.includes(card.uid) || matched.includes(card.pairId);
          const isSolved = matched.includes(card.pairId);
          return (
            <button
              key={card.uid}
              type="button"
              onClick={() => handleCardClick(card)}
              className={`flex h-28 items-center justify-center rounded-xl border p-3 text-center text-sm font-medium transition-all ${
                isSolved
                  ? 'border-[#1E6B47] bg-[#1E6B47]/15 text-[#144B31]'
                  : isOpen
                  ? 'border-[#C88E26] bg-[#FFFDF8] text-[#3A0A16] shadow-md'
                  : 'border-[#E0AC43]/35 bg-[#3A0A16] text-[#F3C969] hover:bg-[#551020]'
              }`}
            >
              {isOpen ? (
                <span>{card.text}</span>
              ) : (
                <span className="font-editorial text-lg">MB</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ==================== GAME 4: ORDENA LAS PALABRAS ==================== */

function WordOrderGame({ onFinish }: { onFinish: (score: number) => void }) {
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedIndices, setSelectedIndices] = useState<number[]>([]);
  const [checked, setChecked] = useState<null | boolean>(null);
  const [showHint, setShowHint] = useState(false);
  const [showTranslation, setShowTranslation] = useState(false);
  const [finished, setFinished] = useState(false);

  const item = WORD_ORDER_DATA[idx];
  const shuffledWords = useMemo(() => shuffleArray(item.words), [idx]);

  const builtSentence = selectedIndices.map((i) => shuffledWords[i]).join(' ');
  const targetSentence = item.words.join(' ');

  const toggleWord = (wordIdx: number) => {
    if (checked !== null) return;
    if (selectedIndices.includes(wordIdx)) {
      setSelectedIndices((prev) => prev.filter((i) => i !== wordIdx));
    } else {
      setSelectedIndices((prev) => [...prev, wordIdx]);
    }
  };

  const checkAnswer = () => {
    const ok = builtSentence === targetSentence;
    setChecked(ok);
    if (ok) setScore((s) => s + 25);
  };

  const next = () => {
    if (idx + 1 >= WORD_ORDER_DATA.length) {
      setFinished(true);
      onFinish(score);
    } else {
      setIdx((i) => i + 1);
      setSelectedIndices([]);
      setChecked(null);
      setShowHint(false);
      setShowTranslation(false);
    }
  };

  const restart = () => {
    setIdx(0);
    setScore(0);
    setSelectedIndices([]);
    setChecked(null);
    setShowHint(false);
    setShowTranslation(false);
    setFinished(false);
  };

  if (finished) {
    return <GameResultCard title="Ordena las palabras" score={score} onRestart={restart} />;
  }

  return (
    <div className="mx-auto max-w-3xl rounded-2xl border border-[#7A1628]/15 bg-[#FFFDF8] p-6 sm:p-8">
      <div className="flex items-center justify-between text-xs text-[#A8731A] tabular-nums">
        <span>Oración {idx + 1} / {WORD_ORDER_DATA.length}</span>
        <span className="font-semibold text-[#3A0A16]">Puntos: {score}</span>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-medium text-[#3A0A16]">
          Tocá las palabras en el orden correcto para armar la oración.
        </p>
        <button
          type="button"
          onClick={() => setShowTranslation((v) => !v)}
          className="rounded-lg border border-[#7A1628]/20 bg-[#FAF3E6] px-3 py-1.5 text-xs font-semibold text-[#7A1628] hover:bg-[#F2E4CC] whitespace-nowrap shrink-0"
        >
          {showTranslation ? 'Ocultar armenio' : 'Ver traducción al armenio'}
        </button>
      </div>

      {(showTranslation || checked !== null) && (
        <p className="mt-2 rounded-lg bg-[#FAF3E6] px-3.5 py-2.5 text-base font-medium text-[#7A1628]">
          {item.hy}
        </p>
      )}

      {/* Answer tray */}
      <div className="mt-4 flex min-h-16 flex-wrap items-center gap-2 rounded-xl border border-dashed border-[#7A1628]/30 bg-[#FAF3E6] p-3">
        {selectedIndices.length === 0 ? (
          <span className="text-xs text-[#7A1628]/55">Tu oración aparecerá aquí...</span>
        ) : (
          selectedIndices.map((sIdx) => (
            <button
              key={`chosen-${sIdx}`}
              type="button"
              onClick={() => toggleWord(sIdx)}
              className="rounded-lg bg-[#7A1628] px-3 py-1.5 text-sm font-medium text-[#FAF3E6]"
            >
              {shuffledWords[sIdx]}
            </button>
          ))
        )}
      </div>

      {/* Word pool */}
      <div className="mt-4 flex flex-wrap gap-2">
        {shuffledWords.map((w, wIdx) => {
          const used = selectedIndices.includes(wIdx);
          return (
            <button
              key={`pool-${wIdx}`}
              type="button"
              disabled={used}
              onClick={() => toggleWord(wIdx)}
              className={`rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors ${
                used
                  ? 'border-[#7A1628]/10 bg-[#FAF3E6] text-[#7A1628]/30'
                  : 'border-[#7A1628]/25 bg-white text-[#2A0B12] hover:bg-[#F2E4CC]'
              }`}
            >
              {w}
            </button>
          );
        })}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        {checked === null ? (
          <>
            <button
              type="button"
              disabled={selectedIndices.length !== shuffledWords.length}
              onClick={checkAnswer}
              className="rounded-xl bg-[#7A1628] px-5 py-2.5 text-sm font-semibold text-[#FAF3E6] hover:bg-[#551020] disabled:opacity-40"
            >
              Comprobar
            </button>
            <button
              type="button"
              onClick={() => setSelectedIndices([])}
              className="rounded-xl border border-[#7A1628]/20 bg-white px-4 py-2.5 text-xs font-medium text-[#551020] hover:bg-[#FAF3E6]"
            >
              Limpiar
            </button>
            <button
              type="button"
              onClick={() => setShowHint(true)}
              className="text-xs font-medium text-[#A8731A] hover:underline"
            >
              Pista
            </button>
          </>
        ) : (
          <div className="w-full space-y-3">
            <div
              className={`rounded-xl p-4 text-sm ${
                checked ? 'bg-[#1E6B47]/12 text-[#144B31]' : 'bg-[#961E33]/12 text-[#7A1628]'
              }`}
            >
              <p className="font-semibold">
                {checked ? '¡Oración perfecta!' : 'Orden correcto:'}
              </p>
              <p className="mt-1 font-editorial text-base">{targetSentence}</p>
            </div>
            <button
              type="button"
              onClick={next}
              className="rounded-xl bg-[#7A1628] px-5 py-2.5 text-sm font-semibold text-[#FAF3E6] hover:bg-[#551020]"
            >
              Siguiente
            </button>
          </div>
        )}
      </div>

      {showHint && checked === null && (
        <p className="mt-3 rounded-lg bg-[#FAF3E6] p-3 text-xs text-[#551020]">{item.hintHy}</p>
      )}
    </div>
  );
}

/* ==================== GAME 6: ¿QUIÉN QUIERE SER MILLONARIO? ==================== */

function MillionaireGame({ onFinish }: { onFinish: (score: number) => void }) {
  const [playSeed, setPlaySeed] = useState(0);
  const [levelIdx, setLevelIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [eliminated, setEliminated] = useState<number[]>([]);
  const [used5050, setUsed5050] = useState(false);
  const [usedHint, setUsedHint] = useState(false);
  const [usedSkip, setUsedSkip] = useState(false);
  const [hintVisible, setHintVisible] = useState(false);
  const [gameOver, setGameOver] = useState<'won' | 'lost' | null>(null);

  const levels = useMemo(() => {
    return MILLIONAIRE_DATA.map((item) => {
      const correctText = item.options[item.correct];
      const shuffled = shuffleArray(item.options);
      return {
        ...item,
        options: shuffled,
        correct: shuffled.indexOf(correctText)
      };
    });
  }, [playSeed]);

  const q = levels[levelIdx];

  const handle5050 = () => {
    if (used5050 || selected !== null) return;
    const wrong = [0, 1, 2, 3].filter((i) => i !== q.correct);
    setEliminated(shuffleArray(wrong).slice(0, 2));
    setUsed5050(true);
  };

  const handleHint = () => {
    if (usedHint || selected !== null) return;
    setHintVisible(true);
    setUsedHint(true);
  };

  const handleSkip = () => {
    if (usedSkip || selected !== null) return;
    setUsedSkip(true);
    if (levelIdx + 1 >= levels.length) {
      setGameOver('won');
      onFinish(300);
    } else {
      setLevelIdx((l) => l + 1);
      setEliminated([]);
      setHintVisible(false);
    }
  };

  const choose = (optIdx: number) => {
    if (selected !== null) return;
    setSelected(optIdx);
    if (optIdx !== q.correct) {
      window.setTimeout(() => {
        setGameOver('lost');
        onFinish(levelIdx * 20);
      }, 1400);
    }
  };

  const nextLevel = () => {
    if (levelIdx + 1 >= levels.length) {
      setGameOver('won');
      onFinish(300);
    } else {
      setLevelIdx((l) => l + 1);
      setSelected(null);
      setEliminated([]);
      setHintVisible(false);
    }
  };

  const restart = () => {
    setPlaySeed((s) => s + 1);
    setLevelIdx(0);
    setSelected(null);
    setEliminated([]);
    setUsed5050(false);
    setUsedHint(false);
    setUsedSkip(false);
    setHintVisible(false);
    setGameOver(null);
  };

  if (gameOver) {
    return (
      <GameResultCard
        title={
          gameOver === 'won'
            ? '¡Ganaste $ 1.000.000!'
            : `Llegaste al nivel ${levelIdx + 1}`
        }
        score={gameOver === 'won' ? 300 : levelIdx * 20}
        onRestart={restart}
      />
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="rounded-2xl border border-[#E0AC43]/40 bg-[#24060D] p-6 text-[#FAF3E6] sm:p-8 lg:col-span-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-xs text-[#F3C969] tabular-nums">
            Nivel {q.level} / 15 · Premio: {q.prize}
          </span>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={used5050 || selected !== null}
              onClick={handle5050}
              className="rounded-lg border border-[#E0AC43]/45 bg-[#3A0A16] px-3 py-1.5 text-xs font-semibold text-[#F3C969] hover:bg-[#551020] disabled:opacity-35"
            >
              50 / 50
            </button>
            <button
              type="button"
              disabled={usedHint || selected !== null}
              onClick={handleHint}
              className="rounded-lg border border-[#E0AC43]/45 bg-[#3A0A16] px-3 py-1.5 text-xs font-semibold text-[#F3C969] hover:bg-[#551020] disabled:opacity-35"
            >
              Pista
            </button>
            <button
              type="button"
              disabled={usedSkip || selected !== null}
              onClick={handleSkip}
              className="rounded-lg border border-[#E0AC43]/45 bg-[#3A0A16] px-3 py-1.5 text-xs font-semibold text-[#F3C969] hover:bg-[#551020] disabled:opacity-35"
            >
              Saltar
            </button>
          </div>
        </div>

        <h3 className="mt-5 font-editorial text-2xl leading-snug text-[#FAF3E6]">{q.q}</h3>

        {hintVisible && (
          <p className="mt-3 rounded-lg border border-[#E0AC43]/30 bg-[#3A0A16] p-3 text-xs text-[#F3C969]">
            {q.hintHy}
          </p>
        )}

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {q.options.map((opt, i) => {
            const isElim = eliminated.includes(i);
            let cls =
              'border-[#E0AC43]/30 bg-[#3A0A16] text-[#FAF3E6] hover:border-[#F3C969] hover:bg-[#551020]';
            if (selected !== null) {
              if (i === q.correct) {
                cls = 'border-[#2DA86E] bg-[#1E6B47] text-white font-semibold';
              } else if (i === selected) {
                cls = 'border-[#E05263] bg-[#961E33] text-white';
              }
            }
            return (
              <button
                key={opt}
                type="button"
                disabled={isElim || selected !== null}
                onClick={() => choose(i)}
                className={`rounded-xl border px-4 py-3.5 text-left text-sm transition-colors ${
                  isElim ? 'opacity-20' : cls
                }`}
              >
                <span className="mr-2 font-mono text-xs text-[#F3C969]">
                  {String.fromCharCode(65 + i)}:
                </span>
                {opt}
              </button>
            );
          })}
        </div>

        {selected !== null && (
          <div className="mt-5 space-y-3">
            <p className="rounded-lg bg-white/10 p-3 text-xs text-[#F3C969]">{q.explainHy}</p>
            {selected === q.correct && (
              <button
                type="button"
                onClick={nextLevel}
                className="rounded-xl bg-[#C88E26] px-6 py-2.5 text-sm font-semibold text-[#24060D] hover:bg-[#E0AC43]"
              >
                Siguiente nivel
              </button>
            )}
          </div>
        )}
      </div>

      {/* Prize Ladder */}
      <div className="rounded-2xl border border-[#7A1628]/15 bg-[#FFFDF8] p-4 lg:col-span-4">
        <p className="mb-2 px-2 text-xs font-semibold text-[#7A1628]">
          Escalera de premios
        </p>
        <div className="space-y-1">
          {[...MILLIONAIRE_DATA].reverse().map((row) => {
            const isCurrent = row.level === q.level;
            const isPassed = row.level < q.level;
            return (
              <div
                key={row.level}
                className={`flex items-center justify-between rounded-lg px-3 py-1.5 font-mono text-xs tabular-nums ${
                  isCurrent
                    ? 'bg-[#7A1628] font-bold text-[#F3C969]'
                    : isPassed
                    ? 'bg-[#1E6B47]/12 text-[#144B31]'
                    : 'text-[#551020]/70'
                }`}
              >
                <span>{String(row.level).padStart(2, '0')}</span>
                <span>{row.prize}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ==================== GAME 8: ESCUCHA Y ELIGE ==================== */

function ListenChooseGame({ onFinish }: { onFinish: (score: number) => void }) {
  const [playSeed, setPlaySeed] = useState(0);
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [playNonce, setPlayNonce] = useState(0);
  const [finished, setFinished] = useState(false);

  const item = LISTEN_CHOOSE_DATA[idx];
  const shuffledOptions = useMemo(() => shuffleArray(item.options), [idx, playSeed]);

  const choose = (opt: string) => {
    if (selected !== null) return;
    setSelected(opt);
    if (opt === item.correctEs) {
      setScore((s) => s + 30);
    }
  };

  const next = () => {
    if (idx + 1 >= LISTEN_CHOOSE_DATA.length) {
      setFinished(true);
      onFinish(score);
    } else {
      setIdx((i) => i + 1);
      setSelected(null);
      setPlayNonce((n) => n + 1);
    }
  };

  const restart = () => {
    setPlaySeed((s) => s + 1);
    setIdx(0);
    setScore(0);
    setSelected(null);
    setPlayNonce((n) => n + 1);
    setFinished(false);
  };

  if (finished) {
    return <GameResultCard title="Escucha y elige" score={score} onRestart={restart} />;
  }

  const embedUrl = `https://www.youtube.com/embed/${item.youtubeId}?start=${item.start}&end=${item.end}&rel=0&cc_load_policy=0&autoplay=${
    playNonce > 0 ? 1 : 0
  }`;

  return (
    <div className="mx-auto max-w-3xl space-y-5 rounded-2xl border border-[#7A1628]/15 bg-[#FFFDF8] p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#A8731A] tabular-nums">
        <span>
          Fragmento {idx + 1} / {LISTEN_CHOOSE_DATA.length} · Cap. {item.episode} ({item.timecode})
        </span>
        <span className="font-semibold text-[#3A0A16]">Puntos: {score}</span>
      </div>

      <div className="overflow-hidden rounded-xl border border-[#7A1628]/20 bg-black">
        <div className="aspect-video w-full">
          <iframe
            key={`${item.id}-${playNonce}`}
            src={embedUrl}
            title={`Escucha y elige ${item.timecode}`}
            className="h-full w-full"
            allow="autoplay; encrypted-media"
            allowFullScreen
          />
        </div>
      </div>

      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-[#3A0A16]">
          ¿Qué frase se escucha en este fragmento?
        </p>
        <button
          type="button"
          onClick={() => setPlayNonce((n) => n + 1)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#7A1628]/25 bg-[#FAF3E6] px-3 py-1.5 text-xs font-semibold text-[#7A1628] hover:bg-[#F2E4CC] whitespace-nowrap shrink-0"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Repetir</span>
        </button>
      </div>

      <div className="space-y-2.5">
        {shuffledOptions.map((opt) => {
          let cls = 'border-[#7A1628]/20 bg-[#FAF3E6]/60 text-[#2A0B12] hover:bg-[#F2E4CC]';
          if (selected !== null) {
            if (opt === item.correctEs) {
              cls = 'border-[#1E6B47] bg-[#1E6B47]/15 text-[#144B31] font-semibold';
            } else if (opt === selected) {
              cls = 'border-[#961E33] bg-[#961E33]/15 text-[#7A1628]';
            }
          }
          return (
            <button
              key={opt}
              type="button"
              onClick={() => choose(opt)}
              className={`block w-full rounded-xl border px-4 py-3 text-left text-sm transition-colors ${cls}`}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {selected !== null && (
        <div className="space-y-3 pt-2">
          <p className="rounded-xl bg-[#FAF3E6] p-4 text-sm text-[#551020]">
            <strong>Traducción al armenio:</strong> {item.hy}
          </p>
          <button
            type="button"
            onClick={next}
            className="rounded-xl bg-[#7A1628] px-6 py-2.5 text-sm font-semibold text-[#FAF3E6] hover:bg-[#551020]"
          >
            Siguiente
          </button>
        </div>
      )}
    </div>
  );
}

/* ==================== GAME 10: RECONSTRUYE EL DIÁLOGO ==================== */

function DialogueRebuildGame({ onFinish }: { onFinish: (score: number) => void }) {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [orderedIds, setOrderedIds] = useState<string[]>([]);
  const [checked, setChecked] = useState<boolean | null>(null);
  const [finished, setFinished] = useState(false);
  const [showDialogueHy, setShowDialogueHy] = useState(false);

  const scene = DIALOGUE_REBUILD_DATA[sceneIdx];
  const shuffledLines = useMemo(() => shuffleArray(scene.lines), [sceneIdx]);

  const toggleLine = (id: string) => {
    if (checked !== null) return;
    if (orderedIds.includes(id)) {
      setOrderedIds((prev) => prev.filter((x) => x !== id));
    } else {
      setOrderedIds((prev) => [...prev, id]);
    }
  };

  const checkOrder = () => {
    const correctIds = scene.lines.map((l) => l.id);
    const ok = correctIds.every((id, i) => orderedIds[i] === id);
    setChecked(ok);
    if (ok) setScore((s) => s + 40);
  };

  const next = () => {
    if (sceneIdx + 1 >= DIALOGUE_REBUILD_DATA.length) {
      setFinished(true);
      onFinish(score);
    } else {
      setSceneIdx((i) => i + 1);
      setOrderedIds([]);
      setChecked(null);
    }
  };

  const restart = () => {
    setSceneIdx(0);
    setScore(0);
    setOrderedIds([]);
    setChecked(null);
    setFinished(false);
  };

  if (finished) {
    return <GameResultCard title="Reconstruye el diálogo" score={score} onRestart={restart} />;
  }

  return (
    <div className="mx-auto max-w-3xl space-y-5 rounded-2xl border border-[#7A1628]/15 bg-[#FFFDF8] p-6 sm:p-8">
      <div className="flex items-center justify-between text-xs text-[#A8731A] tabular-nums">
        <span>Escena {sceneIdx + 1} / {DIALOGUE_REBUILD_DATA.length}</span>
        <span className="font-semibold text-[#3A0A16]">Puntos: {score}</span>
      </div>

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-editorial text-2xl text-[#3A0A16]">{scene.titleEs}</h3>
          {showDialogueHy && (
            <p className="mt-0.5 text-sm text-[#7A1628]">{scene.titleHy}</p>
          )}
        </div>
        <button
          type="button"
          onClick={() => setShowDialogueHy((v) => !v)}
          className="rounded-lg border border-[#7A1628]/20 bg-[#FAF3E6] px-3 py-1.5 text-xs font-semibold text-[#7A1628] hover:bg-[#F2E4CC] whitespace-nowrap shrink-0"
        >
          {showDialogueHy ? 'Ocultar armenio' : 'Ver en armenio'}
        </button>
      </div>

      <p className="text-xs text-[#551020]/80">
        Tocá las réplicas en el orden en que ocurrieron en la serie.
      </p>

      <div className="space-y-2.5">
        {shuffledLines.map((line) => {
          const orderPos = orderedIds.indexOf(line.id);
          const isPicked = orderPos !== -1;
          return (
            <button
              key={line.id}
              type="button"
              onClick={() => toggleLine(line.id)}
              className={`flex w-full items-start gap-3 rounded-xl border p-4 text-left transition-colors ${
                isPicked
                  ? 'border-[#7A1628] bg-[#7A1628]/10'
                  : 'border-[#7A1628]/20 bg-[#FAF3E6]/60 hover:bg-[#F2E4CC]'
              }`}
            >
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold ${
                  isPicked ? 'bg-[#7A1628] text-[#FAF3E6]' : 'bg-white text-[#7A1628]/50'
                }`}
              >
                {isPicked ? orderPos + 1 : '·'}
              </span>
              <div>
                <p className="text-xs font-semibold text-[#A8731A]">{line.speaker}</p>
                <p className="text-base font-medium text-[#2A0B12]">{line.es}</p>
                {(showDialogueHy || checked !== null) && (
                  <p className="mt-1 text-sm text-[#551020]/85">{line.hy}</p>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {checked === null ? (
        <div className="flex items-center gap-3">
          <button
            type="button"
            disabled={orderedIds.length !== scene.lines.length}
            onClick={checkOrder}
            className="rounded-xl bg-[#7A1628] px-5 py-2.5 text-sm font-semibold text-[#FAF3E6] hover:bg-[#551020] disabled:opacity-40"
          >
            Comprobar secuencia
          </button>
          <button
            type="button"
            onClick={() => setOrderedIds([])}
            className="rounded-xl border border-[#7A1628]/20 bg-white px-4 py-2.5 text-xs font-medium text-[#551020]"
          >
            Reiniciar orden
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          <div
            className={`rounded-xl p-4 text-sm ${
              checked ? 'bg-[#1E6B47]/12 text-[#144B31]' : 'bg-[#961E33]/12 text-[#7A1628]'
            }`}
          >
            <p className="font-semibold">
              {checked
                ? '¡Diálogo reconstruido a la perfección!'
                : 'Secuencia correcta:'}
            </p>
            <ol className="mt-2 list-decimal space-y-1 pl-5 text-xs">
              {scene.lines.map((l) => (
                <li key={l.id}>
                  <strong>{l.speaker}:</strong> {l.es}
                </li>
              ))}
            </ol>
          </div>
          <button
            type="button"
            onClick={next}
            className="rounded-xl bg-[#7A1628] px-6 py-2.5 text-sm font-semibold text-[#FAF3E6] hover:bg-[#551020]"
          >
            Siguiente escena
          </button>
        </div>
      )}
    </div>
  );
}

/* ==================== SHARED RESULT CARD ==================== */

function GameResultCard({
  title,
  score,
  onRestart
}: {
  title: string;
  score: number;
  onRestart: () => void;
}) {
  return (
    <div className="mx-auto max-w-xl rounded-2xl border border-[#E0AC43]/50 bg-gradient-to-b from-[#3A0A16] to-[#24060D] p-8 text-center text-[#FAF3E6] shadow-xl">
      <div className="film-strip-edge mb-5 h-1.5 w-full opacity-60" />
      <Trophy className="mx-auto h-12 w-12 text-[#F3C969]" />
      <h3 className="mt-4 font-editorial text-3xl text-[#FAF3E6]">{title}</h3>
      <p className="mt-2 text-sm text-[#F3C969]">
        ¡Excelente trabajo!
      </p>
      <div className="my-6 inline-flex items-center gap-2 rounded-xl border border-[#E0AC43]/40 bg-[#3A0A16] px-6 py-3 font-editorial text-3xl font-bold text-[#F3C969] tabular-nums">
        <Sparkles className="h-6 w-6" />
        <span>{score} puntos</span>
      </div>
      <div>
        <button
          type="button"
          onClick={onRestart}
          className="inline-flex items-center gap-2 rounded-xl bg-[#C88E26] px-6 py-3 text-sm font-semibold text-[#24060D] hover:bg-[#E0AC43]"
        >
          <RotateCcw className="h-4 w-4" />
          <span>Jugar de nuevo</span>
        </button>
      </div>
    </div>
  );
}
