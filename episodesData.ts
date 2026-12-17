import cap29Data from './cap29Subtitles.json';
import cap30Data from './cap30Subtitles.json';
import type { EpisodeId, EpisodeMeta, SubtitleLine } from './types';

export const EPISODES: Record<EpisodeId, EpisodeMeta> = {
  29: {
    id: 29,
    titleEs: 'Capítulo 29 — El secreto del hijo perdido',
    titleHy: 'Սերիա 29 — Կորած երեխայի գաղտնիքը',
    subtitleEs: 'Milagros le confiesa la verdad a Angélica y el padre Manuel decide hablar con Federico',
    subtitleHy: 'Միլագրոսը Անխելիկային հայտնում է ճշմարտությունը, իսկ հայր Մանուելը որոշում է խոսել Ֆեդերիկոյի հետ',
    youtubeId: '67G7kX1p5vw',
    youtubeUrl: 'https://www.youtube.com/watch?v=67G7kX1p5vw',
    durationLabel: '36:53',
    totalLines: (cap29Data as SubtitleLine[]).length,
    synopsisEs:
      'Milagros se ofrece a ayudar a Federico a encontrar a su hijo perdido sin saber que se trata de ella misma. Al revelarle a doña Angélica que su nieto vive, desata preguntas incómodas de Victoria e Ivo en plena cena familiar, mientras Andrea se muda a la mansión y el padre Manuel sorprende a Federico con la verdad.',
    synopsisHy:
      'Միլագրոսն առաջարկում է օգնել Ֆեդերիկոյին գտնել իր կորած երեխային՝ չիմանալով, որ խոսքը հենց իր մասին է։ Երբ նա տիկին Անխելիկային հայտնում է, որ թոռնիկը ողջ է, Վիկտորիան և Իվոն ընտանեկան ընթրիքի ժամանակ սկսում են հարցաքննել ծնողներին, Անդրեան տեղափոխվում է առանձնատուն, իսկ հայր Մանուելը վերջապես Ֆեդերիկոյին բացում է ողջ ճշմարտությունը։'
  },
  30: {
    id: 30,
    titleEs: 'Capítulo 30 — Noche de Reyes y verdades ocultas',
    titleHy: 'Սերիա 30 — Մոգերի գիշերը և թաքնված ճշմարտությունները',
    subtitleEs: 'Federico decide alejar a Milagros de la mansión y Angélica descubre su ausencia',
    subtitleHy: 'Ֆեդերիկոն որոշում է հեռացնել Միլագրոսին առանձնատնից, իսկ Անխելիկան բացահայտում է նրա բացակայությունը',
    youtubeId: 'TSeC5DgSnTI',
    youtubeUrl: 'https://www.youtube.com/watch?v=TSeC5DgSnTI',
    durationLabel: '36:35',
    totalLines: (cap30Data as SubtitleLine[]).length,
    synopsisEs:
      'Impactado al saber que Milagros es su hija, Federico exige silencio absoluto y la devuelve al convento sin explicaciones. Doña Angélica sospecha de su repentina partida e interroga a Ivo, mientras Damián presenta a Leticia en la mansión y la noche de Reyes trae una sorpresa inesperada para Milagros.',
    synopsisHy:
      'Ցնցված լինելով այն լուրից, որ Միլագրոսն իր դուստրն է՝ Ֆեդերիկոն պահանջում է պահել գաղտնիքը և առանց բացատրության նրան վերադարձնում է վանք։ Տիկին Անխելիկան կասկածում է նրա հանկարծակի հեռանալուն և հարցաքննում է Իվոյին, Դամիանը տանը ծանոթացնում է Լետիսիային, իսկ Մոգերի գիշերը անսպասելի անակնկալ է բերում Միլագրոսին։'
  }
};

export const EPISODE_LIST: EpisodeMeta[] = [EPISODES[29], EPISODES[30]];

export const SUBTITLES_BY_EPISODE: Record<EpisodeId, SubtitleLine[]> = {
  29: cap29Data as SubtitleLine[],
  30: cap30Data as SubtitleLine[]
};

export function formatTime(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}
