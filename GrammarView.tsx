import { useState } from 'react';
import { CheckCircle2, Play, XCircle } from 'lucide-react';
import {
  ARGENTINE_SLANG_GUIDE,
  GRAMMAR_TOPICS,
  VOSEO_COMPARISON
} from './grammarData';
import type { EpisodeId } from './types';

function seededShuffleOptions(options: string[], correctIndex: number, seedKey: string) {
  const correctText = options[correctIndex];
  const copy = [...options];
  let seed = 0;
  for (let i = 0; i < seedKey.length; i++) {
    seed = (seed * 31 + seedKey.charCodeAt(i)) % 233280;
  }
  for (let i = copy.length - 1; i > 0; i--) {
    seed = (seed * 9301 + 49297) % 233280;
    const j = seed % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return { options: copy, correctIndex: copy.indexOf(correctText) };
}

interface GrammarViewProps {
  completedGrammarIds: string[];
  onCompleteGrammarExercise: (exerciseId: string) => void;
  onWatchScene: (episode: EpisodeId, start: number) => void;
}

export default function GrammarView({
  completedGrammarIds,
  onCompleteGrammarExercise,
  onWatchScene
}: GrammarViewProps) {
  const [selectedTopicId, setSelectedTopicId] = useState<string>(GRAMMAR_TOPICS[0].id);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  const toggleReveal = (key: string) =>
    setRevealed((prev) => ({ ...prev, [key]: !prev[key] }));

  const activeTopic =
    GRAMMAR_TOPICS.find((t) => t.id === selectedTopicId) || GRAMMAR_TOPICS[0];

  const handleSelectOption = (exerciseId: string, optionIdx: number, correctIdx: number) => {
    setAnswers((prev) => ({ ...prev, [exerciseId]: optionIdx }));
    if (optionIdx === correctIdx) {
      onCompleteGrammarExercise(exerciseId);
    }
  };

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="border-b border-[#7A1628]/15 pb-5">
        <p className="text-xs font-medium text-[#A8731A]">
          Gramática en contexto
        </p>
        <h2 className="mt-1 font-editorial text-3xl text-[#3A0A16]">
          Gramática
        </h2>
        <p className="mt-1 max-w-3xl text-sm leading-relaxed text-[#551020]/85">
          18 temas gramaticales con diálogos reales de los capítulos 29 y 30, con atención especial al español argentino (voseo y lunfardo). Tocá cualquier título o ejemplo en español para abrir la explicación en armenio.
        </p>
      </div>

      {/* Topic Selector + Active Topic Detail */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left topic index */}
        <aside className="lg:col-span-4">
          <div className="rounded-2xl border border-[#7A1628]/15 bg-[#FFFDF8] p-3">
            <p className="px-3 py-2 text-xs font-semibold text-[#7A1628]">
              Temas ({GRAMMAR_TOPICS.length})
            </p>
            <div className="max-h-[600px] space-y-1 overflow-y-auto cinema-scroll">
              {GRAMMAR_TOPICS.map((topic, idx) => {
                const isSelected = topic.id === activeTopic.id;
                const allDone = topic.exercises.every((ex) =>
                  completedGrammarIds.includes(ex.id)
                );
                return (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => setSelectedTopicId(topic.id)}
                    className={`flex w-full items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-left transition-colors ${
                      isSelected
                        ? 'bg-[#7A1628] text-[#FAF3E6]'
                        : 'text-[#2A0B12] hover:bg-[#FAF3E6]'
                    }`}
                  >
                    <p className="min-w-0 truncate text-sm font-semibold">
                      {String(idx + 1).padStart(2, '0')}. {topic.titleEs}
                    </p>
                    {allDone && (
                      <CheckCircle2
                        className={`h-4 w-4 shrink-0 ${
                          isSelected ? 'text-[#F3C969]' : 'text-[#1E6B47]'
                        }`}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Right active topic content */}
        <div className="space-y-6 lg:col-span-8">
          <div className="rounded-2xl border border-[#7A1628]/15 bg-[#FFFDF8] p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#A8731A]">
              <span>Tema gramatical</span>
              {activeTopic.argentineFocus && (
                <span>Español rioplatense</span>
              )}
            </div>
            <button
              type="button"
              onClick={() => toggleReveal(`topic-${activeTopic.id}`)}
              className="mt-1 block w-full text-left"
            >
              <h3 className="font-editorial text-2xl text-[#3A0A16] transition-colors hover:text-[#7A1628] sm:text-3xl">
                {activeTopic.titleEs}
              </h3>
              {!revealed[`topic-${activeTopic.id}`] && (
                <p className="mt-1.5 text-xs font-medium text-[#A8731A]">
                  Tocá el tema en español para abrir la explicación en armenio →
                </p>
              )}
            </button>

            {/* Armenian Explanation (on click) */}
            {revealed[`topic-${activeTopic.id}`] && (
              <div className="mt-4 space-y-2 rounded-xl border border-[#7A1628]/12 bg-[#FAF3E6]/70 p-4">
                <p className="text-base font-semibold text-[#7A1628]">{activeTopic.titleHy}</p>
                <p className="text-base leading-relaxed text-[#2A0B12]/90">
                  {activeTopic.summaryHy}
                </p>
              </div>
            )}

            {/* Formula */}
            <div className="mt-5 rounded-xl border border-[#C88E26]/35 bg-[#FAF3E6] p-4">
              <p className="text-xs font-semibold text-[#A8731A]">
                Fórmula
              </p>
              <p className="mt-1 font-mono text-sm font-medium text-[#3A0A16]">
                {activeTopic.formula}
              </p>
            </div>

            {/* Real Examples from the Series */}
            <div className="mt-6">
              <p className="mb-3 text-xs font-semibold text-[#7A1628]">
                Ejemplos reales de la serie · Tocá cada frase para ver la traducción al armenio
              </p>
              <div className="divide-y divide-[#7A1628]/10 rounded-xl border border-[#7A1628]/12 bg-[#FAF3E6]/55">
                {activeTopic.examples.map((ex, i) => {
                  const exKey = `${activeTopic.id}-ex-${i}`;
                  const isOpen = Boolean(revealed[exKey]);
                  return (
                    <div
                      key={exKey}
                      className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center"
                    >
                      <div className="min-w-0 flex-1">
                        <button
                          type="button"
                          onClick={() => toggleReveal(exKey)}
                          className="block w-full text-left font-editorial text-lg font-semibold text-[#2A0B12] transition-colors hover:text-[#7A1628] sm:text-xl"
                        >
                          «{ex.es}»
                        </button>
                        {isOpen && (
                          <p className="mt-1.5 text-base text-[#551020]">{ex.hy}</p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => onWatchScene(ex.episode, ex.start)}
                        className="inline-flex items-center gap-1.5 self-start rounded-lg border border-[#7A1628]/25 bg-white px-3 py-1.5 font-mono text-xs font-semibold text-[#7A1628] tabular-nums transition-colors hover:bg-[#7A1628] hover:text-[#FAF3E6] sm:self-center whitespace-nowrap shrink-0"
                      >
                        <Play className="h-3 w-3 fill-current" />
                        <span>Cap. {ex.episode} · {ex.timecode}</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Interactive Exercises */}
            <div className="mt-7 border-t border-[#7A1628]/15 pt-6">
              <p className="mb-4 text-xs font-semibold text-[#7A1628]">
                Ejercicio interactivo
              </p>
              <div className="space-y-5">
                {activeTopic.exercises.map((ex) => {
                  const shuffled = seededShuffleOptions(ex.options, ex.correctIndex, ex.id);
                  const chosen = answers[ex.id];
                  const isAnswered = chosen !== undefined;
                  const isCorrect = chosen === shuffled.correctIndex;
                  const promptOpen = Boolean(revealed[`prompt-${ex.id}`]);
                  return (
                    <div
                      key={ex.id}
                      className="rounded-xl border border-[#7A1628]/15 bg-[#FAF3E6]/65 p-5"
                    >
                      <button
                        type="button"
                        onClick={() => toggleReveal(`prompt-${ex.id}`)}
                        className="block w-full text-left text-base font-semibold text-[#2A0B12] transition-colors hover:text-[#7A1628] sm:text-lg"
                      >
                        {ex.promptEs}
                      </button>
                      {promptOpen && (
                        <p className="mt-1 text-sm text-[#7A1628]">{ex.promptHy}</p>
                      )}

                      <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {shuffled.options.map((opt, oIdx) => {
                          let btnClass =
                            'border-[#7A1628]/20 bg-white text-[#2A0B12] hover:bg-[#F2E4CC]';
                          if (isAnswered) {
                            if (oIdx === shuffled.correctIndex) {
                              btnClass = 'border-[#1E6B47] bg-[#1E6B47]/15 text-[#144B31] font-semibold';
                            } else if (oIdx === chosen) {
                              btnClass = 'border-[#961E33] bg-[#961E33]/15 text-[#7A1628]';
                            }
                          }
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() =>
                                handleSelectOption(ex.id, oIdx, shuffled.correctIndex)
                              }
                              className={`rounded-lg border px-4 py-2.5 text-left text-sm transition-colors ${btnClass}`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>

                      {isAnswered && (
                        <div
                          className={`mt-4 flex items-start gap-2.5 rounded-lg p-3 text-sm ${
                            isCorrect
                              ? 'bg-[#1E6B47]/12 text-[#144B31]'
                              : 'bg-[#961E33]/12 text-[#7A1628]'
                          }`}
                        >
                          {isCorrect ? (
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                          ) : (
                            <XCircle className="mt-0.5 h-4 w-4 shrink-0" />
                          )}
                          <div>
                            <p className="font-semibold">
                              {isCorrect ? '¡Correcto!' : 'Intentalo de nuevo'}
                            </p>
                            <p className="mt-0.5 text-xs leading-relaxed">{ex.explanationHy}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Dedicated Argentine Spanish Comparison Section */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Voseo comparison table */}
        <div className="overflow-hidden rounded-2xl border border-[#E0AC43]/40 bg-[#FFFDF8]">
          <div className="bg-[#3A0A16] px-6 py-4 text-[#FAF3E6]">
            <h3 className="font-editorial text-xl">
              Español general vs. Español argentino (Voseo)
            </h3>
            <p className="mt-0.5 text-xs text-[#F3C969]">
              Tocá cualquier fila para ver la traducción al armenio
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#7A1628]/15 bg-[#FAF3E6] text-xs text-[#7A1628]">
                <tr>
                  <th className="px-5 py-3 font-semibold">Español general</th>
                  <th className="px-5 py-3 font-semibold">Español argentino</th>
                  <th className="px-5 py-3 font-semibold">Traducción</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#7A1628]/10">
                {VOSEO_COMPARISON.map((row) => {
                  const vKey = `voseo-${row.argentino}`;
                  const open = Boolean(revealed[vKey]);
                  return (
                    <tr
                      key={row.argentino}
                      onClick={() => toggleReveal(vKey)}
                      className="cursor-pointer transition-colors hover:bg-[#FAF3E6]/80"
                    >
                      <td className="px-5 py-3.5 text-base text-[#2A0B12]/80">{row.general}</td>
                      <td className="px-5 py-3.5 text-base font-semibold text-[#7A1628]">
                        {row.argentino}
                      </td>
                      <td className="px-5 py-3.5 text-base text-[#2A0B12]">
                        {open ? (
                          row.hy
                        ) : (
                          <span className="text-xs font-medium text-[#A8731A]">
                            Tocá para ver →
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Argentine Slang Spotlight */}
        <div className="overflow-hidden rounded-2xl border border-[#7A1628]/15 bg-[#FFFDF8]">
          <div className="bg-[#551020] px-6 py-4 text-[#FAF3E6]">
            <h3 className="font-editorial text-xl">
              Léxico coloquial argentino · Tocá cada palabra
            </h3>
            <p className="mt-0.5 text-xs text-[#F3C969]">
              laburo · plata · acá · bárbaro · compinche · buchona · macana
            </p>
          </div>
          <div className="divide-y divide-[#7A1628]/10">
            {ARGENTINE_SLANG_GUIDE.map((item) => {
              const sKey = `slang-${item.word}`;
              const open = Boolean(revealed[sKey]);
              return (
                <button
                  key={item.word}
                  type="button"
                  onClick={() => toggleReveal(sKey)}
                  className="block w-full p-4 text-left transition-colors hover:bg-[#FAF3E6]/70 sm:px-6"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-editorial text-xl font-bold text-[#7A1628]">
                      {item.word}
                    </span>
                    {open ? (
                      <span className="text-base font-semibold text-[#A8731A]">{item.hy}</span>
                    ) : (
                      <span className="text-xs text-[#A8731A]">Tocá para traducir →</span>
                    )}
                  </div>
                  <p className="mt-1 font-mono text-xs text-[#551020]/80">{item.example}</p>
                  {open && (
                    <p className="mt-2 text-sm leading-relaxed text-[#2A0B12]/90">
                      {item.usageHy}
                    </p>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
