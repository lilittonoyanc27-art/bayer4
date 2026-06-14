export interface Sentence {
  id: string;
  es: string;
  am: string;
  vocabulary?: { word: string; translation: string }[];
}

export interface Conjugation {
  verb: string;
  meaning: string;
  forms: { pronoun: string; form: string }[];
}

export interface TenseData {
  id: string;
  titleEs: string;
  titleAm: string;
  descriptionAm: string;
  sentences: Sentence[];
  conjugationGuide?: Conjugation[];
}

export interface PracticeQuestion {
  id: number;
  category: string;
  scenarioAm: string;
  questionAm: string;
  options: string[];
  correctIndex: number;
  explanationAm: string;
}

export const tensesData: TenseData[] = [
  {
    id: "presente",
    titleEs: "PRESENTE",
    titleAm: "Ներկա ժամանակ",
    descriptionAm: "Օգտագործվում է սովորական, կանոնավոր կերպով կրկնվող գործողությունների, ներկա պահին տեղի ունեցող իրադարձությունների կամ ընդհանուր ճշմարտությունների մասին խոսելիս։",
    sentences: [
      {
        id: "pres-1",
        es: "Cada mañana me levanto temprano, me ducho y me visto rápido.",
        am: "Ամեն առավոտ ես շուտ եմ վեր կենում, լոգանք եմ ընդունում և արագ հագնվում եմ։",
        vocabulary: [
          { word: "cada mañana", translation: "ամեն առավոտ" },
          { word: "me levanto", translation: "վեր եմ կենում (levantarse - վեր կենալ)" },
          { word: "temprano", translation: "շուտ" },
          { word: "me ducho", translation: "լոգանք եմ ընդունում (ducharse - լոգանք ընդունել)" },
          { word: "me visto", translation: "հագնվում եմ (vestirse - հագնվել - անկանոն է՝ e -> i)" },
          { word: "rápido", translation: "արագ" }
        ]
      },
      {
        id: "pres-2",
        es: "Después desayuno, preparo mi mochila y salgo de casa.",
        am: "Հետո նախաճաշում եմ, պատրաստում եմ ուսապարկս և դուրս գալիս տնից։",
        vocabulary: [
          { word: "después", translation: "հետո / այնուհետև" },
          { word: "desayuno", translation: "նախաճաշում եմ (desayunar - նախաճաշել)" },
          { word: "preparo", translation: "պատրաստում եմ (preparar - պատրաստել)" },
          { word: "mochila", translation: "ուսապարկ" },
          { word: "salgo", translation: "դուրս եմ գալիս (salir - դուրս գալ, 1-ին դեմքը՝ salgo)" },
          { word: "de casa", translation: "տնից" }
        ]
      },
      {
        id: "pres-3",
        es: "Voy a clase, escucho al profesor y escribo palabras nuevas.",
        am: "Ես գնում եմ դասի, լսում եմ ուսուցչին և գրում եմ նոր բառեր։",
        vocabulary: [
          { word: "voy a", translation: "գնում եմ դեպի (ir - գնալ, 1-ին դեմքը՝ voy)" },
          { word: "clase", translation: "դաս / դասարան" },
          { word: "escucho al", translation: "լսում եմ (ինչ-որ մեկին) (escuchar - լսել)" },
          { word: "profesor", translation: "ուսուցիչ" },
          { word: "escribo", translation: "գրում եմ (escribir - գրել)" },
          { word: "palabras nuevas", translation: "նոր բառեր" }
        ]
      },
      {
        id: "pres-4",
        es: "A veces no entiendo todo, pero pregunto y corrijo mis errores.",
        am: "Երբեմն ես ամեն ինչ չեմ հասկանում, բայց հարցնում եմ և ուղղում եմ սխալներս։",
        vocabulary: [
          { word: "a veces", translation: "երբեմն / մեկ-մեկ" },
          { word: "no entiendo", translation: "չեմ հասկանում (entender - հասկանալ, e -> ie)" },
          { word: "todo", translation: "ամեն ինչ / ամբողջը" },
          { word: "pero pregunto", translation: "բայց հարցնում եմ (preguntar - հարցնել)" },
          { word: "corrijo", translation: "ուղղում եմ (corregir - ուղղել, e -> i, g -> j 1-ին դեմքում)" },
          { word: "mis errores", translation: "իմ սխալները" }
        ]
      },
      {
        id: "pres-5",
        es: "Por la tarde camino por el centro, miro tiendas y compro algo pequeño.",
        am: "Կեսօրից հետո ես զբոսնում եմ կենտրոնում, նայում եմ խանութներ և գնում եմ մի փոքր բան։",
        vocabulary: [
          { word: "por la tarde", translation: "կեսօրից հետո / երեկոյան" },
          { word: "camino por", translation: "քայլում եմ / զբոսնում եմ (caminar - քայլել)" },
          { word: "el centro", translation: "կենտրոնը" },
          { word: "miro tiendas", translation: "նայում եմ խանութներ (mirar - նայել, tienda - խանութ)" },
          { word: "compro algo", translation: "գնում եմ ինչ-որ բան (comprar - գնել, algo - ինչ-որ բան)" },
          { word: "pequeño", translation: "փոքր" }
        ]
      },
      {
        id: "pres-6",
        es: "Luego vuelvo a casa, hago los deberes y descanso un poco.",
        am: "Հետո վերադառնում եմ տուն, անում եմ տնային աշխատանքները և մի քիչ հանգստանում եմ։",
        vocabulary: [
          { word: "luego", translation: "հետո / այնուհետև" },
          { word: "vuelvo a casa", translation: "վերադառնում եմ տուն (volver - վերադառնալ, o -> ue)" },
          { word: "hago los deberes", translation: "տնայիններս եմ անում (hacer - անել, hago - անում եմ)" },
          { word: "descanso", translation: "հանգստանում եմ (descansar - հանգստանալ)" },
          { word: "un poco", translation: "մի քիչ / թեթևակի" }
        ]
      }
    ],
    conjugationGuide: [
      {
        verb: "Trabajar (-AR)",
        meaning: "Աշխատել",
        forms: [
          { pronoun: "Yo", form: "trabajo" },
          { pronoun: "Tú", form: "trabajas" },
          { pronoun: "Él/Ella/Usted", form: "trabaja" },
          { pronoun: "Nosotros", form: "trabajamos" },
          { pronoun: "Vosotros", form: "trabajáis" },
          { pronoun: "Ellos/Ellas/Ustedes", form: "trabajan" }
        ]
      },
      {
        verb: "Aprender (-ER)",
        meaning: "Սովորել",
        forms: [
          { pronoun: "Yo", form: "aprendo" },
          { pronoun: "Tú", form: "aprendes" },
          { pronoun: "Él/Ella/Usted", form: "aprende" },
          { pronoun: "Nosotros", form: "aprendemos" },
          { pronoun: "Vosotros", form: "aprendéis" },
          { pronoun: "Ellos/Ellas/Ustedes", form: "aprenden" }
        ]
      },
      {
        verb: "Vivir (-IR)",
        meaning: "Ապրել",
        forms: [
          { pronoun: "Yo", form: "vivo" },
          { pronoun: "Tú", form: "vives" },
          { pronoun: "Él/Ella/Usted", form: "vive" },
          { pronoun: "Nosotros", form: "vivimos" },
          { pronoun: "Vosotros", form: "vivís" },
          { pronoun: "Ellos/Ellas/Ustedes", form: "viven" }
        ]
      }
    ]
  },
  {
    id: "perfecto",
    titleEs: "PRETÉRITO PERFECTO",
    titleAm: "Վաղ անցյալ / մոտ անցյալ",
    descriptionAm: "Օգտագործվում է այն գործողությունների համար, որոնք արդեն ավարտվել են, բայց տեղի են ունեցել մի ժամանակահատվածում, որը դեռ կապված է ներկայի հետ (օրինակ՝ այսօր, այս շաբաթ, այս տարի), կամ որոնց արդյունքը կարևոր է ներկայում։ Կազմվում է Haber օժանդակ բայով և Պարտիցիպով (Participio)։",
    sentences: [
      {
        id: "perf-1",
        es: "Hoy he tenido un día muy activo.",
        am: "Այսօր ես շատ ակտիվ օր եմ ունեցել։",
        vocabulary: [
          { word: "hoy", translation: "այսօր" },
          { word: "he tenido", translation: "ունեցել եմ (haber - օժանդակ բայ, tener - ունենալ, տրված է 1-ին դեմքը)" },
          { word: "un día", translation: "մի օր" },
          { word: "muy activo", translation: "շատ ակտիվ" }
        ]
      },
      {
        id: "perf-2",
        es: "He ido al mercado, he comprado frutas y he hablado con una señora muy amable.",
        am: "Ես գնացել եմ շուկա, գնել եմ մրգեր և խոսել եմ շատ բարեհամբույր մի կնոջ հետ։",
        vocabulary: [
          { word: "he ido", translation: "գնացել եմ (ir - գնալ բայի սահմանական անցյալը)" },
          { word: "al mercado", translation: "շուկա" },
          { word: "he comprado", translation: "գնել եմ (comprar - գնել)" },
          { word: "frutas", translation: "մրգեր" },
          { word: "he hablado", translation: "խոսել եմ (hablar - խոսել)" },
          { word: "con una señora", translation: "մի տիկնոջ հետ / կնոջ հետ" },
          { word: "muy amable", translation: "շատ բարեհամբույր / սիրալիր" }
        ]
      },
      {
        id: "perf-3",
        es: "Después he vuelto a casa y he preparado la comida.",
        am: "Հետո վերադարձել եմ տուն և պատրաստել եմ ուտելիքը։",
        vocabulary: [
          { word: "después", translation: "հետո" },
          { word: "he vuelto", translation: "վերադարձել եմ (volver - վերադառնալ բայի անկանոն պարտիցիպը՝ vuelto)" },
          { word: "a casa", translation: "տուն" },
          { word: "he preparado", translation: "պատրաստել եմ (preparar - պատրաստել)" },
          { word: "la comida", translation: "կերակուրը / ուտելիքը" }
        ]
      },
      {
        id: "perf-4",
        es: "También he limpiado la cocina, he fregado los platos y he ordenado la mesa.",
        am: "Ես նաև մաքրել եմ խոհանոցը, լվացել եմ ամանները և դասավորել եմ սեղանը։",
        vocabulary: [
          { word: "también", translation: "նաև / նույնպես" },
          { word: "he limpiado", translation: "մաքրել եմ (limpiar - մաքրել)" },
          { word: "la cocina", translation: "խոհանոցը" },
          { word: "he fregado", translation: "լվացել եմ (fregar - լվանալ / սրբել, օգտագործվում է սպասքի դեպքում)" },
          { word: "los platos", translation: "ամանները / ափսեները" },
          { word: "he ordenado", translation: "կարգի եմ բերել / դասավորել եմ (ordenar - դասավորել)" },
          { word: "la mesa", translation: "սեղանը" }
        ]
      },
      {
        id: "perf-5",
        es: "Por la tarde he llamado a mi amiga y hemos quedado para tomar algo.",
        am: "Կեսօրից հետո զանգել եմ ընկերուհուս, և մենք պայմանավորվել ենք ինչ-որ բան խմելու գնալ։",
        vocabulary: [
          { word: "he llamado a", translation: "զանգել եմ (ինչ-որ մեկին) (llamar - զանգել)" },
          { word: "mi amiga", translation: "իմ ընկերուհուն" },
          { word: "hemos quedado", translation: "պայմանավորվել ենք / հանդիպելու տեղ ենք որոշել (quedar - հանդիպել)" },
          { word: "para tomar algo", translation: "ինչ-որ բան խմելու / ուտելու համար" }
        ]
      },
      {
        id: "perf-6",
        es: "Hemos charlado mucho, hemos reído y lo hemos pasado muy bien.",
        am: "Մենք շատ ենք զրուցել, ծիծաղել ենք և շատ լավ ժամանակ ենք անցկացրել։",
        vocabulary: [
          { word: "hemos charlado", translation: "զրուցել ենք (charlar - զրուցել, hemos - մենք)" },
          { word: "hemos reído", translation: "ծիծաղել ենք (reír - ծիծաղել)" },
          { word: "lo hemos pasado", translation: "անցկացրել ենք ժամանակը (pasarlo bien - լավ ժամանակ անցկացնել)" },
          { word: "muy bien", translation: "շատ լավ" }
        ]
      }
    ],
    conjugationGuide: [
      {
        verb: "Կազմության սխեմա (Haber + Participio)",
        meaning: "Haber բայի խոնարհումը ներկայում",
        forms: [
          { pronoun: "Yo (Ես)", form: "he + comprado/vendido/vivido" },
          { pronoun: "Tú (Դու)", form: "has + comprado/vendido/vivido" },
          { pronoun: "Él/Ella/Usted (Նա / Դուք)", form: "ha + comprado/vendido/vivido" },
          { pronoun: "Nosotros (Մենք)", form: "hemos + comprado/vendido/vivido" },
          { pronoun: "Vosotros (Դուք)", form: "habéis + comprado/vendido/vivido" },
          { pronoun: "Ellos/Ellas/Ustedes (Նրանք / Դուք)", form: "han + comprado/vendido/vivido" }
        ]
      }
    ]
  },
  {
    id: "imperfecto",
    titleEs: "PRETÉRITO IMPERFECTO",
    titleAm: "Անցյալ անկատար ժամանակ",
    descriptionAm: "Օգտագործվում է անցյալում կանոնավոր կերպով կրկնվող գործողությունները նկարագրելու, ինչպես նաև անցյալի իրավիճակները, մարդկանց կամ իրերը բնութագրելու համար (ինչպիսին էր, ինչ էր անում սովորաբար)։",
    sentences: [
      {
        id: "imp-1",
        es: "Cuando era niña, vivía en una casa pequeña con mi familia.",
        am: "Երբ ես փոքր էի, ապրում էի փոքր տանը ընտանիքիս հետ։",
        vocabulary: [
          { word: "cuando era", translation: "երբ ես էի (ser բայից՝ era)" },
          { word: "niña", translation: "աղջիկ / երեխա (եթե տղա է՝ niño)" },
          { word: "vivía", translation: "ապրում էի (vivir - ապրել բայից)" },
          { word: "casa pequeña", translation: "փոքր տուն" },
          { word: "con mi familia", translation: "իմ ընտանիքի հետ" }
        ]
      },
      {
        id: "imp-2",
        es: "Cada día me levantaba temprano y desayunaba con mis padres.",
        am: "Ամեն օր ես շուտ էի վեր կենում և նախաճաշում էի ծնողներիս հետ։",
        vocabulary: [
          { word: "cada día", translation: "ամեն օր" },
          { word: "me levantaba", translation: "վեր էի կենում (levantarse - անցյալ կատարյալ սովորույթ)" },
          { word: "desayunaba", translation: "նախաճաշում էի (desayunar - նախաճաշել)" },
          { word: "con mis padres", translation: "ծնողներիս հետ (padres - ծնողներ)" }
        ]
      },
      {
        id: "imp-3",
        es: "Mi madre cocinaba muy bien y siempre preparaba platos deliciosos.",
        am: "Մայրս շատ լավ էր պատրաստում և միշտ համեղ ուտեստներ էր պատրաստում։",
        vocabulary: [
          { word: "mi madre", translation: "մայրս" },
          { word: "cocinaba", translation: "եփում էր / պատրաստում էր (cocinar - կերակուր պատրաստել)" },
          { word: "muy bien", translation: "շատ լավ" },
          { word: "siempre", translation: "միշտ" },
          { word: "preparaba", translation: "պատրաստում էր (preparar)" },
          { word: "platos deliciosos", translation: "համեղ ուտեստներ / պնակներ" }
        ]
      },
      {
        id: "imp-4",
        es: "Mi padre trabajaba mucho, pero por la tarde jugaba conmigo.",
        am: "Հայրս շատ էր աշխատում, բայց երեկոյան խաղում էր ինձ հետ։",
        vocabulary: [
          { word: "mi padre", translation: "հայրս" },
          { word: "trabajaba mucho", translation: "շատ էր աշխատում (trabajar)" },
          { word: "pero", translation: "բայց" },
          { word: "jugaba", translation: "խաղում էր (jugar - խաղալ բայից)" },
          { word: "conmigo", translation: "ինձ հետ" }
        ]
      },
      {
        id: "imp-5",
        es: "En verano íbamos al pueblo, caminábamos por el jardín y regábamos las flores.",
        am: "Ամռանը մենք գնում էինք գյուղ, զբոսնում էինք այգում և ջրում էինք ծաղիկները։",
        vocabulary: [
          { word: "en verano", translation: "ամռանը" },
          { word: "íbamos", translation: "գնում էինք (ir բայի անկանոն անկատար ձևը)" },
          { word: "al pueblo", translation: "գյուղ / բնակավայր" },
          { word: "caminábamos por", translation: "քայլում էինք (caminar)" },
          { word: "el jardín", translation: "այգին / պարտեզը" },
          { word: "regábamos", translation: "ջրում էինք (regar - ջրել)" },
          { word: "las flores", translation: "ծաղիկները" }
        ]
      },
      {
        id: "imp-6",
        es: "Yo me divertía mucho y siempre quería quedarme más días allí.",
        am: "Ես շատ էի զվարճանում և միշտ ուզում էի այնտեղ ավելի շատ օրեր մնալ։",
        vocabulary: [
          { word: "yo me divertía", translation: "ես զվարճանում էի (divertirse - զվարճանալ)" },
          { word: "mucho", translation: "շատ" },
          { word: "quería", translation: "ուզում էի / ցանկանում էի (querer - ուզել)" },
          { word: "quedarme", translation: "մնալ (quedarse - մնալ ինքն իրենով)" },
          { word: "más días", translation: "ավելի շատ օրեր" },
          { word: "allí", translation: "այնտեղ" }
        ]
      }
    ],
    conjugationGuide: [
      {
        verb: "Cantar (-AR)",
        meaning: "Երգել (-aba վերջավորություն)",
        forms: [
          { pronoun: "Yo", form: "cantaba" },
          { pronoun: "Tú", form: "cantabas" },
          { pronoun: "Él/Ella/Usted", form: "cantaba" },
          { pronoun: "Nosotros", form: "cantábamos" },
          { pronoun: "Vosotros", form: "cantabais" },
          { pronoun: "Ellos/Ellas/Ustedes", form: "cantaban" }
        ]
      },
      {
        verb: "Comer (-ER) / Vivir (-IR)",
        meaning: "Ուտել / Ապրել (-ía վերջավորություն)",
        forms: [
          { pronoun: "Yo", form: "comía" },
          { pronoun: "Tú", form: "comías" },
          { pronoun: "Él/Ella/Usted", form: "comía" },
          { pronoun: "Nosotros", form: "comíamos" },
          { pronoun: "Vosotros", form: "comíais" },
          { pronoun: "Ellos/Ellas/Ustedes", form: "comían" }
        ]
      }
    ]
  },
  {
    id: "indefinido",
    titleEs: "PRETÉRITO INDEFINIDO",
    titleAm: "Անցյալ կատարյալ ժամանակ",
    descriptionAm: "Օգտագործվում է անցյալում տեղի ունեցած, ամբողջությամբ ավարտված և ներկայի հետ անմիջական կապ չունեցող կոնկրետ գործողությունների համար (օրինակ՝ երեկ, անցյալ տարի, 1995-ին)։",
    sentences: [
      {
        id: "ind-1",
        es: "Ayer salí de casa a las nueve y fui al centro.",
        am: "Երեկ ես տնից դուրս եկա ժամը իննին և գնացի կենտրոն։",
        vocabulary: [
          { word: "ayer", translation: "երեկ" },
          { word: "salí", translation: "դուրս եկա (salir - դուրս գալ)" },
          { word: "a las nueve", translation: "իննին (ժամը 9:00)" },
          { word: "fui", translation: "գնացի (ir - գնալ / ser - լինել բայերի անցյալ կատարյալ ձևը)" },
          { word: "al centro", translation: "կենտրոն" }
        ]
      },
      {
        id: "ind-2",
        es: "Primero compré un billete y luego cogí el autobús.",
        am: "Սկզբում գնեցի տոմս, հետո նստեցի ավտոբուս։",
        vocabulary: [
          { word: "primero", translation: "սկզբում / նախ" },
          { word: "compré", translation: "գնեցի (comprar - գնել)" },
          { word: "un billete", translation: "մի տոմս" },
          { word: "luego", translation: "այնուհետև / հետո" },
          { word: "cogí", translation: "նստեցի / վերցրեցի (coger - վերցնել, նստել տրանսպորտ)" },
          { word: "el autobús", translation: "ավտոբուսը" }
        ]
      },
      {
        id: "ind-3",
        es: "En el centro encontré a Carlos y juntos visitamos un museo.",
        am: "Կենտրոնում հանդիպեցի Կառլոսին, և միասին այցելեցինք թանգարան։",
        vocabulary: [
          { word: "encontré a", translation: "գտա / հանդիպեցի (encontrar a al alguien)" },
          { word: "juntos", translation: "միասին" },
          { word: "visitamos", translation: "այցելեցինք (visitar - այցելել)" },
          { word: "un museo", translation: "թանգարան" }
        ]
      },
      {
        id: "ind-4",
        es: "Después comimos en un restaurante típico y probamos una comida nueva.",
        am: "Հետո կերանք ավանդական ռեստորանում և փորձեցինք նոր ուտեստ։",
        vocabulary: [
          { word: "comimos", translation: "կերանք (comer - ուտել)" },
          { word: "en un restaurante típico", translation: "ավանդական / տեղական ռեստորանում" },
          { word: "probamos", translation: "փորձեցինք (probar - փորձել / համտեսել)" },
          { word: "comida nueva", translation: "նոր ուտելիք / կերակուր" }
        ]
      },
      {
        id: "ind-5",
        es: "El camarero nos atendió muy bien y nos recomendó un postre.",
        am: "Մատուցողը մեզ շատ լավ սպասարկեց և խորհուրդ տվեց աղանդեր։",
        vocabulary: [
          { word: "el camarero", translation: "մատուցողը" },
          { word: "nos atendió", translation: "մեզ սպասարկեց (atender - սպասարկել, 3-րդ դեմք)" },
          { word: "muy bien", translation: "շատ լավ" },
          { word: "nos recomendó", translation: "մեզ խորհուրդ տվեց (recomendar - խորհուրդ տալ)" },
          { word: "un postre", translation: "աղանդեր / դեսերտ" }
        ]
      },
      {
        id: "ind-6",
        es: "Por la noche volví a casa, escribí un mensaje y me dormí rápido.",
        am: "Գիշերը վերադարձա տուն, գրեցի հաղորդագրություն և արագ քնեցի։",
        vocabulary: [
          { word: "por la noche", translation: "գիշերը" },
          { word: "volví", translation: "վերադարձա (volver - վերադառնալ)" },
          { word: "escribí", translation: "գրեցի (escribir - գրել)" },
          { word: "un mensaje", translation: "հաղորդագրություն / նամակ" },
          { word: "me dormí", translation: "քնեցի (dormirse - քուն մտնել)" }
        ]
      }
    ],
    conjugationGuide: [
      {
        verb: "Comprar (-AR)",
        meaning: "Գնել (Կանոնավոր անցյալ կատարյալ)",
        forms: [
          { pronoun: "Yo", form: "compré" },
          { pronoun: "Tú", form: "compraste" },
          { pronoun: "Él/Ella/Usted", form: "compró" },
          { pronoun: "Nosotros", form: "compramos" },
          { pronoun: "Vosotros", form: "comprasteis" },
          { pronoun: "Ellos/Ellas/Ustedes", form: "compraron" }
        ]
      },
      {
        verb: "Comer (-ER) / Vivir (-IR)",
        meaning: "Ուտել / Ապրել (Նույն վերջավորություններն են)",
        forms: [
          { pronoun: "Yo", form: "comí / viví" },
          { pronoun: "Tú", form: "comiste / viviste" },
          { pronoun: "Él/Ella/Usted", form: "comió / vivió" },
          { pronoun: "Nosotros", form: "comimos / vivimos" },
          { pronoun: "Vosotros", form: "comisteis / vivisteis" },
          { pronoun: "Ellos/Ellas/Ustedes", form: "comieron / vivieron" }
        ]
      }
    ]
  },
  {
    id: "pluscuamperfecto",
    titleEs: "PLUSCUAMPERFECTO",
    titleAm: "Վաղակատար անցյալ",
    descriptionAm: "Օգտագործվում է այն անցյալ գործողության համար, որը նախորդել է մեկ այլ անցյալ գործողության (այսինքն՝ անցյալից էլ առաջ տեղի ունեցած գործողություն)։ Կազմվում է Haber բայի անցյալ անկատար (había) ձևով և Պարտիցիպով։",
    sentences: [
      {
        id: "plus-1",
        es: "Cuando llegué a la estación, el tren ya había salido.",
        am: "Երբ ես հասա կայարան, գնացքն արդեն մեկնել էր։",
        vocabulary: [
          { word: "cuando llegué", translation: "երբ հասա (llegar - հասնել, kատարյալ)" },
          { word: "a la estación", translation: "կայարան / կանգառ" },
          { word: "el tren", translation: "գնացքը" },
          { word: "ya había salido", translation: "արդեն մեկնել էր / դուրս էր եկել (salir բայի վաղակատարը)" }
        ]
      },
      {
        id: "plus-2",
        es: "Yo había preparado la maleta por la mañana, pero había olvidado el pasaporte en casa.",
        am: "Ես առավոտյան պատրաստել էի ճամպրուկը, բայց մոռացել էի անձնագիրը տանը։",
        vocabulary: [
          { word: "había preparado", translation: "պատրաստել էի (preparar)" },
          { word: "la maleta", translation: "ճամպրուկը" },
          { word: "por la mañana", translation: "առավոտյան" },
          { word: "había olvidado", translation: "մոռացել էի (olvidar - մոռանալ)" },
          { word: "el pasaporte", translation: "անձնագիրը" }
        ]
      },
      {
        id: "plus-3",
        es: "Antes de salir, había cerrado la puerta y había apagado la luz.",
        am: "Դուրս գալուց առաջ ես փակել էի դուռը և անջատել էի լույսը։",
        vocabulary: [
          { word: "antes de salir", translation: "դուրս գալուց առաջ" },
          { word: "había cerrado", translation: "փակել էի (cerrar - փակել)" },
          { word: "la puerta", translation: "դուռը" },
          { word: "había apagado", translation: "անջատել էի / հանգցրել էի (apagar - հանգցնել)" },
          { word: "la luz", translation: "լույսը" }
        ]
      },
      {
        id: "plus-4",
        es: "También había llamado a mi amiga, pero ella no había contestado.",
        am: "Ես նաև զանգել էի ընկերուհուս, բայց նա չէր պատասխանել։",
        vocabulary: [
          { word: "había llamado a", translation: "զանգել էի (llamar)" },
          { word: "pero ella", translation: "բայց նա (իգական)" },
          { word: "no había contestado", translation: "չէր պատասխանել (contestar - պատասխանել)" }
        ]
      },
      {
        id: "plus-5",
        es: "Cuando por fin encontré el pasaporte, ya había perdido mucho tiempo.",
        am: "Երբ վերջապես գտա անձնագիրը, արդեն շատ ժամանակ էի կորցրել։",
        vocabulary: [
          { word: "cuando por fin", translation: "երբ վերջապես" },
          { word: "encontré", translation: "գտա (encontrar)" },
          { word: "ya había perdido", translation: "արդեն կորցրել էի (perder - կորցնել)" },
          { word: "mucho tiempo", translation: "շատ ժամանակ" }
        ]
      },
      {
        id: "plus-6",
        es: "Al final, compré otro billete porque el primero ya no valía.",
        am: "Վերջում գնեցի ուրիշ տոմս, որովհետև առաջինը արդեն վավեր չէր։",
        vocabulary: [
          { word: "al final", translation: "վերջում / ի վերջո" },
          { word: "compré otro", translation: "գնեցի ուրիշը (otro - ուրիշ/այլ)" },
          { word: "porque", translation: "որովհետև" },
          { word: "ya no valía", translation: "այլևս արժեք չուներ / չէր անցնում (valer - արժեք ունենալ, անկատար անցյալ ձևով)" }
        ]
      }
    ],
    conjugationGuide: [
      {
        verb: "Կազմության սխեմա (Había + Participio)",
        meaning: "Haber բայի խոնարհումը Pretérito Imperfecto-ում",
        forms: [
          { pronoun: "Yo (Ես)", form: "había + cantado/comido" },
          { pronoun: "Tú (Դու)", form: "habías + cantado/comido" },
          { pronoun: "Él/Ella/Usted (Նա / Դուք)", form: "había + cantado/comido" },
          { pronoun: "Nosotros (Մենք)", form: "habíamos + cantado/comido" },
          { pronoun: "Vosotros (Դուք)", form: "habíais + cantado/comido" },
          { pronoun: "Ellos/Ellas/Ustedes (Նրանք / Դուք)", form: "habían + cantado/comido" }
        ]
      }
    ]
  },
  {
    id: "futuro",
    titleEs: "FUTURO SIMPLE",
    titleAm: "Պարզ ապառնի",
    descriptionAm: "Օգտագործվում է ապագայում կատարվելիք գործողությունների, կանխատեսումների կամ մտադրությունների մասին խոսելիս։ Այն բավականին հեշտ է կազմվում, քանի որ վերջավորությունները ավելանում են բայի անորոշ ձևին (infinitivo)։",
    sentences: [
      {
        id: "fut-1",
        es: "Mañana me levantaré temprano y prepararé mi maleta.",
        am: "Վաղը ես շուտ կարթնանամ և կպատրաստեմ ճամպրուկս։",
        vocabulary: [
          { word: "mañana", translation: "վաղը / առավոտ" },
          { word: "me levantaré", translation: "կարթնանամ / վեր կկենամ (levantarse-ի Futuro)" },
          { word: "prepararé", translation: "կպատրաստեմ (preparar - պատրաստել)" },
          { word: "mi maleta", translation: "ճամպրուկս" }
        ]
      },
      {
        id: "fut-2",
        es: "Llevaré ropa cómoda, una chaqueta y mis documentos.",
        am: "Ես կվերցնեմ հարմար հագուստ, բաճկոն և փաստաթղթերս։",
        vocabulary: [
          { word: "llevaré", translation: "կտանեմ / կհագնեմ / կվերցնեմ (llevar - տանել / կրել)" },
          { word: "ropa cómoda", translation: "հարմար հագուստ (cómoda - հարմար)" },
          { word: "una chaqueta", translation: "բաճկոն / ժակետ" },
          { word: "mis documentos", translation: "փաստաթղթերս" }
        ]
      },
      {
        id: "fut-3",
        es: "Después iré al aeropuerto y facturaré el equipaje.",
        am: "Հետո կգնամ օդանավակայան և կհանձնեմ ուղեբեռը։",
        vocabulary: [
          { word: "iré", translation: "կգնամ (ir բայից, անկանոն հիմք չունի, պարզապես իր սեփական ապառնի ձևն է)" },
          { word: "al aeropuerto", translation: "օդանավակայան" },
          { word: "facturaré", translation: "կձևակերպեմ / կհանձնեմ (facturar - հանձնել բեռը)" },
          { word: "el equipaje", translation: "ուղեբեռը" }
        ]
      },
      {
        id: "fut-4",
        es: "En otro país visitaré museos, caminaré por el centro y tomaré muchas fotos.",
        am: "Ուլիշ երկրում ես կայցելեմ թանգարաններ, կզբոսնեմ կենտրոնում և շատ լուսանկարներ կանեմ։",
        vocabulary: [
          { word: "en otro país", translation: "ուրիշ երկրում" },
          { word: "visitaré", translation: "կայցելեմ (visitar)" },
          { word: "caminaré", translation: "կքայլեմ / կզբոսնեմ (caminar)" },
          { word: "tomaré muchas fotos", translation: "շատ նկարներ կանեմ (tomar fotos - լուսանկարել)" }
        ]
      },
      {
        id: "fut-5",
        es: "También probaré platos típicos y hablaré con gente local.",
        am: "Ես նաև կփորձեմ ավանդական ուտեստներ և կխոսեմ տեղացիների հետ։",
        vocabulary: [
          { word: "probaré", translation: "կփորձեմ / կհամտեսեմ (probar - համտեսել)" },
          { word: "platos típicos", translation: "տեղական/ավանդական ուտեստներ" },
          { word: "hablaré", translation: "կխոսեմ (hablar)" },
          { word: "con gente local", translation: "տեղաբնակների հետ" }
        ]
      },
      {
        id: "fut-6",
        es: "Creo que disfrutaré mucho del viaje.",
        am: "Կարծում եմ՝ ես շատ կվայելեմ ճանապարհորդությունը։",
        vocabulary: [
          { word: "creo que", translation: "կարծում եմ, որ (creer - կարծել/հավատալ)" },
          { word: "disfrutaré de", translation: "կվայելեմ (disfrutar de - վայելել ինչ-որ բան)" },
          { word: "el viaje", translation: "ճանապարհորդությունը / ուղևորությունը" }
        ]
      }
    ],
    conjugationGuide: [
      {
        verb: "Regular Verbs (Hablar / Comer / Vivir)",
        meaning: "Բոլոր խմբերի բայերը ստանում են նույն վերջավորությունները անորոշ հիմքին",
        forms: [
          { pronoun: "Yo (Ես)", form: "Infinitivo + é (կխոսեմ՝ hablaré)" },
          { pronoun: "Tú (Դու)", form: "Infinitivo + ás (կխոսես՝ hablarás)" },
          { pronoun: "Él/Ella/Usted (Նա / Դուք)", form: "Infinitivo + á (կխոսի՝ hablará)" },
          { pronoun: "Nosotros (Մենք)", form: "Infinitivo + emos (կխոսենք՝ hablaremos)" },
          { pronoun: "Vosotros (Դուք)", form: "Infinitivo + éis (կխոսեք՝ hablaréis)" },
          { pronoun: "Ellos/Ellas/Ustedes (Նրանք / Դուք)", form: "Infinitivo + án (կխոսեն՝ hablarán)" }
        ]
      }
    ]
  },
  {
    id: "futuro-perfecto",
    titleEs: "FUTURO PERFECTO",
    titleAm: "Ապառնի վաղակատար",
    descriptionAm: "Օգտագործվում է ապագայի մի պահից առաջ արդեն իսկ ավարտված լինելիք գործողությունների համար (օրինակ՝ <<Մինչև երեկո ես արդեն գրած կլինեմ նամակը>>)։ Կազմվում է Haber բայի Futuro ձևով և Պարտիցիպով։",
    sentences: [
      {
        id: "futperf-1",
        es: "Para el final del viaje, habré visitado muchos lugares interesantes.",
        am: "Ճանապարհորդության վերջում ես այցելած կլինեմ շատ հետաքրքիր վայրեր։",
        vocabulary: [
          { word: "para el final", translation: "վերջի դրությամբ" },
          { word: "habré visitado", translation: "այցելած կլինեմ (visitar բայի ապառնի վաղակատարը)" },
          { word: "muchos lugares", translation: "շատ վայրեր" },
          { word: "interesantes", translation: "հետաքրքիր" }
        ]
      },
      {
        id: "futperf-2",
        es: "Habré conocido gente nueva y habré aprendido muchas palabras.",
        am: "Ես ծանոթացած կլինեմ նոր մարդկանց հետ և սովորած կլինեմ շատ բառեր։",
        vocabulary: [
          { word: "habré conocido", translation: "ծանոթացած կլինեմ (conocer - ծանոթանալ/իմանալ)" },
          { word: "gente nueva", translation: "նոր մարդկանց" },
          { word: "habré aprendido", translation: "սովորած կլինեմ (aprender - սովորել)" },
          { word: "muchas palabras", translation: "շատ բառեր" }
        ]
      },
      {
        id: "futperf-3",
        es: "También habré probado comida típica y habré comprado recuerdos.",
        am: "Ես նաև փորձած կլինեմ ավանդական ուտելիք և գնած կլինեմ հուշանվերներ։",
        vocabulary: [
          { word: "habré probado", translation: "փորձած կլինեմ (probar - փորձել)" },
          { word: "comida típica", translation: "ավանդական ուտելիք" },
          { word: "habré comprado", translation: "գնած կլինեմ (comprar - գնել)" },
          { word: "recuerdos", translation: "հուշանվերներ / նվերներ" }
        ]
      },
      {
        id: "futperf-4",
        es: "Mis amigos habrán sacado muchas fotos y habrán compartido historias.",
        am: "Ընկերներս արած կլինեն շատ լուսանկարներ և պատմած կլինեն պատմություններ։",
        vocabulary: [
          { word: "mis amigos", translation: "ընկերներս" },
          { word: "habrán sacado", translation: "նկարած կլինեն (sacar fotos - լուսանկարել)" },
          { word: "habrán compartido", translation: "կիսված կլինեն (compartir - կիսվել/share անել)" },
          { word: "historias", translation: "պատմություններ" }
        ]
      },
      {
        id: "futperf-5",
        es: "Cuando volvamos a casa, habremos descansado y habremos disfrutado del viaje.",
        am: "Երբ վերադառնանք տուն, մենք հանգստացած կլինենք և վայելած կլինենք ճանապարհորդությունը։",
        vocabulary: [
          { word: "cuando volvamos", translation: "երբ մենք վերադառնանք (ներկա սուբյունկտիվ՝ volver բայից)" },
          { word: "habremos descansado", translation: "հանգստացած կլինենք (descansar - հանգստանալ)" },
          { word: "habremos disfrutado del", translation: "վայելած կլինենք (disfrutar)" }
        ]
      },
      {
        id: "futperf-6",
        es: "Estoy segura de que habremos pasado unos días maravillosos.",
        am: "Ես վստահ եմ, որ մենք անցկացրած կլինենք հրաշալի օրեր։",
        vocabulary: [
          { word: "estoy segura de que", translation: "ես (իգական) վստահ եմ, որ (արականը՝ estoy seguro)" },
          { word: "habremos pasado", translation: "անցկացրած կլինենք (pasar - անցկացնել ժամանակը)" },
          { word: "unos días", translation: "մի քանի օրեր" },
          { word: "maravillosos", translation: "հրաշալի / սքանչելի" }
        ]
      }
    ],
    conjugationGuide: [
      {
        verb: "Կազմության սխեմա (Habré + Participio)",
        meaning: "Haber բայի խոնարհումը Futuro-ում",
        forms: [
          { pronoun: "Yo (Ես)", form: "habré + participio" },
          { pronoun: "Tú (Դու)", form: "habrás + participio" },
          { pronoun: "Él/Ella/Usted (Նա / Դուք)", form: "habrá + participio" },
          { pronoun: "Nosotros (Մենք)", form: "habremos + participio" },
          { pronoun: "Vosotros (Դուք)", form: "habréis + participio" },
          { pronoun: "Ellos/Ellas/Ustedes (Նրանք / Դուք)", form: "habrán + participio" }
        ]
      }
    ]
  }
];

export const practiceQuestions: PracticeQuestion[] = [
  {
    id: 1,
    category: "PRESENTE (Ներկա)",
    scenarioAm: "Դուք ցանկանում եք ասել իսպանացի ընկերոջը, որ ամեն օր արթնանում եք ժամը 7-ին, ընդունում եք լոգանք և ապա նախաճաշում։",
    questionAm: "Ո՞րն է ճիշտ տարբերակը.",
    options: [
      "Cada mañana me levanto a las siete, me ducho y luego desayuno.",
      "Cada mañana me levantaba a las siete, me duchaba y luego desayunaba.",
      "Cada mañana he levantado a las siete, he duchado y he desayunado."
    ],
    correctIndex: 0,
    explanationAm: "Ճիշտ է առաջին տարբերակը, քանի որ այն օգտագործում է Presente de Indicativo (Սովորական Ներկա ժամանակ)՝ «me levanto» (ես վեր եմ կենում), «me ducho» (լոգանք եմ ընդունում) և «desayuno» (նախաճաշում եմ)։ Երկրորդ տարբերակը Pretérito Imperfecto-ն է (անցյալ կանոնավոր սովորություն), իսկ երրորդը սխալ կազմված Pretérito Perfecto է:"
  },
  {
    id: 2,
    category: "PRETÉRITO PERFECTO (Վաղ անցյալ)",
    scenarioAm: "Ուզում եք ասել, որ այսօր գնացել եք շուկա և գնել եք թարմ մրգեր, բայց օրը դեռ չի ավարտվել (կապ ունի ներկայի հետ)։",
    questionAm: "Ընտրեք ճիշտ նախադասությունը.",
    options: [
      "Hoy fui al mercado y compré frutas.",
      "Hoy he ido al mercado y he comprado frutas.",
      "Hoy había ido al mercado y había comprado frutas."
    ],
    correctIndex: 1,
    explanationAm: "Ճիշտ է «Hoy he ido... y he comprado...»-ն։ Իսպաներենում «hoy» (այսօր) բառի առկայությունը պահանջում է Pretérito Perfecto (he/has/ha + participio), քանի որ օրը դեռ շարունակվում է։ «Fui y compré» տարբերակը Pretérito Indefinido է և ավելի բնորոշ է ավարտված ժամանակներին (օրինակ՝ ayer - երեկ)։"
  },
  {
    id: 3,
    category: "PRETÉRITO IMPERFECTO (Անցյալ անկատար)",
    scenarioAm: "Մանկության հուշերով կիսվելիս ուզում եք պատմել, որ նախկինում ապրում էիք մի փոքրիկ գյուղում և ամեն օր խաղում էիք բակում։",
    questionAm: "Ինչպե՞ս կհնչի այս միտքը իսպաներեն.",
    options: [
      "Cuando fui niño, viví en un pueblo pequeño y jugué en el patio.",
      "Cuando era niño, vivía en un pueblo pequeño y jugaba en el patio.",
      "Cuando he sido niño, he vivido en un pueblo pequeño y he jugado en el patio."
    ],
    correctIndex: 1,
    explanationAm: "Ճիշտ է երկրորդ տարբերակը: Մանկության երկարատև նկարագրությունների, սովորությունների և անցյալի վիճակի համար կիրառվում է Pretérito Imperfecto՝ «era» (ես էի), «vivía» (ապրում էի), «jugaba» (խաղում էի)։"
  },
  {
    id: 4,
    category: "PRETÉRITO INDEFINIDO (Անցյալ կատարյալ)",
    scenarioAm: "Դուք ցանկանում եք պատմել, որ երեկ տնից դուրս եկաք ժամը 9-ին և միանգամից նստեցիք ավտոբուս:",
    questionAm: "Ընտրեք կոնկրետ երեկվա ավարտված գործողության ճիշտ ձևը.",
    options: [
      "Ayer salía de casa a las nueve y cogía el autobús.",
      "Ayer he salido de casa a las nueve y he cogido el autobús.",
      "Ayer salí de casa a las nueve y cogí el autobús."
    ],
    correctIndex: 2,
    explanationAm: "Ճիշտ է երրորդ տարբերակը («salí» և «cogí»)։ Քանի որ նշված է «Ayer» (երեկ), մենք օգտագործում ենք Pretérito Indefinido (անցյալ կատարյալ ժամանակ)` կոնկրետ ավարտված, հաջորդական գործողություններ արտահայտելու համար:"
  },
  {
    id: 5,
    category: "PLUSCUAMPERFECTO (Վաղակատար անցյալ)",
    scenarioAm: "Դուք պատմում եք, որ երբ հասաք կայարան, գնացքն արդեն հեռացել էր (այսինքն՝ գնացքի մեկնելը ավելի շուտ էր եղել, քան ձեր հասնելը)։",
    questionAm: "Ո՞րն է ճիշտ տարբերակը.",
    options: [
      "Cuando llegué a la estación, el tren ya había salido.",
      "Cuando llegaría a la estación, el tren ya saldría.",
      "Cuando he llegado a la estación, el tren ya ha salido."
    ],
    correctIndex: 0,
    explanationAm: "Ճիշտ է առաջին տարբերակը: «Había salido»-ն Pluscuamperfecto (վաղակատար անցյալ) է, որն օգտագործվում է ցույց տալու համար այն գործողությունը, որն արդեն կատարվել էր մինչև մյուս անցյալ գործողությունը («llegué» - հասա)։"
  },
  {
    id: 6,
    category: "FUTURO SIMPLE (Ապառնի)",
    scenarioAm: "Իսպանացի զբոսաշրջիկներին հայտնում եք ձեր ծրագրերի մասին՝ «Վաղը ես կայցելեմ թանգարաններ և կփորձեմ ավանդական հայկական ուտեստներ»։",
    questionAm: "Ինչպե՞ս կթարգմանեք սա.",
    options: [
      "Mañana visito museos y pruebo comida típica armenia.",
      "Mañana visitaré museos y probaré comida típica armenia.",
      "Mañana visitaba museos y probaba comida típica armenia."
    ],
    correctIndex: 1,
    explanationAm: "Ճիշտ է երկրորդ տարբերակը: Մենք օգտագործում ենք Futuro Simple (պարզ ապառնի)՝ «visitaré» (կայցելեմ) և «probaré» (կփորձեմ)՝ կանխատեսումների կամ վաղվա հստակ ծրագրերի համար:"
  },
  {
    id: 7,
    category: "FUTURO PERFECTO (Ապառնի վաղակատար)",
    scenarioAm: "Վստահությամբ ասում եք ընկերոջը, որ մինչև այս ճամփորդության ավարտը դուք արդեն սովորած կլինեք շատ նոր իսպաներեն բառեր:",
    questionAm: "Ո՞րն է ճիշտ իսպաներեն թարգմանությունը.",
    options: [
      "Para el final del viaje, habré aprendido muchas palabras nuevas.",
      "Para el final del viaje, aprenderé muchas palabras nuevas.",
      "Para el final del viaje, había aprendido muchas palabras nuevas."
    ],
    correctIndex: 0,
    explanationAm: "Ճիշտ է առաջին տարբերակը: «Habré aprendido»-ն Futuro Perfecto (ապառնի վաղակատար) է: Այն արտահայտում է ապագայում սպասվող գործողություն, որն արդեն ավարտված կլինի ապագայի մեկ այլ պահի դրությամբ («Para el final del viaje»):"
  },
  {
    id: 8,
    category: "CONVERSACIÓN (Խոսակցական)",
    scenarioAm: "Սրճարանում եք և ցանկանում եք քաղաքավարի ձևով պատվիրել մեկ գավաթ սուրճ, ընդ որում, ցանկանում եք օգտագործել առավել քաղաքավարի դիմելաձևը։",
    questionAm: "Ի՞նչ կասեք մատուցողին.",
    options: [
      "¡Oye! Dame un café rápido.",
      "Quisiera un café, por favor.",
      "Yo he querido un café hoy."
    ],
    correctIndex: 1,
    explanationAm: "Ճիշտ է երկրորդ տարբերակը: «Quisiera un café, por favor» (Կցանկանայի մեկ սուրճ, խնդրում եմ) իսպաներենում առավել քաղաքավարի և տարածված ձևն է սպասարկման ոլորտում պատվերներ տալու համար։ Առաջին տարբերակը չափազանց կոպիտ է, իսկ երրորդն անբնական է այս իրավիճակի համար։"
  }
];

export const basicGreetings = [
  { es: "¡Hola!", am: "Ողջո՛ւյն / Բարև՛" },
  { es: "¿Cómo estás?", am: "Ինչպե՞ս ես" },
  { es: "Buenos días", am: "Բարի լույս" },
  { es: "Buenas tardes", am: "Բարի կեսօր / Բարի երեկո (մինչև մթնելը)" },
  { es: "Buenas noches", am: "Բարի գիշեր" },
  { es: "Gracias", am: "Շնորհակալություն" },
  { es: "De nada", am: "Խնդրե՛մ / Չարժե" },
  { es: "Por favor", am: "Խնդրում եմ" },
  { es: "Mucho gusto", am: "Շատ հաճելի է" },
  { es: "Adiós", am: "Հաջողություն / Ցտեսություն" }
];
