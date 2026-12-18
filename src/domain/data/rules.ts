import type { LocalizedString } from "@/domain/types";

const L = (kk: string, ru: string, en: string): LocalizedString => ({ kk, ru, en });

export type EcoRule = {
  id: string;
  groupId: "path" | "nature" | "group" | "safety";
  title: LocalizedString;
  body: LocalizedString;
};

export const RULE_GROUPS: { id: EcoRule["groupId"]; title: LocalizedString }[] = [
  { id: "path", title: L("Жол", "Дорога", "The trail") },
  { id: "nature", title: L("Табиғат", "Природа", "Nature") },
  { id: "group", title: L("Топ", "Группа", "The group") },
  { id: "safety", title: L("Қауіпсіздік", "Безопасность", "Safety") },
];

export const RULES_TITLE: LocalizedString = L("Ереже", "Правила", "Rules");

export const RULES_LEAD: LocalizedString = L(
  "Бұл ереже саяхат басталмай тұрып оқылады. Ол бес өңірге бірдей: Алматы мен Жетісу, Ақмола, Шығыс Қазақстан мен Абай, Маңғыстау, Түркістан облысы. Гид пен қорық қызметкерінің нұсқауы осы тізімнен қатаң болса, соны орындаңыз.",
  "Эти правила читают до начала поездки. Они одинаковы для пяти регионов: Алматы и Жетысу, Акмола, Восточный Казахстан и Абай, Мангистау, Туркестанская область. Если гид или сотрудник заповедника даёт более строгое указание, выполняется оно.",
  "Read these rules before the trip. They apply equally in all five regions: Almaty and Zhetisu, Akmola, East Kazakhstan and Abai, Mangystau, and Turkestan Region. If a guide or reserve ranger gives a stricter instruction, follow that."
);

export const ECO_RULES: EcoRule[] = [
  {
    id: "trail",
    groupId: "path",
    title: L("Белгіленген соқпақ", "Отмеченная тропа", "Marked trail"),
    body: L(
      "Тек белгіленген соқпақпен және келісілген жолмен жүріңіз. Каньон ернеуіне, жартас шетіне және көл жағасындағы жұмсақ топыраққа шықпаңыз. Шарынның ернеуінен аулақ болыңыз. Қайыңдыда жағалауды таптамаңыз.",
      "Ходите только по отмеченной тропе и согласованной дороге. Не выходите на кромку каньона, край скалы и мягкую почву у озера. Держитесь дальше от кромки Чарына. На Каинды не вытаптывайте берег.",
      "Walk only on the marked trail and the agreed track. Stay off canyon rims, cliff edges, and the soft ground by a lake. Keep back from the rim at Charyn. At Kaindy, do not trample the shore."
    ),
  },
  {
    id: "vehicles",
    groupId: "path",
    title: L("Көлік және велосипед", "Транспорт и велосипед", "Vehicles and bikes"),
    body: L(
      "Көлік пен велосипед тек рұқсат етілген ізбен жүреді. Бозжырада жолсыз жүру бор топырақты бұзады. Іле Алатауында велосипед тек келісілген жолда. Көлсай мен қорық ішінде көлікті соқпаққа кіргізбеңіз.",
      "Машина и велосипед едут только по разрешённому следу. На Бозжыре съезд с дороги разрушает меловую почву. В Иле-Алатау велосипед — только по согласованной дороге. У Кольсая и внутри заповедника не заезжайте на тропу.",
      "Cars and bicycles stay on the permitted track. At Bozjyra, driving off-track breaks the chalk soil. In Ile-Alatau, cycle only on the agreed road. At Kolsai and inside a reserve, do not drive onto the footpath."
    ),
  },
  {
    id: "fire",
    groupId: "path",
    title: L("От", "Костёр", "Fire"),
    body: L(
      "Отты тек рұқсат етілген алаңда жағыңыз. Орманда, шымды жерде және желді күні от жақпаңыз. Кету алдында отты толық сөндіріңіз.",
      "Костёр разводите только на разрешённой площадке. В лесу, на дёрне и в ветреный день огонь не разводите. Перед уходом погасите его полностью.",
      "Light a fire only on a permitted site. Do not light one in the forest, on turf, or on a windy day. Put it fully out before you leave."
    ),
  },
  {
    id: "waste",
    groupId: "nature",
    title: L("Қоқыс", "Мусор", "Waste"),
    body: L(
      "Қоқысты, оның ішінде тамақ қалдығын, өзіңізбен алып кетіңіз. Сұрыптау орны болса, соған салыңыз. Тамақ қалдығы жануарды соқпаққа үйретеді.",
      "Уносите мусор с собой, включая остатки еды. Если есть сортировка, пользуйтесь ею. Остатки еды приучают животных к тропе.",
      "Pack out all waste, including food scraps. Use sorting bins where they exist. Food scraps teach animals to wait on the trail."
    ),
  },
  {
    id: "wildlife",
    groupId: "nature",
    title: L("Жануар және құс", "Животные и птицы", "Wildlife"),
    body: L(
      "Жануарды тамақтандырмаңыз, қумаңыз және ұяға жақындамаңыз. Құс бақылағанда үнсіз жүріңіз, қатты дыбыс шығармаңыз. Дронды ұя мен табын үстінде ұшырмаңыз.",
      "Не кормите и не преследуйте животных, не подходите к гнёздам. На бёрдвотчинге идите тихо и не шумите. Не запускайте дрон над гнездом или стадом.",
      "Do not feed or chase animals, and do not approach nests. When birding, walk quietly and make no loud noise. Do not fly a drone over a nest or a herd."
    ),
  },
  {
    id: "plants",
    groupId: "nature",
    title: L("Өсімдік және тас", "Растения и камни", "Plants and stones"),
    body: L(
      "Гүл, жидек және бұтақ жұлуға болмайды. Торыштағы шар тасты жылжытпаңыз және үстіне шықпаңыз. Ақсу-Жабағылыда өсімдік жинауға тыйым салынған.",
      "Нельзя срывать цветы, ягоды и ветки. В Торыше не двигайте каменные шары и не забирайтесь на них. В Аксу-Жабаглы сбор растений запрещён.",
      "Do not pick flowers, berries, or branches. At Torysh, do not move the stone spheres or climb them. Collecting plants is forbidden at Aksu-Zhabagly."
    ),
  },
  {
    id: "water",
    groupId: "nature",
    title: L("Су", "Вода", "Water"),
    body: L(
      "Көл мен бұлаққа сабын, тамақ қалдығы және жанармай түспесін. Марқакөлде қайық пен балық аулау тек қорық ережесімен. Суды ысырап етпеңіз.",
      "В озеро и родник не должны попадать мыло, остатки еды и топливо. На Маркаколе лодка и рыбалка — только по правилам заповедника. Не расходуйте воду зря.",
      "Keep soap, food scraps, and fuel out of lakes and springs. At Markakol, boats and fishing follow reserve rules only. Do not waste water."
    ),
  },
  {
    id: "group",
    groupId: "group",
    title: L("Шағын топ", "Малая группа", "Small group"),
    body: L(
      "Топты кіші ұстаңыз. Парк пен қорық лимитін гид айтады. Үлкен топты бірнеше уақытқа бөліңіз. Соқпақта бірінің үстінен бірі жүрмеңіз және шетке шықпаңыз.",
      "Держите группу небольшой. Лимит парка и заповедника называет гид. Большую группу разводите по времени. На тропе не обгоняйте толпой и не сходите на обочину.",
      "Keep the group small. The guide states the park or reserve limit. Split a large group across different times. On the trail, do not bunch up or step off to the side to pass."
    ),
  },
  {
    id: "listen",
    groupId: "group",
    title: L("Гидтің нұсқауы", "Указание гида", "The guide's briefing"),
    body: L(
      "Маршрут басталмай тұрып қауіпсіздік нұсқаулығын тыңдаңыз. Қорық қызметкері тоқта десе, тоқтаңыз. Жергілікті тәртіп осы беттегі жалпы ережеден басым.",
      "До старта выслушайте инструктаж по безопасности. Если сотрудник заповедника говорит остановиться — остановитесь. Местный порядок важнее общего списка на этой странице.",
      "Hear the safety briefing before the route starts. If a reserve ranger says stop, stop. A local order overrides the general list on this page."
    ),
  },
  {
    id: "permit",
    groupId: "safety",
    title: L("Рұқсат", "Разрешение", "Permits"),
    body: L(
      "Үстірт қорығы мен Ақсу-Жабағылына кіру рұқсатпен өтеді. Рұқсатты жолға шықпай тұрып сұраңыз. Рұқсатсыз қорғалатын аймаққа кірмеңіз.",
      "Вход в Устюртский заповедник и Аксу-Жабаглы — по разрешению. Спрашивайте его до выезда. Без разрешения в охраняемую зону не входите.",
      "Ustyurt Reserve and Aksu-Zhabagly require a permit. Ask for it before you travel. Do not enter a protected zone without one."
    ),
  },
  {
    id: "season",
    groupId: "safety",
    title: L("Маусым және ауа райы", "Сезон и погода", "Season and weather"),
    body: L(
      "Тау көлдері мамыр–қыркүйекте ыңғайлы. Маңғыстауға көктем мен күз қолайлы. Бурабай қыста бөлек, қысқа маршрутпен жүреді. Ауа райы бұзылса маршрут тоқтайды: тауда ауа тез өзгереді.",
      "Горные озёра удобны с мая по сентябрь. В Мангистау лучше весна и осень. Зимой Бурабай идёт отдельным коротким маршрутом. Если погода портится, маршрут останавливают: в горах она меняется быстро.",
      "Mountain lakes are practical from May to September. Mangystau is easier in spring and autumn. In winter, Burabay uses a separate short route. If the weather turns, the route stops: mountain weather changes quickly."
    ),
  },
  {
    id: "emergency",
    groupId: "safety",
    title: L("Жедел көмек", "Экстренная помощь", "Emergency"),
    body: L(
      "Жедел нөмір — 112. Топ жетекшісінде байланыс құралы және алғашқы көмек қобдишасы болуы керек. Баламен жеңіл, белгіленген бағытты таңдаңыз. Қараңғыда және дауылда соқпаққа шықпаңыз.",
      "Экстренный номер — 112. У ведущего должны быть связь и аптечка. С детьми выбирайте лёгкий отмеченный маршрут. В темноте и в бурю на тропу не выходите.",
      "The emergency number is 112. The lead guide needs a phone and a first-aid kit. With children, choose an easy marked route. Do not start a trail in the dark or in a storm."
    ),
  },
];
