import type { ComprehensionQuestion, EpisodeId } from './types';

type RawQ = [
  string, // questionEs
  string, // questionHy
  [string, string, string, string], // 4 options
  number, // correctIndex
  string, // explanationHy
  string, // timecode
  number  // start
];

const CAP29_Q: RawQ[] = [
  [
    '¿Por qué Milagros quiere ayudar al señor Federico?',
    'Ինչո՞ւ է Միլագրոսն ուզում օգնել պարոն Ֆեդերիկոյին։',
    ['Para encontrar al hijo que tuvo con una mucama', 'Para ayudarlo en su campaña política', 'Para organizar la mudanza de Andrea', 'Para buscar a un perro perdido'],
    0,
    'Միլագրոսը հայր Մանուելին պատմում է, որ ուզում է օգնել Ֆեդերիկոյին գտնել այն երեխային, ում նա ունեցել է աղախնից։',
    '2:34',
    154
  ],
  [
    '¿Cómo reacciona el padre Manuel al escuchar que Milagros quiere buscar al hijo de Federico?',
    'Ինչպե՞ս է արձագանքում հայր Մանուելը՝ լսելով Միլագրոսի մտադրությունը։',
    ['Se ríe y la felicita', 'Vuelve a perder el color por el susto', 'Le cuenta toda la verdad de inmediato', 'Llama a la policía'],
    1,
    'Հայր Մանուելը շոկից նորից գույնը գցում է, որովհետև գիտի՝ այդ երեխան հենց ինքը՝ Միլագրոսն է։',
    '2:41',
    161
  ],
  [
    '¿Qué le ofrece Federico a Andrea en su departamento para que no se mude a la mansión?',
    'Ի՞նչ է Ֆեդերիկոն առաջարկում Անդրեային իր բնակարանում, որպեսզի նա չտեղափոխվի առանձնատուն։',
    ['Comprar una casa en Europa', 'Pagarle el alquiler del departamento', 'Darle un puesto nuevo en la empresa', 'Presentarla a doña Angélica'],
    1,
    'Ֆեդերիկոն առաջարկում է վճարել բնակարանի վարձը («yo te pago el alquiler»), որպեսզի Անդրեան մնա այնտեղ։',
    '3:35',
    215
  ],
  [
    '¿Por qué rechaza Andrea la propuesta de Federico?',
    'Ինչո՞ւ է Անդրեան մերժում Ֆեդերիկոյի առաջարկը։',
    ['Porque no le gusta el barrio', 'Porque no quiere que la mantenga y está cansada de vivir sola', 'Porque Ivo le prohibió quedarse allí', 'Porque viaja a Italia'],
    1,
    'Անդրեան ասում է, որ չի ուզում, որ Ֆեդերիկոն իրեն պահի, և հոգնել է մենակ ապրելուց։',
    '3:47',
    227
  ],
  [
    '¿Quién descubre Victoria que es su admirador secreto «Míster Misterio»?',
    'Ո՞վ է պարզվում, որ Վիկտորիայի գաղտնի սիրահար «Միսթեր Միստերիոն» է։',
    ['Bobby, el amigo de Ivo', 'Rocky, su chofer', 'Ramón, el jardinero', 'El mayordomo Bernardo'],
    1,
    'Վիկտորիան իր ընկերուհուն երդվում է, որ Միսթեր Միստերիոն իր վարորդն է՝ Ռոկին։',
    '5:00',
    300
  ],
  [
    '¿Qué le regala Ramón a Socorro en la cocina?',
    'Ի՞նչ է Ռամոնը նվիրում Սոկոռոյին խոհանոցում։',
    ['Un ramo de rosas de Luisa', 'Perejil de su huertita', 'Una caja de bombones', 'Un perfume francés'],
    1,
    'Ռամոնը Սոկոռոյին հպարտությամբ բերում է իր բանջարանոցից մաղադանոս («¡Perejil, de mi huertita!»)։',
    '6:01',
    361
  ],
  [
    '¿Qué confusión graciosa comete Ramón al proponerle casamiento a Socorro?',
    'Ի՞նչ զվարճալի շփոթմունք է թույլ տալիս Ռամոնը՝ Սոկոռոյին ամուսնության առաջարկ անելիս։',
    ['Se olvida el nombre de Socorro', 'Dice que quiere casarse con su hija y adoptarla a ella', 'Le propone casarse al día siguiente', 'Confunde a Socorro con Marta'],
    1,
    'Ռամոնը շփոթված ասում է՝ ուզում է ամուսնանալ նրա աղջկա հետ ու որդեգրել Սոկոռոյին, հետո ուղղվում է։',
    '7:06',
    426
  ],
  [
    '¿Cómo reacciona Marta cuando Ramón le pregunta si le gustaría ser su hija?',
    'Ինչպե՞ս է արձագանքում Մարտան, երբ Ռամոնը հարցնում է՝ արդյոք նա կուզեր իր աղջիկը լինել։',
    ['Lo abraza emocionada', 'Dice «Antes me mato»', 'Acepta con una sonrisa', 'Le pide un regalo'],
    1,
    'Մարտան կտրուկ ու հեգնանքով պատասխանում է՝ «Ավելի լավ է ինձ սպանեմ» («Antes me mato»)։',
    '7:25',
    445
  ],
  [
    '¿Qué noticia impactante le revela Milagros a doña Angélica?',
    'Ի՞նչ ցնցող նորություն է Միլագրոսը հայտնում տիկին Անխելիկային։',
    ['Que Andrea se muda a la mansión', 'Que su nieto no murió y está vivo', 'Que Ivo se casará pronto', 'Que Federico renunció a la empresa'],
    1,
    'Միլագրոսը Անխելիկային ասում է. «Ձեր թոռնիկը չի մահացել։ Պարոն Ֆեդերիկոյի երեխան ողջ է»։',
    '7:39',
    459
  ],
  [
    '¿Quién escucha a escondidas la conversación entre Milagros y la abuela?',
    'Ո՞վ է գաղտնի լսում Միլագրոսի և տատիկի խոսակցությունը։',
    ['Luisa', 'Victoria', 'Andrea', 'Damián'],
    1,
    'Վիկտորիան ամեն ինչ պարզ լսում է և անմիջապես վազում է Իվոյին հարցնելու՝ արդյոք հայրն ուրիշ երեխա ունի։',
    '8:03',
    483
  ],
  [
    '¿Cómo se siente Milagros después de contarle el secreto a Angélica?',
    'Ինչպե՞ս է իրեն զգում Միլագրոսը՝ Անխելիկային գաղտնիքը հայտնելուց հետո։',
    ['Orgullosa de vengarse', 'Se siente una «buchona»', 'Enojada con Angélica', 'Indiferente'],
    1,
    'Միլագրոսը խոստովանում է՝ «Me siento una buchona» («Ինձ մատնիչ եմ զգում»), բայց տատիկը երջանիկ է։',
    '8:35',
    515
  ],
  [
    '¿Qué le dice Angélica a Milagros llena de alegría?',
    'Ի՞նչ է Անխելիկան ուրախությունից ասում Միլագրոսին։',
    ['«Me devolviste la vida»', '«Andate de esta casa»', '«No te creo nada»', '«Traeme el té ahora»'],
    0,
    'Անխելիկան չափազանց երջանիկ է և ասում է՝ «Չես պատկերացնում՝ որքան երջանիկ եմ։ Ինձ կյանք վերադարձրիր»։',
    '8:49',
    529
  ],
  [
    '¿Con quién comparte el padre Manuel su preocupación por el plan de Milagros?',
    'Ո՞ւմ հետ է հայր Մանուելը կիսում իր մտահոգությունը Միլագրոսի ծրագրի մասին։',
    ['Con Bernardo', 'Con la Madre Superiora', 'Con Ivo', 'Con Socorro'],
    1,
    'Հայր Մանուելը մայրապետին բացատրում է, որ Միլագրոսը պատրաստվում է փնտրել Ֆեդերիկոյի երեխային՝ չիմանալով, որ դա հենց ինքն է։',
    '9:42',
    582
  ],
  [
    '¿Qué foto desaparecida le pregunta Angélica a Bernardo?',
    'Ո՞ր անհետացած լուսանկարի մասին է Անխելիկան հարցնում Բեռնարդոյին։',
    ['Una foto de Ivo cuando era niño', 'Una foto de la hermana de Bernardo y Federico juntos', 'Una foto de la boda de Luisa', 'Una foto de Damián en Europa'],
    1,
    'Անխելիկան հիշում է Բեռնարդոյի քրոջ և Ֆեդերիկոյի համատեղ լուսանկարը, որն ինքն էր նկարել։',
    '12:17',
    737
  ],
  [
    '¿Qué pregunta hacen Victoria e Ivo durante la primera cena de Andrea en la mansión?',
    'Ի՞նչ հարց են Վիկտորիան և Իվոն տալիս առանձնատանը Անդրեայի առաջին ընթրիքի ժամանակ։',
    ['Cuándo será la boda de Ivo', 'Si es verdad que tienen un hermano y dónde está', 'Por qué Angélica no bajó a cenar', 'Cuándo se presenta Federico a diputado'],
    1,
    'Վիկտորիան և Իվոն բոլորի ներկայությամբ հարցնում են՝ արդյոք ճիշտ է, որ եղբայր ունեն և որտեղ է նա։',
    '14:42',
    882
  ],
  [
    '¿Por qué discuten Marta y Lina en la cocina?',
    'Ինչո՞ւ են Մարտան և Լինան վիճում խոհանոցում։',
    ['Porque se quemó el postre', 'Porque Marta no quiere ir a avisar que la cena está lista', 'Porque perdieron las llaves', 'Porque Milagros rompió un plato'],
    1,
    'Սոկոռոն խնդրում է կանչել տղամարդկանց ընթրիքի, իսկ Մարտան հրամայում է՝ «թող սա գնա», ինչը բորբոքում է վեճը։',
    '15:06',
    906
  ],
  [
    '¿Qué le dice Ramón a Socorro sobre Lina después de la pelea?',
    'Ի՞նչ է Ռամոնը ասում Սոկոռոյին Լինայի մասին վեճից հետո։',
    ['Que debería ser despedida', 'Que le gusta porque es chispeante y le gustaría una hija como ella', 'Que prefiere a Marta', 'Que es demasiado seria'],
    1,
    'Ռամոնն ասում է, որ Լինան կենսուրախ է («chispeante») և եթե մի օր դուստր ունենա, կուզեր նրա նման լիներ։',
    '16:21',
    981
  ],
  [
    '¿Qué cargo político le ofrecieron a Federico?',
    'Ի՞նչ քաղաքական պաշտոն են առաջարկել Ֆեդերիկոյին։',
    ['Intendente de Buenos Aires', 'Diputado nacional', 'Embajador en Italia', 'Ministro de Economía'],
    1,
    'Ֆեդերիկոն հպարտությամբ հայտնում է, որ իրեն առաջարկել են դառնալ ազգային պատգամավոր («diputado nacional»)։',
    '22:02',
    1322
  ],
  [
    '¿Con qué condición ofrece Damián ayudar a Federico a ser un «padre ejemplar»?',
    'Ի՞նչ պայմանով է Դամիանն առաջարկում օգնել Ֆեդերիկոյին՝ լինելու «օրինակելի հայր»։',
    ['Si le da participación generosa en sus negocios', 'Si despide a Bernardo', 'Si se divorcia de Luisa', 'Si le regala un auto'],
    0,
    'Դամիանն ասում է՝ կօգնի «siempre y cuando vos seas generoso conmigo»՝ բիզնեսում բաժին ստանալու պայմանով։',
    '20:43',
    1243
  ],
  [
    '¿Qué confiesa Lina a Milagros al despertar a las seis de la mañana?',
    'Ի՞նչ է Լինան խոստովանում Միլագրոսին առավոտյան վեցին արթնանալիս։',
    ['Que se va a casar con Bobby', 'Que la crió una tía porque su madre se fue con un novio cuando ella era chiquita', 'Que es prima de Victoria', 'Que quiere volver a su pueblo'],
    1,
    'Լինան պատմում է, որ իրեն մորաքույրն է մեծացրել, որովհետև մայրը հեռացել է մի տղայի հետ՝ նրանից թաքցնելով երեխայի ծնունդը։',
    '24:26',
    1466
  ],
  [
    '¿Por qué está triste doña Angélica por la mañana?',
    'Ինչո՞ւ է տիկին Անխելիկան առավոտյան տխուր։',
    ['Por la ausencia de Milagros, que hace rato no la visita', 'Porque perdió su collar', 'Porque discutió con Victoria', 'Porque no le gustó el desayuno'],
    0,
    'Անխելիկան Բեռնարդոյին ասում է, որ իրեն վատ է դարձնում Միլագրոսի բացակայությունը («Es su ausencia»)։',
    '26:49',
    1609
  ],
  [
    '¿Qué decide hacer finalmente el padre Manuel al no poder dormir en toda la noche?',
    'Ի՞նչ է վերջապես որոշում անել հայր Մանուելը՝ ամբողջ գիշեր չքնելուց հետո։',
    ['Ir a la empresa de Federico para decirle la verdad', 'Mandar a Milagros de viaje', 'Hablar con doña Angélica', 'Escribir una carta a Ivo'],
    0,
    'Հայր Մանուելը մայրապետին հայտնում է, որ գնում է Ֆեդերիկոյի ընկերություն՝ նրան ճշմարտությունն ասելու։',
    '30:25',
    1825
  ],
  [
    '¿Qué le confiesa Ivo a su amigo Bobby sobre sus sentimientos hacia Milagros?',
    'Ի՞նչ է Իվոն խոստովանում իր ընկեր Բոբիին Միլագրոսի հանդեպ իր զգացմունքների մասին։',
    ['Que no la soporta', 'Que la mira, lo enternece y lo confunde', 'Que solo piensa en Andrea', 'Que quiere despedirla'],
    1,
    'Իվոն խոստովանում է, որ Անդրեայի հետ լավ է, բայց Միլագրոսին տեսնելիս հուզվում ու շփոթվում է։',
    '31:10',
    1870
  ],
  [
    '¿Qué le ocurre a Rocky cuando intenta buscar una carta de Victoria?',
    'Ի՞նչ է պատահում Ռոկիին, երբ նա փորձում է բերել Վիկտորիայի նամակը։',
    ['Se cae a la piscina', 'Lo muerde un perro y luego Victoria malinterpreta la escena con Ramón', 'Pierde las llaves del auto', 'Se encuentra con Federico'],
    1,
    'Շունը կծում է Ռոկիին, Ռամոնը փորձում է ախտահանել վերքը, իսկ Վիկտորիան սխալ հասկանալով կարծում է, թե նրանք սիրահարներ են։',
    '32:05',
    1925
  ],
  [
    '¿Qué gran revelación cierra el capítulo 29 en la oficina de Federico?',
    'Ո՞ր մեծ բացահայտմամբ է ավարտվում 29-րդ սերիան Ֆեդերիկոյի աշխատասենյակում։',
    ['Que Andrea renuncia al trabajo', 'El padre Manuel le revela que su hija es una niña y vive en su propia casa', 'Que Bernardo encontró la foto', 'Que Ivo se fue del país'],
    1,
    'Հայր Մանուելը Ֆեդերիկոյին ասում է, որ աղախինը աղջիկ է ունեցել, և Ֆեդերիկոն հենց հիմա նրան իր տանն է պահում։',
    '36:37',
    2197
  ]
];

const CAP30_Q: RawQ[] = [
  [
    '¿Por qué Gamusa golpea a Ivo al comienzo del capítulo 30?',
    'Ինչո՞ւ է Գամուսան խփում Իվոյին 30-րդ սերիայի սկզբում։',
    ['Para defender a Milagros', 'Porque le robó dinero', 'Porque chocó su bicicleta', 'Porque discutieron de fútbol'],
    0,
    'Գամուսան պաշտպանում է Միլագրոսին և զգուշացնում Իվոյին՝ նրա գլխից մի մազ չպակասեցնի։',
    '2:26',
    146
  ],
  [
    '¿Cómo reacciona Federico al enterarse de que Milagros es su hija?',
    'Ինչպե՞ս է արձագանքում Ֆեդերիկոն՝ իմանալով, որ Միլագրոսն իր դուստրն է։',
    ['Se emociona y va a abrazarla', 'Se niega a aceptarla y exige que nadie sepa el secreto', 'Llama inmediatamente a Angélica', 'Le organiza una fiesta'],
    1,
    'Ֆեդերիկոն պնդում է, որ դա կործանում կլինի իր ընտանիքի ու քաղաքական կարիերայի համար և արգելում է ուրիշին ասել։',
    '4:46',
    286
  ],
  [
    '¿Qué razones da Federico para no querer a Milagros en su casa ni en su vida?',
    'Ի՞նչ պատճառներ է նշում Ֆեդերիկոն՝ Միլագրոսին իր տանն ու կյանքում չուզելու համար։',
    ['Su mujer, sus hijos y su carrera política que recién empieza', 'Que Milagros no quiere quedarse', 'Que se mudan a Europa', 'Que el padre Manuel se lo pidió'],
    0,
    'Ֆեդերիկոն ասում է, որ ո՛չ կինը, ո՛չ երեխաները, ո՛չ էլ իր նոր սկսվող քաղաքական կարիերան դրան չեն դիմանա։',
    '4:50',
    290
  ],
  [
    '¿Qué le ofrece Federico al padre Manuel a cambio de alejar a Milagros?',
    'Ի՞նչ է Ֆեդերիկոն առաջարկում հայր Մանուելին՝ Միլագրոսին հեռու պահելու դիմաց։',
    ['Un auto nuevo', 'Darle plata para que tenga una vida decente lejos de su casa', 'Construir una escuela', 'Un viaje a Italia'],
    1,
    'Ֆեդերիկոն ասում է՝ փող կտա արժանապատիվ կյանքի համար, բայց Միլագրոսին իր տանն ու կյանքում չի ուզում։',
    '4:57',
    297
  ],
  [
    '¿Qué orden estricta le da Federico por teléfono a Bernardo?',
    'Ի՞նչ խիստ հրաման է Ֆեդերիկոն հեռախոսով տալիս Բեռնարդոյին։',
    ['Preparar la cena de Reyes', 'Meter las cosas de Milagros en un bolso y no dejarla entrar', 'Llamar a los detectives', 'Buscar a Ivo en la empresa'],
    1,
    'Ֆեդերիկոն հրամայում է հավաքել Միլագրոսի բոլոր իրերը պայուսակում և աշխարհում ոչ մի բանի համար նրան ներս չթողնել։',
    '6:35',
    395
  ],
  [
    '¿Por qué rechaza Milagros la propuesta de Ivo de ser «amigos»?',
    'Ինչո՞ւ է Միլագրոսը մերժում Իվոյի առաջարկը՝ «ընկերներ» լինելու։',
    ['Porque siente que son de mundos diferentes y él lo ocultaría a su madre y a su novia', 'Porque se muda a otra ciudad', 'Porque está enojada con Lina', 'Porque prefiere ser amiga de Andrea'],
    0,
    'Միլագրոսը հարցնում է՝ ի՞նչ է ասելու մորն ու ընկերուհուն, և ասում է, որ ինքը երբեք չի ստում։',
    '6:53',
    413
  ],
  [
    '¿Qué intenta hacer Rocky para convencer a Victoria de que no es gay?',
    'Ի՞նչ է փորձում անել Ռոկին՝ Վիկտորիային համոզելու համար, որ գեյ չէ։',
    ['Le canta una serenata', 'Le muestra su documento de identidad donde dice sexo masculino', 'Trae al perro como prueba', 'Le pide ayuda a Bernardo'],
    1,
    'Ռոկին ցույց է տալիս իր անձնագիրը («Mi documento, léalo»), որտեղ գրված է «masculino»։',
    '9:26',
    566
  ],
  [
    '¿Con qué comentario irónico responde Victoria al documento de Rocky?',
    'Ի՞նչ հեգնական խոսքով է Վիկտորիան պատասխանում Ռոկիի անձնագրին։',
    ['«Pero la colimba no la hizo, Morgan»', '«Qué linda foto»', '«Ya te creo todo»', '«Llamaré a mi padre»'],
    0,
    'Վիկտորիան նրան ծաղրում է՝ նկատելով, որ զինվորական ծառայություն չի անցել («Pero la colimba no la hizo, Morgan»)։',
    '9:43',
    583
  ],
  [
    '¿Qué le pregunta Ivo a su abuela Angélica en su habitación?',
    'Ի՞նչ է Իվոն հարցնում իր տատիկ Անխելիկային նրա սենյակում։',
    ['Dónde guardó las joyas', 'Si es verdad que él tiene un hermano', 'Cuándo regresa Milagros', 'Quién es Leticia'],
    1,
    'Իվոն վստահում է միայն տատիկին և ուղիղ հարցնում է՝ արդյոք ինքը եղբայր ունի։',
    '11:26',
    686
  ],
  [
    '¿Qué consejo triste le da Bernardo a Milagros en la puerta con su bolso?',
    'Ի՞նչ տխուր խորհուրդ է Բեռնարդոն տալիս Միլագրոսին դռան մոտ՝ նրա պայուսակը ձեռքին։',
    ['Que busque trabajo en otro país', 'Que no se enamore del hijo del patrón porque a su hermana la destruyeron', 'Que hable con Luisa', 'Que le escriba una carta a Angélica'],
    1,
    'Բեռնարդոն պատմում է իր քրոջ դառը պատմությունը և զգուշացնում Միլագրոսին՝ «երբեք չպետք է չափից վերև նայել»։',
    '12:43',
    763
  ],
  [
    '¿Qué le pide Angélica a Ivo después de confirmarle que su padre tuvo otro hijo?',
    'Ի՞նչ է Անխելիկան խնդրում Իվոյին՝ հաստատելուց հետո, որ նրա հայրն ուրիշ երեխա է ունեցել։',
    ['Que se lo cuente a Victoria', 'Que guarde el secreto y no diga que ella se lo contó', 'Que confronte a Damián', 'Que olvide el tema para siempre'],
    1,
    'Անխելիկան խնդրում է պահել գաղտնիքը («Por favor, guardá el secreto») և չասել, որ ինքն է պատմել։',
    '13:49',
    829
  ],
  [
    '¿A quién trae Damián de visita a la mansión Di Carlo?',
    'Ո՞ւմ է Դամիանը հյուր բերում Դի Կառլոների առանձնատուն։',
    ['A su socia de negocios', 'A Leticia, presentándola como una muy buena amiga', 'A un detective privado', 'A la hermana de Andrea'],
    1,
    'Դամիանը Լուիսային ու Վիկտորիային ծանոթացնում է Լետիսիայի հետ, և նրանք կարծում են, թե նա իր ընկերուհին է։',
    '14:31',
    871
  ],
  [
    '¿Qué le ocurre a Milagros durante el viaje en auto con Federico?',
    'Ի՞նչ է կատարվում Միլագրոսի հետ Ֆեդերիկոյի մեքենայում ճանապարհին։',
    ['Federico le confiesa que es su padre', 'Federico no le dirige la palabra y la echa dejándola en el convento', 'Van juntos a comprar regalos', 'Discuten sobre Ivo'],
    1,
    'Ֆեդերիկոն ամբողջ ճանապարհին լուռ է մնում, իսկ վանքի մոտ հայտնում է, որ հեռացնում է նրան աշխատանքից։',
    '15:39',
    939
  ],
  [
    '¿Por qué Leticia pregunta tanto por la mucama Lina?',
    'Ինչո՞ւ է Լետիսիան այդքան հետաքրքրվում աղախին Լինայով։',
    ['Porque la recuerda por su nombre y luego confirma con Bernardo que se llama Adelina', 'Porque rompió una taza', 'Porque busca una empleada', 'Porque es amiga de Victoria'],
    0,
    'Լինայի անունը գրավում է Լետիսիայի ուշադրությունը, իսկ Բեռնարդոն նրան հայտնում է, որ նրա իրական անունը Ադելինա է։',
    '29:33',
    1773
  ],
  [
    '¿Qué decide la Madre Superiora cuando Federico le ofrece dinero para mantener el secreto?',
    'Ի՞նչ է որոշում մայրապետը, երբ Ֆեդերիկոն գումար է առաջարկում գաղտնիքը պահելու համար։',
    ['Acepta hacer lo que Federico pide para evitar una tragedia familiar', 'Echa a Federico del convento', 'Llama inmediatamente a Milagros', 'Avisa a doña Angélica'],
    0,
    'Չնայած հայր Մանուելի աղաչանքին՝ մայրապետը համաձայնվում է անել այն, ինչ պարոն Դի Կառլոն խնդրում է։',
    '18:23',
    1103
  ],
  [
    '¿Por qué Ivo siempre quiso tener un hermano varón?',
    'Ինչո՞ւ է Իվոն միշտ ուզել եղբայր ունենալ։',
    ['Para dirigir juntos la empresa', 'Porque quería un «compinche» para jugar al fútbol', 'Para hacerle la contra a su padre', 'Porque no se llevaba bien con Bobby'],
    1,
    'Իվոն Բոբիին բացատրում է, որ Վիկտորիան աղջիկ է, իսկ ինքը միշտ ցանկացել է ընկերակից («un compinche»)՝ ֆուտբոլ խաղալու համար։',
    '19:15',
    1155
  ],
  [
    '¿Cuántos detectives le contó la abuela a Ivo que contrató durante los años?',
    'Տատիկի պատմելով՝ տարիների ընթացքում քանի՞ խուզարկու է նա վարձել։',
    ['3 detectives', '5 detectives', '15 detectives', '30 detectives'],
    2,
    'Իվոն զարմանքով ասում է Բոբիին, որ տատիկը 15 խուզարկու է վարձել, և նույնիսկ նրանք չեն կարողացել գտնել երեխային։',
    '19:41',
    1181
  ],
  [
    '¿Qué lamenta especialmente Milagros al hablar con Gloria en el convento?',
    'Ինչի՞ համար է Միլագրոսը հատկապես ափսոսում՝ վանքում Գլորիայի հետ խոսելիս։',
    ['Que no le pagaron el sueldo', 'Que ni siquiera la dejaron despedirse de la gente de la casa', 'Que perdió su bolso', 'Que hace frío en el convento'],
    1,
    'Միլագրոսը տխրում է, որ չթողեցին հրաժեշտ տալ տիկին Անխելիկային, Լինային, Սոկոռոյին, Ռոկիին ու Ռամոնին։',
    '20:55',
    1255
  ],
  [
    '¿A quién reconoce Ramón inesperadamente en el jardín de la mansión?',
    'Ո՞ւմ է Ռամոնն անսպասելիորեն ճանաչում առանձնատան այգում։',
    ['A su hermana', 'A Leticia, un gran amor del pasado', 'A una vieja vecina', 'A la madre de Milagros'],
    1,
    'Ռամոնը տեսնում է Լետիսիային՝ իր մեծ նախկին սիրուն, որի մասին հետո զգացմունքով պատմում է Ռոկիին։',
    '21:40',
    1300
  ],
  [
    '¿Cómo reacciona Angélica cuando Marta le sube el té en lugar de Milagros?',
    'Ինչպե՞ս է արձագանքում Անխելիկան, երբ Միլագրոսի փոխարեն Մարտան է թեյ բերում։',
    ['Le agradece y sigue leyendo', 'Exige que busquen ya mismo a Milagros porque es su empleada', 'Se duerme sin preguntar', 'Le pide hablar con Luisa'],
    1,
    'Անխելիկան կտրուկ պահանջում է անմիջապես գտնել Միլագրոսին և իր մոտ ուղարկել։',
    '22:57',
    1377
  ],
  [
    '¿Qué le aconseja Sor Cachete a Milagros sobre su despido?',
    'Ի՞նչ խորհուրդ է տալիս քույր Կաչետեն Միլագրոսին աշխատանքից հեռացվելու մասին։',
    ['Que acepte en silencio', 'Que vaya inmediatamente a la mansión a exigir que le digan la causa', 'Que busque otro trabajo lejos', 'Que hable con el padre Manuel primero'],
    1,
    'Քույր Կաչետեն ասում է, որ Միլագրոսն իրավունք ունի իմանալու պատճառը, ինչից հետո խոստովանում է հայր Մանուելին, որ «սխալ թույլ տվեց»։',
    '23:33',
    1413
  ],
  [
    '¿Qué explicación le da Bernardo a Angélica sobre la desaparición de Milagros?',
    'Ի՞նչ բացատրություն է տալիս Բեռնարդոն Անխելիկային Միլագրոսի անհետացման մասին։',
    ['Que Milagros decidió irse sola y Federico la llevó en su coche', 'Que la despidió Luisa', 'Que está de vacaciones', 'Que se enfermó'],
    0,
    'Բեռնարդոն փոխանցում է Ֆեդերիկոյի պատրաստած սուտը, բայց Անխելիկան չի հավատում, որ Միլագրոսն առանց հրաժեշտի կգնար։',
    '25:35',
    1535
  ],
  [
    '¿Qué confiesa Ivo a su abuela cuando ella sospecha que él provocó la partida de Milagros?',
    'Ի՞նչ է Իվոն խոստովանում տատիկին, երբ նա կասկածում է, թե Միլագրոսն իր պատճառով է հեռացել։',
    ['Que la despidió él', 'Que hubo un beso entre ellos, pero nada más', 'Que nunca habló con ella', 'Que Andrea la echó'],
    1,
    'Իվոն խոստովանում է, որ համբույր է եղել, և Անխելիկան սխալմամբ եզրակացնում է՝ ուրեմն դրա պատճառով է գնացել։',
    '28:26',
    1706
  ],
  [
    '¿Por qué Milagros no quiere dejar sus zapatillas en la ventana la noche de Reyes?',
    'Ինչո՞ւ Միլագրոսը չի ուզում իր սպորտային կոշիկները դնել պատուհանին Մոգերի գիշերը։',
    ['Porque están mojadas', 'Porque nunca en su vida recibió un regalo de los Reyes', 'Porque se olvidó qué día era', 'Porque prefiere dormir temprano'],
    1,
    'Միլագրոսը ցավով պատմում է Գլորիային, որ Մոգերը երբեք իրեն նվեր չեն թողել և միշտ գնում են հարուստ երեխաների տուն։',
    '34:17',
    2057
  ],
  [
    '¿Qué frase misteriosa aparece en la tarjeta del regalo que recibe Milagros al final del capítulo 30?',
    'Ի՞նչ առեղծվածային գրություն է հայտնվում Միլագրոսի ստացած նվերի բացիկի վրա 30-րդ սերիայի վերջում։',
    ['«De parte de tu familia»', '«Para Milagros, los cuatro Reyes Magos»', '«Feliz cumpleaños, Cholito»', '«Volvé pronto a la mansión»'],
    1,
    'Բացիկի վրա գրված է՝ «Միլագրոսին՝ չորս Մոգերից», և Միլագրոսը զարմացած հարցնում է՝ «Ո՞վ է չորրորդ արքան»։',
    '36:29',
    2189
  ]
];

function mapQ(episode: EpisodeId, list: RawQ[]): ComprehensionQuestion[] {
  return list.map((row, idx) => ({
    id: `q${episode}-${String(idx + 1).padStart(2, '0')}`,
    episode,
    questionEs: row[0],
    questionHy: row[1],
    options: row[2],
    correctIndex: row[3],
    explanationHy: row[4],
    timecode: row[5],
    start: row[6]
  }));
}

export const COMPREHENSION_BY_EPISODE: Record<EpisodeId, ComprehensionQuestion[]> = {
  29: mapQ(29, CAP29_Q),
  30: mapQ(30, CAP30_Q)
};
