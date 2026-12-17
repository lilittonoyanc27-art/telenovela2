import type { GrammarTopic } from './types';

export const VOSEO_COMPARISON = [
  { general: 'Tú tienes', argentino: 'Vos tenés', hy: 'Դու ունես' },
  { general: 'Tú quieres', argentino: 'Vos querés', hy: 'Դու ուզում ես' },
  { general: 'Tú sabes', argentino: 'Vos sabés', hy: 'Դու գիտես' },
  { general: 'Tú puedes', argentino: 'Vos podés', hy: 'Դու կարող ես' },
  { general: 'Tú piensas', argentino: 'Vos pensás', hy: 'Դու մտածում ես' },
  { general: 'Ven aquí', argentino: 'Vení acá', hy: 'Արի՛ այստեղ' },
  { general: 'Escucha', argentino: 'Escuchá', hy: 'Լսի՛ր' },
  { general: 'Mira', argentino: 'Mirá', hy: 'Նայի՛ր' },
  { general: 'Dime', argentino: 'Decime', hy: 'Ասա՛ ինձ' },
  { general: 'Sube', argentino: 'Subí', hy: 'Բարձրացի՛ր / նստի՛ր' }
];

export const ARGENTINE_SLANG_GUIDE = [
  { word: 'laburo / laburar', hy: 'աշխատանք / աշխատել', usageHy: 'Արգենտինայում առօրյա խոսքում «trabajo / trabajar» բառերի փոխարեն ամենուր օգտագործվում է։', example: 'A mí me rajaron de mi laburo. (Cap. 30, 20:16)' },
  { word: 'plata', hy: 'փող, գումար', usageHy: 'Լատինական Ամերիկայում և հատկապես Արգենտինայում «dinero»-ի բնական փոխարինողն է։', example: 'Bueno, yo le voy a dar plata para que tenga una vida decente. (Cap. 30, 4:57)' },
  { word: 'acá', hy: 'այստեղ', usageHy: 'Արգենտինյան տարբերակը՝ Իսպանիայի «aquí»-ի փոխարեն։ Հաճախ՝ «vení acá»։', example: 'Mejor que te quedes acá. (Cap. 29, 3:35)' },
  { word: 'bárbaro / bárbara', hy: 'հիանալի, սքանչելի', usageHy: 'Ուժեղ դրական գնահատական՝ «գերազանց», «հրաշալի» իմաստով։', example: 'Estamos con Andrea bárbaro. (Cap. 29, 30:55)' },
  { word: 'compinche', hy: 'մտերիմ ընկեր, ընկերակից', usageHy: 'Այն ընկերը, ում հետ կիսում ես գաղտնիքներն ու արկածները։', example: 'No, no, yo quería un compinche. (Cap. 30, 19:15)' },
  { word: 'buchona / buchonear', hy: 'մատնիչ / մատնել', usageHy: 'Նշանակում է գաղտնիքը բացահայտել կամ մեկի մասին զեկուցել։', example: 'Me siento una buchona. (Cap. 29, 8:35)' },
  { word: 'macana', hy: 'սխալ, հիմարություն, ափսոսանք', usageHy: '«Mandarse macanas» = սխալներ գործել, «es una macana» = ափսոս է / վատ բան է։', example: 'Y por todas las macanas que me mandé, por eso. (Cap. 30, 20:33)' }
];

export const GRAMMAR_TOPICS: GrammarTopic[] = [
  {
    id: 'voseo',
    titleEs: 'Voseo argentino',
    titleHy: 'Արգենտինյան «voseo» (vos դերանունը)',
    argentineFocus: true,
    summaryHy:
      'Արգենտինայում «tú» դերանվան փոխարեն օգտագործվում է «vos»։ Ներկա ժամանակում (Presente) շեշտը տեղափոխվում է վերջին վանկի վրա (-ás, -és, -ís), և ձայնավորի փոփոխություն տեղի չի ունենում (querés, tenés, podés, pensás)։ Հրամայականում -r-ը ընկնում է և շեշտը մնում է վերջին ձայնավորի վրա (mirá, escuchá, vení, decime, subí)։',
    formula: 'vos + raíz + -ás / -és / -ís  |  Imperativo: raíz + -á / -é / -í (բացառություն՝ ir → andá)',
    examples: [
      { es: '¿Es verdad que vos tenés otro hijo?', hy: 'Ճի՞շտ է, որ դու ուրիշ երեխա ունես։', episode: 29, timecode: '11:45', start: 705 },
      { es: 'Vení para acá, subí, que no tengo mucho tiempo.', hy: 'Արի այստեղ, նստիր, շատ ժամանակ չունեմ։', episode: 30, timecode: '14:17', start: 857 },
      { es: 'Vos sabés muy bien qué te quiero decir.', hy: 'Դու շատ լավ գիտես՝ ինչ եմ ուզում ասել։', episode: 30, timecode: '28:14', start: 1694 }
    ],
    exercises: [
      {
        id: 'g-voseo-1',
        promptEs: 'Completa en español argentino: «¿Vos ____ que papá tiene otro hijo?» (saber)',
        promptHy: 'Լրացրու արգենտինյան voseo-ով («saber» բայը).',
        options: ['sabés', 'sabes', 'sabe', 'sabías'],
        correctIndex: 0,
        explanationHy: 'Արգենտինյան ներկա ժամանակում «vos»-ի հետ «saber» բայը դառնում է «sabés»՝ վերջին վանկի շեշտով։'
      },
      {
        id: 'g-voseo-2',
        promptEs: 'Elige el imperativo argentino correcto para «dime»: «____ la verdad, abuela».',
        promptHy: 'Ընտրիր «dime»-ի ճիշտ արգենտինյան հրամայականը.',
        options: ['Decime', 'Dime', 'Diga', 'Dices'],
        correctIndex: 0,
        explanationHy: '«Decir» բայի voseo հրամայականը «decí» է, իսկ «me» դերանվան հետ դառնում է «decime»։'
      }
    ]
  },
  {
    id: 'presente',
    titleEs: 'Presente de indicativo',
    titleHy: 'Սահմանական ներկա ժամանակ',
    summaryHy:
      'Արտահայտում է ներկա փաստեր, սովորություններ, զգացմունքներ և ներկա պահի գործողություններ։ Արգենտինյան խոսքում երկրորդ դեմքը կիրառում է voseo (-ás/-és/-ís), իսկ մնացած դեմքերը նույնն են, ինչ ընդհանուր իսպաներենում։',
    formula: '-AR: -o, -ás, -a, -amos, -an | -ER: -o, -és, -e, -emos, -en | -IR: -o, -ís, -e, -imos, -en',
    examples: [
      { es: 'El hijo del señor Federico vive.', hy: 'Պարոն Ֆեդերիկոյի երեխան ողջ է։', episode: 29, timecode: '7:42', start: 462 },
      { es: 'Yo no miento jamás.', hy: 'Ես երբեք չեմ ստում։', episode: 30, timecode: '7:05', start: 425 },
      { es: 'Quiero saber dónde está mi hermano.', hy: 'Ուզում եմ իմանալ՝ որտեղ է իմ եղբայրը։', episode: 30, timecode: '14:00', start: 840 }
    ],
    exercises: [
      {
        id: 'g-pres-1',
        promptEs: 'Completa: «Yo siempre ____ las zapatillas en la ventana». (dejar)',
        promptHy: 'Լրացրու սահմանական ներկայով («dejar»).',
        options: ['dejo', 'dejé', 'dejaba', 'dejaré'],
        correctIndex: 0,
        explanationHy: '«Siempre» բառը ցույց է տալիս կրկնվող սովորություն, ուստի օգտագործվում է Presente՝ «dejo»։'
      }
    ]
  },
  {
    id: 'indefinido',
    titleEs: 'Pretérito indefinido',
    titleHy: 'Անցյալ կատարյալ (պարզ անցյալ)',
    summaryHy:
      'Օգտագործվում է անցյալում ավարտված, հստակ պահի կատարված գործողությունների համար (երեկ, մի օր, առաջին անգամ)։ Սերիալում ամենահաճախն է հանդիպում պատմություններ պատմելիս։',
    formula: '-AR: -é, -aste, -ó, -amos, -aron | -ER/-IR: -í, -iste, -ió, -imos, -ieron (անկանոն՝ tuve, hice, dije, fue)',
    examples: [
      { es: 'El señor Federico se enamoró de una mucama.', hy: 'Պարոն Ֆեդերիկոն սիրահարվել է մի աղախնի։', episode: 29, timecode: '2:26', start: 146 },
      { es: 'No pude dormir en toda la noche.', hy: 'Ամբողջ գիշեր չկարողացա քնել։', episode: 29, timecode: '30:11', start: 1811 },
      { es: 'En todos estos años contrató 15 detectives.', hy: 'Այս բոլոր տարիներին 15 խուզարկու է վարձել։', episode: 30, timecode: '19:41', start: 1181 }
    ],
    exercises: [
      {
        id: 'g-indef-1',
        promptEs: 'Completa: «Tu papá ____ otro hijo antes de casarse». (tener)',
        promptHy: 'Ընտրիր «tener» բայի անցյալ կատարյալ ձևը.',
        options: ['tuvo', 'tenía', 'tiene', 'tendrá'],
        correctIndex: 0,
        explanationHy: '«Tener» բայի անկանոն Pretérito indefinido-ն 3-րդ դեմքում «tuvo» է։'
      }
    ]
  },
  {
    id: 'imperfecto',
    titleEs: 'Pretérito imperfecto',
    titleHy: 'Անցյալ անկատար',
    summaryHy:
      'Նկարագրում է անցյալի վիճակներ, սովորություններ, ֆոնային իրադարձություններ և մանկության հիշողություններ։ Հաճախ հակադրվում է Pretérito indefinido-ին։',
    formula: '-AR: -aba, -abas, -aba, -ábamos, -aban | -ER/-IR: -ía, -ías, -ía, -íamos, -ían (անկանոն՝ era, iba, veía)',
    examples: [
      { es: 'Cuando ella quería jugar a las muñecas, yo quería jugar al fútbol.', hy: 'Երբ նա ուզում էր տիկնիկներով խաղալ, ես ուզում էի ֆուտբոլ խաղալ։', episode: 30, timecode: '19:11', start: 1151 },
      { es: 'Siempre hacían escala en la casa de los chicos ricos.', hy: 'Միշտ կանգ էին առնում հարուստ երեխաների տանը։', episode: 30, timecode: '34:30', start: 2070 },
      { es: 'Yo pensaba que...', hy: 'Ես մտածում էի, որ...', episode: 29, timecode: '28:38', start: 1718 }
    ],
    exercises: [
      {
        id: 'g-imp-1',
        promptEs: 'Completa: «Estaba revisando la limpieza y Milagros ____ muy triste». (estar)',
        promptHy: 'Ընտրիր անցյալի նկարագրական ձևը («estar»).',
        options: ['estaba', 'estuvo', 'está', 'estará'],
        correctIndex: 0,
        explanationHy: 'Անցյալի հուզական վիճակը նկարագրելու համար կիրառվում է Pretérito imperfecto՝ «estaba»։'
      }
    ]
  },
  {
    id: 'pluscuamperfecto',
    titleEs: 'Pretérito pluscuamperfecto',
    titleHy: 'Վաղակատար անցյալ',
    summaryHy:
      'Ցույց է տալիս գործողություն, որը տեղի է ունեցել մեկ այլ անցյալ դեպքից ավելի առաջ («արդեն արել էր»)։ Կազմվում է «haber» բայի անկատարով և հիմնական բայի դերբայով։',
    formula: 'había / habías / había / habíamos / habían + participio (-ado / -ido)',
    examples: [
      { es: 'Su hijo pensó que, diciéndole que su nietito había muerto, le iba a hacer un bien.', hy: 'Ձեր որդին մտածեց, որ ասելով, թե թոռնիկը մահացել էր, լավ կանի։', episode: 29, timecode: '8:12', start: 492 },
      { es: 'La Cholito se enteró de que el señor Federico había tenido un hijo con una mucama.', hy: 'Չոլիտոն իմացավ, որ պարոն Ֆեդերիկոն աղախնից երեխա էր ունեցել։', episode: 29, timecode: '9:48', start: 588 }
    ],
    exercises: [
      {
        id: 'g-plus-1',
        promptEs: 'Completa: «Milagros se enteró de que Federico ____ un hijo». (tener)',
        promptHy: 'Լրացրու վաղակատար անցյալով («haber + tenido»).',
        options: ['había tenido', 'ha tenido', 'tuvo', 'tenía'],
        correctIndex: 0,
        explanationHy: 'Քանի որ երեխան ծնվել էր Միլագրոսի իմանալուց շատ առաջ, օգտագործվում է «había tenido»։'
      }
    ]
  },
  {
    id: 'futuro_simple',
    titleEs: 'Futuro simple',
    titleHy: 'Պարզ ապագա և ենթադրություն ներկայում',
    summaryHy:
      'Կիրառվում է ոչ միայն ապագա գործողությունների («haremos»), այլև ներկա պահին ենթադրություն կամ կասկած հայտնելու համար («¿Será una ilusión óptica?»)։',
    formula: 'infinitivo + -é, -ás, -á, -emos, -án (անկանոն հիմքեր՝ har-, podr-, tendr-, sabr-)',
    examples: [
      { es: 'Haremos lo que el señor Di Carlo nos pide.', hy: 'Կանենք այն, ինչ պարոն Դի Կառլոն մեզանից խնդրում է։', episode: 30, timecode: '18:23', start: 1103 },
      { es: '¿Será una ilusión óptica del ojo mío?', hy: 'Արդյո՞ք դա իմ աչքի խաբկանքն է։', episode: 29, timecode: '18:00', start: 1080 },
      { es: 'Me temo que eso no será posible, señora.', hy: 'Վախենամ՝ դա հնարավոր չլինի, տիկին։', episode: 30, timecode: '24:55', start: 1495 }
    ],
    exercises: [
      {
        id: 'g-fut-1',
        promptEs: 'Completa: «¿Uno ____ vivir sin extrañar a alguien alguna vez?» (poder)',
        promptHy: 'Ընտրիր «poder» բայի Futuro simple ձևը.',
        options: ['podrá', 'puede', 'pudo', 'podía'],
        correctIndex: 0,
        explanationHy: '«Poder» բայի ապագայի հիմքը «podr-» է, 3-րդ դեմքում՝ «podrá»։'
      }
    ]
  },
  {
    id: 'condicional',
    titleEs: 'Condicional simple',
    titleHy: 'Պայմանական եղանակ',
    summaryHy:
      'Արտահայտում է ցանկություն («me gustaría»), քաղաքավարի խնդրանք («¿le podría decir?»), խորհուրդ կամ ենթադրյալ արդյունք («sería la ruina»)։',
    formula: 'infinitivo + -ía, -ías, -ía, -íamos, -ían',
    examples: [
      { es: 'Sería la ruina para mí, para mi familia.', hy: 'Դա կործանում կլինի ինձ համար, իմ ընտանիքի համար։', episode: 30, timecode: '4:48', start: 288 },
      { es: '¿Te gustaría encontrarlo?', hy: 'Կուզենայի՞ր գտնել նրան։', episode: 30, timecode: '19:22', start: 1162 },
      { es: '¿Qué podríamos hacer nosotros?', hy: 'Մենք ի՞նչ կարող էինք անել։', episode: 30, timecode: '19:52', start: 1192 }
    ],
    exercises: [
      {
        id: 'g-cond-1',
        promptEs: 'Completa: «Mi mujer no lo ____, ni mis hijos». (soportar)',
        promptHy: 'Լրացրու Condicional simple ձևով («soportar»).',
        options: ['soportaría', 'soportaba', 'soportó', 'soporta'],
        correctIndex: 0,
        explanationHy: 'Ենթադրյալ հետևանք արտահայտելու համար ավելացնում ենք «-ía»՝ «soportaría»։'
      }
    ]
  },
  {
    id: 'presente_subjuntivo',
    titleEs: 'Presente de subjuntivo',
    titleHy: 'Ենթադրական եղանակի ներկա',
    summaryHy:
      'Կիրառվում է ցանկության (quiero que), նպատակի (para que), կասկածի (no creo que), հրահանգի և զգացմունքների դեպքում, երբ գլխավոր ու երկրորդական նախադասությունների ենթակաները տարբեր են։',
    formula: '-AR → -e, -es, -e, -emos, -en | -ER/-IR → -a, -as, -a, -amos, -an',
    examples: [
      { es: 'No quiero que me mantengas.', hy: 'Չեմ ուզում, որ ինձ պահես։', episode: 29, timecode: '3:47', start: 227 },
      { es: 'Quiero que busques ya mismo a Milagros.', hy: 'Ուզում եմ, որ հենց հիմա գտնես Միլագրոսին։', episode: 30, timecode: '22:57', start: 1377 },
      { es: 'Me parece bien que la sepas.', hy: 'Ինձ ճիշտ է թվում, որ իմանաս այն։', episode: 30, timecode: '13:30', start: 810 }
    ],
    exercises: [
      {
        id: 'g-subj-1',
        promptEs: 'Completa: «Necesito que me la ____, mamá». (contestar)',
        promptHy: 'Ընտրիր Presente de subjuntivo-ի ճիշտ ձևը.',
        options: ['contestes', 'contestas', 'contestaste', 'contestarás'],
        correctIndex: 0,
        explanationHy: '«Necesito que» կառույցից հետո -ar բայերը ստանում են -es վերջավորություն՝ «contestes»։'
      }
    ]
  },
  {
    id: 'imperfecto_subjuntivo',
    titleEs: 'Imperfecto de subjuntivo',
    titleHy: 'Ենթադրական եղանակի անցյալ անկատար',
    summaryHy:
      'Օգտագործվում է անցյալում արտահայտված խնդրանքների/ցանկությունների, ինչպես նաև «si» պայմանական նախադասությունների մեջ։ Կազմվում է անցյալ կատարյալի 3-րդ դեմք հոգնակիից (-ron → -ra / -se)։',
    formula: 'ellos (indefinido) sin -ron + -ra, -ras, -ra, -ramos, -ran (կամ -se)',
    examples: [
      { es: 'Si algún día tengo una hija, me gustaría que fuese como Lina.', hy: 'Եթե մի օր դուստր ունենամ, կուզենայի, որ Լինայի նման լիներ։', episode: 29, timecode: '16:23', start: 983 },
      { es: '¿Vos querías que yo te tratara como a una mujer?', hy: 'Դու ուզում էիր, որ քեզ կնոջ պե՞ս վերաբերվեմ։', episode: 29, timecode: '28:49', start: 1729 },
      { es: 'Sin embargo, no creo que Milagros se fuera así.', hy: 'Այնուամենայնիվ, չեմ հավատում, որ Միլագրոսն այդպես հեռանար։', episode: 30, timecode: '26:10', start: 1570 }
    ],
    exercises: [
      {
        id: 'g-impsubj-1',
        promptEs: 'Completa: «Yo nací antes de que ellos dos se ____». (casar)',
        promptHy: 'Ընտրիր Imperfecto de subjuntivo-ի ձևը («casarse»).',
        options: ['casaran', 'casaron', 'casen', 'casaban'],
        correctIndex: 0,
        explanationHy: '«Antes de que» կապը անցյալ համատեքստում միշտ պահանջում է Imperfecto de subjuntivo՝ «casaran»։'
      }
    ]
  },
  {
    id: 'imperativo',
    titleEs: 'Imperativo afirmativo y negativo',
    titleHy: 'Հրամայական եղանակ (դրական և արգելական)',
    summaryHy:
      'Արգենտինայում դրական հրամայականը vos-ի համար կազմվում է շեշտված վերջավորությամբ (mirá, vení, guardá, hacelo), իսկ արգելականը (no + հրամայական) միշտ կազմվում է Presente de subjuntivo-ով (no te preocupes, no lo dudes, no la dejes entrar)։',
    formula: 'Afirmativo (vos): -á, -é, -í | Negativo: No + Presente de subjuntivo',
    examples: [
      { es: 'No te preocupes, yo sé lo que hago.', hy: 'Մի՛ անհանգստացիր, ես գիտեմ, թե ինչ եմ անում։', episode: 29, timecode: '20:10', start: 1210 },
      { es: 'No la dejes entrar por nada del mundo.', hy: 'Աշխարհում ոչ մի բանի համար ներս չթողնես։', episode: 30, timecode: '6:35', start: 395 },
      { es: 'Por favor, guardá el secreto.', hy: 'Խնդրում եմ, պահի՛ր գաղտնիքը։', episode: 30, timecode: '13:49', start: 829 }
    ],
    exercises: [
      {
        id: 'g-impv-1',
        promptEs: 'Completa el imperativo negativo: «¡Mili, no te ____, por favor!» (escapar)',
        promptHy: 'Լրացրու արգելական հրամայականով («escaparse»).',
        options: ['escapes', 'escapás', 'escapa', 'escapate'],
        correctIndex: 0,
        explanationHy: 'Ժխտական հրամայականը միշտ կազմվում է «no + subjuntivo»՝ «no te escapes»։'
      }
    ]
  },
  {
    id: 'pronombres_od_oi',
    titleEs: 'Pronombres de objeto directo e indirecto',
    titleHy: 'Ուղիղ և անուղղակի խնդրի դերանուններ',
    summaryHy:
      'Ուղիղ խնդիր (lo, la, los, las) և անուղղակի խնդիր (me, te, le/se, nos, les/se)։ Երբ «le/les»-ը հանդիպում է «lo/la/los/las»-ին, այն դառնում է «se» (se lo dije)։ Դրական հրամայականում դերանունները միանում են բայի վերջում (démelo, haceme, contame)։',
    formula: 'OI + OD + verbo (se lo di)  |  Imperativo + OI + OD (démelo / hacelo)',
    examples: [
      { es: 'Démelo a mí que soy un carenciado afectivo.', hy: 'Ինձ տվեք, ես սիրո պակաս ունեմ։', episode: 29, timecode: '17:46', start: 1066 },
      { es: 'El señor Federico ya se lo va a explicar.', hy: 'Պարոն Ֆեդերիկոն արդեն ձեզ կբացատրի։', episode: 30, timecode: '12:19', start: 739 },
      { es: 'Por favor, no digas que yo te lo conté.', hy: 'Խնդրում եմ, չասես, որ ես եմ քեզ պատմել։', episode: 30, timecode: '13:43', start: 823 }
    ],
    exercises: [
      {
        id: 'g-pron-1',
        promptEs: 'Completa: «No sé por qué le cuento esto, pero ____ tengo que contar». (a usted + esto)',
        promptHy: 'Ընտրիր դերանունների ճիշտ զույգը («le + lo» փոխակերպումը).',
        options: ['se lo', 'le lo', 'la lo', 'te la'],
        correctIndex: 0,
        explanationHy: 'Իսպաներենում «le lo» չի թույլատրվում. «le»-ն միշտ փոխվում է «se»-ի → «se lo»։'
      }
    ]
  },
  {
    id: 'acabar_de',
    titleEs: 'Acabar de + infinitivo',
    titleHy: '«Acabar de + անորոշ դերբայ» (հենց նոր արել եմ)',
    summaryHy:
      'Արտահայտում է գործողություն, որը հենց նոր է տեղի ունեցել։ Ներկա ժամանակում (acabo de) նշանակում է «հենց նոր...»։',
    formula: 'acabar (presente) + de + infinitivo',
    examples: [
      { es: 'Acabo de dejar el equipaje de la señorita Andrea en su habitación.', hy: 'Հենց նոր օրիորդ Անդրեայի ուղեբեռը թողեցի նրա սենյակում։', episode: 29, timecode: '11:56', start: 716 },
      { es: 'Me acabo de dar cuenta de que no tengo los documentos.', hy: 'Հենց նոր գիտակցեցի, որ փաստաթղթերս ինձ մոտ չեն։', episode: 30, timecode: '28:52', start: 1732 }
    ],
    exercises: [
      {
        id: 'g-acab-1',
        promptEs: 'Completa: «Me ____ de dar cuenta de que olvidé los documentos».',
        promptHy: 'Լրացրու «acabar de» կառույցը 1-ին դեմքով.',
        options: ['acabo', 'acaba', 'acabé', 'acabando'],
        correctIndex: 0,
        explanationHy: '«Հենց նոր գիտակցեցի» = «Me acabo de dar cuenta»։'
      }
    ]
  },
  {
    id: 'seguir_gerundio',
    titleEs: 'Seguir + gerundio',
    titleHy: '«Seguir + դերբայ» (շարունակել անել)',
    summaryHy:
      'Ցույց է տալիս, որ գործողությունը դեռ շարունակվում է և չի դադարել։ Հաճախ հանդիպում է զգուշացումների և խոստումների մեջ։',
    formula: 'seguir (conjugado) + gerundio (-ando / -iendo)',
    examples: [
      { es: 'Si me seguís pegando, me vas a lastimar de verdad.', hy: 'Եթե շարունակես ինձ խփել, իսկապես կվնասես ինձ։', episode: 30, timecode: '2:10', start: 130 },
      { es: 'Vamos a seguir hablando, nos vamos a seguir viendo.', hy: 'Մենք կշարունակենք խոսել, կշարունակենք տեսնվել։', episode: 29, timecode: '4:09', start: 249 }
    ],
    exercises: [
      {
        id: 'g-seg-1',
        promptEs: 'Completa: «Ya me vas a mandar al hospital si me seguís ____». (pegar)',
        promptHy: 'Ընտրիր «pegar» բայի gerundio ձևը.',
        options: ['pegando', 'pegado', 'pegar', 'pegás'],
        correctIndex: 0,
        explanationHy: '«Seguir» բայից հետո միշտ դրվում է gerundio (-ando / -iendo)՝ «pegando»։'
      }
    ]
  },
  {
    id: 'ir_a_infinitivo',
    titleEs: 'Ir a + infinitivo',
    titleHy: '«Ir a + անորոշ դերբայ» (մոտ ապագա)',
    summaryHy:
      'Արգենտինայում ապագան արտահայտելու ամենահաճախակի ձևն է։ Ցույց է տալիս հստակ ծրագիր, մտադրություն կամ անխուսափելի մոտ ապագա։',
    formula: 'voy / vas / va / vamos / van + a + infinitivo',
    examples: [
      { es: 'Y lo que yo voy a hacer es ayudar a encontrar a ese hijo.', hy: 'Իսկ այն, ինչ ես պատրաստվում եմ անել, այդ երեխային գտնելուն օգնելն է։', episode: 29, timecode: '2:34', start: 154 },
      { es: 'Pero a esa tarada le voy a hacer la vida imposible.', hy: 'Բայց այդ հիմար աղջկա կյանքը դժոխք եմ դարձնելու։', episode: 29, timecode: '22:57', start: 1377 },
      { es: 'Voy a arreglar un lío que armó un perro.', hy: 'Գնում եմ հարթելու մի շան սարքած պատմությունը։', episode: 30, timecode: '8:43', start: 523 }
    ],
    exercises: [
      {
        id: 'g-ira-1',
        promptEs: 'Completa: «Creo que vos y yo nos ____ a divertir muchísimo».',
        promptHy: 'Լրացրու «ir a + infinitivo» մոտ ապագայի կառույցը.',
        options: ['vamos', 'van', 'vas', 'fuimos'],
        correctIndex: 0,
        explanationHy: '«Vos y yo» (մենք) ենթակայի հետ օգտագործվում է «vamos a + infinitivo»։'
      }
    ]
  },
  {
    id: 'estilo_indirecto',
    titleEs: 'Estilo indirecto',
    titleHy: 'Անուղղակի խոսք',
    summaryHy:
      'Երբ փոխանցում ենք ուրիշի ասած խոսքը (dijo que, contó que, confesó que, encargó que), գլխավոր բայի անցյալ լինելու դեպքում երկրորդական բայը ևս հաճախ անցնում է անցյալի կամ ենթադրականի։',
    formula: 'Verbo de comunicación (dijo / contó / pidió / confesó) + que + cláusula subordinada',
    examples: [
      { es: 'Mi tía me contó que el novio de esto no sabía nada.', hy: 'Մորաքույրս ինձ պատմեց, որ նրա ընկերը սրա մասին ոչինչ չգիտեր։', episode: 29, timecode: '25:25', start: 1525 },
      { es: 'Es lo que el señor Federico me encargó que le dijera.', hy: 'Դա է, ինչ պարոն Ֆեդերիկոն ինձ հանձնարարեց ձեզ փոխանցել։', episode: 30, timecode: '25:33', start: 1533 },
      { es: 'Sor Cachete me confesó que metió la pata con la Cholito.', hy: 'Քույր Կաչետեն ինձ խոստովանեց, որ սխալ է թույլ տվել Չոլիտոյի հետ։', episode: 30, timecode: '26:53', start: 1613 }
    ],
    exercises: [
      {
        id: 'g-est-1',
        promptEs: 'Completa: «Ayer Milagros me contó que lo ____ a ayudar a usted». (ir)',
        promptHy: 'Ընտրիր անուղղակի խոսքի ճիշտ համաձայնեցումը անցյալում.',
        options: ['iba', 'va', 'irá', 'vaya'],
        correctIndex: 0,
        explanationHy: 'Երբ գլխավոր բայը անցյալ է («me contó»), «voy a ayudar»-ը անուղղակի խոսքում դառնում է «iba a ayudar»։'
      }
    ]
  },
  {
    id: 'siempre_y_cuando',
    titleEs: 'Siempre y cuando + subjuntivo',
    titleHy: '«Siempre y cuando + subjuntivo» (այն պայմանով, որ...)',
    summaryHy:
      'Արտահայտում է պարտադիր պայման («այն պայմանով, որ...»)։ Այս կապակցությունից հետո իսպաներենում ՄԻՇՏ կիրառվում է Subjuntivo (երբեք Indicativo)։',
    formula: 'Oración principal + siempre y cuando + Presente / Imperfecto de subjuntivo',
    examples: [
      { es: 'Puedo ayudarte a ser un padre de familia ejemplar, siempre y cuando vos seas generoso conmigo.', hy: 'Կարող եմ օգնել քեզ դառնալ օրինակելի հայր, այն պայմանով, որ դու ինձ հետ առատաձեռն լինես։', episode: 29, timecode: '20:43', start: 1243 }
    ],
    exercises: [
      {
        id: 'g-syc-1',
        promptEs: 'Completa: «Te voy a ayudar, siempre y cuando vos ____ generoso conmigo». (ser)',
        promptHy: 'Ընտրիր «siempre y cuando»-ից հետո պահանջվող եղանակը.',
        options: ['seas', 'sos', 'eres', 'serás'],
        correctIndex: 0,
        explanationHy: '«Siempre y cuando» կապը միշտ պահանջում է Subjuntivo՝ «seas»։'
      }
    ]
  },
  {
    id: 'condicionales_si',
    titleEs: 'Oraciones condicionales con «si»',
    titleHy: 'Պայմանական նախադասություններ «si» շաղկապով',
    summaryHy:
      '1-ին տիպ (իրական պայման)՝ Si + Presente → Presente / Futuro / Imperativo։ 2-րդ տիպ (անիրական կամ քիչ հավանական)՝ Si + Imperfecto de subjuntivo → Condicional simple։',
    formula: 'Tipo 1: Si + Presente → Futuro / Ir a  |  Tipo 2: Si + Imp. Subjuntivo → Condicional',
    examples: [
      { es: 'Si vos me das participación a mí, yo te voy a poder ayudar.', hy: 'Եթե դու ինձ մասնակցություն տաս, ես կկարողանամ օգնել քեզ։', episode: 29, timecode: '20:22', start: 1222 },
      { es: 'Si no fuera porque estoy tan deprimida, lo celebraría.', hy: 'Եթե չլիներ այն, որ այսքան ընկճված եմ, կտոնեի դա։', episode: 30, timecode: '9:00', start: 540 },
      { es: 'Si querés las cosas bien hechas, hacelas vos misma.', hy: 'Եթե ուզում ես, որ գործը լավ արվի, ինքդ արա։', episode: 30, timecode: '16:23', start: 983 }
    ],
    exercises: [
      {
        id: 'g-si-1',
        promptEs: 'Completa (Tipo 2): «Si no ____ tan deprimida, lo celebraría». (estar)',
        promptHy: 'Ընտրիր 2-րդ տիպի պայմանական նախադասության ճիշտ ձևը.',
        options: ['estuviera', 'estoy', 'estaría', 'esté'],
        correctIndex: 0,
        explanationHy: '«Si»-ից հետո անիրական պայմանի դեպքում միշտ դրվում է Imperfecto de subjuntivo («estuviera»)։'
      }
    ]
  },
  {
    id: 'futuro_compuesto_probabilidad',
    titleEs: 'Futuro compuesto de probabilidad',
    titleHy: 'Բարդ ապագա՝ անցյալի ենթադրության համար',
    summaryHy:
      'Օգտագործվում է ոչ թե ապագայի, այլ անցյալում տեղի ունեցած իրադարձության մասին ենթադրություն կամ հարցական կասկած արտահայտելու համար («ո՞ւր կարող էր...», «երևի արդեն...»)։',
    formula: 'habré / habrás / habrá / habremos / habrán + participio (-ado / -ido)',
    examples: [
      { es: '¿Dónde habrá ido a parar esa foto?', hy: 'Ո՞ւր կարող էր կորած լինել այդ լուսանկարը։', episode: 30, timecode: '10:47', start: 647 }
    ],
    exercises: [
      {
        id: 'g-fcp-1',
        promptEs: 'Completa con probabilidad en el pasado: «¿Dónde ____ ido a parar esa foto?»',
        promptHy: 'Ընտրիր անցյալի ենթադրության բարդ ապագա ձևը.',
        options: ['habrá', 'había', 'ha', 'hubiera'],
        correctIndex: 0,
        explanationHy: '«¿Dónde habrá ido...?» կառույցը Futuro compuesto de probabilidad է՝ «ո՞ւր կարող էր գնացած լինել»։'
      }
    ]
  }
];
