/* Brusnik — curriculum: 6 levels, 12 tenses, theory + practice */
const TENSES = [
  {
    id: "present-simple",
    level: 1,
    title: "Present Simple",
    ru: "Простое настоящее",
    tagline: "«Я делаю это регулярно»",
    formula: "S + V1 / V-s",
    formulaNote: "he / she / it → глагол + -s",
    intro: "Present Simple — это про привычки, факты и всё, что происходит по расписанию. Время как будто смотрит на жизнь с высоты: не «прямо сейчас», а «вообще, всегда, обычно».",
    uses: [
      { title: "Привычки и рутина", text: "Регулярные действия и ежедневные ритуалы.", en: "I drink coffee every morning.", ru: "Я пью кофе каждое утро." },
      { title: "Факты и истины", text: "То, что верно всегда или почти всегда.", en: "Cats sleep a lot.", ru: "Кошки много спят." },
      { title: "Расписания", text: "Поезда, уроки, рейсы — по расписанию.", en: "The train leaves at 9:15.", ru: "Поезд отправляется в 9:15." },
      { title: "Чувства и состояния", text: "know, love, want, need, believe — обычно без Continuous.", en: "She knows the answer.", ru: "Она знает ответ." }
    ],
    markers: ["every day", "usually", "often", "always", "sometimes", "never", "on Mondays", "at 7 o'clock"],
    examples: [
      { sign: "+", en: "She works at a vet clinic.", ru: "Она работает в ветклинике." },
      { sign: "−", en: "They don't live in Moscow.", ru: "Они не живут в Москве." },
      { sign: "?", en: "Does he like sushi?", ru: "Он любит суши?" }
    ],
    mistakes: [
      { wrong: "She work here.", right: "She works here.", ru: "Она здесь работает.", why: "В 3-м лице единственного числа (he / she / it) добавляем -s." },
      { wrong: "He doesn't likes coffee.", right: "He doesn't like coffee.", ru: "Он не любит кофе.", why: "После doesn't глагол всегда в первой форме." },
      { wrong: "I am know the answer.", right: "I know the answer.", ru: "Я знаю ответ.", why: "know — глагол состояния, Continuous с ним не используется." }
    ],
    tip: "Если действие повторяется — Present Simple. Если происходит прямо сейчас — Present Continuous. Брусника проверяет: у тебя есть слово usually? Значит, Simple.",
    questions: [
      { type: "choice", prompt: "My sister ___ at a vet clinic.", ru: "Моя сестра работает в ветклинике.", options: ["works", "work", "is working", "worked"], answer: "works", explanation: "My sister = she, поэтому works. Present Simple для постоянного факта." },
      { type: "input", prompt: "They ___ (not / work) on Sundays.", ru: "Они не работают по воскресеньям.", answers: ["don't work", "do not work"], hint: "Отрицание с they в Present Simple.", explanation: "They → don't + V1. Полная форма: do not work." },
      { type: "choice", prompt: "___ your cat like fish?", ru: "Твоя кошка любит рыбу?", options: ["Does", "Do", "Is", "Are"], answer: "Does", explanation: "your cat = it → Does. После does смысловой глагол в V1: like." },
      { type: "order", prompt: "Собери предложение", ru: "Я обычно просыпаюсь в семь.", tokens: ["I", "usually", "wake up", "at seven"], answer: "I usually wake up at seven", explanation: "Наречие частоты usually стоит перед смысловым глаголом." },
      { type: "input", prompt: "Water ___ (boil) at 100 °C.", ru: "Вода кипит при 100 °C.", answers: ["boils"], hint: "Это научный факт. Water = it.", explanation: "Water = it → boil + -s = boils. Факт природы — Present Simple." },
      { type: "choice", prompt: "The film ___ at 8 pm.", ru: "Фильм начинается в 8 вечера.", options: ["starts", "start", "is starting", "started"], answer: "starts", explanation: "Расписание в будущем часто выражают через Present Simple: starts." }
    ]
  },
  {
    id: "present-continuous",
    level: 1,
    title: "Present Continuous",
    ru: "Настоящее длительное",
    tagline: "«Я делаю это прямо сейчас»",
    formula: "S + am / is / are + V-ing",
    formulaNote: "am → I; is → he / she / it; are → you / we / they",
    intro: "Present Continuous показывает действие в процессе: оно началось, идёт и ещё не закончилось. Это кадр из фильма, а не описание всего фильма.",
    uses: [
      { title: "Действие сейчас", text: "Происходит в момент речи.", en: "Look! The cat is sleeping.", ru: "Смотри! Кошка спит." },
      { title: "Временная ситуация", text: "Не навсегда, а на этот период.", en: "I'm living with friends this month.", ru: "В этом месяце я живу с друзьями." },
      { title: "Изменения", text: "Ситуация развивается прямо сейчас.", en: "Prices are rising.", ru: "Цены растут." },
      { title: "Договорённости", text: "Точно запланировано на ближайшее будущее.", en: "We're meeting at six.", ru: "Мы встречаемся в шесть." }
    ],
    markers: ["now", "right now", "at the moment", "currently", "these days", "Look!", "Listen!"],
    examples: [
      { sign: "+", en: "I am writing a message.", ru: "Я пишу сообщение." },
      { sign: "−", en: "She isn't sleeping.", ru: "Она не спит." },
      { sign: "?", en: "Are you listening?", ru: "Ты слушаешь?" }
    ],
    mistakes: [
      { wrong: "I am know the answer.", right: "I know the answer.", ru: "Я знаю ответ.", why: "know, love, want, need — глаголы состояния, для них обычно Present Simple." },
      { wrong: "She is run.", right: "She is running.", ru: "Она бежит.", why: "После am / is / are нужен глагол с -ing: is running." },
      { wrong: "He is always lose his keys.", right: "He is always losing his keys.", ru: "Он вечно теряет ключи.", why: "always + Continuous выражает раздражение, но глагол всё равно с -ing." }
    ],
    tip: "Слова now, at the moment — сигнал Continuous. Но если глагол про состояние (know, love, want), Брусника советует не использовать Continuous.",
    questions: [
      { type: "input", prompt: "Look! The cat ___ (chase) a fly.", ru: "Смотри! Кошка гоняется за мухой.", answers: ["is chasing"], hint: "Look! — сигнал действия прямо сейчас.", explanation: "The cat = it → is chasing. Действие происходит в момент речи." },
      { type: "choice", prompt: "I ___ to the gym these days.", ru: "В эти дни я хожу в зал.", options: ["am going", "go", "will go", "went"], answer: "am going", explanation: "these days — временная ситуация, поэтому Present Continuous." },
      { type: "input", prompt: "She ___ (not / sleep) right now.", ru: "Она не спит прямо сейчас.", answers: ["isn't sleeping", "is not sleeping"], hint: "Отрицание с she + be.", explanation: "She → is not sleeping. Сокращённо: isn't sleeping." },
      { type: "order", prompt: "Собери вопрос", ru: "Что ты делаешь?", tokens: ["What", "are", "you", "doing"], answer: "What are you doing", explanation: "Вопросительное слово + are + you + V-ing." },
      { type: "choice", prompt: "I ___ the answer.", ru: "Я знаю ответ.", options: ["know", "am knowing", "am know", "knowing"], answer: "know", explanation: "know — глагол состояния. Present Continuous с ним не употребляется." },
      { type: "choice", prompt: "We ___ friends tomorrow at six.", ru: "Завтра в шесть мы встречаемся с друзьями.", options: ["are meeting", "meet", "meeted", "will meeting"], answer: "are meeting", explanation: "Фиксированная договорённость на будущее → Present Continuous." }
    ]
  },
  {
    id: "past-simple",
    level: 2,
    title: "Past Simple",
    ru: "Простое прошедшее",
    tagline: "«Это случилось в прошлом»",
    formula: "S + V2",
    formulaNote: "did / didn't → глагол возвращается в V1",
    intro: "Past Simple — главный рассказчик о прошлом. Законченное действие, известное время, последовательность событий — всё сюда.",
    uses: [
      { title: "Завершённое действие", text: "Мы знаем, когда это было.", en: "We visited Grandma last Sunday.", ru: "Мы навестили бабушку в прошлое воскресенье." },
      { title: "Последовательность", text: "События идут одно за другим.", en: "He woke up, made coffee and left.", ru: "Он проснулся, сварил кофе и ушёл." },
      { title: "Привычки в прошлом", text: "Раньше делали регулярно, сейчас нет.", en: "I played football as a kid.", ru: "В детстве я играл в футбол." },
      { title: "Состояния в прошлом", text: "Чувства и факты в конкретный момент прошлого.", en: "I felt happy yesterday.", ru: "Вчера я чувствовал себя счастливым." }
    ],
    markers: ["yesterday", "last week", "two days ago", "in 2019", "when I was a child"],
    examples: [
      { sign: "+", en: "We visited Grandma last Sunday.", ru: "Мы навестили бабушку в прошлое воскресенье." },
      { sign: "−", en: "He didn't call.", ru: "Он не позвонил." },
      { sign: "?", en: "Did you see it?", ru: "Ты это видел?" }
    ],
    mistakes: [
      { wrong: "I didn't went there.", right: "I didn't go there.", ru: "Я туда не ходил.", why: "didn't забирает прошедшее время себе, поэтому go в V1." },
      { wrong: "Did you saw him?", right: "Did you see him?", ru: "Ты его видел?", why: "После did — только V1." },
      { wrong: "She buyed a new phone.", right: "She bought a new phone.", ru: "Она купила новый телефон.", why: "buy — неправильный глагол: buy — bought — bought." }
    ],
    tip: "V2 нужен в утверждении. В вопросе и отрицании did уже показывает прошлое, а глагол возвращается в первую форму.",
    questions: [
      { type: "input", prompt: "We ___ (visit) our grandma last Sunday.", ru: "Мы навестили бабушку в прошлое воскресенье.", answers: ["visited"], hint: "visit — правильный глагол.", explanation: "last Sunday — законченное прошлое. visit + -ed = visited." },
      { type: "choice", prompt: "She ___ the message.", ru: "Она не увидела сообщение.", options: ["didn't see", "didn't saw", "doesn't see", "not saw"], answer: "didn't see", explanation: "didn't + V1: didn't see." },
      { type: "choice", prompt: "___ you finish your homework?", ru: "Ты закончил домашнюю работу?", options: ["Did", "Do", "Were", "Have"], answer: "Did", explanation: "Вопрос о законченном прошлом: Did + you + V1." },
      { type: "order", prompt: "Собери предложение", ru: "Вчера мы ходили в кино.", tokens: ["We", "went", "to the cinema", "yesterday"], answer: "We went to the cinema yesterday", explanation: "Сначала действие, потом обстоятельство времени: We went to the cinema yesterday." },
      { type: "input", prompt: "He ___ (buy) a new phone two days ago.", ru: "Он купил новый телефон два дня назад.", answers: ["bought"], hint: "buy — неправильный глагол.", explanation: "two days ago → Past Simple. buy — bought — bought." },
      { type: "choice", prompt: "When I was a child, I ___ comics every day.", ru: "В детстве я каждый день читал комиксы.", options: ["read", "readed", "was reading", "have read"], answer: "read", explanation: "read — неизменяемая форма, но произносится /red/. Привычка в прошлом." }
    ]
  },
  {
    id: "future-simple",
    level: 2,
    title: "Future Simple & be going to",
    ru: "Простое будущее",
    tagline: "«Я сделаю это / я собираюсь»",
    formula: "S + will + V1 / S + am / is / are + going to + V1",
    formulas: [
      { label: "will", formula: "S + will + V1" },
      { label: "be going to", formula: "S + am / is / are + going to + V1" }
    ],
    formulaNote: "will — решение сейчас; going to — план или очевидность",
    intro: "В будущем есть два главных инструмента: will для спонтанных решений и обещаний, be going to для заранее продуманных планов и предсказаний по видимым признакам.",
    uses: [
      { title: "Спонтанное решение", text: "Решаем прямо в момент речи.", en: "The phone is ringing — I'll answer it!", ru: "Телефон звонит — я отвечу!" },
      { title: "Обещание и предложение", text: "Обещаем, предлагаем, помогаем.", en: "I'll help you with that.", ru: "Я помогу тебе с этим." },
      { title: "План или намерение", text: "Уже решили заранее.", en: "We're going to move next month.", ru: "Мы собираемся переехать в следующем месяце." },
      { title: "Предсказание по признакам", text: "Видим доказательство прямо сейчас.", en: "Look at those clouds! It's going to rain.", ru: "Посмотри на те тучи! Сейчас пойдёт дождь." }
    ],
    markers: ["tomorrow", "next week", "soon", "in 2030", "I think", "probably", "Look!"],
    examples: [
      { sign: "+", en: "I'll help you. / We're going to move.", ru: "Я помогу. / Мы собираемся переезжать." },
      { sign: "−", en: "She won't come. / He isn't going to stay.", ru: "Она не придёт. / Он не собирается оставаться." },
      { sign: "?", en: "Will you join us? / Are you going to study?", ru: "Ты к нам присоединишься? / Ты собираешься учиться?" }
    ],
    mistakes: [
      { wrong: "I will to go home.", right: "I will go home.", ru: "Я пойду домой.", why: "После will — только V1, без to." },
      { wrong: "She will come?", right: "Will she come?", ru: "Она придёт?", why: "В вопросе will выходит на первое место." },
      { wrong: "Look at the clouds! It will rain.", right: "Look at the clouds! It's going to rain.", ru: "Посмотри на тучи! Сейчас пойдёт дождь.", why: "Предсказание по видимому признаку → be going to." }
    ],
    tip: "Спонтанное решение — will. Заранее запланированное — be going to. А если есть точное время и договорённость, кошка напомнит про Present Continuous.",
    questions: [
      { type: "input", prompt: "I think it ___ (rain) tomorrow.", ru: "Думаю, завтра пойдёт дождь.", answers: ["will rain"], hint: "I think — мнение о будущем.", explanation: "Предсказание-мнение → will rain." },
      { type: "choice", prompt: "The phone is ringing! I ___ answer it.", ru: "Телефон звонит! Я отвечу.", options: ["will", "am going to", "am answering", "would"], answer: "will", explanation: "Решение принимается прямо сейчас, в момент речи → will." },
      { type: "input", prompt: "Look at those clouds! It ___ rain.", ru: "Посмотри на тучи! Сейчас пойдёт дождь.", answers: ["is going to"], hint: "Предсказание по видимым признакам.", explanation: "Видим тучи → be going to. It is going to rain." },
      { type: "input", prompt: "She ___ (not / come) to the party.", ru: "Она не придёт на вечеринку.", answers: ["won't come", "will not come"], hint: "Отрицание will.", explanation: "will not = won't. После него V1: won't come." },
      { type: "order", prompt: "Собери предложение", ru: "В следующем месяце мы собираемся переезжать.", tokens: ["We", "are going to", "move", "next month"], answer: "We are going to move next month", explanation: "be going to + V1: are going to move." },
      { type: "choice", prompt: "I promise I ___ help you.", ru: "Обещаю, я помогу тебе.", options: ["will", "am going to", "help", "do"], answer: "will", explanation: "Обещание — классическая функция will." }
    ]
  },
  {
    id: "past-continuous",
    level: 3,
    title: "Past Continuous",
    ru: "Прошедшее длительное",
    tagline: "«Я делал это в тот момент»",
    formula: "S + was / were + V-ing",
    formulaNote: "was → I / he / she / it; were → you / we / they",
    intro: "Past Continuous — это фон для истории. Действие уже шло, когда что-то другое его прервало или просто происходило рядом.",
    uses: [
      { title: "Прерванное действие", text: "Длилось, пока его не прервали.", en: "I was cooking when he called.", ru: "Я готовил, когда он позвонил." },
      { title: "Фон истории", text: "Атмосфера и обстоятельства.", en: "It was raining, and the cat was sleeping.", ru: "Шёл дождь, а кошка спала." },
      { title: "Параллельные действия", text: "Два процесса шли одновременно.", en: "While I was reading, she was drawing.", ru: "Пока я читал, она рисовала." },
      { title: "Временная ситуация", text: "Так было некоторое время в прошлом.", en: "They were staying at a hotel that week.", ru: "В ту неделю они жили в гостинице." }
    ],
    markers: ["while", "when", "at 8 pm yesterday", "all evening", "from 5 to 7"],
    examples: [
      { sign: "+", en: "They were watching a film at nine.", ru: "В девять они смотрели фильм." },
      { sign: "−", en: "I wasn't sleeping.", ru: "Я не спал." },
      { sign: "?", en: "What were you doing?", ru: "Что ты делал?" }
    ],
    mistakes: [
      { wrong: "I was cook.", right: "I was cooking.", ru: "Я готовил.", why: "После was / were нужен V-ing." },
      { wrong: "They was playing.", right: "They were playing.", ru: "Они играли.", why: "They → were." },
      { wrong: "While I cooked, she called.", right: "While I was cooking, she called.", ru: "Пока я готовил, она позвонила.", why: "Долгий фон после while → Past Continuous." }
    ],
    tip: "Долгое действие — Past Continuous, короткое, которое его прервало, — Past Simple. Брусника любит спать, когда что-то падает: was sleeping — упало.",
    questions: [
      { type: "input", prompt: "At 8 pm yesterday, I ___ (watch) a film.", ru: "Вчера в восемь вечера я смотрел фильм.", answers: ["was watching"], hint: "Действие в процессе в конкретный момент прошлого.", explanation: "I → was watching." },
      { type: "choice", prompt: "They ___ football when it started to rain.", ru: "Они играли в футбол, когда начался дождь.", options: ["were playing", "was playing", "played", "are playing"], answer: "were playing", explanation: "Долгий фон → Past Continuous. They → were playing." },
      { type: "order", prompt: "Собери предложение", ru: "Пока я читал, кошка спала.", tokens: ["While I was reading,", "the cat", "was sleeping"], answer: "While I was reading, the cat was sleeping", explanation: "Оба действия длились одновременно → Past Continuous в обеих частях: was reading, was sleeping." },
      { type: "input", prompt: "She ___ (not / listen) to music at seven.", ru: "В семь она не слушала музыку.", answers: ["wasn't listening", "was not listening"], hint: "Отрицание с she в Past Continuous.", explanation: "She → wasn't listening." },
      { type: "choice", prompt: "What ___ at 10 pm?", ru: "Что ты делал в 10 вечера?", options: ["were you doing", "did you do", "was you doing", "are you doing"], answer: "were you doing", explanation: "Вопрос к процессу в прошлом: What were you doing?" },
      { type: "choice", prompt: "I ___ when the phone rang.", ru: "Я готовил, когда зазвонил телефон.", options: ["was cooking", "cooked", "were cooking", "am cooking"], answer: "was cooking", explanation: "Процесс был прерван звонком: was cooking." }
    ]
  },
  {
    id: "present-perfect",
    level: 3,
    title: "Present Perfect",
    ru: "Настоящее совершённое",
    tagline: "«Прошлое важно сейчас»",
    formula: "S + have / has + V3",
    formulaNote: "have → I / you / we / they; has → he / she / it",
    intro: "Present Perfect соединяет прошлое и настоящее. Мы не говорим, когда именно это было, — нам важен опыт или результат, который виден сейчас.",
    uses: [
      { title: "Опыт", text: "Что-то случалось в жизни когда-либо.", en: "I have been to London.", ru: "Я бывал в Лондоне." },
      { title: "Результат сейчас", text: "Прошлое действие объясняет настоящее.", en: "I've lost my keys — I can't open the door.", ru: "Я потерял ключи — не могу открыть дверь." },
      { title: "Незаконченный период", text: "Период ещё не закончился: today, this week.", en: "I've done a lot today.", ru: "Я многое сделал сегодня." },
      { title: "С since и for", text: "Как долго длится состояние или ситуация.", en: "We have known each other since 2018.", ru: "Мы знакомы друг с другом с 2018 года." }
    ],
    markers: ["just", "already", "yet", "ever", "never", "since", "for", "recently", "so far", "this week"],
    examples: [
      { sign: "+", en: "I have fed the cat.", ru: "Я покормил кошку." },
      { sign: "−", en: "She hasn't finished.", ru: "Она не закончила." },
      { sign: "?", en: "Have you seen this film?", ru: "Ты видел этот фильм?" }
    ],
    mistakes: [
      { wrong: "I have saw it.", right: "I have seen it.", ru: "Я это видел.", why: "После have / has нужна третья форма: seen." },
      { wrong: "I have done it yesterday.", right: "I did it yesterday.", ru: "Я сделал это вчера.", why: "yesterday — законченное время, поэтому Past Simple." },
      { wrong: "She have been here.", right: "She has been here.", ru: "Она была здесь.", why: "She → has." }
    ],
    tip: "Present Perfect связывает прошлое с настоящим. Если есть yesterday или last week — это Past Simple. Брусника не путает хвост с лапой.",
    questions: [
      { type: "input", prompt: "I ___ (feed) the cat already.", ru: "Я уже покормил кошку.", answers: ["have fed"], hint: "already — сигнал Present Perfect.", explanation: "I → have + V3: have fed." },
      { type: "choice", prompt: "She ___ her homework yet.", ru: "Она ещё не сделала домашнюю работу.", options: ["hasn't finished", "didn't finish", "doesn't finish", "isn't finishing"], answer: "hasn't finished", explanation: "yet в значении «ещё не» → Present Perfect." },
      { type: "choice", prompt: "___ you ever ___ a Maine Coon?", ru: "Ты когда-нибудь видел мейн-куна?", options: ["Have / seen", "Did / see", "Have / saw", "Has / seen"], answer: "Have / seen", explanation: "ever — опыт → Have you ever seen…?" },
      { type: "input", prompt: "We ___ (know) each other since 2018.", ru: "Мы знакомы с 2018 года.", answers: ["have known"], hint: "know — глагол состояния, не Continuous.", explanation: "since 2018 → have known. Не have been knowing." },
      { type: "input", prompt: "He ___ (not / eat) today.", ru: "Он сегодня не ел.", answers: ["hasn't eaten", "has not eaten"], hint: "today — незаконченный период.", explanation: "He → has not eaten. Сокращённо: hasn't eaten." },
      { type: "choice", prompt: "I ___ my keys. I can't open the door.", ru: "Я потерял ключи. Не могу открыть дверь.", options: ["have lost", "lost", "lose", "was losing"], answer: "have lost", explanation: "Результат важен сейчас → Present Perfect: have lost." }
    ]
  },
  {
    id: "present-perfect-continuous",
    level: 4,
    title: "Present Perfect Continuous",
    ru: "Настоящее совершённое длительное",
    tagline: "«Я делаю это уже сколько-то времени»",
    formula: "S + have / has been + V-ing",
    formulaNote: "подчёркиваем процесс и его длительность",
    intro: "Это время отвечает на вопрос «как долго?» и показывает процесс, который начался раньше и всё ещё продолжается — или только что закончился, оставив видимый результат.",
    uses: [
      { title: "Длительность до сейчас", text: "Действие началось и продолжается.", en: "I've been studying for two hours.", ru: "Я учусь уже два часа." },
      { title: "Видимый результат", text: "Следы недавнего процесса.", en: "Her eyes are red — she's been crying.", ru: "У неё красные глаза — она плакала." },
      { title: "Акцент на процессе", text: "Важно не количество, а само течение.", en: "He's been fixing the bike all morning.", ru: "Он всё утро чинит велосипед." },
      { title: "How long", text: "Часто с вопросами о продолжительности.", en: "How long have you been learning English?", ru: "Как долго ты учишь английский?" }
    ],
    markers: ["for", "since", "all day", "lately", "recently", "how long"],
    examples: [
      { sign: "+", en: "They have been waiting since ten.", ru: "Они ждут с десяти." },
      { sign: "−", en: "He hasn't been sleeping well.", ru: "Он плохо спит в последнее время." },
      { sign: "?", en: "How long have you been learning English?", ru: "Как долго ты учишь английский?" }
    ],
    mistakes: [
      { wrong: "I have been know him for years.", right: "I have known him for years.", ru: "Я знаю его много лет.", why: "know — глагол состояния, Continuous не используется." },
      { wrong: "She has been work here.", right: "She has been working here.", ru: "Она работает здесь.", why: "После been нужен V-ing." },
      { wrong: "I am waiting for two hours.", right: "I have been waiting for two hours.", ru: "Я жду уже два часа.", why: "Длительность до настоящего → have been + V-ing." }
    ],
    tip: "Если важно, сколько длится действие до сейчас, — have been + V-ing. Если важен результат-количество — Present Perfect. Брусника считает часы сна: has been sleeping.",
    questions: [
      { type: "input", prompt: "I ___ (study) English for three years.", ru: "Я учу английский уже три года.", answers: ["have been studying"], hint: "for three years + процесс до сейчас.", explanation: "I → have been studying." },
      { type: "choice", prompt: "Her eyes are red. She ___.", ru: "У неё красные глаза. Она плакала.", options: ["has been crying", "cried", "cries", "is crying"], answer: "has been crying", explanation: "Видимый результат недавнего процесса → has been crying." },
      { type: "choice", prompt: "How long ___ here?", ru: "Как долго ты здесь стоишь?", options: ["have you been standing", "did you stand", "are you standing", "have you stood"], answer: "have you been standing", explanation: "How long + процесс до сейчас → have you been standing." },
      { type: "input", prompt: "He ___ (not / sleep) well lately.", ru: "В последнее время он плохо спит.", answers: ["hasn't been sleeping", "has not been sleeping"], hint: "lately + процесс.", explanation: "He → has not been sleeping." },
      { type: "choice", prompt: "She ___ here since morning.", ru: "Она сидит здесь с утра.", options: ["has been sitting", "sits", "is sitting", "sat"], answer: "has been sitting", explanation: "since morning + длительность до сейчас → has been sitting." },
      { type: "input", prompt: "They ___ (wait) for the bus for 20 minutes.", ru: "Они ждут автобус уже 20 минут.", answers: ["have been waiting"], hint: "for 20 minutes + всё ещё ждут.", explanation: "They → have been waiting." }
    ]
  },
  {
    id: "past-perfect",
    level: 4,
    title: "Past Perfect",
    ru: "Прошедшее совершённое",
    tagline: "«Прошлое в прошлом»",
    formula: "S + had + V3",
    formulaNote: "had одинаково для всех лиц",
    intro: "Past Perfect показывает, что одно прошлое событие случилось раньше другого. Это «прошлое в прошлом» — важный слой повествования.",
    uses: [
      { title: "Раньше другого прошлого", text: "Сначала одно, потом второе.", en: "The cat had eaten before we arrived.", ru: "Кошка поела до того, как мы пришли." },
      { title: "Причина прошлого", text: "Объясняет состояние в прошлом.", en: "I was tired because I hadn't slept.", ru: "Я устал, потому что не спал." },
      { title: "После before / after", text: "Порядок событий становится очевидным.", en: "After she had rested, she went out.", ru: "После того как она отдохнула, она вышла на улицу." },
      { title: "Косвенная речь", text: "Передаём слова, сказанные в прошлом.", en: "He said he had seen the film.", ru: "Он сказал, что видел этот фильм." }
    ],
    markers: ["by the time", "before", "after", "already", "just", "never", "when"],
    examples: [
      { sign: "+", en: "The cat had eaten before we arrived.", ru: "Кошка поела до того, как мы пришли." },
      { sign: "−", en: "She hadn't seen him before.", ru: "Она не видела его раньше." },
      { sign: "?", en: "Had you finished by six?", ru: "Ты закончил к шести?" }
    ],
    mistakes: [
      { wrong: "When I arrived, he already left.", right: "When I arrived, he had already left.", ru: "Когда я пришёл, он уже ушёл.", why: "Он ушёл раньше, чем я пришёл → Past Perfect." },
      { wrong: "I had went home.", right: "I had gone home.", ru: "Я уже ушёл домой.", why: "После had — V3: gone." },
      { wrong: "After she had came, we ate.", right: "After she had come, we ate.", ru: "После того как она пришла, мы поели.", why: "После had — V3: come." }
    ],
    tip: "Past Perfect — это прошлое в прошлом. Он показывает, что одно событие случилось раньше другого. Брусника уже поела до того, как ты открыл холодильник.",
    questions: [
      { type: "input", prompt: "When we arrived, the film ___ (already / start).", ru: "Когда мы пришли, фильм уже начался.", answers: ["had already started"], hint: "Фильм начался раньше нашего прихода.", explanation: "had already started — действие до другого прошлого." },
      { type: "choice", prompt: "She ___ the cat before she left.", ru: "Она покормила кошку перед уходом.", options: ["had fed", "has fed", "fed", "was feeding"], answer: "had fed", explanation: "before she left → действие ещё раньше: had fed." },
      { type: "input", prompt: "I ___ (not / see) him before that day.", ru: "Я не видел его до того дня.", answers: ["hadn't seen", "had not seen"], hint: "Отрицание had + V3.", explanation: "had not seen — опыт до момента в прошлом." },
      { type: "order", prompt: "Собери предложение", ru: "К тому времени, как мы пришли, кошка уже поела.", tokens: ["By the time", "we arrived,", "the cat", "had eaten"], answer: "By the time we arrived, the cat had eaten", explanation: "By the time + Past Simple, then Past Perfect." },
      { type: "input", prompt: "He ___ (go) home before I called.", ru: "Он ушёл домой до того, как я позвонил.", answers: ["had gone"], hint: "go — went — gone.", explanation: "Он ушёл раньше звонка → had gone." },
      { type: "choice", prompt: "After she ___ her homework, she went out.", ru: "После того как она сделала уроки, она вышла.", options: ["had done", "has done", "did", "does"], answer: "had done", explanation: "Сначала уроки, потом прогулка → had done." }
    ]
  },
  {
    id: "future-continuous",
    level: 5,
    title: "Future Continuous",
    ru: "Будущее длительное",
    tagline: "«В этот момент я буду делать…»",
    formula: "S + will be + V-ing",
    formulaNote: "will be одинаково для всех лиц",
    intro: "Future Continuous рисует будущий кадр: в определённый момент в будущем действие будет в процессе. Также он помогает вежливо спросить о планах.",
    uses: [
      { title: "Процесс в будущем", text: "В конкретный момент действие будет идти.", en: "At 8 pm I will be watching the match.", ru: "В восемь вечера я буду смотреть матч." },
      { title: "Ожидаемое событие", text: "По плану или естественному ходу.", en: "This time next week we'll be lying on the beach.", ru: "В это же время на следующей неделе мы будем лежать на пляже." },
      { title: "Вежливый вопрос", text: "Не давим, просто интересуемся планами.", en: "Will you be using the car tonight?", ru: "Ты будешь пользоваться машиной сегодня вечером?" },
      { title: "Фон будущего", text: "Что будет происходить, когда случится другое.", en: "While you are at work, the cat will be sleeping.", ru: "Пока ты на работе, кошка будет спать." }
    ],
    markers: ["at 8 pm tomorrow", "this time next week", "in the future", "while"],
    examples: [
      { sign: "+", en: "At 8 pm I will be watching the match.", ru: "В восемь я буду смотреть матч." },
      { sign: "−", en: "I won't be sleeping at ten.", ru: "В десять я не буду спать." },
      { sign: "?", en: "Will you be working tomorrow?", ru: "Ты будешь работать завтра?" }
    ],
    mistakes: [
      { wrong: "I will watching the match.", right: "I will be watching the match.", ru: "Я буду смотреть матч.", why: "Нужна связка will be + V-ing." },
      { wrong: "I will be watch the match.", right: "I will be watching the match.", ru: "Я буду смотреть матч.", why: "После be нужен V-ing." },
      { wrong: "At this time tomorrow I watch TV.", right: "At this time tomorrow I will be watching TV.", ru: "Завтра в это же время я буду смотреть телевизор.", why: "Процесс в конкретный будущий момент → Future Continuous." }
    ],
    tip: "Если в будущем есть момент времени и процесс — will be + V-ing. Брусника в это время будет спать, даже если ты позвонишь.",
    questions: [
      { type: "input", prompt: "At 8 pm tomorrow, I ___ (watch) the match.", ru: "Завтра в восемь вечера я буду смотреть матч.", answers: ["will be watching"], hint: "Конкретный момент + процесс.", explanation: "will be + watching." },
      { type: "choice", prompt: "This time next week, we ___ on the beach.", ru: "В это же время на следующей неделе мы будем лежать на пляже.", options: ["will be lying", "will lie", "are lying", "would lie"], answer: "will be lying", explanation: "Процесс в конкретный момент будущего → will be lying." },
      { type: "input", prompt: "She ___ (not / work) at 9 pm.", ru: "В девять вечера она не будет работать.", answers: ["won't be working", "will not be working"], hint: "Отрицание will not be + V-ing.", explanation: "won't be working." },
      { type: "order", prompt: "Собери вопрос", ru: "Ты будешь работать завтра?", tokens: ["Will", "you", "be working", "tomorrow"], answer: "Will you be working tomorrow", explanation: "Will + you + be + V-ing." },
      { type: "choice", prompt: "Don't call at seven — I ___ dinner.", ru: "Не звони в семь — я буду ужинать.", options: ["will be having", "will have", "am having", "have"], answer: "will be having", explanation: "В семь процесс будет идти → will be having." },
      { type: "input", prompt: "While you are at work, the cat ___ (sleep).", ru: "Пока ты на работе, кошка будет спать.", answers: ["will be sleeping"], hint: "Процесс в будущем.", explanation: "will be sleeping — кошачий план на день." }
    ]
  },
  {
    id: "past-perfect-continuous",
    level: 5,
    title: "Past Perfect Continuous",
    ru: "Прошедшее совершённое длительное",
    tagline: "«Я делал это уже какое-то время до…»",
    formula: "S + had been + V-ing",
    formulaNote: "подчёркиваем длительность до события в прошлом",
    intro: "Past Perfect Continuous — это длительность перед прошлым событием. Действие началось раньше, шло какое-то время и либо продолжалось к тому моменту, либо только что закончилось.",
    uses: [
      { title: "Длительность до прошлого", text: "Сколько времени длилось к моменту в прошлом.", en: "She had been waiting for an hour when the bus came.", ru: "Она ждала уже час, когда пришёл автобус." },
      { title: "Причина прошлого", text: "Объясняет состояние или результат.", en: "The ground was wet because it had been raining.", ru: "Земля была мокрая, потому что шёл дождь." },
      { title: "Акцент на процессе", text: "Важно, как долго и непрерывно.", en: "They had been cooking all day.", ru: "Они готовили весь день." },
      { title: "Перед другим прошлым", text: "Процесс до второго события.", en: "He had been feeling unwell before the trip.", ru: "Он плохо себя чувствовал перед поездкой." }
    ],
    markers: ["for", "since", "all day", "before", "when", "by the time"],
    examples: [
      { sign: "+", en: "She had been waiting for an hour when the bus came.", ru: "Она ждала уже час, когда пришёл автобус." },
      { sign: "−", en: "He hadn't been feeling well.", ru: "Он плохо себя чувствовал." },
      { sign: "?", en: "Had you been studying?", ru: "Ты учился до этого?" }
    ],
    mistakes: [
      { wrong: "I had been wait for an hour.", right: "I had been waiting for an hour.", ru: "Я ждал уже час.", why: "После been нужен V-ing." },
      { wrong: "She had been knowing him.", right: "She had known him.", ru: "Она знала его.", why: "know — глагол состояния, Continuous не используется." },
      { wrong: "I was waiting for an hour when the bus came.", right: "I had been waiting for an hour when the bus came.", ru: "Я ждал уже час, когда пришёл автобус.", why: "Длительность до прошлого события → had been + V-ing." }
    ],
    tip: "Как Present Perfect Continuous, но действие длилось до определённого момента в прошлом. Брусника ждала корм два часа — и это было до твоего прихода.",
    questions: [
      { type: "input", prompt: "She ___ (wait) for an hour when the bus arrived.", ru: "Она ждала уже час, когда пришёл автобус.", answers: ["had been waiting"], hint: "Длительность до момента в прошлом.", explanation: "had been + waiting." },
      { type: "choice", prompt: "They ___ all day before the guests came.", ru: "Они готовили весь день до прихода гостей.", options: ["had been cooking", "have been cooking", "were cooking", "cooked"], answer: "had been cooking", explanation: "all day + before the guests came → had been cooking." },
      { type: "input", prompt: "He ___ (not / feel) well for days before the trip.", ru: "Он плохо чувствовал себя несколько дней до поездки.", answers: ["hadn't been feeling", "had not been feeling"], hint: "Отрицание had not been + V-ing.", explanation: "hadn't been feeling." },
      { type: "input", prompt: "The ground was wet because it ___ (rain).", ru: "Земля была мокрая, потому что шёл дождь.", answers: ["had been raining"], hint: "Причина состояния в прошлом.", explanation: "Дождь шёл до того, как земля стала мокрой → had been raining." },
      { type: "order", prompt: "Собери предложение", ru: "К тому времени, как мы встретились, она училась два часа.", tokens: ["By the time", "we met,", "she", "had been studying", "for two hours"], answer: "By the time we met, she had been studying for two hours", explanation: "By the time + Past Simple, then had been + V-ing." },
      { type: "choice", prompt: "I ___ for the cat for hours before I found her.", ru: "Я искал кошку несколько часов, прежде чем нашёл.", options: ["had been looking", "looked", "have been looking", "was looking"], answer: "had been looking", explanation: "Длительность до другого прошлого действия → had been looking." }
    ]
  },
  {
    id: "future-perfect",
    level: 6,
    title: "Future Perfect",
    ru: "Будущее совершённое",
    tagline: "«К этому моменту я уже сделаю»",
    formula: "S + will have + V3",
    formulaNote: "will have одинаково для всех лиц",
    intro: "Future Perfect смотрит на будущее и говорит: к определённому моменту действие уже будет завершено. Это язык дедлайнов и обещаний с датой.",
    uses: [
      { title: "Завершение к сроку", text: "К будущему моменту результат будет готов.", en: "I will have finished by six.", ru: "К шести я закончу." },
      { title: "Дедлайны", text: "Работа, проект, отчёт — к дате.", en: "We will have completed the project by 2030.", ru: "К 2030 году мы завершим проект." },
      { title: "До другого будущего", text: "Сначала завершим, потом случится другое.", en: "By the time you arrive, I will have cooked dinner.", ru: "К твоему приходу я уже приготовлю ужин." },
      { title: "Обещание с результатом", text: "Подчёркиваем, что точно успеем.", en: "She will have written the article by Friday.", ru: "К пятнице она напишет статью." }
    ],
    markers: ["by", "by then", "by the time", "before", "in two years"],
    examples: [
      { sign: "+", en: "I will have finished by six.", ru: "К шести я закончу." },
      { sign: "−", en: "She won't have arrived by then.", ru: "К тому времени она не приедет." },
      { sign: "?", en: "Will you have done it?", ru: "Ты это сделаешь к тому времени?" }
    ],
    mistakes: [
      { wrong: "I will have finish the report.", right: "I will have finished the report.", ru: "Я закончу отчёт.", why: "После will have — V3: finished." },
      { wrong: "By 2030 I will finish the project.", right: "By 2030 I will have finished the project.", ru: "К 2030 году я завершу проект.", why: "Завершение к будущему моменту → will have + V3." },
      { wrong: "I will have went home.", right: "I will have gone home.", ru: "Я уже уйду домой.", why: "go — went — gone; после have нужна V3." }
    ],
    tip: "Future Perfect — к моменту в будущем действие уже будет завершено. Брусника к твоему приходу уже будет спать на клавиатуре.",
    questions: [
      { type: "input", prompt: "I ___ (finish) the report by 6 pm.", ru: "Я закончу отчёт к шести вечера.", answers: ["will have finished"], hint: "by 6 pm + завершение.", explanation: "will have + finished." },
      { type: "choice", prompt: "By the time you arrive, I ___ dinner.", ru: "К твоему приходу я уже приготовлю ужин.", options: ["will have cooked", "will cook", "am cooking", "have cooked"], answer: "will have cooked", explanation: "К моменту в будущем ужин будет готов → will have cooked." },
      { type: "input", prompt: "She ___ (not / leave) by then.", ru: "К тому времени она не уйдёт.", answers: ["won't have left", "will not have left"], hint: "Отрицание will not have + V3.", explanation: "won't have left." },
      { type: "order", prompt: "Собери вопрос", ru: "Ты закончишь к пятнице?", tokens: ["Will", "you", "have finished", "by Friday"], answer: "Will you have finished by Friday", explanation: "Will + you + have + V3." },
      { type: "input", prompt: "In ten years, he ___ (build) his dream house.", ru: "Через десять лет он построит дом мечты.", answers: ["will have built"], hint: "К будущему моменту результат.", explanation: "will have built." },
      { type: "choice", prompt: "By 2030, we ___ this project.", ru: "К 2030 году мы завершим этот проект.", options: ["will have completed", "will complete", "complete", "have completed"], answer: "will have completed", explanation: "By 2030 + завершение → will have completed." }
    ]
  },
  {
    id: "future-perfect-continuous",
    level: 6,
    title: "Future Perfect Continuous",
    ru: "Будущее совершённое длительное",
    tagline: "«К этому моменту я буду делать это уже долго»",
    formula: "S + will have been + V-ing",
    formulaNote: "самая длинная конструкция — для рекордов длительности",
    intro: "Future Perfect Continuous подчёркивает, как долго действие будет длиться к определённому моменту в будущем. Используется реже, но звучит очень эффектно.",
    uses: [
      { title: "Длительность к будущему", text: "Сколько будет длиться к моменту X.", en: "By June, I will have been learning English for five years.", ru: "К июню я буду учить английский уже пять лет." },
      { title: "Рекорды и стаж", text: "Опыт работы, учёбы, жизни где-то.", en: "Next month, she will have been working here for ten years.", ru: "В следующем месяце она будет работать здесь уже десять лет." },
      { title: "Причина будущего результата", text: "Процесс объяснит состояние.", en: "By 8 pm, they will have been playing for three hours.", ru: "К восьми вечера они будут играть уже три часа." },
      { title: "Эмоциональный акцент", text: "Смотри, как долго это уже будет тянуться!", en: "By the time the cat wakes up, I will have been working for two hours.", ru: "К тому времени, как кошка проснётся, я буду работать уже два часа." }
    ],
    markers: ["by ... for", "by the time ...", "for five years", "next month"],
    examples: [
      { sign: "+", en: "By June, I will have been learning English for five years.", ru: "К июню я буду учить английский уже пять лет." },
      { sign: "−", en: "She won't have been working here long.", ru: "Она не будет работать здесь долго к тому моменту." },
      { sign: "?", en: "Will you have been waiting long?", ru: "Ты будешь ждать уже долго?" }
    ],
    mistakes: [
      { wrong: "I will have been learn English.", right: "I will have been learning English.", ru: "Я буду учить английский.", why: "После been нужен V-ing." },
      { wrong: "By June, I will learn English for five years.", right: "By June, I will have been learning English for five years.", ru: "К июню я буду учить английский уже пять лет.", why: "Длительность к будущему моменту → will have been + V-ing." },
      { wrong: "I will have been known him for years.", right: "I will have known him for years.", ru: "Я буду знать его много лет.", why: "know — глагол состояния; Continuous не нужен." }
    ],
    tip: "Самый длинный из времён. Используй, когда важно, сколько действие будет длиться к будущему моменту. Брусника к этому времени будет спать уже восемь часов.",
    questions: [
      { type: "input", prompt: "By June, I ___ (learn) English for five years.", ru: "К июню я буду учить английский уже пять лет.", answers: ["will have been learning"], hint: "by June + for five years.", explanation: "will have been + learning." },
      { type: "choice", prompt: "Next month, she ___ for this company for ten years.", ru: "В следующем месяце она будет работать в этой компании уже десять лет.", options: ["will have been working", "will work", "will have worked", "works"], answer: "will have been working", explanation: "Длительность к будущему моменту → will have been working." },
      { type: "input", prompt: "By 8 pm, they ___ (play) for three hours.", ru: "К восьми вечера они будут играть уже три часа.", answers: ["will have been playing"], hint: "By 8 pm + for three hours.", explanation: "will have been playing." },
      { type: "order", prompt: "Собери вопрос", ru: "Ты будешь ждать уже долго?", tokens: ["Will", "you", "have been waiting", "long"], answer: "Will you have been waiting long", explanation: "Will + you + have been + V-ing." },
      { type: "input", prompt: "He ___ (not / study) for long when the exam starts.", ru: "К началу экзамена он будет учиться недолго.", answers: ["won't have been studying", "will not have been studying"], hint: "Отрицание will not have been + V-ing.", explanation: "won't have been studying." },
      { type: "choice", prompt: "By the time the cat wakes up, I ___ for two hours.", ru: "К тому времени, как кошка проснётся, я буду работать уже два часа.", options: ["will have been working", "will work", "will have worked", "am working"], answer: "will have been working", explanation: "Длительность к моменту будущего → will have been working." }
    ]
  }
];

const LEVELS = [
  {
    id: 1,
    title: "Первые лапки",
    cefr: "A1",
    subtitle: "Настоящее время",
    desc: "Привычки, факты и действия прямо сейчас. Учимся чувствовать разницу между Simple и Continuous.",
    accent: "#F2A03B",
    tenses: ["present-simple", "present-continuous"],
    exam: [
      { type: "choice", prompt: "She usually ___ to work by metro.", ru: "Она обычно ездит на работу на метро.", options: ["goes", "is going", "went", "go"], answer: "goes", explanation: "usually → Present Simple. She → goes." },
      { type: "input", prompt: "Listen! Someone ___ (sing) in the next room.", ru: "Слушай! Кто-то поёт в соседней комнате.", answers: ["is singing"], explanation: "Listen! → действие сейчас, is singing." },
      { type: "choice", prompt: "I ___ this word now.", ru: "Я понимаю это слово сейчас.", options: ["understand", "am understanding", "am understand", "understands"], answer: "understand", explanation: "understand — глагол состояния, Present Simple." },
      { type: "input", prompt: "He ___ (not / like) spicy food.", ru: "Он не любит острую еду.", answers: ["doesn't like", "does not like"], explanation: "He → doesn't + like." },
      { type: "order", prompt: "Собери вопрос", ru: "Ты идёшь с нами?", tokens: ["Are", "you", "coming", "with us"], answer: "Are you coming with us", explanation: "Are + you + coming…? Действие сейчас или договорённость." },
      { type: "choice", prompt: "The train ___ at 7:30.", ru: "Поезд отправляется в 7:30.", options: ["leaves", "is leaving", "leave", "left"], answer: "leaves", explanation: "Расписание → Present Simple: leaves." }
    ]
  },
  {
    id: 2,
    title: "Хвост в прошлом",
    cefr: "A1–A2",
    subtitle: "Прошлое и планы",
    desc: "Рассказываем, что было, и строим планы на будущее. Will, going to и Past Simple в одном уровне.",
    accent: "#E8681F",
    tenses: ["past-simple", "future-simple"],
    exam: [
      { type: "input", prompt: "We ___ (go) to the lake last weekend.", ru: "В прошлые выходные мы ездили на озеро.", answers: ["went"], explanation: "last weekend → Past Simple. go → went." },
      { type: "choice", prompt: "I think she ___ the exam.", ru: "Думаю, она сдаст экзамен.", options: ["will pass", "passes", "is passing", "passed"], answer: "will pass", explanation: "I think + предсказание → will pass." },
      { type: "input", prompt: "They ___ (not / come) to the party yesterday.", ru: "Вчера они не пришли на вечеринку.", answers: ["didn't come", "did not come"], explanation: "yesterday + отрицание → didn't come." },
      { type: "choice", prompt: "Look at the sky! It ___.", ru: "Посмотри на небо! Сейчас пойдёт снег.", options: ["is going to snow", "snows", "will snow", "snowed"], answer: "is going to snow", explanation: "Видимый признак → be going to." },
      { type: "order", prompt: "Собери вопрос", ru: "Ты видел кошку?", tokens: ["Did", "you", "see", "the cat"], answer: "Did you see the cat", explanation: "Did + you + V1." },
      { type: "input", prompt: "I promise I ___ (call) you tomorrow.", ru: "Обещаю, я позвоню тебе завтра.", answers: ["will call"], explanation: "Обещание → will call." }
    ]
  },
  {
    id: 3,
    title: "Мур в моменте",
    cefr: "A2",
    subtitle: "Фон и опыт",
    desc: "Действия в процессе в прошлом и опыт, который важен сейчас. Past Continuous встречает Present Perfect.",
    accent: "#D9552B",
    tenses: ["past-continuous", "present-perfect"],
    exam: [
      { type: "input", prompt: "At 9 pm yesterday, I ___ (read) a book.", ru: "Вчера в девять вечера я читал книгу.", answers: ["was reading"], explanation: "Конкретный момент в прошлом + процесс → was reading." },
      { type: "choice", prompt: "She ___ already ___ her keys.", ru: "Она уже потеряла ключи.", options: ["has / lost", "have / lost", "did / lose", "was / losing"], answer: "has / lost", explanation: "already + результат сейчас → has lost." },
      { type: "input", prompt: "They ___ (not / sleep) when we came in.", ru: "Они не спали, когда мы вошли.", answers: ["weren't sleeping", "were not sleeping"], explanation: "Фон в прошлом → weren't sleeping." },
      { type: "choice", prompt: "I ___ to Paris in 2019.", ru: "Я был в Париже в 2019 году.", options: ["was", "have been", "were", "have gone"], answer: "was", explanation: "in 2019 — законченное время → Past Simple: was." },
      { type: "input", prompt: "He ___ (live) here since 2020.", ru: "Он живёт здесь с 2020 года.", answers: ["has lived"], explanation: "since 2020 + состояние → has lived." },
      { type: "choice", prompt: "While the cat ___ on the sofa, the dog stole her food.", ru: "Пока кошка спала на диване, собака украла её еду.", options: ["was sleeping", "slept", "has slept", "had slept"], answer: "was sleeping", explanation: "Долгий фон с while → was sleeping." }
    ]
  },
  {
    id: 4,
    title: "Связь времён",
    cefr: "B1",
    subtitle: "Длительность и предпрошлое",
    desc: "Показываем, как долго длится действие, и что случилось раньше другого события в прошлом.",
    accent: "#C24A0E",
    tenses: ["present-perfect-continuous", "past-perfect"],
    exam: [
      { type: "input", prompt: "I ___ (wait) for you for two hours!", ru: "Я жду тебя уже два часа!", answers: ["have been waiting"], explanation: "for two hours + процесс до сейчас → have been waiting." },
      { type: "choice", prompt: "When I arrived, she ___ already ___.", ru: "Когда я пришёл, она уже ушла.", options: ["had / left", "has / left", "was / leaving", "did / leave"], answer: "had / left", explanation: "Ушла раньше моего прихода → had left." },
      { type: "input", prompt: "The cat ___ (eat) all the food before we came.", ru: "Кошка съела всю еду до нашего прихода.", answers: ["had eaten"], explanation: "Действие до другого прошлого → had eaten." },
      { type: "choice", prompt: "How long ___ English?", ru: "Как долго ты учишь английский?", options: ["have you been learning", "are you learning", "did you learn", "you have been learning"], answer: "have you been learning", explanation: "How long + процесс до сейчас → have you been learning." },
      { type: "input", prompt: "She ___ (not / finish) the report before the meeting.", ru: "Она не закончила отчёт до встречи.", answers: ["hadn't finished", "had not finished"], explanation: "До встречи в прошлом → hadn't finished." },
      { type: "choice", prompt: "His eyes are red — he ___.", ru: "У него красные глаза — он плакал.", options: ["has been crying", "cried", "had cried", "is crying"], answer: "has been crying", explanation: "Видимый результат недавнего процесса → has been crying." }
    ]
  },
  {
    id: 5,
    title: "Кошка-стратег",
    cefr: "B1–B2",
    subtitle: "Будущее в процессе",
    desc: "Процессы в будущем и длительность до события в прошлом. Учимся управлять временем как настоящий стратег.",
    accent: "#A83A12",
    tenses: ["future-continuous", "past-perfect-continuous"],
    exam: [
      { type: "input", prompt: "At this time tomorrow, I ___ (fly) to Sochi.", ru: "Завтра в это время я буду лететь в Сочи.", answers: ["will be flying"], explanation: "Процесс в конкретный будущий момент → will be flying." },
      { type: "choice", prompt: "She ___ for three hours before the guests arrived.", ru: "Она готовила три часа до прихода гостей.", options: ["had been cooking", "has been cooking", "was cooking", "cooked"], answer: "had been cooking", explanation: "Длительность до прошлого → had been cooking." },
      { type: "input", prompt: "They ___ (not / work) at 10 pm tomorrow.", ru: "Завтра в 22:00 они не будут работать.", answers: ["won't be working", "will not be working"], explanation: "Отрицание Future Continuous → won't be working." },
      { type: "choice", prompt: "The ground was wet because it ___.", ru: "Земля была мокрая, потому что шёл дождь.", options: ["had been raining", "has been raining", "rained", "was raining"], answer: "had been raining", explanation: "Причина состояния в прошлом → had been raining." },
      { type: "input", prompt: "Don't call at eight — we ___ (have) dinner.", ru: "Не звони в восемь — мы будем ужинать.", answers: ["will be having"], explanation: "Процесс в будущем → will be having." },
      { type: "order", prompt: "Собери вопрос", ru: "Она долго ждала?", tokens: ["Had", "she", "been waiting", "long"], answer: "Had she been waiting long", explanation: "Had + she + been + V-ing." }
    ]
  },
  {
    id: 6,
    title: "Профессор Брусника",
    cefr: "B2",
    subtitle: "Финиш и рекорды",
    desc: "Завершение к будущему моменту и максимальная длительность. Самые длинные конструкции — под присмотром Брусники.",
    accent: "#7A2A0C",
    tenses: ["future-perfect", "future-perfect-continuous"],
    exam: [
      { type: "input", prompt: "By Friday, I ___ (write) the article.", ru: "К пятнице я напишу статью.", answers: ["will have written"], explanation: "By Friday + завершение → will have written." },
      { type: "choice", prompt: "By June, they ___ for a year.", ru: "К июню они будут встречаться уже год.", options: ["will have been dating", "will date", "will have dated", "are dating"], answer: "will have been dating", explanation: "Длительность к будущему → will have been dating." },
      { type: "input", prompt: "She ___ (not / arrive) by 6 pm.", ru: "К шести вечера она не приедет.", answers: ["won't have arrived", "will not have arrived"], explanation: "Отрицание Future Perfect → won't have arrived." },
      { type: "choice", prompt: "By the time you come home, I ___ for two hours.", ru: "К твоему приходу я буду готовить уже два часа.", options: ["will have been cooking", "will cook", "will have cooked", "am cooking"], answer: "will have been cooking", explanation: "Длительность к будущему моменту → will have been cooking." },
      { type: "order", prompt: "Собери вопрос", ru: "Ты закончишь проект?", tokens: ["Will", "you", "have finished", "the project"], answer: "Will you have finished the project", explanation: "Will + you + have + V3." },
      { type: "input", prompt: "By 2030, he ___ (live) in London for ten years.", ru: "К 2030 году он будет жить в Лондоне уже десять лет.", answers: ["will have been living"], explanation: "Длительность к будущему → will have been living." }
    ]
  }
];

const CAT_TIPS = [
  "Мяу! Если сомневаешься между временами, найди в предложении подсказку: now, yesterday, since, by the time.",
  "Брусника советует: учи неправильные глаголы тройками — V1, V2, V3. Так они запоминаются быстрее.",
  "Не бойся ошибаться. Даже Брусника иногда промахивается мимо миски.",
  "Повторяй по 10 минут каждый день — это эффективнее, чем два часа раз в неделю.",
  "В Present Perfect не нужен yesterday. Если время закончилось — это Past Simple.",
  "После did и didn't глагол всегда возвращается в первую форму. Волшебство, а не ошибка.",
  "Хочешь звучать увереннее? Проговаривай примеры вслух. Брусника одобряет.",
  "Слова for и since — лучшие друзья Perfect. for — сколько времени, since — с какого момента.",
  "Глаголы состояния (know, love, want) обычно не любят Continuous. Уважай их характер.",
  "Не забывай про -s в Present Simple с he, she, it. Это маленькая буква с большим характером.",
  "МЯУМЯУ! Короткая практика каждый день лучше, чем геройский рывок раз в неделю.",
  "УРРРР! Ошибка — это подсказка, что повторить. Брусника официально разрешает ошибаться."
];

const CAT_PLAYFUL = [
  "МЯУМЯУМЯУМЯУ",
  "УРРРРРРРР",
  "МУР-МУР-МУР-МУР",
  "МЯУ! МЯУ! МЯУ!",
  "МУР-МЯУ-МУР",
  "УРР-МУР-МУР",
  "ПРРРРР",
  "ПУРРРР",
  "МЯУ? МЯУ!",
  "МУРРРРР",
  "УРРРР-МЯУ",
  "ПУРРРР-МЯУ!"
];

const CAT_IDLE = [
  "Спокойно. Читаем предложение и ищем подсказку.",
  "МУР-МУР-МУР. Брусника уже прочитала.",
  "МЯУ! Время искать подсказку.",
  "УРРРР… Не спешим.",
  "Спокойно, я рядом.",
  "МЯУМЯУ! Читаем внимательно."
];

const CAT_TRANSLATE_IDLE = [
  "Переведи на английский. Время не подскажем.",
  "МЯУМЯУ! Переведи, а время откроется после проверки.",
  "УРРРР… Переводи. Время пока секрет.",
  "МУР-МУР. Сначала перевод, потом время."
];

const CAT_TRAINER_CHOICE = [
  "Выбери правильную форму. Не спеши.",
  "МЯУ! Выбирай форму — я подожду.",
  "УРРРР… Не спешим.",
  "МУР-МУР. Вспоминай тройку."
];

const CAT_TRAINER_WRITE = [
  "Напиши две формы. Вспоминай тройку.",
  "МЯУМЯУ! Пиши V2 и V3.",
  "МУР-МУР. Две формы, одна кошка.",
  "УРРРР! Покажи, что помнишь."
];

const CAT_CARDS_IDLE = [
  "Сначала вспомни две формы. Потом переверни.",
  "МУР-МУР. Вспомни V2 и V3.",
  "МЯУ! Переворачивай карточку.",
  "УРРРР… Сначала подумай."
];

const CAT_CARDS_FLIPPED = [
  "Ну как? Уже запомнил?",
  "МЯУ? Вспомнил?",
  "УРРРР! Проверяем память.",
  "ПУРРРР? Совпало?"
];

const CAT_PHOTOS = [
  { src: "assets/photos/brusnika-fish.webp", alt: "Брусника лежит рядом с игрушечной рыбой", caption: "С любимой рыбой", note: "Трофей всегда под лапой.", position: "50% 48%" },
  { src: "assets/photos/brusnika-face-original.webp", alt: "Брусника крупным планом", caption: "Портрет", note: "Взгляд, который выбирает время.", position: "50% 38%" },
  { src: "assets/photos/brusnika-tongue.webp", alt: "Брусника показала язык", caption: "Показала язык", note: "Так выглядит перемена.", position: "50% 42%" },
  { src: "assets/photos/brusnika-look.webp", alt: "Брусника смотрит вдаль", caption: "Взгляд вдаль", note: "Планирует следующую тему.", position: "50% 40%" },
  { src: "assets/photos/brusnika-ledge.webp", alt: "Брусника лежит на полке", caption: "Наблюдатель", note: "Контролирует прогресс.", position: "35% 52%" },
  { src: "assets/photos/brusnika-table.webp", alt: "Брусника стоит на столе", caption: "Поймала момент", note: "Даже язык высунула от усердия.", position: "50% 42%" }
];

const TRANSLATION_TASKS = [
  { tenseId: "present-simple", ru: "Она работает в ветклинике.", answers: ["She works at a vet clinic", "She works in a vet clinic"] },
  { tenseId: "present-simple", ru: "Они не работают по воскресеньям.", answers: ["They don't work on Sundays", "They do not work on Sundays"] },
  { tenseId: "present-continuous", ru: "Смотри! Кошка гоняется за мухой.", answers: ["Look! The cat is chasing a fly", "Look! The cat's chasing a fly"] },
  { tenseId: "present-continuous", ru: "Что ты делаешь?", answers: ["What are you doing"] },
  { tenseId: "past-simple", ru: "Вчера мы ходили в кино.", answers: ["We went to the cinema yesterday", "Yesterday we went to the cinema"] },
  { tenseId: "past-simple", ru: "Он не купил телефон.", answers: ["He didn't buy a phone", "He did not buy a phone", "He didn't buy the phone", "He did not buy the phone"] },
  { tenseId: "future-simple", ru: "Думаю, завтра пойдёт дождь.", answers: ["I think it will rain tomorrow", "I think it's going to rain tomorrow"] },
  { tenseId: "future-simple", ru: "Она не придёт на вечеринку.", answers: ["She won't come to the party", "She will not come to the party", "She isn't going to come to the party"] },
  { tenseId: "past-continuous", ru: "Вчера в восемь я смотрел фильм.", answers: ["At eight yesterday, I was watching a film", "Yesterday at eight I was watching a film", "I was watching a film at eight yesterday"] },
  { tenseId: "past-continuous", ru: "Они играли в футбол, когда начался дождь.", answers: ["They were playing football when it started to rain", "When it started to rain, they were playing football"] },
  { tenseId: "present-perfect", ru: "Я уже покормил кошку.", answers: ["I have already fed the cat", "I've already fed the cat"] },
  { tenseId: "present-perfect", ru: "Она ещё не закончила.", answers: ["She hasn't finished yet", "She has not finished yet"] },
  { tenseId: "present-perfect-continuous", ru: "Я учу английский уже три года.", answers: ["I have been learning English for three years", "I've been learning English for three years"] },
  { tenseId: "present-perfect-continuous", ru: "Как долго ты здесь стоишь?", answers: ["How long have you been standing here"] },
  { tenseId: "past-perfect", ru: "Когда мы пришли, фильм уже начался.", answers: ["When we arrived, the film had already started", "The film had already started when we arrived"] },
  { tenseId: "past-perfect", ru: "Она покормила кошку перед уходом.", answers: ["She had fed the cat before she left", "Before she left, she had fed the cat"] },
  { tenseId: "future-continuous", ru: "Завтра в восемь я буду смотреть матч.", answers: ["At eight tomorrow, I will be watching the match", "Tomorrow at eight I will be watching the match", "I will be watching the match at eight tomorrow"] },
  { tenseId: "future-continuous", ru: "Не звони в семь — я буду ужинать.", answers: ["Don't call at seven — I will be having dinner", "Do not call at seven — I will be having dinner"] },
  { tenseId: "past-perfect-continuous", ru: "Она ждала уже час, когда пришёл автобус.", answers: ["She had been waiting for an hour when the bus arrived", "When the bus arrived, she had been waiting for an hour"] },
  { tenseId: "past-perfect-continuous", ru: "Земля была мокрая, потому что шёл дождь.", answers: ["The ground was wet because it had been raining", "Because it had been raining, the ground was wet"] },
  { tenseId: "future-perfect", ru: "К шести я закончу отчёт.", answers: ["I will have finished the report by six", "I'll have finished the report by six"] },
  { tenseId: "future-perfect", ru: "К твоему приходу я уже приготовлю ужин.", answers: ["By the time you arrive, I will have cooked dinner", "I will have cooked dinner by the time you arrive"] },
  { tenseId: "future-perfect-continuous", ru: "К июню я буду учить английский уже пять лет.", answers: ["By June, I will have been learning English for five years", "I will have been learning English for five years by June"] },
  { tenseId: "future-perfect-continuous", ru: "К восьми они будут играть уже три часа.", answers: ["By eight, they will have been playing for three hours", "They will have been playing for three hours by eight"] }
];

const ACHIEVEMENTS = [
  { id: "first-lesson", title: "Первая лапка", desc: "Пройди первый урок", icon: "🐾", check: (s) => Object.keys(s.lessons).length >= 1 },
  { id: "perfect", title: "Идеальный мур", desc: "Пройди урок без ошибок", icon: "🏆", check: (s) => Object.values(s.lessons).some(l => l.best === l.total && l.total > 0) },
  { id: "five-lessons", title: "Пять шагов", desc: "Пройди 5 уроков", icon: "👣", check: (s) => Object.keys(s.lessons).length >= 5 },
  { id: "all-tenses", title: "Все времена", desc: "Пройди все 12 уроков", icon: "🕰️", check: (s) => Object.keys(s.lessons).length >= 12 },
  { id: "verbs-10", title: "Глагольный гурман", desc: "Выучи 10 неправильных глаголов", icon: "🐟", check: (s) => countKnown(s) >= 10 },
  { id: "verbs-50", title: "Рыжий лексикон", desc: "Выучи 50 неправильных глаголов", icon: "📚", check: (s) => countKnown(s) >= 50 },
  { id: "verbs-100", title: "Повелитель форм", desc: "Выучи 100 неправильных глаголов", icon: "👑", check: (s) => countKnown(s) >= 100 },
  { id: "half-way", title: "Половина пути", desc: "Пройди 6 уроков", icon: "🌗", check: (s) => Object.keys(s.lessons).length >= 6 },
  { id: "exam-all", title: "Все экзамены", desc: "Сдай экзамены всех 6 уровней", icon: "🎓", check: (s) => LEVELS.every((level) => s.exams[level.id] && s.exams[level.id].passed) },
  { id: "exam-ace", title: "Кошка-экзаменатор", desc: "Сдай экзамен уровня на 100%", icon: "🎓", check: (s) => Object.values(s.exams).some(e => e.best === e.total && e.total > 0) }
];

function countKnown(state) {
  return Object.values(state.verbs || {}).filter(v => v.status === "known").length;
}
