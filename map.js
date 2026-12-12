/* Карта 25 промышленных кластеров Китая. Пины совпадают с data-pin в assets/china.svg. */
(function () {
  const CATS = [
    { id: "build", label: "Стройматериалы" },
    { id: "furniture", label: "Мебель" },
    { id: "light", label: "Свет" },
    { id: "machine", label: "Спецтехника" },
    { id: "electronics", label: "Электроника" },
    { id: "home", label: "Товары для дома" },
    { id: "apparel", label: "Одежда и обувь" },
    { id: "auto", label: "Авто и упаковка" }
  ];
  const CAT_LABEL = Object.fromEntries(CATS.map(c => [c.id, c.label]));

  const CLUSTERS = [
    {
      id: "foshan", prov: "广东",
      cityRu: "Фошань", cityZh: "佛山", provRu: "Гуандун", provZh: "广东",
      cats: ["build", "furniture"],
      points: [[113.122, 22.98]],
      line: "Плитка, сантехника, мебель",
      keys: "плитка керамогранит керамика сантехника алюминий профиль окна двери мебель шуньдэ лэцун фошань 佛山 顺德 乐从",
      makes: "Керамогранит и плитка, сантехника, алюминиевый профиль, окна и двери. Здесь же Шуньдэ и Лэцун — крупнейший мебельный район Китая: дом, офисы, HoReCa.",
      markets: "Керамика круглый год: Китайский город керамики (中国陶瓷城) и Хуася (华夏陶瓷博览城), алюминиевый профиль — в Дали. Мебель — Лэцун и комплекс Лофугун (罗浮宫). Отраслевая выставка керамики и сантехники в Фошане проходит весной и осенью. Мебель смотрят на CIFF в Гуанчжоу в марте: до цехов Шуньдэ меньше часа.",
      port: "Море из Наньша (Гуанчжоу) или из Яньтяня и Шэкоу (Шэньчжэнь) на Владивосток, Восточный или Новороссийск. Ж/д через Маньчжурию имеет смысл для тяжёлой плитки, если судно не попадает в срок.",
      tip: "На плитке сверьте водопоглощение, калибр и одну партию оттенка — и что обжиг стоит на этом заводе. В Лэцуне легко купить витрину: цех просите в Шуньдэ или Лунцзяне и сравнивайте образец с тем, что стоит на линии.",
      corridor: "Море через Наньша (Гуанчжоу) или Яньтянь (Шэньчжэнь)."
    },
    {
      id: "shuitou", prov: "福建",
      cityRu: "Шуйтоу / Наньань", cityZh: "水头 / 南安", provRu: "Фуцзянь", provZh: "福建",
      cats: ["build"],
      points: [[118.431, 24.724]],
      line: "Гранит и мрамор",
      keys: "гранит мрамор камень слэб шуйтоу наньань 水头 南安",
      makes: "Гранит, мрамор и другой облицовочный камень. Шуйтоу — посёлок в Наньане, один из главных каменных рынков мира: слэбы, бордюр, фасадный и ритуальный камень.",
      markets: "Рынок камня в Шуйтоу работает круглый год. Главная выставка отрасли — Сямыньский международный каменный салон, март. До Сямыня около полутора часов.",
      port: "Ближайший крупный порт — Сямынь. Камень тяжёлый: фрахт считайте за тонну, не за куб. Море на Дальний Восток или с перевалкой через крупные хабы. Сухопутный переход Суйфэньхэ отсюда не ближайший коридор.",
      tip: "Просите распил, а не только полированный образец: смола в трещинах, разнотон и радиоактивность у части гранитов всплывают уже в России. Фиксируйте карьер, толщину и допуск в спецификации до депозита.",
      corridor: "Море через порт Сямынь. Камень считается по тоннажу."
    },
    {
      id: "jiaohe", prov: "吉林",
      cityRu: "Цзилинь / Тяньган", cityZh: "吉林 / 天岗", provRu: "Цзилинь", provZh: "吉林",
      cats: ["build"],
      points: [[126.953, 43.908]],
      line: "Натуральный гранит",
      keys: "гранит камень слэб цзилинь цзяохэ тяньган цзилиньбай 吉林 蛟河 天岗 吉林白 芝麻白",
      makes: "Натуральный гранит. Тяньган в Цзяохэ — главная каменная база Северо-Востока: карьер, распил и рынок в одном посёлке. Основные сорта — «Цзилинь бай» (G2201) и кунжутное белое, рядом идут «Цзилинь хун» и «хайланхуа».",
      markets: "Покупают на карьерах и в цехах Тяньгана, отдельной ярмарки с фиксированным месяцем нет. Зимой добыча и распил встают из-за мороза и обычно возвращаются в марте.",
      port: "Камень тяжёлый, фрахт считают за тонну. Ближний коридор в Приморье — суша через Хуньчунь, дальше Краскино или порт Зарубино: до Хуньчуня около 330 км. Если партия идёт морем на юг, ближайшие порты — Инкоу и Далянь.",
      tip: "Берите паспорт блока и распил, не только полированную плитку. Местные сорта продают как камень класса А, но разнотон и смола в трещинах видны на срезе. Фиксируйте карьер, сорт, толщину и допуск до депозита и заложите зимний простой в срок.",
      corridor: "Суша через Хуньчунь на Зарубино или Краскино. Камень считается по тоннажу."
    },
    {
      id: "linyi", prov: "山东",
      cityRu: "Линьи", cityZh: "临沂", provRu: "Шаньдун", provZh: "山东",
      cats: ["build"],
      points: [[118.356, 35.104]],
      line: "Плиты и фанера",
      keys: "фанера мдф osb плита дсп крепёж крепеж саморез линьи 临沂",
      makes: "Фанера, МДФ, OSB и другие плиты, крепёж и широкий общестрой. Линьи — огромный оптовый узел, а не одна улица заводов: плиту здесь и прессуют, и перепродают.",
      markets: "Оптовый город Линьи (临沂商城) работает круглый год. Отдельной «ярмарки плит» ждать не нужно — поставщика находят на рынке и в тот же день едут на пресс.",
      port: "Основной выход в море — Циндао, реже Ляньюньган. Фанера объёмная: чаще контейнер 40HC. До Суйфэньхэ и Маньчжурии отсюда далеко, для этого кластера это не короткий путь.",
      tip: "Режьте лист на рынке. Смотрите породу середины, клей (E0/E1), влажность и фактическую толщину. Много «заводов» только прессуют купленный шпон — просите сертификат комбината и образец середины.",
      corridor: "Море через Циндао. Фанера обычно занимает 40HC."
    },
    {
      id: "chaozhou", prov: "广东",
      cityRu: "Чаочжоу", cityZh: "潮州", provRu: "Гуандун", provZh: "广东",
      cats: ["build"],
      points: [[116.622, 23.657]],
      line: "Сантехническая керамика",
      keys: "сантехника унитаз раковина керамика чаочжоу 潮州",
      makes: "Сантехническая керамика: унитазы, раковины, инсталляции, комплектующие. Много OEM для чужих марок. Художественный фарфор Фэнси — соседний, но другой продукт.",
      markets: "Производственные улицы Гусян и соседние посёлки, не один торговый центр. Как витрину используют Кантонскую ярмарку в Гуанчжоу, апрель и октябрь. Цех всё равно смотрят в Чаочжоу.",
      port: "Рядом порт Шаньтоу. Крупные партии чаще уходят через Шэньчжэнь или Наньша: так проще с судоходной линией. Сантехника хрупкая — обрешётка и фото загрузки важнее дешёвой ставки.",
      tip: "Проверяйте смыв, глазурь и прочность коробки на вашем же образце. Если платите за форму, в контракте должно быть, что пресс-форма ваша и где она хранится.",
      corridor: "Море через Шаньтоу или, для крупной партии, через Шэньчжэнь."
    },
    {
      id: "ganzhou", prov: "江西",
      cityRu: "Ганьчжоу / Нанькан", cityZh: "赣州 / 南康", provRu: "Цзянси", provZh: "江西",
      cats: ["furniture"],
      points: [[114.765, 25.661]],
      line: "Деревянная мебель",
      keys: "мебель массив дерево корпусная нанькан ганьчжоу 赣州 南康",
      makes: "Мебель из массива и корпусная мебель. Нанькан — район Ганьчжоу, где делают кровати, шкафы и столы, часто под видом «массива».",
      markets: "Наньканский мебельный город (南康国际家居城) работает круглый год. Это заводской кластер: после шоурума сразу едут в цех, отдельной столичной ярмарки здесь нет.",
      port: "Своего большого порта нет. Фура до Яньтяня (Шэньчжэнь) или до Сямыня, дальше море. Массив боится влаги: сушку и упаковку фиксируйте до фрахта, а не после претензии.",
      tip: "Отличите массив, шпон и «под дерево». Влагомер в цех берите с собой: южный Китай и русская зима — разный режим. Просите показать сушильную камеру, а не только готовый фасад.",
      corridor: "Фурой до Яньтяня (Шэньчжэнь) или Сямыня, дальше море."
    },
    {
      id: "anji", prov: "浙江",
      cityRu: "Аньцзи", cityZh: "安吉", provRu: "Чжэцзян", provZh: "浙江",
      cats: ["furniture"],
      points: [[119.68, 30.638]],
      line: "Кресла и бамбук",
      keys: "кресло стул офис игровое барное бамбук анцзи аньцзи 安吉",
      makes: "Офисные, игровые и барные кресла, плюс бамбук. Аньцзи называют кресельной столицей: здесь собирают посадку, механизм часто покупают на стороне.",
      markets: "Шоурумы кресел в самом Аньцзи работают круглый год. Местная выставка кресел ежегодная — дату лучше сверить перед поездкой, на решение о заводе она не заменяет цех.",
      port: "Ближайший большой порт — Нинбо, несколько часов на машине. Кресла объёмные: сборный груз или 40HC. Шанхай тоже достижим, но Нинбо для этого кластера прямой коридор.",
      tip: "Спросите класс газлифта, отчёт по EN 1335 или BIFMA и истираемость ткани в циклах Martindale. Если механизм чужой, узнайте марку и что будет с запчастью через два года.",
      corridor: "Море через Нинбо. Кресла считаются по объёму."
    },
    {
      id: "guzhen", prov: "广东",
      cityRu: "Гучжэнь / Чжуншань", cityZh: "古镇 / 中山", provRu: "Гуандун", provZh: "广东",
      cats: ["light"],
      points: [[113.193, 22.616]],
      line: "Люстры и LED",
      keys: "свет люстра лампа led трек уличный архитектурный гучжэнь чжуншань 古镇 中山",
      makes: "Люстры, архитектурный, трековый и уличный свет, LED. Гучжэнь — посёлок Чжуншаня, «столица света»: от литья и плафонов до сборки.",
      markets: "Площади Гучжэня (灯都) работают круглый год. Китайская международная выставка света в Гучжэне (古镇灯博会) — март и октябрь, площадка прямо в кластере.",
      port: "У Чжуншаня есть свой порт, но экспортный контейнер чаще собирают в Наньша или Шэньчжэне. Люстры бьются: отдельная обрешётка, не мешок с рынка.",
      tip: "Вскройте образец. Марка драйвера, CRI, пульсация и отчёт по IP для улицы должны относиться к этой модели, а не к соседней с тем же корпусом.",
      corridor: "Море через Наньша или Шэньчжэнь. Свет хрупкий — закладывайте обрешётку."
    },
    {
      id: "yueqing", prov: "浙江",
      cityRu: "Юэцин", cityZh: "乐清", provRu: "Чжэцзян", provZh: "浙江",
      cats: ["light"],
      points: [[120.96, 28.1]],
      line: "Электрика и щиты",
      keys: "электрика автомат щит розетка кабель юэцин вэньчжоу люши 乐清 柳市",
      makes: "Низковольтная электрика: автоматы, щиты, розетки, клеммы. Центр — посёлок Люши в Юэпине. Рядом выросли CHINT, Delixi и десятки заводов помельче. Это не люстры Вэньчжоу и не обувь Вэньчжоу.",
      markets: "Оптовые комплексы Люши работают круглый год. Имеет смысл смотреть и Кантонскую ярмарку, но контракт закрывают на заводе в Люши, не на стенде.",
      port: "Порт Нинбо или Вэньчжоу. Электрика компактная и хорошо идёт сборным грузом. Сертификаты CCC и EAC готовьте до отгрузки, не после прибытия на СВХ.",
      tip: "Отключающая способность и сертификат должны совпадать с конкретной моделью, не с «похожей». Копии автоматов на рынке узнаваемы по маркировке и весу — берите завод марки или её уполномоченный цех.",
      corridor: "Море через Нинбо или Вэньчжоу. Электрика компактная, часто сборный груз."
    },
    {
      id: "xuzhou", prov: "江苏",
      cityRu: "Сюйчжоу", cityZh: "徐州", provRu: "Цзянсу", provZh: "江苏",
      cats: ["machine"],
      points: [[117.184, 34.262]],
      line: "Строительная спецтехника",
      keys: "спецтехника кран каток экскаватор xcmg сюйчжоу 徐州 徐工",
      makes: "Строительная и дорожная спецтехника. Вокруг XCMG (徐工) сидят смежные заводы: комплектующие, навесное, более простые машины. Это заводская площадка, не крытый рынок.",
      markets: "Смотреть технику удобно на Bauma China в Шанхае (ноябрь, раз в два года) и прямо на заводах Сюйчжоу. Отдельного городского рынка спецтехники здесь нет.",
      port: "Ближайший морепорт — Ляньюньган. Оттуда же начинается ж/д плечо в сторону Казахстана и России. Тяжёлую машину везут морем или железной дорогой, не фурой через Суйфэньхэ.",
      tip: "Год, моточасы, экологический класс и можно ли поставить машину на учёт в России важнее цены в инвойсе. Уточните, это завод XCMG или поставщик узла, и есть ли запчасть на российском складе.",
      corridor: "Море или ж/д через Ляньюньган."
    },
    {
      id: "jining", prov: "山东",
      cityRu: "Цзинин / Вэйфан", cityZh: "济宁 / 潍坊", provRu: "Шаньдун", provZh: "山东",
      cats: ["machine"],
      points: [[116.587, 35.415], [119.161, 36.706]],
      line: "Экскаваторы и погрузчики",
      keys: "экскаватор мини-экскаватор погрузчик дизель сельхозтехника weichai вэйчай цзинин вэйфан 济宁 潍坊",
      makes: "В Цзинине — мини-экскаваторы, погрузчики и другая компактная спецтехника. В Вэйфане — дизели (родина Weichai) и сельхозтехника. Это два города одной закупки: машину и мотор часто собирают в разных местах.",
      markets: "Крытого рынка нет, едут на заводы. Weichai в Вэйфане принимает на площадке. Отраслевые смотры техники в Пекине и Шанхае полезны для обзора, контракт закрывают на месте.",
      port: "Общий выход в море — Циндао. Техника часто не влезает в обычный 40HC: заранее спросите про flat rack или ж/д. Между Цзинином и Вэйфаном несколько часов на машине, это не один двор.",
      tip: "Без экологического класса и держателя сертификата мини-экскаватор может встать на границе. Зафиксируйте марку двигателя и кто выдаёт сертификат соответствия — завод машины или завод мотора.",
      corridor: "Море через Циндао. Для негабарита уточните flat rack или ж/д."
    },
    {
      id: "dongguan", prov: "广东",
      cityRu: "Дунгуань", cityZh: "东莞", provRu: "Гуандун", provZh: "广东",
      cats: ["machine"],
      points: [[113.752, 23.02]],
      line: "Станки и пресс-формы",
      keys: "чпу станок пресс-форма прессформа автоматика dongguan дунгуань 东莞",
      makes: "ЧПУ-станки, пресс-формы и автоматика. Цеха сидят в Чанъане и соседних посёлках: механообработка, электроэрозия, сборка станков.",
      markets: "Это цеха, не павильон. Рядом, в Шэньчжэне, проходят SIMM (март) и DMP Большого залива (ноябрь) — удобно собрать шорт-лист и на следующий день ехать в Дунгуань.",
      port: "Порт Шэньчжэнь: Яньтянь и Шэкоу. Станок тяжёлый и чувствительный к креплению. Страховка и фото погрузки здесь не «опция экспедитора».",
      tip: "Запишите марку стойки (Fanuc, Siemens, GSK или no-name), часы шпинделя и новый это станок или собранный заново. На пресс-форме заранее договоритесь, чьи файлы и электроды остаются у вас.",
      corridor: "Море через Яньтянь или Шэкоу (Шэньчжэнь)."
    },
    {
      id: "taizhou", prov: "浙江",
      cityRu: "Тайчжоу", cityZh: "台州", provRu: "Чжэцзян", provZh: "浙江",
      cats: ["machine"],
      points: [[121.42, 28.656]],
      line: "Насосы и компрессоры",
      keys: "насос компрессор вакуум тайчжоу вэньлин 台州 温岭",
      makes: "Насосы, компрессоры и смежное промоборудование. Основной район — Вэньлин и Луцяо в тайчжоуском округе Чжэцзяна. Это не Тайчжоу провинции Цзянсу.",
      markets: "Заводы и небольшие шоурумы при них, без одного гигантского рынка. Образец и испытательный стенд важнее ярмарочного стенда.",
      port: "Крупные партии уходят через Нинбо. Местный выход — порт Хаймэнь. Насосы компактные, фрахт чаще упирается в вес.",
      tip: "Просите кривую на вашей рабочей точке, материал крыльчатки и протокол испытаний на заявленных напоре и расходе. Каталожная кривая «соседней модели» не считается.",
      corridor: "Море через Нинбо или местный порт Хаймэнь."
    },
    {
      id: "shenzhen", prov: "广东",
      cityRu: "Шэньчжэнь", cityZh: "深圳", provRu: "Гуандун", provZh: "广东",
      cats: ["electronics"],
      points: [[114.068, 22.543]],
      line: "Электроника и гаджеты",
      keys: "электроника компонент гаджет умный дом хуацянбэй шэньчжэнь 深圳 华强北",
      makes: "Электроника, компоненты, гаджеты и умный дом. Хуацянбэй — рынок комплектующих. Заводы частных марок сидят в Баоане и Лунгане, это не одно и то же место.",
      markets: "Хуацянбэй (华强北) — круглый год. Выставка CITE в Шэньчжэне — апрель. Global Sources по электронике — апрель и октябрь в Гонконге, отсюда близко.",
      port: "Яньтянь и Шэкоу — главный морской выход юга Китая в Россию: Владивосток, Восточный, Новороссийск, Петербург. Лёгкую и дорогую электронику часто отправляют авиа из Шэньчжэня.",
      tip: "Хуацянбэй — базар, не завод. Для своей марки едьте в цех и проверьте маркировку чипа, кому принадлежит прошивка и есть ли сертификат на радиочасть. Форму не оплачивайте, пока это не ясно.",
      corridor: "Море через Яньтянь или Шэкоу. Дорогую мелочь часто везут авиа."
    },
    {
      id: "ningbo", prov: "浙江",
      cityRu: "Нинбо / Цыси", cityZh: "宁波 / 慈溪", provRu: "Чжэцзян", provZh: "浙江",
      cats: ["electronics"],
      points: [[121.24, 30.17]],
      line: "Бытовая техника",
      keys: "бытовая техника чайник утюг фен блендер цисы нинбо 宁波 慈溪",
      makes: "Мелкая бытовая техника: чайники, утюги, фены, блендеры и соседние OEM. Цыси — заводской район, Нинбо — город и один из крупнейших портов мира.",
      markets: "Шоурумы при заводах в Чжоусяне и соседних посёлках Цыси. Ту же технику выставляют на Кантонской ярмарке, апрель и октябрь, но линию смотрят в Цыси.",
      port: "Нинбо-Чжоушань. Прямые сервисы на Дальний Восток и в европейскую часть России. Завод и порт — одна поездка, отдельно фуру через полстраны закладывать не нужно.",
      tip: "Вилка и нагрев должны быть под 220 В, не под американскую сеть. Уточните, кто владеет внешним видом, и что запчасть (тен, помпа) покупается отдельно. Торговые компании Цыси часто продают один и тот же OEM.",
      corridor: "Порт Нинбо-Чжоушань, заводы в Цыси рядом."
    },
    {
      id: "yiwu", prov: "浙江",
      cityRu: "Иу", cityZh: "义乌", provRu: "Чжэцзян", provZh: "浙江",
      cats: ["home"],
      points: [[120.075, 29.306]],
      line: "Хозтовары и декор",
      keys: "опт хозтовары декор сезон подарки мелочь иу 义乌",
      makes: "Мелкий опт: хозтовары, декор, сезонка, подарки, галантерея. Иу — витрина ассортимента и низкого MOQ. Повторный тираж часто шьют и льют уже не в павильоне, а на заводе в пригороде или в Юнкане.",
      markets: "Международный торговый город (义乌国际商贸城), районы 1–5, круглый год. Ярмарка Иу (义博会) — октябрь.",
      port: "Море через Нинбо. Параллельно ходит ж/д «Иу — Синьцзян — Европа» (义新欧) в Россию через Казахстан. Мелкий опт чаще везут морем сборным грузом; ж/д берут, когда важен срок и контейнер целиком не набирается.",
      tip: "Рынок хорош, чтобы найти вещь и проверить спрос. Когда артикул пошёл, найдите завод за стендом и опечатайте образец: цвет, материал, упаковку. Иначе вторая партия будет «почти той же».",
      corridor: "Море через Нинбо или ж/д Иу–Европа (义新欧) через Казахстан."
    },
    {
      id: "yongkang", prov: "浙江",
      cityRu: "Юнкан", cityZh: "永康", provRu: "Чжэцзян", provZh: "浙江",
      cats: ["home"],
      points: [[120.036, 28.888]],
      line: "Инструмент и посуда",
      keys: "инструмент термос посуда спорт юнкан 永康",
      makes: "Электроинструмент, посуда, термосы и спорттовары. Юнкан — скобяная столица: здесь и льют, и собирают, и упаковывают под чужую марку.",
      markets: "Китайский город науки и технологий аппаратуры (中国科技五金城) работает круглый год. Это основной канал, отдельную поездку «только на ярмарку» сюда обычно не строят.",
      port: "Порт Нинбо. Термосы и инструмент — одновременно вес и объём: у сборного груза сравнивайте W/M, а не одну ставку за куб.",
      tip: "У термоса проверьте вакуум сами: кипяток на сутки, и сталь 304, а не 201 под той же этикеткой. У инструмента смотрите ячейки батареи и редуктор, не наклейку с оборотами.",
      corridor: "Море через Нинбо. Сравнивайте вес и объём."
    },
    {
      id: "shantou", prov: "广东",
      cityRu: "Шаньтоу / Чэнхай", cityZh: "汕头 / 澄海", provRu: "Гуандун", provZh: "广东",
      cats: ["home"],
      points: [[116.768, 23.466]],
      line: "Детские игрушки",
      keys: "игрушка игрушки детские чэнхай шаньтоу 汕头 澄海",
      makes: "Детские игрушки: пластик, инерция, радиоуправление, наборы. Чэнхай — район Шаньтоу, игрушечная столица, от пресс-формы до упаковки.",
      markets: "Фабричные шоурумы Чэнхая работают между ярмарками. Международная ярмарка игрушек и подарков Чэнхая проходит в конце октября — начале ноября.",
      port: "Местные партии выходят через Шаньтоу, крупные чаще через Шэньчжэнь: линия чаще и ставка ровнее. Игрушка лёгкая и объёмная — смотрите куб, не тонну.",
      tip: "Испытания по ТР ТС 008 и EN 71 делайте на краске и мелких деталях именно этой формы, до полного тиража. Фталаты и маркировка возраста валят партии чаще, чем сам пластик.",
      corridor: "Море через Шаньтоу или Шэньчжэнь. Игрушка считается по объёму."
    },
    {
      id: "guangzhou", prov: "广东",
      cityRu: "Гуанчжоу", cityZh: "广州", provRu: "Гуандун", provZh: "广东",
      cats: ["apparel"],
      points: [[113.264, 23.129]],
      line: "Одежда и сумки",
      keys: "одежда ткань кожа сумка кантонская ярмарка гуанчжоу 广州 中大 白马",
      makes: "Одежда, кожа, сумки и ткани. Гуанчжоу — витрина и ярмарка. Джинсы шьют в Синьтане, сумки — в Шилине, это соседние районы, не павильон в центре.",
      markets: "Ткани — Чжунда (中大). Одежда — Байма (白马) и Шисаньхан. Сумки — Шилинь. Кантонская ярмарка (广交会) — апрель и октябрь, три фазы.",
      port: "Наньша в Гуанчжоу и рядом Яньтянь в Шэньчжэне. Одежда и ткани объёмные, обычно 40HC. Ярмарка не заменяет проверку цеха.",
      tip: "Чжунда и Байма — торговые залы. Для повтора едьте в цех, фиксируйте рулон ткани, фурнитуру и размерный ряд. Стирка образца до тиража показывает усадку и линьку, которые на вешалке не видны.",
      corridor: "Море через Наньша (Гуанчжоу) или Яньтянь (Шэньчжэнь)."
    },
    {
      id: "shaoxing", prov: "浙江",
      cityRu: "Шаосин / Кэцяо", cityZh: "绍兴 / 柯桥", provRu: "Чжэцзян", provZh: "浙江",
      cats: ["apparel"],
      points: [[120.494, 30.081]],
      line: "Ткани и текстиль",
      keys: "ткань текстиль полотно кэцяо шаосин 绍兴 柯桥",
      makes: "Ткани и текстиль: костюмные, плательные, домашний текстиль, фурнитура к полотну. Кэцяо — район Шаосина, где сидит Китайский город лёгкого текстиля.",
      markets: "Китайский город лёгкого текстиля (中国轻纺城) в Кэцяо работает круглый год. Выставка тканей Кэцяо — май и ноябрь, площадка в Шаосине.",
      port: "Нинбо или Шанхай, оба близко. Рулоны боятся влаги в контейнере: крепление и вкладыш важнее, чем экономия на ставке.",
      tip: "Состав на карточке часто оптимистичный. До раскроя отдайте полотно в лабораторию: волокно, усадка, устойчивость окраски. Просите одну партию крашения, не «добор с другого чана».",
      corridor: "Море через Нинбо или Шанхай."
    },
    {
      id: "quanzhou", prov: "福建",
      cityRu: "Цюаньчжоу / Цзиньцзян", cityZh: "泉州 / 晋江", provRu: "Фуцзянь", provZh: "福建",
      cats: ["apparel"],
      points: [[118.578, 24.781]],
      line: "Спортивная обувь",
      keys: "кроссовки обувь спортивная одежда цзиньцзян цюаньчжоу 泉州 晋江",
      makes: "Спортивная обувь и одежда. Цзиньцзян под Цюаньчжоу — плотный обувной кластер: подошва, верх, сборка, часто OEM для известных марок.",
      markets: "Фабричные шоурумы и обувные площади Цзиньцзяна работают круглый год. Международная выставка обуви и спорттоваров Цзиньцзяна обычно проходит в апреле.",
      port: "Сямынь или порт Цюаньчжоу. Обувь объёмная и хорошо набирает 40HC. До Сямыня близко, линия оттуда на Россию понятнее местной.",
      tip: "Дешёвая пара разваливается по клею после одной зимы. Просите тест на изгиб и заранее запишите, чья колодка. Нужен экспортный цех, а не остаток внутреннего заказа.",
      corridor: "Море через Сямынь или порт Цюаньчжоу."
    },
    {
      id: "wenzhou", prov: "浙江",
      cityRu: "Вэньчжоу", cityZh: "温州", provRu: "Чжэцзян", provZh: "浙江",
      cats: ["apparel"],
      points: [[120.699, 27.994]],
      line: "Обувь и очки",
      keys: "обувь туфли кожа очки кожгалантерея вэньчжоу 温州",
      makes: "Классическая обувь, кожгалантерея и очки. Обувь — в районе «обувной столицы», очки — в Оухае. Электрика Юэпина и автозапчасти Жуйаня — соседние, но другие кластеры.",
      markets: "Местные обувные и очковые рынки работают круглый год. Кантонская ярмарка, апрель и октябрь, — обычная витрина для покупателя, который совмещает поездку с Гуанчжоу.",
      port: "Порт Вэньчжоу для местных партий, Нинбо — если нужна частая линия. Обувь объёмная, очки хрупкие: это разная упаковка в одном контейнере.",
      tip: "На коже смотрите срез, а не лицо: лицевая, спилок или PU. Капля воды и торец расскажут больше витрины. У очков — покрытие линзы, никель и петля шарнира: рыночный образец и партия часто расходятся.",
      corridor: "Море через Вэньчжоу или Нинбо."
    },
    {
      id: "ruian", prov: "浙江",
      cityRu: "Жуйань", cityZh: "瑞安", provRu: "Чжэцзян", provZh: "浙江",
      cats: ["auto"],
      points: [[120.63, 27.778]],
      line: "Автозапчасти",
      keys: "автозапчасти оптика фара зеркало комплектующие жуйань 瑞安",
      makes: "Автозапчасти, автооптика и комплектующие. Жуйань — район под Вэньчжоу, один из плотных кластеров запчастей: от литья до упаковки.",
      markets: "Профильный рынок автозапчастей Жуйаня работает круглый год. Ежегодная местная выставка авто- и мотокомпонентов есть — дату сверяйте перед поездкой, цех важнее стенда.",
      port: "Тот же коридор, что у Вэньчжоу: порт Вэньчжоу или Нинбо. Запчасти тяжёлые, контейнер часто упирается в вес раньше, чем в куб.",
      tip: "Нужен точный OE-номер, материал и список применимости. «Универсальная» деталь возвращается с рынка. Оптику проверяйте по покрытию и по тому, кто реально держит форму — завод или стенд.",
      corridor: "Море через Вэньчжоу или Нинбо. Запчасти тяжёлые."
    },
    {
      id: "dongying", prov: "山东",
      cityRu: "Дунъин / Циндао", cityZh: "东营 / 青岛", provRu: "Шаньдун", provZh: "山东",
      cats: ["auto"],
      points: [[118.48, 37.06]],
      line: "Шины",
      keys: "шины резина покрышка гуанжао дунъин циндао 东营 广饶 青岛",
      makes: "Легковые и грузовые шины, резина. Производство сидит в Гуанжао (Дунъин): Linglong и десятки заводов рядом. Циндао — порт и отдельная резиновая промышленность, не тот же двор.",
      markets: "Едут на заводы Гуанжао, городского универмага шин нет. Китайская международная выставка шин и автокомпонентов в Гуанжао проходит в мае.",
      port: "Порт Циндао — основной коридор Шаньдуна в Россию, и морем на Дальний Восток, и дальше на Новороссийск. Шины одновременно тяжёлые и объёмные: контейнер упирается и в вес, и в куб.",
      tip: "Сверьте маркировку ECE и дату на борту с номером сертификата, не с буклетом. Уточните, это первая линия завода или безымянная партия. Протектор в буклете и пресс-форма в цехе должны совпасть.",
      corridor: "Море через Циндао. Шины упираются и в вес, и в объём."
    },
    {
      id: "cangnan", prov: "浙江",
      cityRu: "Цаннань / Вэньчжоу", cityZh: "苍南 / 温州", provRu: "Чжэцзян", provZh: "浙江",
      cats: ["auto"],
      points: [[120.426, 27.518]],
      line: "Упаковка и этикетка",
      keys: "упаковка коробка пакет этикетка печать лунган цаннань 苍南 龙港",
      makes: "Упаковка: коробки, пакеты, этикетка, плёнка. Лунган в уезде Цаннань — печатная столица Китая, административно это Вэньчжоу. Не путать с обувью и электрикой того же округа.",
      markets: "Цеха и шоурумы Лунгана, не один выставочный павильон. Образец печати и ваш файл важнее отраслевой ярмарки в другом городе.",
      port: "Вэньчжоу или Нинбо. Упаковка дешёвая и объёмная: фрахт легко съедает маржу. Считайте доставку до заказа тиража, а не после.",
      tip: "Для контакта с едой просите тест на миграцию и точную структуру плёнки, без замены слоя «на эквивалент». Цветопробу утвердите до гравировки цилиндра: цилиндр потом ваш.",
      corridor: "Море через Вэньчжоу или Нинбо. Упаковка объёмная — считайте фрахт заранее."
    }
  ];

  const BY_ID = Object.fromEntries(CLUSTERS.map(c => [c.id, c]));
  const PIN_CLUSTER = { weifang: "jining" };
  function clusterOfPin(pinId) { return BY_ID[PIN_CLUSTER[pinId] || pinId] || null; }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  function norm(s) {
    return String(s || "").toLowerCase().replace(/ё/g, "е").replace(/\s+/g, " ").trim();
  }
  function hay(c) {
    if (c._hay) return c._hay;
    c._hay = norm([c.cityRu, c.cityZh, c.provRu, c.provZh, c.line, c.keys, c.makes, c.markets, c.port, c.cats.map(id => CAT_LABEL[id]).join(" ")].join(" "));
    return c._hay;
  }
  function km(a, b) {
    const R = 6371;
    const dLat = (b[1] - a[1]) * Math.PI / 180;
    const dLon = (b[0] - a[0]) * Math.PI / 180;
    const la1 = a[1] * Math.PI / 180, la2 = b[1] * Math.PI / 180;
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(la1) * Math.cos(la2) * Math.sin(dLon / 2) ** 2;
    return 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));
  }
  function distance(a, b) {
    let best = Infinity;
    a.points.forEach(p => b.points.forEach(q => { best = Math.min(best, km(p, q)); }));
    return best;
  }

  let api = null;
  let selected = null;
  let cat = null;
  let mode = "peek";
  let worldW = 1000, worldH = 841;
  let cam = { x: 0, y: 0, k: 1 };
  let userMoved = false;
  let gesture = null;
  const pointers = new Map();

  const desktopQ = window.matchMedia("(min-width: 960px)");
  function desktop() { return desktopQ.matches; }

  function matches(c) {
    if (cat && c.cats.indexOf(cat) === -1) return false;
    const q = norm(document.getElementById("map-q").value);
    if (!q) return true;
    const blob = hay(c);
    return q.split(" ").every(token => token && wordHit(blob, token));
  }
  function wordHit(blob, token) {
    if (!/[a-zа-я]/i.test(token)) return blob.indexOf(token) !== -1;
    const words = blob.split(/[^a-zа-я0-9]+/i);
    if (token.length < 3) return words.some(w => w === token);
    return words.some(w => w === token || w.startsWith(token));
  }

  function visibleClusters() { return CLUSTERS.filter(matches); }

  function setHash() {
    const h = selected ? "#cluster=" + selected.id : "#map";
    if (history.replaceState) history.replaceState(null, "", h);
  }
  window.clusterHash = function () { return selected ? "#cluster=" + selected.id : "#map"; };

  function applyCam(animate) {
    const world = document.getElementById("map-world");
    if (!world) return;
    world.style.transform = "translate(" + cam.x + "px," + cam.y + "px) scale(" + cam.k + ")";
    world.style.setProperty("--map-k", String(cam.k));
    requestAnimationFrame(layoutPills);
  }
  function clampCam() {
    const vp = document.getElementById("map-viewport");
    if (!vp) return;
    const r = vp.getBoundingClientRect();
    const w = worldW * cam.k, h = worldH * cam.k;
    const m = 56;
    if (cam.x > r.width - m) cam.x = r.width - m;
    if (cam.y > r.height - m) cam.y = r.height - m;
    if (cam.x + w < m) cam.x = m - w;
    if (cam.y + h < m) cam.y = m - h;
  }
  function obstruction() {
    const panel = document.getElementById("map-panel");
    return panel ? panel.offsetHeight : 0;
  }
  function topChrome() {
    const tools = document.querySelector(".map-tools");
    return tools ? tools.offsetHeight + 8 : 0;
  }
  function fitBox(x0, y0, x1, y1, animate) {
    const vp = document.getElementById("map-viewport");
    const r = vp.getBoundingClientRect();
    const top = topChrome();
    const cut = Math.min(obstruction(), r.height * 0.45);
    const vw = r.width;
    const vh = Math.max(140, r.height - cut - top);
    if (vw < 20 || vh < 20) return;
    const pad = 28;
    const k = Math.min((vw - pad * 2) / Math.max(1, x1 - x0), (vh - pad * 2) / Math.max(1, y1 - y0));
    cam.k = Math.max(0.25, Math.min(8, k));
    cam.x = (vw - (x1 - x0) * cam.k) / 2 - x0 * cam.k;
    cam.y = top + (vh - (y1 - y0) * cam.k) / 2 - y0 * cam.k;
    clampCam();
    applyCam(animate);
  }
  function fitAnchors(nodes, animate) {
    if (!nodes.length) {
      fitBox(0, 0, worldW, worldH, animate);
      return;
    }
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    nodes.forEach(a => {
      const x = +a.getAttribute("cx"), y = +a.getAttribute("cy");
      x0 = Math.min(x0, x); x1 = Math.max(x1, x);
      y0 = Math.min(y0, y); y1 = Math.max(y1, y);
    });
    const px = (x1 - x0) * 0.22 + 36;
    const py = (y1 - y0) * 0.16 + 28;
    fitBox(x0 - px, y0 - py, x1 + px, y1 + py, animate);
    userMoved = false;
  }
  function fitPins(animate) {
    fitAnchors([...document.querySelectorAll("#pin-anchors circle")], animate);
  }
  function fitVisible(animate) {
    const allow = new Set(visibleClusters().map(c => c.id));
    const nodes = [...document.querySelectorAll("#pin-anchors circle")].filter(a => {
      const cluster = clusterOfPin(a.getAttribute("data-pin"));
      return cluster && allow.has(cluster.id);
    });
    fitAnchors(nodes, animate);
  }
  function zoomAt(clientX, clientY, factor, animate) {
    const vp = document.getElementById("map-viewport");
    const r = vp.getBoundingClientRect();
    const px = clientX - r.left, py = clientY - r.top;
    const k2 = Math.max(0.25, Math.min(8, cam.k * factor));
    const wx = (px - cam.x) / cam.k;
    const wy = (py - cam.y) / cam.k;
    cam.k = k2;
    cam.x = px - wx * k2;
    cam.y = py - wy * k2;
    userMoved = true;
    clampCam();
    applyCam(animate);
  }
  function focusAnchor(node) {
    const x = +node.getAttribute("cx"), y = +node.getAttribute("cy");
    const span = 52;
    fitBox(x - span, y - span * 1.15, x + span, y + span * 1.15, true);
    userMoved = true;
  }

  function hidePop() {
    const pop = document.getElementById("pin-pop");
    if (pop) pop.hidden = true;
  }

  function renderPins() {
    const world = document.getElementById("map-world");
    const old = world.querySelector(".map-pins");
    if (old) old.remove();
    const layer = document.createElement("div");
    layer.className = "map-pins";
    world.querySelectorAll("#pin-anchors circle").forEach(node => {
      const pinId = node.getAttribute("data-pin");
      const cluster = clusterOfPin(pinId);
      if (!cluster) return;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pin";
      btn.dataset.pin = pinId;
      btn.dataset.cluster = cluster.id;
      btn.style.left = node.getAttribute("cx") + "px";
      btn.style.top = node.getAttribute("cy") + "px";
      btn.setAttribute("aria-label", cluster.cityRu + ", " + cluster.provRu);
      btn.innerHTML = '<span class="pin-pill">' + esc(node.getAttribute("data-label") || cluster.cityRu) + '</span><span class="pin-tail"></span>';
      layer.appendChild(btn);
    });
    world.appendChild(layer);
    applyFilterStyles();
  }

  function applyFilterStyles() {
    const allow = new Set(visibleClusters().map(c => c.id));
    document.querySelectorAll(".pin").forEach(pin => {
      const on = pin.dataset.cluster === (selected && selected.id);
      const shown = allow.has(pin.dataset.cluster);
      pin.classList.toggle("is-on", on);
      pin.classList.toggle("is-dim", !shown);
      pin.tabIndex = shown ? 0 : -1;
    });
    document.querySelectorAll(".prov").forEach(g => {
      g.classList.toggle("is-on", !!(selected && g.dataset.name === selected.prov));
    });
    requestAnimationFrame(layoutPills);
  }
  function layoutPills() {
    const pins = [...document.querySelectorAll(".pin:not(.is-dim)")];
    pins.forEach(p => p.classList.remove("is-hidden"));
    const placed = [];
    pins.sort((a, b) => (a.classList.contains("is-on") ? -1 : 1) - (b.classList.contains("is-on") ? -1 : 1));
    pins.forEach(p => {
      if (p.classList.contains("is-on")) { placed.push(p); return; }
      const r = p.getBoundingClientRect();
      const cx = r.left + r.width / 2, cy = r.bottom;
      const crowded = placed.some(q => {
        const s = q.getBoundingClientRect();
        return Math.abs(cx - (s.left + s.width / 2)) < 58 && Math.abs(cy - s.bottom) < 26;
      });
      if (crowded) p.classList.add("is-hidden");
      else placed.push(p);
    });
  }

  function nearby(cluster) {
    return CLUSTERS
      .filter(c => c !== cluster)
      .map(c => ({ c, d: distance(cluster, c) }))
      .filter(x => x.d < 170)
      .sort((a, b) => a.d - b.d)
      .slice(0, 4);
  }

  function markChar(c) {
    const zh = String(c.cityZh || "").trim();
    return zh.charAt(0) || String(c.cityRu || "?").charAt(0);
  }
  function shortMeta(c) {
    return c.provRu + (c.line ? " · " + c.line : "");
  }
  function renderBody() {
    const rail = document.getElementById("card-rail");
    const sheet = document.getElementById("detail-sheet");
    const list = visibleClusters();
    sheet.hidden = mode !== "detail" || !selected;
    if (!list.length) {
      rail.innerHTML = '<p class="rail-empty">Ничего не нашли. Попробуйте «плитка», «Нинбо» или «ЧПУ».</p>';
    } else {
      rail.innerHTML = list.map(c =>
        '<button type="button" class="place-card' + (selected && selected.id === c.id ? " is-on" : "") + '" data-go="' + c.id + '">' +
          '<span class="place-mark">' + esc(markChar(c)) + "</span>" +
          '<span><span class="place-name">' + esc(c.cityRu) + "</span>" +
          '<span class="place-meta">' + esc(shortMeta(c)) + "</span></span>" +
        "</button>"
      ).join("");
      rail.querySelectorAll("[data-go]").forEach(b => {
        b.onclick = () => {
          if (selected && selected.id === b.dataset.go && mode !== "detail") openDetail();
          else selectCluster(b.dataset.go, true);
        };
      });
    }
    if (mode === "detail" && selected) {
      const near = nearby(selected);
      const cats = selected.cats.map(id => CAT_LABEL[id]).join(" · ");
      sheet.innerHTML =
        '<button type="button" class="sheet-grab" id="map-back" aria-label="Свернуть"><i></i>Свернуть</button>' +
        '<article class="cluster">' +
          "<h2>" + esc(selected.cityRu) + ' <span class="zh">· ' + esc(selected.cityZh) + "</span></h2>" +
          '<p class="where">' + esc(selected.provRu) + " · " + esc(selected.provZh) + " · " + esc(cats) + "</p>" +
          "<h3>Что производят</h3><p>" + esc(selected.makes) + "</p>" +
          "<h3>Рынки и выставки</h3><p>" + esc(selected.markets) + "</p>" +
          "<h3>Порт и коридор в Россию</h3><p>" + esc(selected.port) + "</p>" +
          "<h3>Совет ТПЭС</h3><p>" + esc(selected.tip) + "</p>" +
          (near.length ? '<p class="near"><span>Рядом</span>' + near.map(x => '<button type="button" data-go="' + x.c.id + '">' + esc(x.c.cityRu) + "</button>").join("") + "</p>" : "") +
          '<button type="button" class="cta" id="map-calc">Рассчитать доставку из этого кластера</button>' +
          '<a class="quiet-link" href="https://t.me/tplserv" target="_blank" rel="noopener">Написать в @tplserv</a>' +
        "</article>";
      sheet.scrollTop = 0;
      document.getElementById("map-calc").onclick = () => toCalc(selected);
      bindSheetDrag(sheet);
      sheet.querySelectorAll("[data-go]").forEach(b => { b.onclick = () => selectCluster(b.dataset.go, true); });
    }
    if (selected) {
      const card = rail.querySelector('[data-go="' + selected.id + '"]');
      if (card) {
        const left = card.offsetLeft - (rail.clientWidth - card.offsetWidth) / 2;
        rail.scrollTo({ left: Math.max(0, left) });
      }
    } else {
      rail.scrollTo({ left: 0 });
    }
  }

  function setMode(next) {
    mode = next === "peek" ? "rail" : next;
    renderBody();
  }
  function showList() {
    selected = null;
    hidePop();
    applyFilterStyles();
    setMode("rail");
    setHash();
  }
  function bindSheetDrag(sheet) {
    const grab = sheet.querySelector(".sheet-grab");
    if (!grab) return;
    grab.addEventListener("click", () => {
      if (grab.dataset.skipClick) { delete grab.dataset.skipClick; return; }
      setMode("rail");
    });
    if (sheet.dataset.dragBound) return;
    sheet.dataset.dragBound = "1";

    let startY = 0;
    let startScroll = 0;
    let tracking = false;
    let moved = false;
    let pointerId = null;
    let fromPointer = false;

    function apply(dy) {
      const shift = Math.max(0, dy);
      if (shift > 8) moved = true;
      sheet.classList.toggle("is-dragging", shift > 8);
      sheet.style.transform = shift ? "translateY(" + shift + "px)" : "";
    }
    function finish() {
      if (!tracking) return;
      tracking = false;
      fromPointer = false;
      const match = /translateY\(([-\d.]+)px\)/.exec(sheet.style.transform || "");
      const dy = match ? parseFloat(match[1]) : 0;
      const didMove = moved;
      moved = false;
      sheet.classList.remove("is-dragging");
      sheet.style.transform = "";
      const current = sheet.querySelector(".sheet-grab");
      if (didMove && current) current.dataset.skipClick = "1";
      if (didMove && dy > 72) setMode("rail");
    }

    sheet.addEventListener("pointerdown", e => {
      const handle = e.target.closest(".sheet-grab");
      if (!handle || e.pointerType === "touch" || (e.button != null && e.button !== 0)) return;
      tracking = true;
      fromPointer = true;
      moved = false;
      startY = e.clientY;
      pointerId = e.pointerId;
      try { handle.setPointerCapture(e.pointerId); } catch (err) { /* synthetic events have no capture */ }
    });
    sheet.addEventListener("pointermove", e => {
      if (!fromPointer || !tracking || e.pointerId !== pointerId) return;
      apply(e.clientY - startY);
    });
    sheet.addEventListener("pointerup", e => { if (fromPointer && e.pointerId === pointerId) finish(); });
    sheet.addEventListener("pointercancel", e => { if (fromPointer && e.pointerId === pointerId) finish(); });

    sheet.addEventListener("touchstart", e => {
      if (fromPointer) return;
      tracking = true;
      moved = false;
      startY = e.touches[0].clientY;
      startScroll = sheet.scrollTop;
    }, { passive: true });
    sheet.addEventListener("touchmove", e => {
      if (!tracking || fromPointer) return;
      const dy = e.touches[0].clientY - startY;
      const onGrab = !!e.target.closest(".sheet-grab");
      if (dy <= 0) return;
      if (!onGrab && startScroll > 0) return;
      apply(dy);
      if (e.cancelable) e.preventDefault();
    }, { passive: false });
    sheet.addEventListener("touchend", () => { if (!fromPointer) finish(); });
    sheet.addEventListener("touchcancel", () => { if (!fromPointer) finish(); });
  }

  function openDetail() {
    if (!selected) return;
    setMode("detail");
  }
  function selectCluster(id, focus) {
    const cluster = BY_ID[id] || clusterOfPin(id);
    if (!cluster) return;
    selected = cluster;
    hidePop();
    applyFilterStyles();
    setMode(mode === "detail" ? "detail" : "rail");
    setHash();
    if (focus) {
      const pinId = id !== cluster.id ? id : cluster.id;
      requestAnimationFrame(() => {
        const node = document.querySelector('#pin-anchors circle[data-pin="' + pinId + '"]')
          || document.querySelector('#pin-anchors circle[data-pin="' + cluster.id + '"]');
        if (node) focusAnchor(node);
      });
    }
  }
  window.selectCluster = function (id) { selectCluster(id, true); };

  function toCalc(cluster) {
    const box = document.getElementById("calc-origin");
    const title = document.getElementById("calc-origin-title");
    const text = document.getElementById("calc-origin-text");
    if (box && title && text) {
      title.textContent = cluster.cityRu + " · " + cluster.cityZh;
      text.textContent = cluster.corridor + " Подставьте стоимость фрахта в поле «Фрахт до границы» — к таможенной стоимости она прибавится сама.";
      box.classList.remove("hidden");
    }
    if (api) api.show("calc");
  }

  function onPin(pinEl, clientX, clientY) {
    const mates = nearPins(pinEl);
    if (mates.length > 1) {
      showPop(mates, clientX, clientY);
      return;
    }
    selectCluster(pinEl.dataset.cluster, true);
  }
  function nearPins(pinEl) {
    const a = pinEl.getBoundingClientRect();
    const ax = a.left + a.width / 2, ay = a.top + a.height / 2;
    return [...document.querySelectorAll(".pin:not(.is-dim)")].filter(p => {
      const b = p.getBoundingClientRect();
      return Math.hypot(b.left + b.width / 2 - ax, b.bottom - ay) < 72;
    });
  }
  function showPop(pins, clientX, clientY) {
    const pop = document.getElementById("pin-pop");
    const stage = document.querySelector(".map-stage");
    pop.hidden = false;
    pop.innerHTML = "<p>Здесь несколько кластеров</p>" + pins.map(p => {
      const c = BY_ID[p.dataset.cluster];
      return '<button type="button" data-go="' + c.id + '" data-pin="' + p.dataset.pin + '"><b>' + esc(c.cityRu) + "</b><small>" + esc(c.line) + "</small></button>";
    }).join("");
    const r = stage.getBoundingClientRect();
    pop.style.left = Math.max(8, clientX - r.left + 10) + "px";
    pop.style.top = Math.max(8, clientY - r.top + 10) + "px";
    const pr = pop.getBoundingClientRect();
    if (pr.right > r.right - 8) pop.style.left = Math.max(8, r.width - pr.width - 8) + "px";
    if (pr.bottom > r.bottom - 8) pop.style.top = Math.max(8, clientY - r.top - pr.height - 12) + "px";
    pop.querySelectorAll("[data-go]").forEach(b => {
      b.onclick = () => selectCluster(b.dataset.pin || b.dataset.go, true);
    });
  }

  function refresh() {
    document.getElementById("map-clear").classList.toggle("hidden", !document.getElementById("map-q").value);
    const list = visibleClusters();
    if (selected && list.indexOf(selected) === -1) {
      selected = null;
      mode = "rail";
    }
    applyFilterStyles();
    renderBody();
    const filtering = cat || norm(document.getElementById("map-q").value);
    if (document.querySelector("#pin-anchors circle")) {
      if (filtering) fitVisible(true);
      else fitPins(false);
    }
  }

  function bindViewport() {
    const vp = document.getElementById("map-viewport");
    vp.addEventListener("pointerdown", e => {
      if (e.button != null && e.button !== 0) return;
      if (e.target.closest(".map-zoom, .pin-pop, .map-dock, .map-tools, .detail-sheet")) return;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      gesture = {
        x: e.clientX, y: e.clientY, camx: cam.x, camy: cam.y,
        moved: false, pin: e.target.closest(".pin"), dist: 0
      };
      hidePop();
      try { vp.setPointerCapture(e.pointerId); } catch (err) { /* synthetic events have no capture */ }
    });
    vp.addEventListener("touchmove", e => {
      if (e.cancelable) e.preventDefault();
    }, { passive: false });
    vp.addEventListener("pointermove", e => {
      if (!pointers.has(e.pointerId) || !gesture) return;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pointers.size >= 2) {
        const pts = [...pointers.values()];
        const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y) || 1;
        if (gesture.dist) zoomAt((pts[0].x + pts[1].x) / 2, (pts[0].y + pts[1].y) / 2, dist / gesture.dist, false);
        gesture.dist = dist;
        gesture.moved = true;
        return;
      }
      const dx = e.clientX - gesture.x, dy = e.clientY - gesture.y;
      if (Math.hypot(dx, dy) > 6) gesture.moved = true;
      if (gesture.moved) {
        cam.x = gesture.camx + dx;
        cam.y = gesture.camy + dy;
        userMoved = true;
        clampCam();
        applyCam(false);
      }
    });
    function endPointer(e) {
      const was = gesture;
      pointers.delete(e.pointerId);
      if (pointers.size === 0) gesture = null;
      else gesture = null;
      if (was && !was.moved && was.pin && pointers.size === 0) onPin(was.pin, e.clientX, e.clientY);
    }
    vp.addEventListener("pointerup", endPointer);
    vp.addEventListener("pointercancel", endPointer);
    vp.addEventListener("wheel", e => {
      e.preventDefault();
      zoomAt(e.clientX, e.clientY, e.deltaY < 0 ? 1.12 : 1 / 1.12, false);
    }, { passive: false });
    document.getElementById("map-zoom").addEventListener("click", e => {
      const b = e.target.closest("button");
      if (!b) return;
      const r = vp.getBoundingClientRect();
      if (b.dataset.z === "in") zoomAt(r.left + r.width / 2, r.top + r.height / 2, 1.25, true);
      else if (b.dataset.z === "out") zoomAt(r.left + r.width / 2, r.top + r.height / 2, 1 / 1.25, true);
      else fitPins(true);
    });
  }

  function loadMap() {
    const status = document.getElementById("map-status");
    return fetch("assets/china.svg?v=20261212d")
      .then(r => { if (!r.ok) throw new Error("map"); return r.text(); })
      .then(svg => {
        const world = document.getElementById("map-world");
        world.innerHTML = svg;
        const root = world.querySelector("svg");
        const vb = root.viewBox.baseVal;
        worldW = vb.width || 1000;
        worldH = vb.height || 841;
        world.style.width = worldW + "px";
        world.style.height = worldH + "px";
        root.setAttribute("width", worldW);
        root.setAttribute("height", worldH);
        status.hidden = true;
        renderPins();
        requestAnimationFrame(() => {
          if (selected) {
            const node = document.querySelector('#pin-anchors circle[data-pin="' + selected.id + '"]');
            applyFilterStyles();
            if (node) focusAnchor(node);
            else fitPins(false);
          } else fitPins(false);
        });
      })
      .catch(() => {
        status.hidden = false;
        status.textContent = "Карта не загрузилась. Карточки кластеров внизу работают без неё.";
      });
  }

  function renderChips() {
    const box = document.getElementById("map-chips");
    box.innerHTML = CATS.map(c => '<button type="button" class="chip" data-cat="' + c.id + '" aria-pressed="false">' + esc(c.label) + "</button>").join("");
    box.addEventListener("click", e => {
      const b = e.target.closest("button");
      if (!b) return;
      cat = cat === b.dataset.cat ? null : b.dataset.cat;
      box.querySelectorAll(".chip").forEach(x => {
        const on = x.dataset.cat === cat;
        x.classList.toggle("on", on);
        x.setAttribute("aria-pressed", on ? "true" : "false");
      });
      refresh();
    });
  }

  window.initClusterMap = function (bridge) {
    api = bridge;
    mode = "rail";
    renderChips();
    renderBody();
    bindViewport();
    const input = document.getElementById("map-q");
    input.addEventListener("input", refresh);
    document.getElementById("map-clear").onclick = () => { input.value = ""; refresh(); input.focus(); };
    const originX = document.getElementById("calc-origin-x");
    if (originX) originX.onclick = () => document.getElementById("calc-origin").classList.add("hidden");
    desktopQ.addEventListener("change", () => renderBody());
    window.addEventListener("resize", () => { if (!userMoved) fitPins(false); else layoutPills(); });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape") {
        hidePop();
        if (mode === "detail") setMode("rail");
        else if (selected) showList();
      }
    });
    loadMap();
  };
})();
