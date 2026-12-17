import type { EpisodeId } from './types';

export const WHO_SAID_IT_DATA = [
  {
    quote: '«El señor Federico se enamoró de una mucama. Y lo que yo voy a hacer es ayudar a encontrar a ese hijo».',
    speaker: 'Milagros',
    options: ['Milagros', 'Lina', 'Victoria', 'Socorro'],
    hintHy: 'Ասում է հայր Մանուելին՝ 29-րդ սերիայի սկզբում (2:26)։',
    explainHy: 'Միլագրոսն է (Չոլիտոն) պատմում հայր Մանուելին՝ չիմանալով, որ խոսքը հենց իր մասին է։'
  },
  {
    quote: '«Soy la novia de tu hijo. Y me voy a casar con él».',
    speaker: 'Andrea',
    options: ['Andrea', 'Victoria', 'Luisa', 'Marta'],
    hintHy: 'Ասում է Ֆեդերիկոյին իր բնակարանում (Սերիա 29, 4:30)։',
    explainHy: 'Անդրեան է հիշեցնում Ֆեդերիկոյին, որ ինքը Իվոյի հարսնացուն է։'
  },
  {
    quote: '«No sabés lo feliz que soy. Me devolviste la vida».',
    speaker: 'Angélica',
    options: ['Angélica', 'Luisa', 'Socorro', 'Leticia'],
    hintHy: 'Ասում է Միլագրոսին՝ թոռնիկի մասին լուրը լսելիս (Սերիա 29, 8:49)։',
    explainHy: 'Տիկին Անխելիկան երջանկությունից ասում է Միլագրոսին՝ իմանալով, որ թոռնիկը ողջ է։'
  },
  {
    quote: '«Yo me quiero casar con su hija y adoptarla a usted... No, al revés».',
    speaker: 'Ramón',
    options: ['Ramón', 'Rocky', 'Bernardo', 'Damián'],
    hintHy: 'Խոհանոցում շփոթված ամուսնության առաջարկ է անում Սոկոռոյին (Սերիա 29, 7:06)։',
    explainHy: 'Ռամոնն է Սոկոռոյին առաջարկություն անելիս շփոթում բառերը։'
  },
  {
    quote: '«Siempre y cuando vos seas generoso conmigo. ¿Qué participación vengo a tener en este negocio, diputado?»',
    speaker: 'Damián',
    options: ['Damián', 'Federico', 'Bernardo', 'Ivo'],
    hintHy: 'Շանտաժի է ենթարկում աներձագին (Սերիա 29, 20:43)։',
    explainHy: 'Դամիանն է Ֆեդերիկոյից բաժին պահանջում նրա գործարքներում։'
  },
  {
    quote: '«Bobby, la miro y me enternece. O sea, la veo y me confundo».',
    speaker: 'Ivo',
    options: ['Ivo', 'Rocky', 'Ramón', 'Federico'],
    hintHy: 'Խոստովանում է իր մտերիմ ընկերոջը Միլագրոսի մասին (Սերիա 29, 31:10)։',
    explainHy: 'Իվոն է Բոբիին խոստովանում, որ Միլագրոսն իրեն հուզում ու շփոթեցնում է։'
  },
  {
    quote: '«Esa empleada fue mamá de una niña y usted la aloja en su casa».',
    speaker: 'Padre Manuel',
    options: ['Padre Manuel', 'Bernardo', 'Federico', 'Damián'],
    hintHy: '29-րդ սերիայի ավարտի մեծ բացահայտումը (36:37)։',
    explainHy: 'Հայր Մանուելն է Ֆեդերիկոյին բացահայտում, որ իր դուստրը հենց իր տանն է ապրում։'
  },
  {
    quote: '«Mi documento, léalo. Ahí donde dice sexo... soy bien macho».',
    speaker: 'Rocky',
    options: ['Rocky', 'Ramón', 'Gamusa', 'Ivo'],
    hintHy: 'Փորձում է հարթել թյուրիմացությունը Վիկտորիայի հետ (Սերիա 30, 9:26)։',
    explainHy: 'Ռոկին (Մորգան) է ցույց տալիս իր անձնագիրը Վիկտորիային։'
  },
  {
    quote: '«Pero la colimba no la hizo, Morgan».',
    speaker: 'Victoria',
    options: ['Victoria', 'Andrea', 'Lina', 'Marta'],
    hintHy: 'Հեգնանքով ծաղրում է վարորդին (Սերիա 30, 9:43)։',
    explainHy: 'Վիկտորիան է հեգնում Ռոկիին նրա անձնագիրը կարդալուց հետո։'
  },
  {
    quote: '«No, esa chica no puede ser hija mía. Sería la ruina para mí, para mi familia y mi carrera política».',
    speaker: 'Federico',
    options: ['Federico', 'Damián', 'Bernardo', 'Ivo'],
    hintHy: 'Հրաժարվում է ընդունել Միլագրոսին (Սերիա 30, 4:46)։',
    explainHy: 'Ֆեդերիկոն է հայր Մանուելին ասում, որ չի կարող ճանաչել Միլագրոսին որպես դուստր։'
  }
];

export const FILL_BLANK_DATA = [
  {
    sentence: 'No te ____, yo sé lo que hago.',
    answer: 'preocupes',
    options: ['preocupes', 'preocupás', 'preocupas', 'preocupaste'],
    hy: 'Մի՛ անհանգստացիր, ես գիտեմ, թե ինչ եմ անում։',
    explainHy: 'Արգելական հրամայականում (no + subjuntivo) օգտագործվում է «preocupes»։'
  },
  {
    sentence: 'Además, sabés que podés ____ conmigo, ¿sí?',
    answer: 'contar',
    options: ['contar', 'hablar', 'venir', 'seguir'],
    hy: 'Բացի այդ, գիտես, որ կարող ես ինձ վրա հույս դնել, չէ՞։',
    explainHy: '«Contar conmigo» կայուն արտահայտությունը նշանակում է «ինձ վրա հույս դնել»։'
  },
  {
    sentence: 'Tranquilo, no te pongas así, porque no es para ____.',
    answer: 'tanto',
    options: ['tanto', 'todo', 'nada', 'mucho'],
    hy: 'Հանգիստ, այդպես մի նեղվիր, այդքան էլ լուրջ չէ։',
    explainHy: '«No es para tanto» = «այդքան էլ լուրջ չէ»։'
  },
  {
    sentence: 'Por favor, ____ el secreto.',
    answer: 'guardá',
    options: ['guardá', 'guardes', 'guardó', 'guardando'],
    hy: 'Խնդրում եմ, պահի՛ր գաղտնիքը։',
    explainHy: 'Արգենտինյան voseo դրական հրամայական՝ «guardá el secreto»։'
  },
  {
    sentence: 'Sor Cachete me confesó que ____ la pata con la Cholito.',
    answer: 'metió',
    options: ['metió', 'puso', 'hizo', 'sacó'],
    hy: 'Քույր Կաչետեն խոստովանեց, որ սխալ է թույլ տվել Չոլիտոյի հետ։',
    explainHy: '«Meter la pata» կայուն արտահայտությունն է («սխալ թույլ տալ»)։'
  },
  {
    sentence: 'Me ____ de dar cuenta de que no tengo los documentos.',
    answer: 'acabo',
    options: ['acabo', 'termino', 'voy', 'sigo'],
    hy: 'Հենց նոր գիտակցեցի, որ փաստաթղթերս ինձ մոտ չեն։',
    explainHy: '«Acabar de + infinitivo» ցույց է տալիս հենց նոր կատարված գործողություն։'
  },
  {
    sentence: 'Bueno, por lo ____ tengo fama de confiable.',
    answer: 'visto',
    options: ['visto', 'dicho', 'hecho', 'sabido'],
    hy: 'Դե, ըստ երևույթին՝ վստահելի մարդու համբավ ունեմ։',
    explainHy: '«Por lo visto» նշանակում է «ըստ երևույթին»։'
  },
  {
    sentence: 'Siempre y cuando vos ____ generoso conmigo.',
    answer: 'seas',
    options: ['seas', 'sos', 'eres', 'fuiste'],
    hy: 'Այն պայմանով, որ դու ինձ հետ առատաձեռն լինես։',
    explainHy: '«Siempre y cuando» կապը միշտ պահանջում է Subjuntivo՝ «seas»։'
  }
];

export const MEMORY_PAIRS = [
  { id: 'm1', es: 'No es para tanto', hy: 'Այդքան էլ լուրջ չէ' },
  { id: 'm2', es: 'Contar conmigo', hy: 'Ինձ վրա հույս դնել' },
  { id: 'm3', es: 'Guardar el secreto', hy: 'Գաղտնիքը պահել' },
  { id: 'm4', es: 'Meter la pata', hy: 'Սխալ թույլ տալ' },
  { id: 'm5', es: 'Darse cuenta', hy: 'Գիտակցել' },
  { id: 'm6', es: 'Por lo visto', hy: 'Ըստ երևույթին' },
  { id: 'm7', es: 'Qué lástima', hy: 'Ի՜նչ ափսոս' },
  { id: 'm8', es: 'No lo dudes', hy: 'Մի՛ կասկածիր' }
];

export const WORD_ORDER_DATA = [
  {
    words: ['¿Qué', 'te', 'parece', 'la', 'novedad?'],
    hy: 'Ի՞նչ կարծիք ունես այս նորության մասին։',
    hintHy: 'Սկսվում է «¿Qué te...» հարցականով (Սերիա 30, 18:38)։'
  },
  {
    words: ['No', 'te', 'preocupes,', 'yo', 'sé', 'lo', 'que', 'hago.'],
    hy: 'Մի՛ անհանգստացիր, ես գիտեմ, թե ինչ եմ անում։',
    hintHy: 'Ֆեդերիկոյի հայտնի պատասխանը Դամիանին (Սերիա 29, 20:10)։'
  },
  {
    words: ['El', 'hijo', 'del', 'señor', 'Federico', 'vive.'],
    hy: 'Պարոն Ֆեդերիկոյի երեխան ողջ է։',
    hintHy: 'Միլագրոսի խոսքը տիկին Անխելիկային (Սերիա 29, 7:42)։'
  },
  {
    words: ['Quiero', 'saber', 'dónde', 'está', 'mi', 'hermano.'],
    hy: 'Ուզում եմ իմանալ՝ որտեղ է իմ եղբայրը։',
    hintHy: 'Իվոյի խոսքը տատիկին (Սերիա 30, 14:00)։'
  },
  {
    words: ['No', 'la', 'dejes', 'entrar', 'por', 'nada.'],
    hy: 'Ոչ մի բանի համար նրան ներս չթողնես։',
    hintHy: 'Ֆեդերիկոյի հրամանը Բեռնարդոյին (Սերիա 30, 6:35)։'
  },
  {
    words: ['Nunca', 'en', 'mi', 'vida', 'me', 'dejaron', 'nada.'],
    hy: 'Կյանքումս երբեք ինձ ոչինչ չեն թողել։',
    hintHy: 'Միլագրոսի խոսքը Մոգերի գիշերը (Սերիա 30, 34:20)։'
  }
];

export const TRUE_FALSE_DATA = [
  {
    statementEs: 'En el capítulo 29, Milagros sabe perfectamente que ella misma es la hija de Federico.',
    statementHy: '29-րդ սերիայում Միլագրոսը շատ լավ գիտի, որ հենց ինքն է Ֆեդերիկոյի դուստրը։',
    isTrue: false,
    explainHy: 'Սխալ է։ Միլագրոսը չգիտի և անգամ առաջարկում է օգնել Ֆեդերիկոյին գտնել այդ երեխային։'
  },
  {
    statementEs: 'Andrea acepta que Federico le pague el alquiler y se queda a vivir sola en su departamento.',
    statementHy: 'Անդրեան համաձայնում է, որ Ֆեդերիկոն վճարի վարձը, և մենակ է մնում իր բնակարանում։',
    isTrue: false,
    explainHy: 'Սխալ է։ Անդրեան մերժում է առաջարկը և տեղափոխվում է Դի Կառլոների առանձնատուն։'
  },
  {
    statementEs: 'Victoria escucha a escondidas cuando Milagros le dice a la abuela que su nieto está vivo.',
    statementHy: 'Վիկտորիան գաղտնի լսում է, երբ Միլագրոսը տատիկին ասում է, որ թոռնիկը ողջ է։',
    isTrue: true,
    explainHy: 'Ճիշտ է։ Դրանից հետո Վիկտորիան անմիջապես գնում է Իվոյի մոտ և հարցաքննում ծնողներին։'
  },
  {
    statementEs: 'A Federico le ofrecieron ser diputado nacional.',
    statementHy: 'Ֆեդերիկոյին առաջարկել են դառնալ ազգային պատգամավոր։',
    isTrue: true,
    explainHy: 'Ճիշտ է։ Հենց իր քաղաքական կարիերայի պատճառով է նա վախենում սկանդալից։'
  },
  {
    statementEs: 'En el capítulo 30, Federico abraza a Milagros y le presenta a toda la familia como su hija.',
    statementHy: '30-րդ սերիայում Ֆեդերիկոն գրկում է Միլագրոսին և ամբողջ ընտանիքին ներկայացնում որպես իր դուստր։',
    isTrue: false,
    explainHy: 'Սխալ է։ Ֆեդերիկոն հրաժարվում է ճանաչել նրան, վռնդում է տնից և վերադարձնում վանք։'
  },
  {
    statementEs: 'Doña Angélica contrató 15 detectives durante años para buscar a su nieto.',
    statementHy: 'Տիկին Անխելիկան տարիների ընթացքում 15 խուզարկու է վարձել՝ իր թոռնիկին գտնելու համար։',
    isTrue: true,
    explainHy: 'Ճիշտ է։ Իվոն Բոբիին զարմանքով պատմում է հենց այս փաստը (Սերիա 30, 19:41)։'
  },
  {
    statementEs: 'El verdadero nombre de Lina es Adelina.',
    statementHy: 'Լինայի իրական անունը Ադելինա է։',
    isTrue: true,
    explainHy: 'Ճիշտ է։ Բեռնարդոն Լետիսիային հայտնում է, որ «Լինա»-ն մականուն է, իսկ անունը՝ Ադելինա։'
  },
  {
    statementEs: 'En la noche de Reyes, la tarjeta del regalo de Milagros dice «los cuatro Reyes Magos».',
    statementHy: 'Մոգերի գիշերը Միլագրոսի նվերի բացիկի վրա գրված է «չորս Մոգերից»։',
    isTrue: true,
    explainHy: 'Ճիշտ է։ Սերիա 30-ը ավարտվում է Միլագրոսի հարցով՝ «¿Quién es el cuarto rey?»։'
  }
];

export const MILLIONAIRE_DATA = [
  {
    level: 1,
    prize: '$ 100',
    q: '¿Qué significa el argentinismo «plata» en la serie?',
    options: ['Dinero · Փող', 'Plato · Ափսե', 'Playa · Լողափ', 'Planta · Բույս'],
    correct: 0,
    hintHy: 'Ֆեդերիկոն ասում է՝ «yo le voy a dar plata»։',
    explainHy: 'Արգենտինայում «plata» նշանակում է փող, գումար։'
  },
  {
    level: 2,
    prize: '$ 200',
    q: '¿Cómo se dice «tú tienes» en español argentino (voseo)?',
    options: ['Vos tienes', 'Vos tenés', 'Vos tenís', 'Vos tendrás'],
    correct: 1,
    hintHy: 'Շեշտը տեղափոխվում է վերջին վանկի վրա։',
    explainHy: 'Արգենտինյան voseo-ում «tú tienes» → «vos tenés»։'
  },
  {
    level: 3,
    prize: '$ 300',
    q: '¿Qué le regala Ramón a Socorro de su huertita en el capítulo 29?',
    options: ['Tomates', 'Rosas', 'Perejil', 'Limones'],
    correct: 2,
    hintHy: 'Խոհանոցային կանաչի է՝ «¡____, de mi huertita!»։',
    explainHy: 'Ռամոնը Սոկոռոյին մաղադանոս («perejil») է բերում։'
  },
  {
    level: 4,
    prize: '$ 500',
    q: '¿Qué significa la expresión «No es para tanto»?',
    options: ['Այդքան էլ լուրջ չէ', 'Շատ վտանգավոր է', 'Երբեք չեմ ների', 'Անպայման արա'],
    correct: 0,
    hintHy: 'Ռամոնը Ռոկիին հանգստացնելու համար է ասում։',
    explainHy: '«No es para tanto» նշանակում է «այդքան էլ լուրջ չէ»։'
  },
  {
    level: 5,
    prize: '$ 1.000',
    q: '¿Qué significa «buchona» en boca de Milagros?',
    options: ['Մատնիչ', 'Խոհարարուհի', 'Ընկերուհի', 'Արքայադուստր'],
    correct: 0,
    hintHy: 'Միլագրոսն այդպես է իրեն զգում՝ Անխելիկային գաղտնիքը հայտնելուց հետո։',
    explainHy: '«Buchona» արգենտինյան բառը նշանակում է մատնիչ։'
  },
  {
    level: 6,
    prize: '$ 2.000',
    q: '¿Qué animal muerde a Rocky en el capítulo 29?',
    options: ['Un tiburón', 'Un gato', 'Un perro', 'Un caballo'],
    correct: 2,
    hintHy: 'Ռոկին կատակով նախ ասում է «շնաձուկ», հետո ճիշտը։',
    explainHy: 'Ռոկիին շուն է կծում Վիկտորիայի նամակը բերելիս։'
  },
  {
    level: 7,
    prize: '$ 4.000',
    q: '¿Qué tiempo verbal se usa siempre después de «siempre y cuando»?',
    options: ['Presente de indicativo', 'Subjuntivo', 'Futuro simple', 'Pretérito indefinido'],
    correct: 1,
    hintHy: 'Հիշիր Դամիանի խոսքը՝ «siempre y cuando vos seas generoso»։',
    explainHy: '«Siempre y cuando» կապից հետո միշտ օգտագործվում է Subjuntivo։'
  },
  {
    level: 8,
    prize: '$ 8.000',
    q: '¿Qué palabra argentina significa «trabajo»?',
    options: ['Macana', 'Compinche', 'Laburo', 'Onda'],
    correct: 2,
    hintHy: 'Միլագրոսն ասում է՝ «a mí me rajaron de mi ____»։',
    explainHy: '«Laburo» նշանակում է աշխատանք, իսկ «laburar»՝ աշխատել։'
  },
  {
    level: 9,
    prize: '$ 16.000',
    q: '¿Quién revela a Federico al final del capítulo 29 que su hija vive en la mansión?',
    options: ['Bernardo', 'Doña Angélica', 'El padre Manuel', 'La Madre Superiora'],
    correct: 2,
    hintHy: 'Նա եկել էր Ֆեդերիկոյի ընկերություն՝ կարևոր հարցով։',
    explainHy: 'Հայր Մանուելն է գալիս Ֆեդերիկոյի գրասենյակ և բացում ճշմարտությունը։'
  },
  {
    level: 10,
    prize: '$ 32.000',
    q: '¿Qué significa la expresión «meter la pata»?',
    options: ['Սխալ թույլ տալ', 'Արագ վազել', 'Ֆուտբոլ խաղալ', 'Ճամփորդել'],
    correct: 0,
    hintHy: 'Քույր Կաչետեն խոստովանում է, որ դա է արել Չոլիտոյի հետ։',
    explainHy: '«Meter la pata» նշանակում է սխալ թույլ տալ, անհարմար վիճակ ստեղծել։'
  },
  {
    level: 11,
    prize: '$ 64.000',
    q: '¿Cuántos detectives contrató la abuela Angélica para buscar a su nieto?',
    options: ['5', '10', '15', '25'],
    correct: 2,
    hintHy: 'Իվոն երեք անգամ կրկնում է այդ թիվը Բոբիի մոտ։',
    explainHy: 'Անխելիկան վարձել է 15 խուզարկու։'
  },
  {
    level: 12,
    prize: '$ 125.000',
    q: '¿Cómo se llama realmente Lina («Mariposa»)?',
    options: ['Carolina', 'Adelina', 'Evangelina', 'Catalina'],
    correct: 1,
    hintHy: 'Բեռնարդոն է բացահայտում Լետիսիային։',
    explainHy: 'Լինայի իրական անունը Ադելինա է։'
  },
  {
    level: 13,
    prize: '$ 250.000',
    q: '¿Qué significa «¿Dónde habrá ido a parar esa foto?»?',
    options: ['Futuro simple', 'Futuro compuesto de probabilidad', 'Imperativo', 'Condicional simple'],
    correct: 1,
    hintHy: 'Անցյալի ենթադրություն՝ «habrá + participio»։',
    explainHy: '«Habrá ido»-ն Futuro compuesto de probabilidad է՝ անցյալի ենթադրություն։'
  },
  {
    level: 14,
    prize: '$ 500.000',
    q: '¿Qué flor cultiva con orgullo Luisa y le muestra a Leticia en el capítulo 30?',
    options: ['Orquídeas', 'Estrelitzias', 'Tulipanes', 'Margaritas'],
    correct: 1,
    hintHy: 'Կոչվում են նաև «դրախտային թռչուններ» (pájaros del paraíso)։',
    explainHy: 'Լուիսան մեծ սիրով աճեցնում է ստրիլիցիաներ (estrelitzias)։'
  },
  {
    level: 15,
    prize: '$ 1.000.000',
    q: '¿Qué pregunta final cierra el capítulo 30 tras abrir el regalo de Reyes?',
    options: ['«¿Por qué me echaron?»', '«¿Quién es el cuarto rey?»', '«¿Dónde está mi papá?»', '«¿Cuándo vuelvo a la mansión?»'],
    correct: 1,
    hintHy: 'Բացիկի վրա գրված էր «los cuatro Reyes Magos»։',
    explainHy: 'Միլագրոսը զարմացած հարցնում է՝ «¿Quién es el cuarto rey?» («Ո՞վ է չորրորդ արքան»)։'
  }
];

export const GUESS_TRANSLATION_DATA = [
  {
    es: '¿Qué te parece la novedad?',
    correct: 'Ի՞նչ կարծիք ունես այս նորության մասին։',
    options: [
      'Ի՞նչ կարծիք ունես այս նորության մասին։',
      'Ե՞րբ իմացար այս լուրի մասին։',
      'Ո՞վ քեզ պատմեց այս պատմությունը։',
      'Ինչո՞ւ ինձ չասացիր ճշմարտությունը։'
    ]
  },
  {
    es: 'No te preocupes, yo sé lo que hago.',
    correct: 'Մի՛ անհանգստացիր, ես գիտեմ, թե ինչ եմ անում։',
    options: [
      'Մի՛ անհանգստացիր, ես գիտեմ, թե ինչ եմ անում։',
      'Մի՛ վախեցիր, ես արդեն վերջացրի գործս։',
      'Մի՛ շտապիր, ես քեզ կօգնեմ ամեն ինչում։',
      'Մի՛ մոռացիր այն, ինչ քեզ խոստացա։'
    ]
  },
  {
    es: 'Pero la verdad que le salió el tiro por la culata.',
    correct: 'Բայց իրականում ամեն ինչ հակառակը ստացվեց։',
    options: [
      'Բայց իրականում ամեն ինչ հակառակը ստացվեց։',
      'Բայց իրականում նա շատ արագ փախավ։',
      'Բայց իրականում ոչ ոք չլսեց նրան։',
      'Բայց իրականում նա հաղթեց վեճում։'
    ]
  },
  {
    es: 'Me acabo de dar cuenta de que no tengo los documentos.',
    correct: 'Հենց նոր գիտակցեցի, որ փաստաթղթերս ինձ մոտ չեն։',
    options: [
      'Հենց նոր գիտակցեցի, որ փաստաթղթերս ինձ մոտ չեն։',
      'Արդեն վաղուց կորցրել էի իմ փաստաթղթերը։',
      'Պետք է վաղը նոր փաստաթղթեր հանեմ։',
      'Չգիտեմ՝ ով վերցրեց իմ փաստաթղթերը։'
    ]
  },
  {
    es: 'A veces Dios comprende las mentiras piadosas.',
    correct: 'Երբեմն Աստված հասկանում է բարի նպատակով ասված ստերը։',
    options: [
      'Երբեմն Աստված հասկանում է բարի նպատակով ասված ստերը։',
      'Աստված երբեք չի ներում ոչ մի սուտ։',
      'Մարդիկ հաճախ ստում են առանց պատճառի։',
      'Ավելի լավ է միշտ լռել, քան խոսել։'
    ]
  },
  {
    es: '¿Uno podrá vivir sin extrañar a alguien alguna vez?',
    correct: 'Մարդ երբևէ կարո՞ղ է ապրել առանց որևէ մեկին կարոտելու։',
    options: [
      'Մարդ երբևէ կարո՞ղ է ապրել առանց որևէ մեկին կարոտելու։',
      'Մարդ կարո՞ղ է մոռանալ իր անցյալը։',
      'Ինչո՞ւ ենք միշտ կորցնում մեր ընկերներին։',
      'Կարո՞ղ եմ արդյոք վերադառնալ այն տուն։'
    ]
  }
];

export const LISTEN_CHOOSE_DATA: {
  id: string;
  episode: EpisodeId;
  youtubeId: string;
  start: number;
  end: number;
  timecode: string;
  correctEs: string;
  hy: string;
  options: string[];
}[] = [
  {
    id: 'lc1',
    episode: 29,
    youtubeId: '67G7kX1p5vw',
    start: 458,
    end: 466,
    timecode: '7:39',
    correctEs: 'Su nieto no murió. El hijo del señor Federico vive.',
    hy: 'Ձեր թոռնիկը չի մահացել։ Պարոն Ֆեդերիկոյի երեխան ողջ է։',
    options: [
      'Su nieto no murió. El hijo del señor Federico vive.',
      'Su hijo se fue de viaje y vuelve mañana.',
      'El señor Federico quiere hablar con usted ahora.',
      'No encontré la foto de su nietito en la cocina.'
    ]
  },
  {
    id: 'lc2',
    episode: 29,
    youtubeId: '67G7kX1p5vw',
    start: 1209,
    end: 1214,
    timecode: '20:10',
    correctEs: 'No te preocupes, yo sé lo que hago.',
    hy: 'Մի՛ անհանգստացիր, ես գիտեմ, թե ինչ եմ անում։',
    options: [
      'No te preocupes, yo sé lo que hago.',
      'No me digas nada, no quiero escucharte.',
      'Tenés razón, voy a cambiar de opinión.',
      'Necesito tu ayuda urgente con este negocio.'
    ]
  },
  {
    id: 'lc3',
    episode: 30,
    youtubeId: 'TSeC5DgSnTI',
    start: 828,
    end: 834,
    timecode: '13:49',
    correctEs: 'Por favor, guardá el secreto.',
    hy: 'Խնդրում եմ, պահի՛ր գաղտնիքը։',
    options: [
      'Por favor, guardá el secreto.',
      'Por favor, decile todo a tu papá.',
      'Nunca más vuelvas a preguntar por eso.',
      'Me parece mal que te vayas hoy.'
    ]
  },
  {
    id: 'lc4',
    episode: 30,
    youtubeId: 'TSeC5DgSnTI',
    start: 1117,
    end: 1122,
    timecode: '18:38',
    correctEs: '¿Qué te parece la novedad?',
    hy: 'Ի՞նչ կարծիք ունես այս նորության մասին։',
    options: [
      '¿Qué te parece la novedad?',
      '¿Cuándo vas a buscar a tu hermano?',
      '¿Dónde dejaste las llaves del auto?',
      '¿Por qué no venís a cenar hoy?'
    ]
  },
  {
    id: 'lc5',
    episode: 30,
    youtubeId: 'TSeC5DgSnTI',
    start: 2188,
    end: 2198,
    timecode: '36:29',
    correctEs: 'Para Milagros, los cuatro Reyes Magos.',
    hy: 'Միլագրոսին՝ չորս Մոգերից։',
    options: [
      'Para Milagros, los cuatro Reyes Magos.',
      'Feliz noche de Reyes para todo el convento.',
      'Para Gloria y Milagros, con mucho cariño.',
      'De parte de la abuela Angélica, volvé pronto.'
    ]
  }
];

export const ARGENTINE_QUIZ_DATA = [
  { term: 'laburo', correct: 'Trabajo · Աշխատանք', options: ['Trabajo · Աշխատանք', 'Dinero · Փող', 'Amigo · Ընկեր', 'Error · Սխալ'], example: 'A mí me rajaron de mi laburo.' },
  { term: 'plata', correct: 'Dinero · Փող', options: ['Dinero · Փող', 'Comida · Ուտելիք', 'Casa · Տուն', 'Coche · Մեքենա'], example: 'Yo le voy a dar plata para que tenga una vida decente.' },
  { term: 'bárbaro', correct: 'Excelente, genial · Հիանալի', options: ['Excelente, genial · Հիանալի', 'Terrible · Սարսափելի', 'Aburrido · Ձանձրալի', 'Pequeño · Փոքր'], example: 'Victoria, es bárbaro.' },
  { term: 'compinche', correct: 'Amigo cómplice · Մտերիմ ընկերակից', options: ['Amigo cómplice · Մտերիմ ընկերակից', 'Enemigo · Թշնամի', 'Jefe · Ղեկավար', 'Vecino · Հարևան'], example: 'No, no, yo quería un compinche.' },
  { term: 'buchona', correct: 'Delatora · Մատնիչ', options: ['Delatora · Մատնիչ', 'Valiente · Քաջ', 'Cocinera · Խոհարար', 'Elegante · Նրբագեղ'], example: 'Me siento una buchona.' },
  { term: 'macana', correct: 'Error o lástima · Սխալ / ափսոսանք', options: ['Error o lástima · Սխալ / ափսոսանք', 'Regalo · Նվեր', 'Fiesta · Խնջույք', 'Canción · Երգ'], example: 'Y por todas las macanas que me mandé.' },
  { term: 'acá', correct: 'Aquí · Այստեղ', options: ['Aquí · Այստեղ', 'Allá · Այնտեղ', 'Ahora · Հիմա', 'Nunca · Երբեք'], example: 'Vení para acá, subí.' },
  { term: '¡Chocolate por la noticia!', correct: 'Eso ya era obvio · Ակնհայտ «նորություն»', options: ['Eso ya era obvio · Ակնհայտ «նորություն»', 'Quiero un postre · Աղանդեր եմ ուզում', 'Qué alegría · Ինչ ուրախություն', 'No entiendo nada · Ոչինչ չեմ հասկանում'], example: 'Bernardo, por favor. ¡Chocolate por la noticia!' }
];

export const DIALOGUE_REBUILD_DATA = [
  {
    titleEs: 'La gran noticia para la abuela (Cap. 29)',
    titleHy: 'Մեծ նորությունը տատիկի համար (Սերիա 29)',
    lines: [
      { id: 'd1-1', speaker: 'Milagros', es: 'Tengo algo mucho más importante para decirle.', hy: 'Ձեզ շատ ավելի կարևոր բան ունեմ ասելու։' },
      { id: 'd1-2', speaker: 'Milagros', es: 'Su nieto no murió. El hijo del señor Federico vive.', hy: 'Ձեր թոռնիկը չի մահացել։ Պարոն Ֆեդերիկոյի երեխան ողջ է։' },
      { id: 'd1-3', speaker: 'Angélica', es: '¡Que mi nieto vive! No sabés lo feliz que soy.', hy: 'Իմ թոռնիկը ողջ է։ Չես պատկերացնում՝ որքան երջանիկ եմ։' },
      { id: 'd1-4', speaker: 'Angélica', es: 'Me devolviste la vida.', hy: 'Ինձ կյանք վերադարձրիր։' }
    ]
  },
  {
    titleEs: 'Ivo interroga a su abuela (Cap. 30)',
    titleHy: 'Իվոն հարցնում է տատիկին (Սերիա 30)',
    lines: [
      { id: 'd2-1', speaker: 'Ivo', es: 'Abuela, ¿yo tengo un hermano? Quiero saber de él.', hy: 'Տատիկ, ես եղբայր ունե՞մ։ Ուզում եմ իմանալ նրա մասին։' },
      { id: 'd2-2', speaker: 'Angélica', es: 'Bueno, está bien. Me parece bien que sepas la verdad.', hy: 'Դե լավ։ Ինձ ճիշտ է թվում, որ իմանաս ճշմարտությունը։' },
      { id: 'd2-3', speaker: 'Angélica', es: 'Tu papá tuvo otro hijo. Por favor, guardá el secreto.', hy: 'Քո հայրն ուրիշ երեխա է ունեցել։ Խնդրում եմ, պահիր գաղտնիքը։' },
      { id: 'd2-4', speaker: 'Ivo', es: 'Sí, no te preocupes. Quiero saber dónde está mi hermano.', hy: 'Այո, մի անհանգստացիր։ Ուզում եմ իմանալ՝ որտեղ է իմ եղբայրը։' }
    ]
  },
  {
    titleEs: 'La noche de Reyes en el convento (Cap. 30)',
    titleHy: 'Մոգերի գիշերը վանքում (Սերիա 30)',
    lines: [
      { id: 'd3-1', speaker: 'Gloria', es: 'Dale, vení a poner tus zapatillas acá, al lado de las mías.', hy: 'Արի, սպորտային կոշիկներդ դիր այստեղ՝ իմ կողքին։' },
      { id: 'd3-2', speaker: 'Milagros', es: 'No. Jamás recibí un regalo de los Reyes.', hy: 'Ոչ։ Երբեք Մոգերից նվեր չեմ ստացել։' },
      { id: 'd3-3', speaker: 'Gloria', es: 'Te pido por favor, hacelo por mí.', hy: 'Խնդրում եմ քեզ, իմ սիրուն արա։' },
      { id: 'd3-4', speaker: 'Milagros', es: 'Está bien, ingenua. Las voy a dejar por vos.', hy: 'Լավ, միամիտ։ Քո պատճառով կթողնեմ։' }
    ]
  }
];
