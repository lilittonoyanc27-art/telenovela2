import type { ConversationPrompt, EpisodeId } from './types';

type RawConv = [string, string, string, string, string[]];

const CAP29_CONV: RawConv[] = [
  [
    '¿Qué opinas de la actitud de Federico frente a Andrea y frente a su familia?',
    'Ի՞նչ կարծիք ունես Ֆեդերիկոյի վերաբերմունքի մասին Անդրեայի և իր ընտանիքի նկատմամբ։',
    'Creo que Federico actúa de manera egoísta porque quiere mantener una imagen perfecta ante la sociedad mientras engaña a su esposa y a su propio hijo.',
    'Կարծում եմ՝ Ֆեդերիկոն եսասիրաբար է վարվում, որովհետև ուզում է հասարակության առջև կատարյալ կերպար պահել՝ միաժամանակ խաբելով իր կնոջն ու սեփական որդուն։',
    ['En mi opinión...', 'Creo que actúa de manera...', 'Por un lado..., por otro lado...']
  ],
  [
    '¿Crees que Milagros hizo bien al contarle a doña Angélica que su nieto está vivo?',
    'Կարծո՞ւմ ես՝ Միլագրոսը ճիշտ վարվեց՝ տիկին Անխելիկային ասելով, որ նրա թոռնիկը ողջ է։',
    'Sí, aunque se sintió un poco buchona, le devolvió la esperanza y la alegría de vivir a una abuela que había sufrido durante años por una mentira.',
    'Այո, թեև իրեն մի քիչ մատնիչ զգաց, նա հույս ու ապրելու ուրախություն վերադարձրեց մի տատիկի, որը տարիներ շարունակ տառապել էր ստի պատճառով։',
    ['Hizo bien porque...', 'Le devolvió la esperanza', 'Aunque fue arriesgado...']
  ],
  [
    '¿Es siempre correcto decir la verdad, incluso cuando puede provocar un conflicto familiar?',
    'Մի՞շտ է ճիշտ ասել ճշմարտությունը, նույնիսկ երբ այն կարող է ընտանեկան բախում առաջացնել։',
    'Pienso que la verdad es fundamental en las relaciones familiares; ocultar algo tan grave solo hace crecer el dolor cuando finalmente se descubre.',
    'Կարծում եմ՝ ընտանեկան հարաբերություններում ճշմարտությունը հիմնարար է. այդքան լուրջ բան թաքցնելը միայն մեծացնում է ցավը, երբ այն ի վերջո բացահայտվում է։',
    ['Pienso que es fundamental...', 'Ocultar la verdad...', 'A largo plazo...']
  ],
  [
    '¿Qué harías tú en el lugar del padre Manuel al escuchar que Milagros quiere ayudar a Federico?',
    'Ի՞նչ կանեիր դու հայր Մանուելի տեղում՝ լսելով, որ Միլագրոսն ուզում է օգնել Ֆեդերիկոյին։',
    'En su lugar, también habría hablado con Federico en privado para pedirle que asumiera su responsabilidad como padre antes de que Milagros saliera herida.',
    'Նրա տեղում ես էլ առանձին կխոսեի Ֆեդերիկոյի հետ՝ խնդրելով ստանձնել հոր պատասխանատվությունը, նախքան Միլագրոսը կվիրավորվեր։',
    ['En su lugar, yo habría...', 'Habría hablado con...', 'Para evitar que...']
  ],
  [
    '¿Por qué crees que Andrea insiste tanto en mudarse a la mansión Di Carlo?',
    'Ինչո՞ւ ես կարծում, որ Անդրեան այդքան պնդում է տեղափոխվել Դի Կառլոների առանձնատուն։',
    'Creo que Andrea busca asegurar su futuro y demostrarle a Federico que no va a quedarse escondida en un departamento como una amante secreta.',
    'Կարծում եմ՝ Անդրեան փորձում է ապահովել իր ապագան և Ֆեդերիկոյին ցույց տալ, որ չի պատրաստվում գաղտնի սիրուհու պես փակված մնալ բնակարանում։',
    ['Busca asegurar su futuro', 'No quiere quedarse escondida', 'Es una mujer decidida']
  ],
  [
    '¿Cómo describirías la reacción de Victoria al escuchar el secreto del hermano perdido?',
    'Ինչպե՞ս կնկարագրեիր Վիկտորիայի արձագանքը կորած եղբոր գաղտնիքը լսելիս։',
    'Victoria reacciona con sorpresa e indignación, y no duda en enfrentar a sus padres en plena cena porque detesta sentirse engañada.',
    'Վիկտորիան արձագանքում է զարմանքով ու վրդովմունքով և առանց վարանելու ընթրիքի ժամանակ առերեսվում է ծնողներին, որովհետև չի սիրում խաբված զգալ։',
    ['Reacciona con indignación', 'No duda en enfrentar...', 'Detesta sentirse engañada']
  ],
  [
    '¿Por qué crees que algunas personas esconden sus verdaderos sentimientos, como Ivo con Milagros?',
    'Ինչո՞ւ ես կարծում, որ որոշ մարդիկ թաքցնում են իրենց իրական զգացմունքները, ինչպես Իվոն՝ Միլագրոսի հանդեպ։',
    'A veces las personas tienen miedo al qué dirán o a perder su zona de confort; Ivo se confunde porque Milagros desafía todas las reglas de su mundo.',
    'Երբեմն մարդիկ վախենում են շրջապատի կարծիքից կամ իրենց հարմարավետությունը կորցնելուց. Իվոն շփոթվում է, որովհետև Միլագրոսը խախտում է նրա աշխարհի բոլոր կանոնները։',
    ['Tienen miedo al qué dirán', 'Se siente confundido', 'Desafía las reglas']
  ],
  [
    '¿Qué te pareció la forma en que Ramón le propuso casamiento a Socorro?',
    'Ինչպե՞ս քեզ թվաց այն ձևը, որով Ռամոնը ամուսնության առաջարկ արեց Սոկոռոյին։',
    'Me pareció muy tierna y graciosa a la vez; aunque se trabó con las palabras, se nota que Ramón tiene sentimientos sinceros por Socorro.',
    'Ինձ շատ քնքուշ և միաժամանակ զվարճալի թվաց. թեև խոսքերը խառնեց, երևում է, որ Ռամոնն անկեղծ զգացմունքներ ունի Սոկոռոյի հանդեպ։',
    ['Me pareció tierna y graciosa', 'Se nota que es sincero', 'Aunque se puso nervioso...']
  ],
  [
    '¿Crees que la diferencia de clase social influye demasiado en la relación de Victoria y Rocky?',
    'Կարծո՞ւմ ես՝ սոցիալական տարբերությունը չափից շատ է ազդում Վիկտորիայի և Ռոկիի հարաբերությունների վրա։',
    'Sí, Victoria admite que él tiene onda y le resulta romántico, pero inmediatamente frena sus sentimientos solo porque es su chofer.',
    'Այո, Վիկտորիան ընդունում է, որ նա հմայք ունի և ռոմանտիկ է, բայց անմիջապես կանգնեցնում է իր զգացմունքները միայն այն պատճառով, որ նա վարորդ է։',
    ['Admite que le gusta', 'Frena sus sentimientos', 'Los prejuicios sociales']
  ],
  [
    '¿Qué opinas de la manera en que Damián chantajea a Federico?',
    'Ի՞նչ կարծիք ունես այն ձևի մասին, որով Դամիանը շանտաժի է ենթարկում Ֆեդերիկոյին։',
    'Damián demuestra ser oportunista: no le preocupa el bienestar de su hermana Luisa, sino obtener una participación económica en los negocios de Federico.',
    'Դամիանը ցույց է տալիս իր շահախնդրությունը. նրան ոչ թե իր քրոջ՝ Լուիսայի երջանկությունն է հետաքրքրում, այլ Ֆեդերիկոյի գործարքներում բաժին ստանալը։',
    ['Demuestra ser oportunista', 'Solo le importa el dinero', 'Se aprovecha de la situación']
  ],
  [
    '¿Cómo te sentirías si descubrieras un secreto familiar tan grande como el que descubren Ivo y Victoria?',
    'Ինչպե՞ս կզգայիր քեզ, եթե բացահայտեիր այնքան մեծ ընտանեկան գաղտնիք, որքան Իվոն ու Վիկտորիան։',
    'Me sentiría muy sorprendido y dolido por la falta de confianza, pero también sentiría una gran necesidad de conocer a ese hermano perdido.',
    'Շատ զարմացած ու վիրավորված կզգայի վստահության պակասից, բայց միաժամանակ մեծ ցանկություն կունենայի ծանոթանալու այդ կորած եղբոր հետ։',
    ['Me sentiría sorprendido', 'La falta de confianza', 'Sentiría la necesidad de...']
  ],
  [
    '¿Por qué crees que Bernardo niega conocer la foto de su hermana Rosario?',
    'Ինչո՞ւ ես կարծում, որ Բեռնարդոն ժխտում է, թե գիտի իր քրոջ՝ Ռոսարիոյի լուսանկարի մասին։',
    'Porque todavía carga un dolor profundo y una gran desilusión; prefiere no remover heridas antiguas frente a doña Angélica.',
    'Որովհետև դեռ խոր ցավ ու մեծ հիասթափություն է կրում իր մեջ և նախընտրում է տիկին Անխելիկայի առջև հին վերքերը չբացել։',
    ['Carga un dolor profundo', 'Prefiere no remover heridas', 'Siente una gran desilusión']
  ],
  [
    '¿Qué te conmovió más de la conversación matutina entre Milagros y Lina?',
    'Ի՞նչը քեզ ամենաշատը հուզեց Միլագրոսի և Լինայի առավոտյան զրույցում։',
    'Me conmovió descubrir que las dos crecieron sin el cariño de una madre y, sin embargo, mantienen el humor y se apoyan como verdaderas hermanas.',
    'Ինձ հուզեց այն, որ երկուսն էլ մեծացել են առանց մայրական քնքշանքի, բայց միևնույն է պահպանում են հումորը և իրական քույրերի պես աջակցում են միմյանց։',
    ['Me conmovió descubrir que...', 'Se apoyan mutuamente', 'Mantienen la alegría']
  ],
  [
    '¿Por qué crees que Marta y Lina discuten tan seguido en la cocina?',
    'Ինչո՞ւ ես կարծում, որ Մարտան և Լինան այդքան հաճախ են վիճում խոհանոցում։',
    'Porque tienen personalidades opuestas: Lina es alegre y directa, mientras que Marta es orgullosa y siente celos del cariño que los demás le tienen a Lina.',
    'Որովհետև նրանք հակադիր բնավորություններ ունեն. Լինան ուրախ ու անկեղծ է, մինչդեռ Մարտան հպարտ է և նախանձում է այն սիրուն, որ շրջապատը տածում է Լինայի հանդեպ։',
    ['Personalidades opuestas', 'Siente celos de...', 'Chocan constantemente']
  ],
  [
    '¿Qué opinas de que Luisa se niegue a hablar del pasado con sus hijos?',
    'Ի՞նչ կարծիք ունես այն մասին, որ Լուիսան հրաժարվում է երեխաների հետ խոսել անցյալից։',
    'Es comprensible que sea un tema doloroso para ella, pero el silencio solo aumenta la desconfianza y la distancia con Ivo y Victoria.',
    'Հասկանալի է, որ դա ցավոտ թեմա է նրա համար, բայց լռությունը միայն մեծացնում է անվստահությունն ու հեռավորությունը Իվոյի և Վիկտորիայի հետ։',
    ['Es comprensible que...', 'El silencio aumenta...', 'Crea distancia']
  ],
  [
    '¿Qué consejo le darías a Ivo cuando habla con Bobby sobre Andrea y Milagros?',
    'Ի՞նչ խորհուրդ կտայիր Իվոյին, երբ նա Բոբիի հետ խոսում է Անդրեայի և Միլագրոսի մասին։',
    'Le aconsejaría que escuche a su corazón y sea honesto con ambas mujeres en lugar de seguir los malos consejos de Bobby.',
    'Նրան խորհուրդ կտայի լսել իր սրտին և ազնիվ լինել երկու կանանց հետ՝ Բոբիի վատ խորհուրդներին հետևելու փոխարեն։',
    ['Le aconsejaría que...', 'Escuchar al corazón', 'Ser honesto']
  ],
  [
    '¿Por qué el malentendido entre Victoria, Rocky y Ramón resulta tan cómico?',
    'Ինչո՞ւ է Վիկտորիայի, Ռոկիի և Ռամոնի միջև թյուրիմացությունն այդքան ծիծաղելի։',
    'Porque combina una situación absurda —una mordida de perro y una curación improvisada— con la gran imaginación y el orgullo de Victoria.',
    'Որովհետև այն միավորում է մի անհեթեթ իրավիճակ՝ շան կծածը և անհաջող բուժումը, Վիկտորիայի հարուստ երևակայության ու հպարտության հետ։',
    ['Resulta cómico porque...', 'Un malentendido absurdo', 'Saca conclusiones rápidas']
  ],
  [
    '¿Crees que es posible perdonar una mentira cuando se dijo «para proteger» a alguien?',
    'Կարծո՞ւմ ես՝ հնարավոր է ներել սուտը, երբ այն ասվել է ինչ-որ մեկին «պաշտպանելու» համար։',
    'Depende de la gravedad de la mentira; en el caso de Federico con su madre, mentirle que su nieto había muerto fue demasiado cruel para justificarse.',
    'Կախված է ստի ծանրությունից. Ֆեդերիկոյի դեպքում մորը խաբելը, թե թոռնիկը մահացել է, չափազանց դաժան էր՝ արդարացվելու համար։',
    ['Depende de la gravedad', 'No se puede justificar', 'Perdonar lleva tiempo']
  ],
  [
    '¿Qué personaje del capítulo 29 te gusta más y por qué?',
    '29-րդ սերիայի ո՞ր հերոսն է քեզ ամենաշատը դուր գալիս և ինչո՞ւ։',
    'Me gusta mucho Milagros porque defiende sus principios con valentía, dice lo que piensa sin miedo y tiene un corazón generoso con doña Angélica.',
    'Ինձ շատ է դուր գալիս Միլագրոսը, որովհետև նա քաջությամբ պաշտպանում է իր սկզբունքները, առանց վախի ասում է իր կարծիքը և շատ բարի է տիկին Անխելիկայի նկատմամբ։',
    ['Mi personaje favorito es...', 'Admiro su valentía', 'Tiene un gran corazón']
  ],
  [
    '¿Cómo valoras la reacción de Milagros cuando Ivo la trata con frialdad en el escritorio?',
    'Ինչպե՞ս ես գնահատում Միլագրոսի արձագանքը, երբ Իվոն աշխատասենյակում նրա հետ սառն է խոսում։',
    'Me parece muy digna: ella le pone un límite claro y le dice que si no quiere que piense mal, entonces no vuelva a besarla.',
    'Շատ արժանապատիվ է. նա հստակ սահման է դնում և ասում է, որ եթե չի ուզում, որ սխալ մտածի, թող այլևս չհամբուրի իրեն։',
    ['Pone un límite claro', 'Actúa con dignidad', 'Se hace respetar']
  ],
  [
    '¿Qué papel cumple el humor dentro de un episodio tan dramático?',
    'Ի՞նչ դեր է խաղում հումորն այսքան դրամատիկ սերիայում։',
    'El humor de Rocky, Ramón y Milagros alivia la tensión familiar y hace que la historia resulte mucho más cálida y cercana.',
    'Ռոկիի, Ռամոնի և Միլագրոսի հումորը թուլացնում է ընտանեկան լարվածությունը և պատմությունը դարձնում շատ ավելի ջերմ ու հարազատ։',
    ['Alivia la tensión', 'Equilibra el drama', 'Hace la historia más cálida']
  ],
  [
    '¿Qué piensas sobre la ambición política de Federico?',
    'Ի՞նչ ես մտածում Ֆեդերիկոյի քաղաքական հավակնությունների մասին։',
    'Su ambición lo vuelve frío y temeroso del escándalo, hasta el punto de poner su imagen pública por encima de su propia sangre.',
    'Նրա հավակնոտությունը նրան դարձնում է սառն ու սկանդալից վախեցող՝ այն աստիճան, որ հանրային կերպարը վեր է դասում սեփական արյունից։',
    ['Pone su imagen por encima de...', 'Lo vuelve frío', 'Teme al escándalo']
  ],
  [
    '¿Por qué crees que doña Angélica confía tanto en Milagros?',
    'Ինչո՞ւ ես կարծում, որ տիկին Անխելիկան այդքան վստահում է Միլագրոսին։',
    'Porque percibe su autenticidad y ternura; a diferencia de otros en la mansión, Milagros no busca interés ni finge cariño.',
    'Որովհետև զգում է նրա անկեղծությունն ու քնքշությունը. ի տարբերություն տան մյուս անդամների, Միլագրոսը շահ չի փնտրում և սեր չի կեղծում։',
    ['Percibe su autenticidad', 'No busca interés', 'Siente una conexión especial']
  ],
  [
    '¿Qué te llama la atención del modo de hablar argentino en este episodio?',
    'Ի՞նչն է գրավում քո ուշադրությունը այս սերիայի արգենտինյան խոսելաձևում։',
    'Me llama la atención la expresividad del voseo y modismos como «le salió el tiro por la culata», «buchona» o «hacer buena letra», que dan mucha vida a los diálogos.',
    'Ուշադրությունս գրավում է voseo-ի արտահայտչականությունը և այնպիսի արտահայտությունները, ինչպիսիք են «buchona»-ն կամ «hacer buena letra»-ն, որոնք կենդանություն են տալիս երկխոսություններին։',
    ['Me llama la atención...', 'Da mucha vida al diálogo', 'Es muy expresivo']
  ],
  [
    'Al terminar el capítulo 29, ¿qué crees que hará Federico tras la revelación del padre Manuel?',
    '29-րդ սերիայի ավարտին ի՞նչ ես կարծում՝ ինչ կանի Ֆեդերիկոն հայր Մանուելի բացահայտումից հետո։',
    'Creo que entrará en pánico por su carrera política y buscará la forma de silenciar la verdad o alejar a Milagros de la mansión.',
    'Կարծում եմ՝ նա խուճապի կմատնվի իր քաղաքական կարիերայի համար և կփորձի լռեցնել ճշմարտությունը կամ հեռացնել Միլագրոսին առանձնատնից։',
    ['Creo que entrará en pánico', 'Intentará ocultar la verdad', 'Es probable que...']
  ]
];

const CAP30_CONV: RawConv[] = [
  [
    '¿Qué te parece la decisión de Federico de echar a Milagros y ofrecer dinero al convento?',
    'Ի՞նչ կարծիք ունես Ֆեդերիկոյի որոշման մասին՝ հեռացնել Միլագրոսին և գումար առաջարկել վանքին։',
    'Me parece una decisión cobarde y cruel: intenta comprar el silencio con plata para proteger su reputación en lugar de abrazar a su propia hija.',
    'Ինձ թվում է՝ դա վախկոտ ու դաժան որոշում է. նա փորձում է փողով գնել լռությունը՝ իր հեղինակությունը փրկելու համար, սեփական դստերը գրկելու փոխարեն։',
    ['Es una decisión cobarde', 'Intenta comprar el silencio', 'Prioriza las apariencias']
  ],
  [
    '¿Crees que la Madre Superiora hizo bien en aceptar el pedido de Federico?',
    'Կարծո՞ւմ ես՝ մայրապետը ճիշտ վարվեց՝ համաձայնելով Ֆեդերիկոյի խնդրանքին։',
    'Entiendo que teme destruir una familia, pero ocultar la identidad de Milagros también le niega el derecho fundamental a conocer sus raíces.',
    'Հասկանում եմ, որ նա վախենում է ընտանիք կործանել, բայց Միլագրոսի ինքնությունը թաքցնելը նրան զրկում է իր արմատներն իմանալու հիմնարար իրավունքից։',
    ['Entiendo su temor, pero...', 'Tiene derecho a saber', 'Es un dilema moral']
  ],
  [
    '¿Existen realmente las «mentiras piadosas», como dice la Madre Superiora?',
    'Իսկապե՞ս գոյություն ունեն «բարի նպատակով ստեր», ինչպես ասում է մայրապետը։',
    'Tal vez en pequeños detalles cotidianos, pero cuando se trata de la identidad de una persona, coincido con el padre Manuel: son más mentiras que piadosas.',
    'Գուցե առօրյա փոքր հարցերում, բայց երբ խոսքը մարդու ինքնության մասին է, համաձայն եմ հայր Մանուելի հետ՝ դրանք ավելի շատ ստեր են, քան բարի։',
    ['Coincido con el padre Manuel', 'En pequeños detalles...', 'Cuando se trata de...']
  ],
  [
    '¿Qué opinas de la lealtad de Gamusa hacia Milagros al inicio del episodio?',
    'Ի՞նչ կարծիք ունես Գամուսայի հավատարմության մասին Միլագրոսի հանդեպ սերիայի սկզբում։',
    'Aunque su forma de defenderla es impulsiva, demuestra un cariño enorme y protector hacia Milagros, como un hermano menor muy valiente.',
    'Թեև նրան պաշտպանելու ձևը պոռթկուն է, նա հսկայական ու հոգատար սեր է ցուցաբերում Միլագրոսի հանդեպ՝ ինչպես շատ քաջ կրտսեր եղբայր։',
    ['Demuestra un gran cariño', 'Es impulsivo pero leal', 'La protege como un hermano']
  ],
  [
    '¿Por qué Milagros no acepta ser simplemente «amiga» de Ivo?',
    'Ինչո՞ւ Միլագրոսը չի համաձայնում պարզապես Իվոյի «ընկերուհին» լինել։',
    'Porque sabe que entre ellos hay sentimientos más profundos y porque no quiere formar parte de una amistad secreta llena de mentiras.',
    'Որովհետև գիտի, որ իրենց միջև ավելի խոր զգացմունքներ կան և չի ուզում լինել ստերով լի գաղտնի ընկերության մաս։',
    ['Hay sentimientos más profundos', 'No quiere una relación secreta', 'Valora la sinceridad']
  ],
  [
    '¿Qué consejo le darías a Ivo para encontrar a su hermano perdido?',
    'Ի՞նչ խորհուրդ կտայիր Իվոյին՝ իր կորած եղբորը գտնելու համար։',
    'Le aconsejaría que no se rinda aunque los 15 detectives hayan fallado, y que preste atención a las pistas y personas que ya están cerca de su casa.',
    'Նրան խորհուրդ կտայի չհանձնվել, թեև 15 խուզարկուները ձախողվել են, և ուշադիր լինել իր տան մոտ գտնվող մարդկանց ու հետքերի նկատմամբ։',
    ['Que no se rinda', 'Prestar atención a las pistas', 'La respuesta puede estar cerca']
  ],
  [
    '¿Cómo valoras el deseo de Ivo de tener un «compinche» en su vida?',
    'Ինչպե՞ս ես գնահատում Իվոյի ցանկությունը՝ իր կյանքում մտերիմ ընկերակից («compinche») ունենալու։',
    'Muestra su lado más humano y solitario: pese a tener dinero y lujos, siente la falta de un vínculo fraterno verdadero.',
    'Դա ցույց է տալիս նրա ամենամարդկային ու միայնակ կողմը. չնայած փողին ու շքեղությանը՝ նա զգում է իրական եղբայրական կապի պակասը։',
    ['Muestra su lado humano', 'A pesar del dinero...', 'Busca un vínculo verdadero']
  ],
  [
    '¿Por qué crees que doña Angélica sospecha de inmediato que Milagros no se fue por voluntad propia?',
    'Ինչո՞ւ ես կարծում, որ տիկին Անխելիկան անմիջապես կասկածում է, որ Միլագրոսն ինքնակամ չի հեռացել։',
    'Porque conoce el corazón noble de Milagros y sabe que jamás se habría ido sin despedirse ni darle un beso.',
    'Որովհետև ճանաչում է Միլագրոսի ազնիվ սիրտը և գիտի, որ նա երբեք չէր հեռանա առանց հրաժեշտ տալու ու համբուրելու։',
    ['Conoce su corazón noble', 'Jamás se habría ido sin despedirse', 'Tiene mucha intuición']
  ],
  [
    '¿Qué sientes cuando Milagros dice «¿Uno podrá vivir sin extrañar a alguien alguna vez?»?',
    'Ի՞նչ ես զգում, երբ Միլագրոսն ասում է՝ «Մարդ երբևէ կարո՞ղ է ապրել առանց որևէ մեկին կարոտելու»։',
    'Es una frase muy poética y real: extrañar significa que hemos querido de verdad a las personas que pasaron por nuestra vida.',
    'Շատ բանաստեղծական ու իրական խոսք է. կարոտելը նշանակում է, որ մենք իսկապես սիրել ենք մեր կյանքով անցած մարդկանց։',
    ['Es una frase muy emotiva', 'Extrañar significa querer', 'Refleja su sensibilidad']
  ],
  [
    '¿Crees que Sor Cachete hizo bien al decirle a Milagros que reclame la causa de su despido?',
    'Կարծո՞ւմ ես՝ քույր Կաչետեն ճիշտ վարվեց՝ Միլագրոսին ասելով, որ պահանջի հեռացման պատճառը։',
    'Sí, desde el punto de vista de la justicia laboral y humana, toda persona merece una explicación honesta cuando pierde su trabajo.',
    'Այո, թե՛ աշխատանքային, թե՛ մարդկային արդարության տեսանկյունից յուրաքանչյուր մարդ արժանի է ազնիվ բացատրության, երբ կորցնում է աշխատանքը։',
    ['Tiene derecho a una explicación', 'Desde el punto de vista justo...', 'Defender la dignidad']
  ],
  [
    '¿Qué te pareció la advertencia de Bernardo a Milagros sobre el pasado de su hermana?',
    'Ինչպե՞ս քեզ թվաց Բեռնարդոյի զգուշացումը Միլագրոսին իր քրոջ անցյալի մասին։',
    'Aunque suena dura, nace del miedo a ver repetida la tragedia de su hermana Rosario; en el fondo Bernardo quiere evitar que Milagros sufra.',
    'Թեև խիստ է հնչում, այն բխում է իր քրոջ՝ Ռոսարիոյի ողբերգության կրկնվելու վախից. հոգու խորքում Բեռնարդոն ուզում է պաշտպանել Միլագրոսին ցավից։',
    ['Aunque suena dura...', 'Nace del miedo', 'No quiere que se repita la historia']
  ],
  [
    '¿Por qué crees que Victoria celebra con tanta alegría que Milagros se haya ido?',
    'Ինչո՞ւ ես կարծում, որ Վիկտորիան այդքան ուրախությամբ է նշում Միլագրոսի հեռանալը։',
    'Porque sentía celos de la atención que tanto su abuela como su hermano Ivo le daban a Milagros.',
    'Որովհետև նախանձում էր այն ուշադրությանը, որ թե՛ իր տատիկը, թե՛ եղբայրը՝ Իվոն, տալիս էին Միլագրոսին։',
    ['Sentía celos de...', 'Competía por la atención', 'No entendía a su abuela']
  ],
  [
    '¿Qué opinas del intento de Rocky de demostrar su masculinidad con su documento?',
    'Ի՞նչ կարծիք ունես Ռոկիի փորձի մասին՝ իր անձնագրով ապացուցելու իր տղամարդկությունը։',
    'Es una escena desopilante que muestra la inocencia y el orgullo herido de Rocky, que siempre mete la pata cuando intenta arreglar un lío.',
    'Չափազանց զվարճալի տեսարան է, որը ցույց է տալիս Ռոկիի միամտությունն ու վիրավորված հպարտությունը. նա միշտ սխալ է թույլ տալիս, երբ փորձում է մի բան ուղղել։',
    ['Es una escena muy divertida', 'Muestra su inocencia', 'Siempre mete la pata']
  ],
  [
    '¿Cómo describirías el reencuentro entre Ramón y Leticia en el jardín?',
    'Ինչպե՞ս կնկարագրեիր Ռամոնի և Լետիսիայի հանդիպումը այգում։',
    'Fue un momento lleno de nostalgia y sorpresa; Ramón todavía guarda un recuerdo intenso de aquel amor, mientras Leticia prefiere mirar hacia adelante.',
    'Կարոտով ու անակնկալով լի պահ էր. Ռամոնը դեռ պահում է այդ սիրո ուժեղ հիշողությունը, մինչդեռ Լետիսիան նախընտրում է առաջ նայել։',
    ['Lleno de nostalgia', 'Un pasado sin cerrar', 'Prefiere mirar hacia adelante']
  ],
  [
    '¿Qué misterio se insinúa entre Leticia y Lina en este capítulo?',
    'Ի՞նչ առեղծված է ակնարկվում Լետիսիայի և Լինայի միջև այս սերիայում։',
    'Leticia pregunta con mucha emoción por el nombre real de Lina (Adelina), y justo después Lina dice que su madre que la abandonó se llamaba Leticia.',
    'Լետիսիան մեծ հուզմունքով հարցնում է Լինայի իրական անունը (Ադելինա), իսկ քիչ անց Լինան ասում է, որ իրեն լքած մոր անունը Լետիսիա էր։',
    ['Se insinúa que...', 'Es una coincidencia reveladora', 'Un vínculo oculto']
  ],
  [
    '¿Te parece justo el rencor que siente Lina hacia su madre?',
    'Արդա՞ր ես համարում այն դառնությունը, որ Լինան զգում է իր մոր հանդեպ։',
    'Es totalmente comprensible porque ser abandonada a los ocho años deja una herida muy difícil de sanar.',
    'Լիովին հասկանալի է, որովհետև ութ տարեկանում լքվելը շատ դժվար բուժվող վերք է թողնում։',
    ['Es comprensible', 'Deja una herida profunda', 'Necesita tiempo para sanar']
  ],
  [
    '¿Qué significa la tradición de la Noche de Reyes en la cultura hispana y argentina?',
    'Ի՞նչ է նշանակում Մոգերի գիշերվա (Noche de Reyes) ավանդույթը իսպանախոս և արգենտինյան մշակույթում։',
    'El 5 de enero por la noche los niños dejan sus zapatos junto con agua y pasto para los camellos de los Reyes Magos, esperando recibir regalos al amanecer.',
    'Հունվարի 5-ի գիշերը երեխաները դնում են իրենց կոշիկները՝ ջրի և խոտի հետ Մոգերի ուղտերի համար, հուսալով առավոտյան նվերներ ստանալ։',
    ['Una tradición muy querida', 'Dejan pasto y agua', 'Simboliza la ilusión']
  ],
  [
    '¿Por qué Milagros dice que los Reyes solo hacen escala en las casas de los chicos ricos?',
    'Ինչո՞ւ է Միլագրոսն ասում, որ Մոգերը կանգ են առնում միայն հարուստ երեխաների տներում։',
    'Lo dice desde la herida de haber crecido en un orfanato sin regalos, reflejando con dureza la desigualdad social.',
    'Նա դա ասում է մանկատանը առանց նվերների մեծանալու ցավից՝ կտրուկ արտացոլելով սոցիալական անհավասարությունը։',
    ['Habla desde su experiencia', 'Refleja la desigualdad', 'Perdió la ilusión']
  ],
  [
    '¿Qué papel cumple Gloria en la escena de las zapatillas?',
    'Ի՞նչ դեր է խաղում Գլորիան սպորտային կոշիկների տեսարանում։',
    'Gloria representa la amistad incondicional y la esperanza: insiste con dulzura para que Milagros no se cierre a la ilusión.',
    'Գլորիան ներկայացնում է անվերապահ ընկերությունն ու հույսը. նա քնքշությամբ պնդում է, որ Միլագրոսը չփակի իր սիրտը երազանքի առաջ։',
    ['Representa la esperanza', 'Amistad incondicional', 'La anima a creer']
  ],
  [
    '¿Por qué crees que Ivo reacciona tan furioso cuando se entera de que Milagros se fue?',
    'Ինչո՞ւ ես կարծում, որ Իվոն այդքան բարկացած է արձագանքում՝ իմանալով Միլագրոսի հեռանալու մասին։',
    'Porque sospecha que alguien en su casa la echó injustamente y se da cuenta de cuánto le importa ella en realidad.',
    'Որովհետև կասկածում է, որ տանը ինչ-որ մեկն անարդարացիորեն հեռացրել է նրան, և գիտակցում է, թե որքան կարևոր է Միլագրոսն իր համար։',
    ['Se da cuenta de que le importa', 'Sospecha una injusticia', 'Reacciona por impulso']
  ],
  [
    '¿Cómo crees que se siente Angélica al quedarse sin la compañía diaria de Milagros?',
    'Ինչպե՞ս ես կարծում՝ ինչպես է իրեն զգում Անխելիկան՝ մնալով առանց Միլագրոսի ամենօրյա ընկերակցության։',
    'Se siente nuevamente sola y triste, porque Milagros había llenado su habitación de alegría, vida y sinceridad.',
    'Նա նորից իրեն մենակ ու տխուր է զգում, որովհետև Միլագրոսը նրա սենյակը լցրել էր ուրախությամբ, կյանքով ու անկեղծությամբ։',
    ['Vuelve a sentirse sola', 'Llenaba la casa de alegría', 'Extraña su sinceridad']
  ],
  [
    '¿Qué frase de Luisa sobre sus flores revela su personalidad?',
    'Լուիսայի ո՞ր խոսքն իր ծաղիկների մասին է բացահայտում նրա բնավորությունը։',
    'Cuando dice que las estrelitzias son «sus criaturas» y cita el refrán «si querés las cosas bien hechas, hacelas vos misma», muestra su perfeccionismo y su necesidad de refugio.',
    'Երբ ասում է, որ ստրիլիցիաներն իր «զավակներն» են և մեջբերում ասացվածքը, ցույց է տալիս իր կատարելապաշտությունն ու ապաստանի կարիքը։',
    ['Muestra su perfeccionismo', 'Busca un refugio emocional', 'Cita un refrán']
  ],
  [
    '¿Qué opinas del comentario de Victoria sobre que «todos los hombres regalan ositos de peluche»?',
    'Ի՞նչ կարծիք ունես Վիկտորիայի դիտարկման մասին, թե բոլոր տղամարդիկ փափուկ արջուկ են նվիրում։',
    'Es una crítica divertida a los regalos poco originales; Victoria valora el detalle personal más que los clichés románticos.',
    'Դա զվարճալի քննադատություն է ոչ ինքնատիպ նվերների հանդեպ. Վիկտորիան գնահատում է անձնական ուշադրությունը, ոչ թե շաբլոն նվերները։',
    ['Crítica divertida', 'Regalos originales', 'Clichés románticos']
  ],
  [
    '¿Quién crees que es el misterioso «cuarto Rey Mago» que le dejó el regalo a Milagros?',
    'Քո կարծիքով՝ ո՞վ է առեղծվածային «չորրորդ Մոգը», որը նվեր է թողել Միլագրոսին։',
    'Todo apunta a que es Ivo, que la conoce bien y quiso devolverle la sonrisa después de que la echaran de la mansión.',
    'Ամեն ինչ հուշում է, որ դա Իվոն է, ով լավ է ճանաչում նրան և ուզել է վերադարձնել նրա ժպիտը առանձնատնից հեռանալուց հետո։',
    ['Todo apunta a que...', 'Quiso devolverle la sonrisa', 'Un gesto romántico']
  ],
  [
    '¿Qué crees que pasará en el próximo capítulo después de la noche de Reyes?',
    'Ի՞նչ ես կարծում՝ ինչ կպատահի հաջորդ սերիայում Մոգերի գիշերվանից հետո։',
    'Creo que Milagros intentará averiguar por qué la despidieron, Angélica exigirá que regrese y el secreto de Federico será cada vez más difícil de ocultar.',
    'Կարծում եմ՝ Միլագրոսը կփորձի պարզել իր հեռացման պատճառը, Անխելիկան կպահանջի նրա վերադարձը, իսկ Ֆեդերիկոյի գաղտնիքը պահելն ավելի ու ավելի կդժվարանա։',
    ['Creo que intentará...', 'Será cada vez más difícil', 'La verdad saldrá a la luz']
  ]
];

function mapConv(episode: EpisodeId, list: RawConv[]): ConversationPrompt[] {
  return list.map((row, idx) => ({
    id: `conv${episode}-${String(idx + 1).padStart(2, '0')}`,
    episode,
    questionEs: row[0],
    questionHy: row[1],
    sampleAnswerEs: row[2],
    sampleAnswerHy: row[3],
    usefulPhrases: row[4]
  }));
}

export const CONVERSATION_BY_EPISODE: Record<EpisodeId, ConversationPrompt[]> = {
  29: mapConv(29, CAP29_CONV),
  30: mapConv(30, CAP30_CONV)
};
