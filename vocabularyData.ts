import type { EpisodeId, VocabCategory, VocabItem } from './types';

export const VOCAB_CATEGORY_LABELS: Record<VocabCategory, { es: string; hy: string }> = {
  sustantivo: { es: 'Sustantivos', hy: 'Գոյականներ' },
  verbo: { es: 'Verbos', hy: 'Բայեր' },
  adjetivo: { es: 'Adjetivos', hy: 'Ածականներ' },
  coloquial: { es: 'Coloquial', hy: 'Խոսակցական' },
  modismo: { es: 'Modismos', hy: 'Կայուն արտահայտություններ' },
  argentinismo: { es: 'Argentinismos', hy: 'Արգենտինյան ժարգոն' },
  emocional: { es: 'Frases emocionales', hy: 'Զգացմունքային արտահայտություններ' },
  cotidiano: { es: 'Uso cotidiano', hy: 'Առօրյա շփում' }
};

type RawVocab = [
  string, // es
  string, // hy
  VocabCategory,
  string, // explanationHy
  string, // exampleEs
  string, // exampleHy
  string, // timecode
  number  // start
];

const CAP29_RAW: RawVocab[] = [
  ['Contar conmigo', 'Ինձ վրա հույս դնել', 'modismo', 'Օգտագործվում է աջակցություն և վստահություն հայտնելու համար։', 'Además, sabés que podés contar conmigo, ¿sí?', 'Բացի այդ, գիտես, որ կարող ես ինձ վրա հույս դնել, չէ՞։', '19:31', 1171],
  ['No lo dudes', 'Մի՛ կասկածիր դրանում', 'cotidiano', 'Վստահություն հայտնող արտահայտություն՝ «հաստատ իմացիր»։', 'No lo dudes.', 'Մի՛ կասկածիր դրանում։', '11:26', 686],
  ['Qué lástima', 'Ի՜նչ ափսոս', 'emocional', 'Ափսոսանք կամ թեթև տխրություն արտահայտելու համար։', 'Qué lástima. Debe haberse traspapelado.', 'Ի՜նչ ափսոս։ Երևի թղթերի մեջ է կորել։', '12:36', 756],
  ['No tiene importancia', 'Կարևոր չէ', 'cotidiano', 'Հանգստացնելու կամ որևէ մանրուք անտեսելու արտահայտություն։', 'Bueno, eso no tiene importancia, eh.', 'Դե, դա կարևոր չէ։', '9:56', 596],
  ['Enamorarse de alguien', 'Սիրահարվել ինչ-որ մեկին', 'verbo', 'Անդրադարձ բայ, միշտ պահանջում է «de» նախդիրը։', 'El señor Federico se enamoró de una mucama.', 'Պարոն Ֆեդերիկոն սիրահարվել է մի աղախնի։', '2:26', 146],
  ['Darse cuenta', 'Գիտակցել, գլխի ընկնել', 'modismo', 'Նկատել կամ հասկանալ ինչ-որ բան («darse cuenta de algo»)։', '¿Cómo te diste cuenta?', 'Ինչպե՞ս գլխի ընկար։', '11:01', 661],
  ['Buchona', 'Մատնիչ', 'argentinismo', 'Արգենտինյան խոսակցական բառ՝ մեկի մասին, ով գաղտնիք է հայտնում կամ բողոքում է։', 'Me siento una buchona.', 'Ինձ մատնիչ եմ զգում։', '8:35', 515],
  ['Bárbaro', 'Հիանալի, սքանչելի', 'argentinismo', 'Արգենտինայում ամենատարածված դրական գնահատականը։', 'Victoria, es bárbaro.', 'Վիկտորիա, հիանալի է։', '5:07', 307],
  ['Acá', 'Այստեղ', 'argentinismo', 'Արգենտինյան տարբերակը՝ «aquí»-ի փոխարեն։', 'Mejor que te quedes acá.', 'Ավելի լավ է՝ այստեղ մնաս։', '3:35', 215],
  ['Laburar', 'Աշխատել', 'argentinismo', 'Արգենտինյան խոսակցական բայ (trabajar)։', 'Yo en un momento me escapé y me puse a laburar.', 'Ես մի պահ փախա և սկսեցի աշխատել։', '25:00', 1500],
  ['Hacerse el dolobu', 'Իրեն հիմարի տեղ դնել', 'argentinismo', '«Dolobu»-ն «boludo» բառի vesre (վանկերի շրջում) ձևն է։', 'Pero después el señor Federico se hizo el dolobu.', 'Բայց հետո պարոն Ֆեդերիկոն իրեն հիմարի տեղ դրեց։', '2:30', 150],
  ['Salir el tiro por la culata', 'Հակառակ արդյունք տալ', 'modismo', 'Երբ ինչ-որ պլան ամբողջությամբ հակառակ է ստացվում։', 'Pero la verdad que le salió el tiro por la culata.', 'Բայց իրականում ամեն ինչ հակառակը ստացվեց։', '8:15', 495],
  ['Hacer buena letra', 'Քեզ կարգին պահել', 'argentinismo', 'Արգենտինյան արտահայտություն՝ լավ վարք ցուցաբերելու համար։', 'Tenés que hacer buena letra, cuñado.', 'Պետք է քեզ կարգին պահես, աներձա՛գ։', '20:05', 1205],
  ['No te preocupes', 'Մի՛ անհանգստացիր', 'cotidiano', 'Հաճախակի օգտագործվող արգելական հրամայական՝ հանգստացնելու համար։', 'No te preocupes, yo sé lo que hago.', 'Մի՛ անհանգստացիր, ես գիտեմ, թե ինչ եմ անում։', '20:10', 1210],
  ['Pibe', 'Տղա, երիտասարդ', 'argentinismo', 'Արգենտինյան ջերմ խոսակցական բառ տղայի համար։', '¿No te gusta tener un pibe muerto por vos?', 'Չե՞ս սիրում, երբ մի տղա խելագարվում է քեզ համար։', '5:14', 314],
  ['Mina', 'Աղջիկ, կին', 'argentinismo', 'Արգենտինյան լունֆարդոյից եկած շատ տարածված բառ։', 'Es una mina genial, la paso súper bien con ella.', 'Հրաշալի աղջիկ է, իր հետ շատ լավ եմ ժամանակ անցկացնում։', '30:55', 1855],
  ['Guita', 'Փող, գումար', 'argentinismo', 'Արգենտինյան լունֆարդո՝ փողի համար։', '¡Joditas con la guita no me hagas, Gamusa!', 'Փողի հետ կատակներ մի արա ինձ հետ, Գամուսա։', '33:11', 1991],
  ['Chabón', 'Տղա, տիպ', 'argentinismo', 'Երիտասարդական արգենտինյան բառ տղամարդու կամ տղայի համար։', 'Avisame si este chabón te está jodiendo.', 'Ինձ ասա, եթե այս տիպը քեզ նեղացնում է։', '35:19', 2119],
  ['Chirusa', 'Անտաշ, լկտի աղջիկ', 'argentinismo', 'Արգենտինայում օգտագործվող արհամարհական բառ։', 'Escuché muy clarito, la chirusa esa se lo decía a la abuela.', 'Շատ պարզ լսեցի, այդ լկտի աղջիկը տատիկին էր ասում։', '9:10', 550],
  ['Tarada / Tarado', 'Հիմար, անխելք', 'coloquial', 'Շատ տարածված արգենտինյան խոսակցական վիրավորանք։', 'No me trates como una tarada, Ivo.', 'Ինձ հիմարի տեղ մի դիր, Իվո։', '9:16', 556],
  ['Dar bola', 'Ուշադրություն դարձնել', 'argentinismo', 'Արգենտինայում «no dar bola» նշանակում է արհամարհել։', 'Los tipos no me dan bola, no sé qué hacer.', 'Տղաներն ինձ ուշադրություն չեն դարձնում, չգիտեմ ինչ անել։', '32:50', 1970],
  ['No dar ni la hora', 'Ընդհանրապես ուշադրություն չդարձնել', 'modismo', 'Խոսակցական արտահայտություն լիակատար անտարբերության մասին։', 'A mí los hombres no me dan ni la hora.', 'Ինձ տղամարդիկ նույնիսկ ժամը չեն հարցնում։', '15:24', 924],
  ['Rajá de acá', 'Կորի՛ր այստեղից', 'argentinismo', '«Rajar» բայի արգենտինյան հրամայականը՝ «արագ հեռացիր»։', 'Rajá de acá.', 'Կորի՛ր այստեղից։', '35:18', 2118],
  ['Zarpado', 'Չափն անցած, համարձակ', 'argentinismo', 'Արգենտինյան ժարգոն՝ չափազանցված կամ չափն անցած բանի մասին։', '¿Es medio zarpado?', 'Մի քիչ չափն անցած չէ՞։', '31:43', 1903],
  ['Bulo', 'Գաղտնի հանդիպման բնակարան', 'argentinismo', 'Արգենտինյան լունֆարդոյի բառ։', 'Bueno, lo podés usar como bulo, con Mili.', 'Դե, կարող ես որպես գաղտնի հանդիպման տեղ օգտագործել Միլիի հետ։', '31:38', 1898],
  ['Fajar', 'Ծեծել, հարվածել', 'argentinismo', 'Արգենտինյան խոսակցական բայ։', '¿La fajaste?', 'Նրա՞ն խփել ես։', '18:38', 1118],
  ['Tener onda', 'Հմայք ունենալ', 'argentinismo', 'Օգտագործվում է հաճելի էներգիա կամ ոճ ունեցող մարդու համար։', 'Sí, sí, tiene algo de onda.', 'Այո, այո, ինչ-որ հմայք ունի։', '5:25', 325],
  ['Sacar de la cabeza', 'Գլխից հանել, մոռանալ', 'modismo', 'Չկարողանալ դադարել ինչ-որ մեկի մասին մտածելուց։', 'No te podés sacar a Andrea de la cabeza, ¿no?', 'Չես կարողանում Անդրեային գլխիցդ հանել, չէ՞։', '19:57', 1197],
  ['Hacer la vida imposible', 'Կյանքը դժոխք դարձնել', 'modismo', 'Անընդհատ խնդիրներ ստեղծել ինչ-որ մեկի համար։', 'Pero a esa tarada le voy a hacer la vida imposible.', 'Բայց այդ հիմար աղջկա կյանքը դժոխք եմ դարձնելու։', '22:57', 1377],
  ['Quedarse con las ganas', 'Ցանկությունը անկատար մնալ', 'modismo', 'Չստանալ այն, ինչ շատ էիր ուզում։', '¿Estás así porque te quedaste con las ganas?', 'Այդպե՞ս ես, որովհետև ցանկությունդ անկատար մնաց։', '31:21', 1881],
  ['Yo, argentino', 'Ես ձեռքերս լվանում եմ / անմեղ եմ', 'argentinismo', 'Հումորային արգենտինյան արտահայտություն՝ պատասխանատվությունից խուսափելիս։', 'A mí ni me mires. Yo, argentino.', 'Ինձ նույնիսկ մի նայիր։ Ես անմեղ եմ։', '17:33', 1053],
  ['Dejate de embromar', 'Դադարիր կատակել / մի ձեռք առ', 'coloquial', 'Արգենտինյան արտահայտություն՝ լրջանալ խնդրելու համար։', 'Dejate de embromar, no seas mal pensado.', 'Դադարիր կատակել, վատ մի մտածիր։', '19:47', 1187],
  ['¿Me estás cargando?', 'Ձեռք ես առնո՞ւմ ինձ', 'argentinismo', '«Cargar» բայը Արգենտինայում նշանակում է կատակով ձեռք առնել։', '¿Me estás cargando?', 'Ձեռք ես առնո՞ւմ ինձ։', '28:53', 1733],
  ['Irse al bombo', 'Լրիվ ձախողվել', 'argentinismo', 'Արգենտինյան խոսակցական՝ անհաջողության մատնվել։', 'De la fiesta nos fuimos al bombo con todo esto.', 'Խնջույքից հետո այս ամենով լրիվ ձախողվեցինք։', '32:40', 1960],
  ['Mucama', 'Աղախին, սպասուհի', 'sustantivo', 'Ռիոպլատենսե տարածաշրջանում օգտագործվող բառ տնային աշխատողի համար։', 'El señor Federico había tenido un hijo con una mucama.', 'Պարոն Ֆեդերիկոն մի աղախնից երեխա է ունեցել։', '9:48', 588],
  ['Mudanza', 'Տեղափոխություն', 'sustantivo', 'Բնակության վայրը փոխելու գործընթացը։', 'Veo que estás lista para la mudanza.', 'Տեսնում եմ՝ պատրաստ ես տեղափոխվելուն։', '3:14', 194],
  ['Departamento', 'Բնակարան', 'sustantivo', 'Արգենտինայում օգտագործվում է Իսպանիայի «piso»-ի փոխարեն։', 'Es un lindo departamento, es una pena que lo dejes.', 'Գեղեցիկ բնակարան է, ափսոս է, որ թողնում ես։', '3:23', 203],
  ['Alquiler', 'Վարձավճար', 'sustantivo', 'Բնակարանի կամ տան ամսական վարձը։', 'Yo te pago el alquiler.', 'Վարձը ես կվճարեմ։', '3:35', 215],
  ['Huerta', 'Բանջարանոց', 'sustantivo', 'Հողամաս, որտեղ բանջարեղեն և կանաչի են աճեցնում։', 'Yo me voy a la huerta.', 'Ես գնում եմ բանջարանոց։', '2:14', 134],
  ['Perejil', 'Մաղադանոս', 'sustantivo', 'Խոհանոցային կանաչի։', '¡Perejil, de mi huertita!', 'Մաղադանոս՝ իմ բանջարանոցից։', '6:01', 361],
  ['Equipaje', 'Ուղեբեռ', 'sustantivo', 'Ճամպրուկներ և ճամփորդական իրեր։', 'Acabo de dejar el equipaje de la señorita Andrea.', 'Հենց նոր օրիորդ Անդրեայի ուղեբեռը թողեցի։', '11:56', 716],
  ['Acontecimiento', 'Իրադարձություն', 'sustantivo', 'Կարևոր կամ հիշարժան դեպք։', '¿Una copa para festejar este acontecimiento?', 'Մի բաժա՞կ՝ այս իրադարձությունը նշելու համար։', '11:14', 674],
  ['Diputado', 'Պատգամավոր', 'sustantivo', 'Խորհրդարանի ընտրված անդամ։', 'Me ofrecieron ser diputado nacional.', 'Ինձ առաջարկել են դառնալ ազգային պատգամավոր։', '22:02', 1322],
  ['Cuñado', 'Աներձագ, փեսա', 'sustantivo', 'Կնոջ եղբայրը կամ քրոջ ամուսինը։', 'Lo que se viene es un negocio excepcional, cuñado.', 'Առջևում բացառիկ գործարք է սպասվում, աներձա՛գ։', '20:18', 1218],
  ['Azucarera', 'Շաքարաման', 'sustantivo', 'Աման, որի մեջ շաքար են պահում։', 'Me olvidé de la azucarera.', 'Շաքարամանը մոռացա։', '21:50', 1310],
  ['Ausencia', 'Բացակայություն', 'sustantivo', 'Ինչ-որ մեկի կամ ինչ-որ բանի չլինելը։', 'Pero su visita no es lo que me pone mal, Bernardo. Es su ausencia.', 'Բայց նրա այցելությունը չէ, որ ինձ վատ է դարձնում, նրա բացակայությունն է։', '26:49', 1609],
  ['Afecto', 'Ջերմություն, կապվածություն', 'sustantivo', 'Սեր, հոգատարություն և մտերմություն։', 'Yo la crié, le di afecto.', 'Ես նրան մեծացրի, սեր տվեցի։', '27:19', 1639],
  ['Bronca', 'Զայրույթ, կռիվ', 'argentinismo', 'Արգենտինայում նշանակում է և՛ զայրույթ, և՛ վեճ։', 'Siempre, siempre empezando con broncas.', 'Միշտ, միշտ կռիվ են սկսում։', '15:39', 939],
  ['Lío', 'Խառնաշփոթ, պատմություն', 'coloquial', 'Դժվար կամ վիճելի իրավիճակ։', 'Parece que evitamos un lío.', 'Թվում է՝ խուսափեցինք մի մեծ խառնաշփոթից։', '16:02', 962],
  ['Recuperar', 'Վերականգնել', 'verbo', 'Կրկին ստանալ կորցրածը (առողջություն, գույն, իր)։', 'Por lo menos recuperó el color.', 'Գոնե դեմքի գույնը վերականգնվեց։', '2:01', 121],
  ['Mantener', 'Պահել (ֆինանսապես)', 'verbo', 'Հոգալ ինչ-որ մեկի ծախսերը։', 'No quiero que me mantengas.', 'Չեմ ուզում, որ ինձ պահես։', '3:47', 227],
  ['Ahorrarse', 'Խնայել, ազատվել ծախսից', 'verbo', 'Խուսափել ավելորդ ծախսից կամ չարչարանքից։', 'Así nos ahorramos lo del casamiento.', 'Այդպես գոնե հարսանիքի ծախսից կազատվենք։', '6:58', 418],
  ['Traspapelarse', 'Թղթերի մեջ կորչել', 'verbo', 'Փաստաթուղթը կամ լուսանկարը պատահաբար կորցնել այլ թղթերի մեջ։', 'Debe haberse traspapelado.', 'Երևի թղթերի մեջ է կորել։', '12:39', 759],
  ['Enternecer', 'Հուզել, քնքշություն արթնացնել', 'verbo', 'Սրտում քնքուշ զգացմունք առաջացնել։', 'Bobby, la miro y me enternece.', 'Բոբի, նայում եմ նրան ու հուզվում եմ։', '31:10', 1870],
  ['Arrepentirse', 'Փոշմանել', 'verbo', 'Զղջալ արածի համար («arrepentirse de»)։', 'Que va a arrepentirse de haber nacido.', 'Որ փոշմանի լույս աշխարհ գալու համար։', '23:04', 1384],
  ['Alojar', 'Տեղավորել, պատսպարել', 'verbo', 'Ինչ-որ մեկին տանը ապրելու տեղ տալ։', 'Esa empleada fue mamá de una niña y usted la aloja en su casa.', 'Այդ աշխատողը մի աղջկա մայր դարձավ, և դուք նրան ձեր տանն եք պահում։', '36:41', 2201],
  ['Chispeante', 'Կենսուրախ, կայծկլտուն', 'adjetivo', 'Աշխույժ, խելացի և հաճելի բնավորություն ունեցող։', 'Me gusta porque es chispeante.', 'Ինձ դուր է գալիս, որովհետև կենսուրախ է։', '16:21', 981],
  ['Desagradecida', 'Աներախտ', 'adjetivo', 'Լավությունը չգնահատող մարդ։', 'Supongo que todas las mujeres son así. Desagradecidas.', 'Ենթադրում եմ՝ բոլոր կանայք էլ այդպիսին են։ Աներախտ։', '26:59', 1619],
  ['Envidiosa', 'Նախանձ', 'adjetivo', 'Ուրիշի հաջողությանը նախանձող։', '¿Pero no te das cuenta, mamá, que es una envidiosa?', 'Բայց չե՞ս հասկանում, մամա, որ նա նախանձ է։', '15:17', 917],
  ['Ejemplar', 'Օրինակելի', 'adjetivo', 'Ուրիշների համար օրինակ ծառայող։', 'Puedo ayudarte a ser un padre de familia ejemplar.', 'Կարող եմ օգնել քեզ դառնալ օրինակելի ընտանիքի հայր։', '20:37', 1237],
  ['Me devolviste la vida', 'Ինձ կյանք վերադարձրիր', 'emocional', 'Շատ ուժեղ ուրախություն և երախտագիտություն արտահայտելու համար։', 'No sabés lo feliz que soy. Me devolviste la vida.', 'Չես պատկերացնում՝ որքան երջանիկ եմ։ Ինձ կյանք վերադարձրիր։', '8:49', 529],
  ['¡Qué horror!', 'Ի՜նչ սարսափ է', 'emocional', 'Զարմանք, շոկ կամ վրդովմունք արտահայտելու բացականչություն։', '¡Ay, Dios mío! ¡Qué horror!', 'Ա՜յ, Աստված իմ։ Ի՜նչ սարսափ է։', '33:54', 2034]
];

const CAP30_RAW: RawVocab[] = [
  ['No es para tanto', 'Այդքան էլ լուրջ չէ', 'modismo', 'Իրավիճակը մեղմելու և չափազանցությունը նվազեցնելու համար։', 'Tranquilo, tranquilo, no te pongas así, porque no es para tanto.', 'Հանգիստ, հանգիստ, այդպես մի նեղվիր, այդքան էլ լուրջ չէ։', '7:56', 476],
  ['Guardar el secreto', 'Գաղտնիքը պահել', 'modismo', 'Ոչ ոքի չհայտնել վստահված տեղեկությունը։', 'Por favor, guardá el secreto.', 'Խնդրում եմ, պահի՛ր գաղտնիքը։', '13:49', 829],
  ['Tener ganas de', 'Ցանկանալ ինչ-որ բան անել', 'cotidiano', 'Առօրյայում ամենահաճախ օգտագործվող ցանկության կառույցը։', 'Porque no tengo ganas de subirme a tu camioneta.', 'Որովհետև ցանկություն չունեմ քո մեքենան նստելու։', '3:48', 228],
  ['Meter la pata', 'Սխալ թույլ տալ', 'modismo', 'Անզգույշ խոսքով կամ արարքով անհարմար վիճակ ստեղծել։', 'Sor Cachete me confesó que metió la pata con la Cholito.', 'Քույր Կաչետեն ինձ խոստովանեց, որ սխալ է թույլ տվել Չոլիտոյի հետ։', '26:53', 1613],
  ['Por lo visto', 'Ըստ երևույթին', 'modismo', 'Եզրակացություն անելիս՝ «ինչպես երևում է»։', 'Bueno, por lo visto tengo fama de confiable.', 'Դե, ըստ երևույթին՝ վստահելի մարդու համբավ ունեմ։', '11:19', 679],
  ['No puedo creerlo', 'Չեմ կարող հավատալ', 'emocional', 'Ուժեղ զարմանք կամ ցնցում արտահայտելու համար։', 'No lo puedo creer.', 'Չեմ կարողանում հավատալ։', '2:59', 179],
  ['Plata', 'Փող, գումար', 'argentinismo', 'Արգենտինայում «dinero»-ի փոխարեն ամենուր օգտագործվում է «plata»։', 'Bueno, yo le voy a dar plata para que tenga una vida decente.', 'Լավ, ես փող կտամ, որ նա արժանապատիվ կյանք ունենա։', '4:57', 297],
  ['Laburo', 'Աշխատանք', 'argentinismo', 'Արգենտինյան ամենատարածված բառը աշխատանքի համար։', 'Es que a mí me rajaron de mi laburo.', 'Ինձ աշխատանքից հեռացրել են։', '20:16', 1216],
  ['Compinche', 'Մտերիմ ընկեր, ընկերակից', 'argentinismo', 'Հավատարիմ ընկեր, ում հետ ամեն ինչ կիսում ես։', 'No, no, yo quería un compinche.', 'Ոչ, ոչ, ես մտերիմ ընկերակից էի ուզում։', '19:15', 1155],
  ['Macana', 'Սխալ, ափսոսանք, անհաջողություն', 'argentinismo', 'Արգենտինյան բազմիմաստ բառ («mandarse macanas» = սխալներ գործել)։', 'Y por todas las macanas que me mandé, por eso.', 'Այն բոլոր սխալների պատճառով, որ արել եմ, դրա համար։', '20:33', 1233],
  ['Buchonear', 'Մատնել, գաղտնիք հայտնել', 'argentinismo', '«Buchona» գոյականից կազմված արգենտինյան բայ։', 'Aunque para mí Bernardo buchoneó lo de la foto, ¿sabés?', 'Թեև ինձ թվում է՝ Բեռնարդոն մատնեց լուսանկարի պատմությունը։', '20:37', 1237],
  ['Rajar', 'Աշխատանքից հեռացնել', 'argentinismo', 'Արգենտինյան խոսակցական՝ աշխատանքից վռնդել (despedir)։', '¿Por qué te rajaron?', 'Ինչո՞ւ քեզ հեռացրին։', '20:21', 1221],
  ['Tenerla clara', 'Ամեն ինչ լավ հասկանալ', 'argentinismo', 'Արգենտինյան արտահայտություն՝ «պարզ գիտակցել իրավիճակը»։', 'Ahora la tengo clara.', 'Հիմա ամեն ինչ պարզ է ինձ համար։', '4:11', 251],
  ['¡Chocolate por la noticia!', 'Ի՜նչ «մեծ նորություն»', 'argentinismo', 'Հեգնական արգենտինյան արտահայտություն՝ ակնհայտ փաստ լսելիս։', 'Bernardo, por favor. ¡Chocolate por la noticia!', 'Բեռնարդո, խնդրում եմ։ Ի՜նչ «նորություն» հայտնեցիք։', '12:39', 759],
  ['Ya fue', 'Անցավ-գնաց, կարևոր չէ', 'argentinismo', 'Արգենտինայում ամենաօգտագործվող արտահայտություններից՝ թեման փակելու համար։', 'Nada más, y además ya fue, abuela.', 'Ուրիշ ոչինչ, ու բացի այդ՝ արդեն անցել-գնացել է, տատիկ։', '28:29', 1709],
  ['Mucho ojito', 'Շատ զգույշ եղիր', 'coloquial', 'Զգուշացում կամ սպառնալիք մեղմ կամ խոսակցական տոնով։', 'Pero vos, mucho ojito.', 'Բայց դու շատ զգույշ եղիր։', '2:22', 142],
  ['No tocar un pelo', 'Մազը անգամ չպակասեցնել', 'modismo', 'Որևէ վնաս չտալ ինչ-որ մեկին։', 'Me llego a enterar de que le tocaste un pelo a la Mili...', 'Եթե հանկարծ իմանամ, որ Միլիի գլխից մի մազ ես պակասեցրել...', '2:26', 146],
  ['Qué cuernos', 'Գրողը տանի, ի՞նչ', 'coloquial', 'Զարմանք կամ զայրույթ արտահայտող մեղմ բացականչություն։', '¿Me querés decir qué cuernos estás haciendo acá?', 'Կասե՞ս՝ գրողը տանի, ի՞նչ ես անում այստեղ։', '2:42', 162],
  ['A lo sumo', 'Առավելագույնը', 'cotidiano', 'Սահմանափակում կամ չափ ցույց տվող կապակցություն։', 'A lo sumo son huérfanos.', 'Առավելագույնը՝ որբ են։', '3:15', 195],
  ['Estar al tanto', 'Տեղյակ լինել', 'modismo', 'Իրազեկ լինել որևէ իրադարձության կամ գաղտնիքի մասին։', '¿Quiénes más están al tanto de esto?', 'Ուրիշ ովքե՞ր են տեղյակ սրանից։', '4:29', 269],
  ['Por nada del mundo', 'Աշխարհում ոչ մի բանի համար', 'emocional', 'Խիստ արգելք կամ անսասան որոշում արտահայտելու համար։', 'No la dejes entrar por nada del mundo.', 'Աշխարհում ոչ մի բանի համար ներս չթողնես։', '6:35', 395],
  ['Mi vieja', 'Մայրս (խոսակցական)', 'argentinismo', 'Արգենտինայում «mi vieja / mi viejo» նշանակում է մայրս / հայրս։', '¿Qué le vas a decir a tu vieja, por ejemplo?', 'Օրինակ՝ ի՞նչ ես ասելու մորդ։', '6:53', 413],
  ['Cada cual con sus amigos', 'Ամեն մեկն իր ընկերների հետ', 'cotidiano', 'Սահմաններ գծելու արտահայտություն։', 'Ivo, Ivo, cada cual con sus amigos, ¿te parece?', 'Իվո, Իվո, ամեն մեկը իր ընկերների հետ, համաձա՞յն ես։', '7:18', 438],
  ['La colimba', 'Զինվորական ծառայություն', 'argentinismo', 'Արգենտինյան պատմական խոսակցական բառ՝ պարտադիր բանակի համար։', 'Pero la colimba no la hizo, Morgan.', 'Բայց բանակում չեք ծառայել, Մորգան։', '9:43', 583],
  ['No le incumbe', 'Ձեզ չի վերաբերում', 'cotidiano', 'Քաղաքավարի, բայց կտրուկ ձև՝ ասելու «ձեր գործը չէ»։', 'Nada que a usted le incumba.', 'Ոչինչ, որ ձեզ վերաբերի։', '10:36', 636],
  ['Ir a parar', 'Ի վերջո հայտնվել', 'modismo', 'Հաճախ օգտագործվում է կորած իրի կամ մարդու ճակատագրի մասին։', '¿Dónde habrá ido a parar esa foto?', 'Ո՞ւր կարող էր կորած լինել այդ լուսանկարը։', '10:47', 647],
  ['Mirarse el ombligo', 'Միայն իր մասին մտածել', 'modismo', 'Եսասեր լինել և ուրիշներին չնկատել։', 'Todo el mundo está tan ocupado de sí mismo, se está mirando el ombligo.', 'Բոլորն այնքան են տարված իրենցով, միայն իրենց մասին են մտածում։', '14:52', 892],
  ['Quedarse muzzarella', 'Լուռ մնալ', 'argentinismo', 'Արգենտինյան հումորային արտահայտություն՝ ձայն չհանել։', 'Usted no me dirigió la palabra y yo muzzarella.', 'Դուք ինձ հետ մի բառ չփոխանակեցիք, իսկ ես լուռ մնացի։', '15:34', 934],
  ['Tener buena mano', 'Ոսկե ձեռք ունենալ', 'modismo', 'Հատկապես ծաղիկներ աճեցնելու կամ խոհարարության մեջ տաղանդ ունենալ։', 'Tenés una mano bárbara.', 'Հրաշալի ձեռք ունես։', '16:05', 965],
  ['¿Qué te parece la novedad?', 'Ի՞նչ կարծիք ունես այս նորության մասին', 'cotidiano', 'Զրույց սկսելու և կարծիք հարցնելու դասական ձև։', '¿Qué te parece la novedad?', 'Ի՞նչ կարծիք ունես այս նորության մասին։', '18:38', 1118],
  ['Cambiá esa cara', 'Փոխի՛ր այդ դեմքդ', 'emocional', 'Ինչ-որ մեկին քաջալերելու և տխրությունը ցրելու համար։', '¡Cambiá esa cara!', 'Փոխի՛ր այդ դեմքդ։', '20:11', 1211],
  ['Traer a la rastra', 'Քարշ տալով բերել', 'modismo', 'Ստիպելով, նույնիսկ ուժով բերել։', 'La buscás y me la traés a la rastra si es necesario.', 'Փնտրիր ու եթե պետք է՝ քարշ տալով բեր ինձ մոտ։', '25:04', 1504],
  ['Mentiras piadosas', 'Բարի նպատակով ստեր', 'modismo', 'Սուտ, որն ասվում է ուրիշին չվիրավորելու կամ պաշտպանելու համար։', 'A veces Dios comprende las mentiras piadosas.', 'Երբեմն Աստված հասկանում է բարի նպատակով ասված ստերը։', '27:25', 1645],
  ['Batir todo', 'Ամեն ինչ պատմել', 'argentinismo', 'Արգենտինյան լունֆարդո՝ բացահայտել, պատմել։', 'Ya te batía todo a vos, pero no pasó nada más que eso.', 'Ամեն ինչ քեզ էի պատմում, բայց դրանից ավելի ոչինչ չի եղել։', '28:01', 1681],
  ['Llamar la atención', 'Ուշադրություն գրավել', 'modismo', 'Հետաքրքրություն կամ զարմանք առաջացնել։', 'Me llamó la atención la mucama Lina.', 'Իմ ուշադրությունը գրավեց աղախին Լինան։', '29:16', 1756],
  ['Cambiando de tema', 'Թեման փոխելով', 'cotidiano', 'Անհարմար խոսակցությունը այլ ուղղությամբ տանելու համար։', 'Cambiando de tema... me dijeron que estás de novio.', 'Թեման փոխելով... ինձ ասացին, որ ընկերուհի ունես։', '33:09', 1989],
  ['Chupate un clavo', 'Դատարկաձեռն մնալ', 'argentinismo', 'Արգենտինյան ժողովրդական արտահայտություն՝ ոչինչ չստանալու մասին։', 'Si no, chupate un clavo.', 'Իսկ եթե ոչ՝ դատարկաձեռն ես մնում։', '34:38', 2078],
  ['Hecha pelota', 'Ջարդուփշուր եղած', 'argentinismo', 'Արգենտինյան արտահայտություն՝ կոտրված, փչացած կամ շատ հոգնած։', 'Vas a ver mañana tu esperanza hecha pelota con tu suerte.', 'Վաղը կտեսնես քո հույսը ջարդուփշուր եղած։', '35:01', 2101],
  ['Despido', 'Աշխատանքից հեռացում', 'sustantivo', 'Աշխատանքային պայմանագրի դադարեցում գործատուի կողմից։', 'Vos tenés el derecho de saber la causa de tu despido.', 'Դու իրավունք ունես իմանալու աշխատանքից հեռացվելուդ պատճառը։', '23:30', 1410],
  ['Manutención', 'Պահպանում, ծախսերի հոգում', 'sustantivo', 'Ապրուստի միջոցների ապահովում։', 'Yo sé que su manutención cuesta dinero.', 'Ես գիտեմ, որ նրա պահպանումը փող արժե։', '18:01', 1081],
  ['Apodo', 'Մականուն', 'sustantivo', 'Իրական անվան փոխարեն տրվող անուն։', 'No es un nombre. Es un apodo.', 'Դա անուն չէ։ Մականուն է։', '29:31', 1771],
  ['Procedencia', 'Ծագում', 'sustantivo', 'Որտեղից է ծագում անձը կամ իրը։', '¿De qué procedencia es?', 'Որտեղի՞ց է նա։', '29:23', 1763],
  ['Encontronazo', 'Ընդհարում, բախում', 'sustantivo', 'Կարճ, բայց լարված վեճ կամ բախում։', 'Tuvimos un par de encontronazos.', 'Մի երկու ընդհարում ունեցանք։', '27:58', 1678],
  ['Mayordomo', 'Պալատապետ', 'sustantivo', 'Մեծ տան գլխավոր ծառայապետը։', 'Usted es el mayordomo, ¿verdad?', 'Դուք պալատապետն եք, այնպես չէ՞։', '28:59', 1739],
  ['Jardinero', 'Այգեպան', 'sustantivo', 'Այգին ու ծաղիկները խնամող աշխատող։', 'Sí, es muy amable el señor jardinero.', 'Այո, շատ սիրալիր է պարոն այգեպանը։', '22:04', 1324],
  ['Noche de Reyes', 'Մոգերի գիշեր', 'sustantivo', 'Հունվարի 5-ի գիշերը, երբ երեխաները կոշիկներ են դնում նվերների համար։', 'No te olvides que hoy es noche de Reyes.', 'Մի մոռացիր, որ այսօր Մոգերի գիշերն է։', '33:17', 1997],
  ['Zapatillas', 'Սպորտային կոշիկներ', 'sustantivo', 'Արգենտինայում ամենօրյա սպորտային կոշիկի անվանումը։', 'Dale, vení a poner tus zapatillas acá.', 'Արի, սպորտային կոշիկներդ դիր այստեղ։', '33:47', 2027],
  ['Osito de peluche', 'Փափուկ արջուկ', 'sustantivo', 'Դասական ռոմանտիկ նվեր։', '¿Vas a ver que te va a regalar un osito de peluche?', 'Կտեսնես՝ քեզ փափուկ արջուկ է նվիրելու։', '33:29', 2009],
  ['Refrán', 'Ասացվածք', 'sustantivo', 'Ժողովրդական իմաստուն խոսք։', 'Porque yo creo en el refrán.', 'Որովհետև ես հավատում եմ ասացվածքին։', '16:19', 979],
  ['Huérfano', 'Որբ', 'sustantivo', 'Ծնողներից զուրկ երեխա։', 'Los chicos no son bastardos. A lo sumo son huérfanos.', 'Երեխաները ապօրինածին չեն։ Առավելագույնը՝ որբ են։', '3:15', 195],
  ['Lastimar', 'Վնասել, ցավ պատճառել', 'verbo', 'Ֆիզիկական կամ հոգեկան ցավ պատճառել։', 'Si me seguís pegando, me vas a lastimar de verdad.', 'Եթե շարունակես ինձ խփել, իսկապես կվնասես ինձ։', '2:10', 130],
  ['Soltar', 'Բաց թողնել', 'verbo', 'Ձեռքից կամ գրկից բաց թողնել։', 'Soltame, dale.', 'Բաց թող ինձ, արի։', '3:38', 218],
  ['Soportar', 'Դիմանալ, հանդուրժել', 'verbo', 'Ծանր իրավիճակին կամ ցավին դիմանալ։', 'Mi mujer no lo soportaría, ni mis hijos.', 'Կինս չի դիմանա դրան, ոչ էլ երեխաներս։', '4:50', 290],
  ['Aclarar', 'Պարզաբանել', 'verbo', 'Թյուրիմացությունը վերացնել և ճշմարտությունը պարզել։', 'Yo pienso lo mismo, hay que aclarar.', 'Ես էլ եմ նույնը կարծում, պետք է պարզաբանել։', '8:30', 510],
  ['Rezongar', 'Տրտնջալ, փնթփնթալ', 'verbo', 'Դժգոհություն հայտնել՝ ցածր կամ նյարդային ձայնով։', 'Bueno, dejen de rezongar, la esperanza nunca se pierde.', 'Դե, դադարեք տրտնջալ, հույսը երբեք չի կորչում։', '24:00', 1440],
  ['Colmar', 'Լցնել, ողողել', 'verbo', 'Առատորեն տալ սեր, ուշադրություն կամ նվերներ։', 'A mi hermana la colmé de afecto.', 'Քրոջս ողողեցի սիրով ու ջերմությամբ։', '26:00', 1560],
  ['Averiguar', 'Պարզել, տեղեկանալ', 'verbo', 'Հետաքննել կամ հարցուփորձ անել՝ ճշմարտությունը գտնելու համար։', 'La convenció de que vaya a esa casa a averiguar el motivo.', 'Համոզել է նրան գնալ այդ տուն՝ պատճառը պարզելու։', '26:57', 1617],
  ['Equivocarse', 'Սխալվել', 'verbo', 'Սխալ որոշում կամ գործողություն անել։', 'No puede ser, se equivocaron.', 'Չի կարող լինել, սխալվել են։', '36:25', 2185],
  ['Confiable', 'Վստահելի', 'adjetivo', 'Մարդ, ում կարելի է վստահել գաղտնիք կամ գործ։', 'Por lo visto tengo fama de confiable.', 'Ըստ երևույթին՝ վստահելի մարդու համբավ ունեմ։', '11:19', 679],
  ['Deprimida', 'Ընկճված', 'adjetivo', 'Տխուր և հոգեպես ճնշված վիճակում գտնվող։', 'Ay, mamá, ¿por qué estás deprimida?', 'Ա՜յ, մամա, ինչո՞ւ ես ընկճված։', '9:07', 547],
  ['Inmerecida', 'Անարժան, անարդար', 'adjetivo', 'Այն, ինչին մարդ արժանի չէ։', 'Basta, esa es una palabra inmerecida.', 'Բավական է, դա անարժան խոսք է։', '3:06', 186],
  ['Pesimista', 'Հոռետես', 'adjetivo', 'Ապագայի նկատմամբ բացասաբար տրամադրված։', 'No seas pesimista.', 'Հոռետես մի եղիր։', '34:10', 2050]
];

function mapRaw(episode: EpisodeId, list: RawVocab[]): VocabItem[] {
  return list.map((row, idx) => ({
    id: `v${episode}-${String(idx + 1).padStart(2, '0')}`,
    episode,
    es: row[0],
    hy: row[1],
    category: row[2],
    explanationHy: row[3],
    exampleEs: row[4],
    exampleHy: row[5],
    timecode: row[6],
    start: row[7]
  }));
}

export const VOCAB_BY_EPISODE: Record<EpisodeId, VocabItem[]> = {
  29: mapRaw(29, CAP29_RAW),
  30: mapRaw(30, CAP30_RAW)
};

export const ALL_VOCAB: VocabItem[] = [...VOCAB_BY_EPISODE[29], ...VOCAB_BY_EPISODE[30]];
