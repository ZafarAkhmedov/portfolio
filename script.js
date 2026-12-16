// Har bir qator: [o'zbekcha, ruscha, inglizcha]
const T = {
  pageTitle: ['Akhmedov Zafar — moliya tadqiqotchisi', 'Ахмедов Зафар — исследователь в сфере финансов', 'Akhmedov Zafar — finance researcher'],
  initials: ['AZ', 'АЗ', 'AZ'],
  shortName: ['Akhmedov Zafar', 'Ахмедов Зафар', 'Akhmedov Zafar'],
  name: ['Akhmedov Zafar<br>Kholmuminovich', 'Ахмедов Зафар<br>Холмуминович', 'Akhmedov Zafar<br>Kholmuminovich'],
  fullName: ['Akhmedov Zafar Kholmuminovich', 'Ахмедов Зафар Холмуминович', 'Akhmedov Zafar Kholmuminovich'],
  navAbout: ['Men haqimda', 'Обо мне', 'About'],
  navExp: ['Tajriba', 'Опыт', 'Experience'],
  navWorks: ['Ilmiy ishlar', 'Научные работы', 'Research'],
  navContact: ['Aloqa', 'Контакты', 'Contact'],
  getInTouch: ['Bog‘lanish', 'Связаться', 'Get in touch'],
  badge: ['Moliya tadqiqotchisi · Hisob palatasi yetakchi inspektori', 'Исследователь в сфере финансов · Ведущий инспектор Счётной палаты', 'Finance researcher · Lead inspector, Accounts Chamber'],
  heroLead: ['Soliq siyosati, yashirin iqtisodiyot va davlat aktivlarini boshqarish bo‘yicha tadqiqotchi. 2003-yildan soliq, iqtisodiy tahlil va moliya sohasida ishlayman.', 'Исследую налоговую политику, теневую экономику и управление государственными активами. С 2003 года работаю в сфере налогообложения, экономического анализа и финансов.', 'I research tax policy, the shadow economy and state asset management. I have worked in taxation, economic analysis and finance since 2003.'],
  myWorks: ['Ilmiy ishlarim', 'Мои научные работы', 'My research'],
  downloadCv: ['CV yuklab olish', 'Скачать CV', 'Download CV'],
  topic1: ['Soliq siyosati', 'Налоговая политика', 'Tax policy'],
  topic2: ['Yashirin iqtisodiyot', 'Теневая экономика', 'Shadow economy'],
  topic3: ['Davlat aktivlari auditi', 'Аудит госактивов', 'State asset audit'],
  latest: ['So‘nggi maqola (2026)', 'Последняя статья (2026)', 'Latest article (2026)'],
  latestTopic: ['Tadbirkorlik va soliq', 'Бизнес и налоги', 'Business and taxes'],
  aboutEyebrow: ['Men haqimda', 'Обо мне', 'About me'],
  aboutTitle: ['Soliq amaliyotidan ilmiy tahlilgacha', 'От налоговой практики к научному анализу', 'From tax practice to research'],
  aboutLead: ['Soliq ma’muriyatchiligi, valyuta nazorati, makroiqtisodiy tahlil va davlat auditi sohalarida ishlaganman. Tadqiqotlarimda yashirin iqtisodiyotni qisqartirish, soliq bazasini kengaytirish va tadbirkorlikni qo‘llab-quvvatlashni o‘rganaman.', 'Работал в сферах налогового администрирования, валютного контроля, макроэкономического анализа и государственного аудита. Изучаю пути сокращения теневой экономики, расширения налоговой базы и поддержки предпринимательства.', 'My background covers tax administration, currency control, macroeconomic analysis and public audit. My research looks at reducing the shadow economy, broadening the tax base and supporting entrepreneurship.'],
  eduLabel: ['Ta’lim', 'Образование', 'Education'],
  edu: ['Koreya universiteti — moliya va soliq siyosati magistri (2022–2023)<br>Davlat boshqaruvi akademiyasi — magistr (2017–2019)<br>Toshkent moliya instituti — bakalavr (1998–2002)', 'Университет Корё — магистр финансов и налоговой политики (2022–2023)<br>Академия государственного управления — магистр (2017–2019)<br>Ташкентский финансовый институт — бакалавр (1998–2002)', 'Korea University — Master’s in Finance and Tax Policy (2022–2023)<br>Academy of Public Administration — Master’s (2017–2019)<br>Tashkent Financial Institute — Bachelor’s (1998–2002)'],
  focusLabel: ['Ilmiy yo‘nalish', 'Научное направление', 'Research focus'],
  focus: ['Soliq siyosati, yashirin iqtisodiyot', 'Налоговая политика, теневая экономика', 'Tax policy, shadow economy'],
  langsLabel: ['Tillar', 'Языки', 'Languages'],
  langs: ['O‘zbek (ona tili), ingliz va rus (B2)', 'Узбекский (родной), английский и русский (B2)', 'Uzbek (native), English and Russian (B2)'],
  expEyebrow: ['Ish tajribasi', 'Опыт работы', 'Work experience'],
  job1Date: ['2026 — hozirgacha', '2026 — по настоящее время', '2026 — present'],
  job1Title: ['Yetakchi inspektor', 'Ведущий инспектор', 'Lead Inspector'],
  job1Text: ['O‘zbekiston Respublikasi Hisob palatasi · davlat ulushi 50% va undan yuqori yirik tashkilotlar auditi, davlat aktivlari boshqaruvi samaradorligini nazorat qilish.', 'Счётная палата Республики Узбекистан · аудит крупных организаций с долей государства 50% и выше, контроль эффективности управления государственными активами.', 'Accounts Chamber of the Republic of Uzbekistan · audits of large organisations with a state share of 50% or more, oversight of state asset management.'],
  job2Title: ['Moliya va xo‘jalik ishlari bo‘yicha direktor', 'Директор по финансово-хозяйственным вопросам', 'Director of Finance and Administration'],
  job2Text: ['Toshkentdagi Singapur menejmentni rivojlantirish instituti.', 'Сингапурский институт развития менеджмента в Ташкенте.', 'Management Development Institute of Singapore in Tashkent.'],
  job3Title: ['Boshqarma boshlig‘i', 'Начальник управления', 'Head of Department'],
  job3Text: ['Iqtisodiyot va moliya vazirligi · kichik va o‘rta biznes rivojlanishini tahlil qilish, 2030-yilgacha rivojlantirish strategiyasini ishlab chiqishda ishtirok.', 'Министерство экономики и финансов · анализ развития малого и среднего бизнеса, участие в разработке стратегии его развития до 2030 года.', 'Ministry of Economy and Finance · analysis of SME development, contribution to the SME development strategy to 2030.'],
  job4Title: ['Soliq xizmati va iqtisodiyot vazirliklarida rahbar lavozimlar', 'Руководящие должности в налоговой службе и министерствах', 'Leadership roles in the tax service and ministries'],
  job4Text: ['Mirobod tumani DSI boshlig‘i (2016–2019), Davlat soliq qo‘mitasida boshqarma boshlig‘i, Iqtisodiy taraqqiyot vazirligida boshqarma boshlig‘i.', 'Начальник налоговой инспекции Мирабадского района (2016–2019), начальник управления в Государственном налоговом комитете и Министерстве экономического развития.', 'Head of the Mirabad District Tax Inspectorate (2016–2019), head of department at the State Tax Committee and the Ministry of Economic Development.'],
  worksEyebrow: ['Ilmiy ishlar', 'Научные работы', 'Research'],
  worksTitle: ['Maqolalar va tezislar', 'Статьи и тезисы', 'Articles and conference papers'],
  all: ['Barchasi', 'Все', 'All'],
  articles: ['Maqolalar', 'Статьи', 'Articles'],
  papers: ['Tezislar', 'Тезисы', 'Papers'],
  article: ['Maqola', 'Статья', 'Article'],
  paper: ['Tezis', 'Тезис', 'Paper'],
  showAll: ['Barcha ishlarni ko‘rish', 'Смотреть все работы', 'View all works'],
  showLess: ['Yig‘ish', 'Свернуть', 'Show less'],
  thesis: ['Dissertatsiya', 'Диссертация', 'Thesis'],
  openDoi: ['Ishni ochish', 'Открыть работу', 'Open the work'],
  contactTitle: ['Hamkorlik uchun yozing', 'Напишите для сотрудничества', 'Let’s work together'],
  contactLead: ['Ilmiy hamkorlik, konferensiya taklifi yoki savollar bo‘yicha xabar qoldiring.', 'Оставьте сообщение о научном сотрудничестве, приглашении на конференцию или задайте вопрос.', 'Send a message about research collaboration, conference invitations or any questions.'],
  addrLabel: ['Manzil', 'Адрес', 'Location'],
  phoneLabel: ['Telefon', 'Телефон', 'Phone'],
  saveContact: ['Kontaktni saqlash', 'Сохранить контакт', 'Save contact'],
  qrTitle: ['Saytni telefonda oching', 'Откройте сайт на телефоне', 'Open the site on your phone'],
  qrText: ['Telefon kamerasini QR kodga qarating.', 'Наведите камеру телефона на QR-код.', 'Point your phone camera at the QR code.'],
  qrDownload: ['QR kodni yuklab olish', 'Скачать QR-код', 'Download the QR code'],
  addr: ['Toshkent, O‘zbekiston', 'Ташкент, Узбекистан', 'Tashkent, Uzbekistan'],
  fName: ['Ism', 'Имя', 'Name'],
  fMsg: ['Xabar', 'Сообщение', 'Message'],
  phName: ['Ismingiz', 'Ваше имя', 'Your name'],
  phEmail: ['Email manzilingiz', 'Ваш email', 'Your email'],
  phMsg: ['Xabaringiz matni', 'Текст сообщения', 'Your message'],
  send: ['Xabar yuborish', 'Отправить сообщение', 'Send message'],
  formNote: ['Tugma pochta dasturingizda tayyor xat ochadi.', 'Кнопка откроет готовое письмо в вашей почтовой программе.', 'The button opens a ready-made email in your mail app.'],
  mailSubject: ['Saytdan xabar', 'Сообщение с сайта', 'Message from the website'],
  statSince: ['yildan beri kasbiy faoliyat', 'начало профессиональной деятельности', 'in professional work since'],
  statArticles: ['ilmiy maqola', 'научных статей', 'journal articles'],
  statPapers: ['konferensiya tezisi', 'тезисов конференций', 'conference papers'],
  statDegrees: ['oliy ta’lim diplomi', 'диплома о высшем образовании', 'university degrees'],
  edu1: ['Koreya universiteti', 'Университет Корё', 'Korea University'],
  edu1Text: ['Magistr · moliya va soliq siyosati', 'Магистр · финансы и налоговая политика', 'Master’s · Finance and Tax Policy'],
  edu2: ['Prezident huzuridagi Davlat boshqaruvi akademiyasi', 'Академия государственного управления при Президенте', 'Academy of Public Administration under the President'],
  edu2Text: ['Magistr · davlat boshqaruvi', 'Магистр · государственное управление', 'Master’s · Public Administration'],
  edu3: ['Toshkent moliya instituti', 'Ташкентский финансовый институт', 'Tashkent Financial Institute'],
  edu3Text: ['Bakalavr · soliqlar va soliqqa tortish', 'Бакалавр · налоги и налогообложение', 'Bachelor’s · Taxes and Taxation'],
  expTitle: ['Davlat xizmati va boshqaruv', 'Государственная служба и управление', 'Public service and management'],
  navAwards: ['Yutuqlar', 'Достижения', 'Achievements'],
  awardsEyebrow: ['Yutuqlar va malaka', 'Достижения и квалификация', 'Achievements and training'],
  awardsTitle: ['Amaliy natijalar va e’tirof', 'Практические результаты и признание', 'Practical results and recognition'],
  impact1: ['2030-yilgacha kichik va o‘rta biznesni rivojlantirish strategiyasini ishlab chiqishda ishtirok etganman.', 'Участвовал в разработке стратегии развития малого и среднего бизнеса до 2030 года.', 'Contributed to the SME development strategy to 2030.'],
  impact2: ['Yashirin iqtisodiyotni baholash va soliq bazasini kengaytirish bo‘yicha joriy etilgan takliflar ishlab chiqilgan.', 'Разработал внедрённые предложения по оценке теневой экономики и расширению налоговой базы.', 'Developed implemented proposals on measuring the shadow economy and broadening the tax base.'],
  impact3: ['Davlat ishtirokidagi tashkilotlarda 10 dan ortiq audit va o‘rganish o‘tkazilgan.', 'Провёл более 10 аудитов и изучений в организациях с государственным участием.', 'Carried out more than 10 audits and reviews of organisations with state participation.'],
  honoursTitle: ['Mukofotlar', 'Награды', 'Awards'],
  coursesTitle: ['Tanlangan malaka oshirish kurslari', 'Избранные курсы повышения квалификации', 'Selected training'],
};

// [yil, o'zbekcha, ruscha, inglizcha]
const HONOURS = [
  [2023, 'Koreya universiteti va Korea Foundation: xalq diplomatiyasi qishki maktabida jamoaviy taqdimot uchun II o‘rin', 'Университет Корё и Korea Foundation: II место за командную презентацию в зимней школе публичной дипломатии', 'Korea University and Korea Foundation: second prize for team presentation, Public Diplomacy Winter School'],
  [2023, 'UNIDO ITPO Korea minnatdorchilik sertifikati — ICPI WEEK 2023', 'Благодарственный сертификат UNIDO ITPO Korea — ICPI WEEK 2023', 'Certificate of Appreciation, UNIDO ITPO Korea — ICPI WEEK 2023'],
  [2022, 'UNIDO ITPO Korea minnatdorchilik sertifikati — CPHI Korea 2022', 'Благодарственный сертификат UNIDO ITPO Korea — CPHI Korea 2022', 'Certificate of Appreciation, UNIDO ITPO Korea — CPHI Korea 2022'],
  [2018, 'Davlat boshqaruvi akademiyasi va BMTTD faxriy yorlig‘i — ilmiy ishlar tanlovi', 'Почётная грамота Академии госуправления и ПРООН — конкурс научных работ', 'Certificate of Honour, Academy of Public Administration and UNDP — research paper competition'],
  [2015, 'Davlat soliq qo‘mitasining Faxriy yorlig‘i', 'Почётная грамота Государственного налогового комитета', 'Certificate of Honour of the State Tax Committee'],
];

const COURSES = [
  [2026, '“AI Prompt Engineering” masofaviy o‘quv dasturi', 'Дистанционная программа «AI Prompt Engineering»', 'AI Prompt Engineering online programme'],
  [2025, 'Soliq siyosati: tamoyillar va amaliyot — Kavkaz, Markaziy Osiyo va Mo‘g‘uliston mintaqaviy markazi (Olmaota)', 'Налоговая политика: принципы и практика — Региональный центр для Кавказа, Центральной Азии и Монголии (Алматы)', 'Tax Policy: Principles and Practice — Caucasus, Central Asia and Mongolia Regional Center (Almaty)'],
  [2023, 'Davlat moliyasini boshqarish (PFMx) — Xalqaro valyuta jamg‘armasi', 'Управление государственными финансами (PFMx) — МВФ', 'Public Financial Management (PFMx) — IMF'],
  [2021, 'Moliyaviy dasturlash va siyosat: makroiqtisodiy tahlil — Xalqaro valyuta jamg‘armasi', 'Финансовое программирование и политика: макроэкономический анализ — МВФ', 'Financial Programming and Policy: Macroeconomic Analysis — IMF'],
  [2021, 'Resurslarga boy mamlakatlarda makroiqtisodiy boshqaruv — Xalqaro valyuta jamg‘armasi', 'Макроэкономическое управление в ресурсных странах — МВФ', 'Macroeconomic Management in Resource-Rich Countries — IMF'],
  [2019, 'Liderlikni rivojlantirish dasturi — KDI School (Janubiy Koreya)', 'Программа развития лидерства — KDI School (Южная Корея)', 'Leadership Development Program — KDI School (South Korea)'],
  [2013, 'Fiskal boshqaruv va islohotlar — KOICA (Janubiy Koreya)', 'Фискальное управление и реформы — KOICA (Южная Корея)', 'Fiscal Management and Reformation — KOICA (South Korea)'],
];

const inUz = ['o‘zbek tilida', 'на узбекском', 'in Uzbek'];
const inRu = ['rus tilida', 'на русском', 'in Russian'];
const inEn = ['ingliz tilida', 'на английском', 'in English'];
const econJournal = ['«Iqtisodiyot: tahlil va prognozlar» jurnali', 'Журнал «Экономика: анализ и прогнозы»', '“Economy: Analysis and Forecasts” journal'];
const shadowConf = ['Yashirin iqtisodiyotni kamaytirishda raqamlashtirishning ahamiyati — respublika konferensiyasi', 'Республиканская конференция о роли цифровизации в сокращении теневой экономики', 'National conference on digitalisation and the shadow economy'];
const same = (s) => [s, s, s];
const join = (names, tail) => names.map((n) => `${n} · ${tail}`);
const withVolume = (name, vol, no) => [`${name} · ${vol}-jild, №${no}`, `${name} · т. ${vol}, №${no}`, `${name} · Vol. ${vol}, No. ${no}`];
const pages = (range) => [`${range}-betlar`, `с. ${range}`, `pp. ${range}`];
const withPages = (names, range) => names.map((n, i) => `${n} · ${pages(range)[i]}`);

// Tartib: dastlabki to'rttasi bosh sahifada ko'rinadi
const WORKS = [
  { type: 'article', year: 2026, lang: inUz, title: ['Davlat budjeti daromadlarini shakllantirishda bilvosita soliqlarning o‘rni va ahamiyati', 'Роль и значение косвенных налогов в формировании доходов государственного бюджета', 'The role and importance of indirect taxes in forming state budget revenues'], source: ['D. Ibodova bilan hammualliflikda · «Moliyachi ma’lumotnomasi» · №11(179), 11–19-betlar', 'В соавторстве с Д. Ибодовой · «Moliyachi ma’lumotnomasi» · №11(179), с. 11–19', 'With D. Ibodova · Moliyachi ma’lumotnomasi · No. 11(179), pp. 11–19'] },
  { type: 'article', year: 2026, lang: inEn, title: same('Entrepreneurship-supporting tax mechanisms and regional economic development: evidence from Uzbekistan'), source: withVolume('Modern American Journal of Education and Learning · ISSN 2996-5128', 4, 3) },
  { type: 'article', year: 2026, lang: inEn, title: same('Factors influencing tax evasion among taxpayers in Uzbekistan: an empirical analysis'), source: withVolume('Modern American Journal of Business, Economics, and Entrepreneurship · ISSN 3067-7203', 2, 1) },
  { type: 'paper', year: 2026, lang: inUz, title: ['Ziyorat turizmi va hududiy rivojlanish: soliq mexanizmlari asosida barqaror iqtisodiy o‘sishni ta’minlash', 'Паломнический туризм и региональное развитие: обеспечение устойчивого экономического роста на основе налоговых механизмов', 'Pilgrimage tourism and regional development: sustaining economic growth through tax mechanisms'], source: withPages(['Xalqaro ilmiy-amaliy konferensiya to‘plami', 'Сборник международной научно-практической конференции', 'International research conference proceedings'], '14–20') },
  { type: 'article', year: 2022, lang: inUz, title: ['Internet savdo (elektron tijorat) sohasini soliqqa tortish va uni takomillashtirish masalalari', 'Налогообложение интернет-торговли (электронной коммерции) и вопросы его совершенствования', 'Taxation of online trade (e-commerce) and ways to improve it'], source: join(econJournal, '№1(17)') },
  { type: 'article', year: 2021, lang: inRu, url: 'https://doi.org/10.18334/tek.5.4.113690', title: ['Yashirin iqtisodiyotning mamlakat iqtisodiy xavfsizligiga ta’siri', 'Влияние теневой экономики на экономическую безопасность страны', 'The impact of the shadow economy on national economic security'], source: ['B. Isroilov va B. B. Ibragimov bilan hammualliflikda · «Tenevaya ekonomika» jurnali · 5-jild, №4', 'В соавторстве с Б. Исроиловым и Б. Б. Ибрагимовым · журнал «Теневая экономика» · т. 5, №4', 'With B. Isroilov and B. B. Ibragimov · Tenevaya Ekonomika (Shadow Economy) · Vol. 5, No. 4'] },
  { type: 'article', year: 2020, lang: inUz, title: ['Soliq tizimini raqamlashtirishning soliq yig‘iluvchanligiga ta’siri', 'Влияние цифровизации налоговой системы на собираемость налогов', 'The effect of tax system digitalisation on tax collection'], source: withPages(join(econJournal, '№7-8(11)'), '4–7') },
  { type: 'article', year: 2020, lang: inEn, title: same('Expanding the tax base through reducing the scale of the shadow economy in Uzbekistan'), source: withPages(join(same('International Journal of Advance Study and Research Work'), 'ISSN 2581-5997 · Special Issue ICROIRT-2020'), '99–108') },
  { type: 'article', year: 2018, lang: inUz, title: ['Davlat boshqaruvini modernizatsiyalashda elektron hukumatning o‘rni', 'Роль электронного правительства в модернизации государственного управления', 'The role of e-government in modernising public administration'], source: withPages(join(['«Jamiyat va boshqaruv» jurnali', 'Журнал «Общество и управление»', '“Society and Governance” journal'], '№2'), '201–211') },
  { type: 'paper', year: 2021, lang: inUz, title: ['O‘zbekistonda soliq yukining makroiqtisodiy ko‘rsatkichlarga ta’siri dinamikasi tahlili', 'Анализ динамики влияния налоговой нагрузки на макроэкономические показатели в Узбекистане', 'How the tax burden affects macroeconomic indicators in Uzbekistan over time'], source: withPages(shadowConf, '70–73') },
  { type: 'paper', year: 2021, lang: inUz, title: ['Iqtisodiyotni raqamlashtirish sharoitida naqdsiz to‘lovlarni kengaytirish orqali yashirin iqtisodiyotning oldini olish yo‘llari', 'Пути предотвращения теневой экономики через расширение безналичных платежей в условиях цифровизации', 'Curbing the shadow economy by expanding cashless payments in a digitalising economy'], source: withPages(shadowConf, '101–105') },
  { type: 'paper', year: 2020, lang: inUz, title: ['Soliq tizimini raqamlashtirishning soliq yig‘iluvchanligiga ta’siri', 'Влияние цифровизации налоговой системы на собираемость налогов', 'The effect of tax system digitalisation on tax collection'], source: withPages(['Davlat boshqaruvi akademiyasi, respublika konferensiyasi', 'Республиканская конференция, Академия государственного управления', 'National conference, Academy of Public Administration'], '420–424') },
  { type: 'paper', year: 2019, lang: inUz, title: ['O‘zbekiston soliq tizimida blokcheyn texnologiyalaridan foydalanishning afzalliklari', 'Преимущества использования технологии блокчейн в налоговой системе Узбекистана', 'Advantages of blockchain technology in Uzbekistan’s tax system'], source: withPages(['Davlat boshqaruvida raqamlashtirish — respublika konferensiyasi', 'Республиканская конференция «Цифровизация в государственном управлении»', 'National conference on digitalisation in public administration'], '3–7') },
  { type: 'paper', year: 2019, lang: inUz, title: ['Soliq siyosatini takomillashtirish konsepsiyasi: muammo va yechimlar', 'Концепция совершенствования налоговой политики: проблемы и решения', 'The concept for improving tax policy: problems and solutions'], source: withPages(['Respublika ilmiy onlayn konferensiyasi', 'Республиканская научная онлайн-конференция', 'National online research conference'], '51–55') },
  { type: 'paper', year: null, lang: inUz, title: ['Hududlarning iqtisodiy rivojlanishini ta’minlashda tadbirkorlikni qo‘llab-quvvatlashga qaratilgan soliq mexanizmlarini takomillashtirish', 'Совершенствование налоговых механизмов поддержки предпринимательства для экономического развития регионов', 'Improving tax mechanisms that support entrepreneurship for regional development'], source: join(['Xalqaro onlayn konferensiya', 'Международная онлайн-конференция', 'International online conference'], 'incop.org') },
  { type: 'paper', year: 2022, lang: inUz, title: ['Soliq salohiyatini baholash mamlakat soliq siyosati samaradorligini oshiradi', 'Оценка налогового потенциала повышает эффективность налоговой политики страны', 'Assessing tax potential improves the effectiveness of national tax policy'], source: withPages(['«O‘zbekistonning taraqqiyot strategiyasi» — respublika konferensiyasi', 'Республиканская конференция «Стратегия развития Узбекистана»', 'National conference on Uzbekistan’s development strategy'], '85–89') },
  { type: 'paper', year: 2018, lang: inUz, title: ['Mirobod tumanida soliqlarni undirish holati: muammo va yechimlar', 'Состояние сбора налогов в Мирабадском районе: проблемы и решения', 'Tax collection in Mirabad district: problems and solutions'], source: withPages(['Harakatlar strategiyasi bo‘yicha xalqaro konferensiya', 'Международная конференция по Стратегии действий', 'International conference on the Action Strategy'], '273–274') },
  { type: 'thesis', year: 2024, lang: inEn, url: 'https://scienceon.kisti.re.kr/srch/selectPORSrchArticle.do?cn=DIKO0016955054', title: same('Causes of tax evasion in Uzbekistan and the Korean experience in eliminating it'), source: ['Koreya universiteti, Xalqaro tadqiqotlar oliy maktabi', 'Университет Корё, Высшая школа международных исследований', 'Korea University, Graduate School of International Studies'] },
];

const LANGS = ['uz', 'ru', 'en'];
const PREVIEW = 4;
const state = { lang: 'uz', filter: 'all', expanded: false };

try {
  const saved = localStorage.getItem('lang');
  if (LANGS.includes(saved)) state.lang = saved;
} catch { /* saqlash o'chirilgan bo'lsa, o'zbekcha ochiladi */ }

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);
const t = (key) => T[key][LANGS.indexOf(state.lang)];

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function renderWorks() {
  const i = LANGS.indexOf(state.lang);
  const matching = WORKS.filter((w) => state.filter === 'all' || w.type === state.filter);
  const shown = state.expanded ? matching : matching.slice(0, PREVIEW);

  $('#works').replaceChildren(...shown.map((w) => {
    const item = el('li', 'work');
    const body = el('div', 'work__body');
    body.append(el('h3', '', w.title[i]), el('p', '', `${w.source[i]} · ${w.lang[i]}`));
    let link = el('span');
    if (w.url) {
      link = el('a', 'work__link', '→');
      link.href = w.url;
      link.target = '_blank';
      link.rel = 'noopener';
      link.setAttribute('aria-label', t('openDoi'));
    }
    item.append(el('span', 'work__year', w.year ?? '—'), body, el('span', 'work__type', t(w.type)), link);
    return item;
  }));

  const filters = [['all', 'all'], ['article', 'articles'], ['paper', 'papers']];
  $('#filters').replaceChildren(...filters.map(([value, key]) => {
    const count = WORKS.filter((w) => value === 'all' || w.type === value).length;
    const button = el('button', '', `${t(key)} · ${count}`);
    button.type = 'button';
    button.setAttribute('aria-pressed', String(state.filter === value));
    button.addEventListener('click', () => {
      state.filter = value;
      state.expanded = false;
      renderWorks();
    });
    return button;
  }));

  const more = $('#more');
  more.hidden = matching.length <= PREVIEW;
  more.textContent = state.expanded ? t('showLess') : `${t('showAll')} (${matching.length})`;
}

function renderList(selector, rows) {
  const column = LANGS.indexOf(state.lang) + 1;
  $(selector).replaceChildren(...rows.map((row) => {
    const item = el('li');
    item.append(el('time', '', row[0]), el('span', '', row[column]));
    return item;
  }));
}

function applyLanguage(lang) {
  state.lang = lang;
  try { localStorage.setItem('lang', lang); } catch { /* ixtiyoriy */ }
  document.documentElement.lang = lang;
  document.title = t('pageTitle');
  // Matnlar faqat shu fayldagi lug'atdan olinadi, shuning uchun innerHTML xavfsiz (<br> uchun)
  $$('[data-i18n]').forEach((node) => { node.innerHTML = t(node.dataset.i18n); });
  $$('[data-ph]').forEach((node) => { node.placeholder = t(node.dataset.ph); });
  $$('[data-lang]').forEach((node) => node.setAttribute('aria-pressed', String(node.dataset.lang === lang)));
  renderWorks();
  renderList('#honours', HONOURS);
  renderList('#courses', COURSES);
}

$$('[data-count]').forEach((node) => { node.textContent = WORKS.filter((w) => w.type === node.dataset.count).length; });
$$('[data-lang]').forEach((button) => button.addEventListener('click', () => applyLanguage(button.dataset.lang)));

$('#more').addEventListener('click', () => {
  state.expanded = !state.expanded;
  renderWorks();
});

const nav = $('#nav');
const burger = $('.burger');
function setMenu(open) {
  nav.classList.toggle('is-open', open);
  burger.setAttribute('aria-expanded', String(open));
}
burger.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
nav.addEventListener('click', (event) => { if (event.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (event) => { if (event.key === 'Escape') setMenu(false); });

// CV: barcha ishlar ochilgan holda chop etiladi ("PDF sifatida saqlash")
let beforePrint;
window.addEventListener('beforeprint', () => {
  beforePrint = { filter: state.filter, expanded: state.expanded };
  Object.assign(state, { filter: 'all', expanded: true });
  renderWorks();
});
window.addEventListener('afterprint', () => {
  Object.assign(state, beforePrint);
  renderWorks();
});
$('#cv').addEventListener('click', () => window.print());

// Server yo'q: xabar tashrif buyuruvchining pochta dasturida ochiladi
$('#form').addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(event.target);
  const body = `${data.get('message')}\n\n${data.get('name')}\n${data.get('email')}`;
  location.href = `mailto:zafar.akhmedov.82@gmail.com?subject=${encodeURIComponent(t('mailSubject'))}&body=${encodeURIComponent(body)}`;
});

applyLanguage(state.lang);
