export const ART_CHOICES = [
  { id: "benzetme", label: "Benzetme" },
  { id: "kisilestirme", label: "Kişileştirme" },
  { id: "konusurma", label: "Konuşturma" },
  { id: "abartma", label: "Abartma" },
];

export const SKILLS = {
  benzetme: "Benzetme",
  kisilestirme: "Kişileştirme",
  abartma: "Abartma",
  konusurma: "Konuşturma",
};

export const guide = [
  {
    id: "benzetme",
    name: "Benzetme",
    definition:
      "Bir varlık, aradaki benzerlikten yararlanılarak başka bir varlığa benzetilir.",
    hunt: "Dizede gibi, sanki, sankim, kadar ara. Bazen edat da yoktur: “elma elmaydı” doğrudan benzetmedir.",
    line: "Öküzleriyle kardeş gibiydi Elif.",
    marks: ["kardeş gibiydi"],
    why: "Elif’in öküzleriyle bağı, kardeşliğe benzetilmiş. “Gibi” benzetme edatıdır.",
  },
  {
    id: "kisilestirme",
    name: "Kişileştirme",
    definition:
      "İnsana özgü bir duygu ya da davranış, insan dışındaki bir varlığa verilir.",
    hunt: "Gülümsemek, inlemek, yas tutmak gibi insan hâllerini toprak, dağ, rüzgâr taşıyorsa kişileştirme vardır.",
    line: "Toprak gülümserdi çarıklı ayaklarına.",
    marks: ["gülümserdi"],
    why: "Gülümsemek insana özgüdür. Bu davranış toprağa verilmiş.",
  },
  {
    id: "abartma",
    name: "Abartma",
    definition:
      "Bir durum, olduğundan çok daha büyük ya da çok daha küçük gösterilir.",
    hunt: "Gerçekte olması zor bir büyüklük görürsen abartmayı sor. Amaç, duyguyu olduğundan güçlü anlatmaktır.",
    line: "Büyüdü gözleri, büyüdü yürek kadar.",
    marks: ["yürek kadar"],
    why: "Kocabaş’ın gözleri gerçekte yürek kadar büyümez. Acısı olduğundan büyük gösterildiği için abartma vardır. “Yürek kadar” bir benzetme izi de taşır; bu dizede öne çıkan sanat abartmadır.",
  },
  {
    id: "konusurma",
    name: "Konuşturma",
    definition: "İnsan dışındaki bir varlık konuşturulur.",
    hunt: "Sözü söyleyen hayvan, bitki ya da cansız bir varlıksa konuşturma vardır. Sözü insan söylüyorsa bu sanat yoktur.",
    line: "Aman Kocabaş, ayağını öpeyim Kocabaş.",
    marks: ["Aman Kocabaş"],
    why: "Bu dize konuşturma örneği değildir. Konuşan Elif’tir. Öküz Kocabaş ağzından bir söz söylenmez.",
    caution: true,
  },
];

export const quiz = [
  {
    id: "q-elma",
    skill: "benzetme",
    line: "Elma elmaydı yanakları, üzüm üzümdü gözleri.",
    prompt: "Bu dizede hangi söz sanatı vardır?",
    answer: "benzetme",
    why: "Elif’in yanakları elmaya, gözleri üzüme benzetilmiştir. Bir varlık başka bir varlığa benzetildiği için bu dizede benzetme vardır.",
  },
  {
    id: "q-toprak",
    skill: "kisilestirme",
    line: "Toprak gülümserdi çarıklı ayaklarına.",
    prompt: "Bu dizede hangi söz sanatı vardır?",
    answer: "kisilestirme",
    why: "Gülümsemek insana özgü bir davranıştır. Davranış toprağa verildiği için kişileştirme vardır.",
  },
  {
    id: "q-dag",
    skill: "kisilestirme",
    line: "İnliyordu dağın ardı, yasla.",
    prompt: "Bu dizede hangi söz sanatı vardır?",
    answer: "kisilestirme",
    why: "İnlemek ve yas tutmak insana özgüdür. Bu hâller dağa verildiği için kişileştirme vardır.",
  },
  {
    id: "q-kardes",
    skill: "benzetme",
    line: "Öküzleriyle kardeş gibiydi Elif.",
    prompt: "Bu dizede hangi söz sanatı vardır?",
    answer: "benzetme",
    why: "“Gibi” benzetme edatıdır. Elif’in öküzleriyle ilişkisi kardeşliğe benzetilmiştir.",
  },
  {
    id: "q-yurek",
    skill: "abartma",
    line: "Büyüdü gözleri, büyüdü yürek kadar.",
    prompt: "Bu dizede öne çıkan söz sanatı hangisidir?",
    answer: "abartma",
    why: "Gözlerin yürek kadar büyümesi gerçekte olmaz. Kocabaş’ın acısı olduğundan büyük gösterildiği için abartma vardır. “Yürek kadar” aynı zamanda benzetme izi taşır; dizenin ölçülen sanatı abartmadır.",
  },
  {
    id: "q-ses",
    skill: "konusurma",
    line: "Aman Kocabaş, ayağını öpeyim Kocabaş.",
    prompt: "Elif, öküzüne seslenir. Bu dizede hangi sanat vardır?",
    options: [
      { id: "konusurma", label: "Konuşturma" },
      { id: "kisilestirme", label: "Kişileştirme" },
      { id: "abartma", label: "Abartma" },
      { id: "yok", label: "Bu sanatlardan biri yok" },
    ],
    answer: "yok",
    why: "Konuşturma olsaydı sözü Kocabaş söylerdi. Burada konuşan Elif’tir. Öküz insan gibi bir cümle kurmaz; kişileştirme ya da abartma da yoktur.",
  },
];

export const evidence = [
  {
    id: "e-toprak",
    skill: "kisilestirme",
    prompt: "Toprağı insan gibi gösteren sözcüğü seç.",
    tokens: [
      { id: "toprak", text: "Toprak" },
      { id: "gul", text: "gülümserdi", hit: true },
      { id: "carik", text: "çarıklı" },
      { id: "ayak", text: "ayaklarına." },
    ],
    why: "Kanıt sözcük “gülümserdi”dir. Gülümsemek insana özgüdür ve toprağa verilmiştir. “Çarıklı” ile “ayaklarına” Elif’in ayaklarını anlatır; sanatı onlar kurmaz.",
  },
  {
    id: "e-gibi",
    skill: "benzetme",
    prompt: "Benzetme edatını taşıyan sözcüğü seç.",
    tokens: [
      { id: "okuz", text: "Öküzleriyle" },
      { id: "kardes", text: "kardeş" },
      { id: "gibi", text: "gibiydi", hit: true },
      { id: "elif", text: "Elif." },
    ],
    why: "Kanıt sözcük “gibiydi”dir. İçindeki “gibi”, benzetme edatıdır. Elif’in öküzleriyle bağı kardeşliğe benzetilir.",
  },
  {
    id: "e-yurek",
    skill: "abartma",
    prompt: "Gözü olduğundan büyük gösteren bölümü seç.",
    tokens: [
      { id: "buyudu", text: "Büyüdü" },
      { id: "goz", text: "gözleri," },
      { id: "buyudu2", text: "büyüdü" },
      { id: "yurek", text: "yürek kadar.", hit: true },
    ],
    why: "Kanıt “yürek kadar”dır. Göz gerçekte yürek büyüklüğüne varmaz. Bu bölüm, acıyı olduğundan büyük anlatan abartmayı kurar.",
  },
  {
    id: "e-dag",
    skill: "kisilestirme",
    prompt: "Dağa insan duygusu veren iki sözcüğü seç.",
    tokens: [
      { id: "inle", text: "İnliyordu", hit: true },
      { id: "dagin", text: "dağın" },
      { id: "ardi", text: "ardı," },
      { id: "yas", text: "yasla.", hit: true },
    ],
    why: "Kanıt sözcükler “İnliyordu” ve “yasla”dır. İnlemek ve yas tutmak insana özgüdür. İkisi birden dağa verilince kişileştirme kurulur.",
  },
  {
    id: "e-elma",
    skill: "benzetme",
    prompt: "Yanakların ve gözlerin benzetildiği iki şeyi seç.",
    tokens: [
      { id: "elma", text: "Elma", hit: true },
      { id: "elmaydi", text: "elmaydı" },
      { id: "yanak", text: "yanakları," },
      { id: "uzum", text: "üzüm", hit: true },
      { id: "uzumdu", text: "üzümdü" },
      { id: "goz", text: "gözleri." },
    ],
    why: "Yanaklar elmaya, gözler üzüme benzetilmiştir. Kanıt sözcükler “Elma” ve “üzüm”dür.",
  },
];

export const whyItems = [
  {
    id: "w-gicirti",
    skill: "benzetme",
    line: "Uzak cephelerin acısıydı gıcırtılar.",
    prompt: "Bu dizede ne, neye benzetilmiştir?",
    options: [
      {
        id: "a",
        label: "Kağnının gıcırtıları, uzak cephelerin acısına benzetilmiştir.",
      },
      { id: "b", label: "Cepheler, kağnıya benzetilmiştir." },
      { id: "c", label: "Elif, geceye benzetilmiştir." },
      {
        id: "d",
        label: "Benzetme yoktur; dizede yalnızca ses taklidi vardır.",
      },
    ],
    answer: "a",
    why: "Gıcırtılar, uzak cephelerin acısıyla bir tutulmuş. Ses, acıya benzetildiği için benzetme vardır. Bu dizede “gacır gucur” gibi bir yansıma sözcük geçmez.",
  },
  {
    id: "w-yurek",
    skill: "abartma",
    line: "Büyüdü gözleri, büyüdü yürek kadar.",
    prompt: "Bu dize neden abartmadır?",
    options: [
      {
        id: "a",
        label:
          "Göz gerçekte yürek kadar büyümez; Kocabaş’ın acısı olduğundan büyük gösterilmiştir.",
      },
      { id: "b", label: "Kocabaş bu dizede konuştuğu için." },
      { id: "c", label: "Gözler üzüme benzetildiği için." },
      {
        id: "d",
        label: "Yalnızca “büyüdü” yinelenmiştir; başka sanat yoktur.",
      },
    ],
    answer: "a",
    why: "Abartma, gözün yürek kadar büyümesiyle kurulur. Bu büyüklük gerçekte olmaz. “Yürek kadar” benzetme izi taşır; dizenin öne çıkan sanatı yine abartmadır.",
  },
  {
    id: "w-toprak",
    skill: "kisilestirme",
    line: "Toprak gülümserdi çarıklı ayaklarına.",
    prompt: "Kişileştirmeyi kuran gerekçe hangisidir?",
    options: [
      {
        id: "a",
        label: "“Gülümserdi” insana özgüdür ve bu eylem toprağa verilmiştir.",
      },
      { id: "b", label: "“Çarıklı” bir giysi adıdır, bu yüzden benzetme vardır." },
      { id: "c", label: "Toprak, Elif’e bir cümle söylediği için konuşturma vardır." },
      { id: "d", label: "Ayak gerçekte o kadar büyük olmadığı için abartma vardır." },
    ],
    answer: "a",
    why: "Sanatı kuran söz “gülümserdi”dir. Toprak konuşmaz, ayak da büyütülmez. İnsana özgü gülümseme toprağa verilmiştir.",
  },
  {
    id: "w-sanki",
    skill: "benzetme",
    line: "Sankim elif elif uzuyordu, inceliyordu.",
    prompt: "Benzetme hangi sözle anlaşılır?",
    options: [
      {
        id: "a",
        label:
          "“Sankim” sanki anlamındadır; Elif, ince elif harfine benzetilerek uzayıp incelir.",
      },
      { id: "b", label: "Elif konuştuğu için konuşturma vardır." },
      { id: "c", label: "Gece, olduğundan uzun gösterildiği için abartma vardır." },
      { id: "d", label: "“Uzuyordu” yansıma sözcüktür." },
    ],
    answer: "a",
    why: "“Sankim”, benzetme sözüdür. Elif’in incelip uzaması, elif harfinin ince biçimine benzetilmiştir.",
  },
  {
    id: "w-kocabas",
    skill: "konusurma",
    line: "Vur beni, öldür beni, koma yollarda beni.",
    prompt: "Bu dize neden konuşturma değildir?",
    options: [
      {
        id: "a",
        label:
          "Yalvaran Elif’tir. Kocabaş insan dışı bir varlık olduğu hâlde söz söylemez.",
      },
      { id: "b", label: "Çünkü dizede “gibi” yoktur." },
      { id: "c", label: "Çünkü Elif’in yorgunluğu abartılmıştır." },
      { id: "d", label: "Çünkü Kocabaş gülümsemiştir." },
    ],
    answer: "a",
    why: "Konuşturma, sözü insan dışındaki varlığa söyletir. Bu dizelerde konuşan Elif’tir. Kocabaş’tan bir cevap duyulmaz.",
  },
];

export const spot = [
  {
    id: "s-ihtiyar",
    skill: "abartma",
    line: "Kocabaş, çok ihtiyardı, çok zayıftı.",
    claim: "Bu dizede abartma vardır.",
    answer: false,
    why: "İhtiyarlık ve zayıflık, Kocabaş’ın durumu olarak söylenmiş. Bir özellik olduğundan büyük ya da küçük gösterilmemiş.",
  },
  {
    id: "s-gacir",
    skill: "kisilestirme",
    line: "Ta gerilerden başka kağnılar yetişti geçti gacır gucur.",
    claim: "“gacır gucur” sözü kişileştirmedir.",
    answer: false,
    why: "“gacır gucur”, kağnı tekerleğinin sesini taklit eden yansıma sözcüktür. İnsana özgü bir duygu ya da davranış verilmemiştir.",
  },
  {
    id: "s-sanki",
    skill: "benzetme",
    line: "Sankim elif elif uzuyordu, inceliyordu.",
    claim: "Bu dizede benzetme vardır.",
    answer: true,
    why: "“Sankim” benzetme sözüdür. Elif, ince elif harfi gibi uzayıp incelmiş anlatılır.",
  },
  {
    id: "s-elma",
    skill: "abartma",
    line: "Elma elmaydı yanakları, üzüm üzümdü gözleri.",
    claim: "Bu dizede abartma vardır.",
    answer: false,
    why: "Yanak elmaya, göz üzüme benzetilmiş. Dize benzetmedir. Gerçekte olmayan bir büyüklük kurulmamıştır.",
  },
  {
    id: "s-yurek",
    skill: "abartma",
    line: "Büyüdü gözleri, büyüdü yürek kadar.",
    claim: "Bu dizede abartma vardır.",
    answer: true,
    why: "Gözlerin yürek kadar büyümesi gerçekte olmaz. Acı, olduğundan büyük gösterilmiştir.",
  },
  {
    id: "s-dag",
    skill: "kisilestirme",
    line: "İnliyordu dağın ardı, yasla.",
    claim: "Bu dizede kişileştirme vardır.",
    answer: true,
    why: "İnleme ve yas, insana özgü hâllerdir. Dağa verildikleri için kişileştirme vardır.",
  },
];

export const MATCH_BINS = [
  { id: "benzetme", label: "Benzetme" },
  { id: "kisilestirme", label: "Kişileştirme" },
  { id: "abartma", label: "Abartma" },
  { id: "yok", label: "Bu sanatlardan biri yok" },
];

export const pairs = [
  {
    id: "p-elma",
    line: "Elma elmaydı yanakları, üzüm üzümdü gözleri.",
    answer: "benzetme",
    why: "Yanaklar elmaya, gözler üzüme benzetilmiş. Bu dize benzetmedir.",
  },
  {
    id: "p-toprak",
    line: "Toprak gülümserdi çarıklı ayaklarına.",
    answer: "kisilestirme",
    why: "Gülümsemek insana özgüdür ve toprağa verilmiştir. Bu dize kişileştirmedir.",
  },
  {
    id: "p-yurek",
    line: "Büyüdü gözleri, büyüdü yürek kadar.",
    answer: "abartma",
    why: "Göz gerçekte yürek kadar büyümez. Acı olduğundan büyük gösterildiği için abartma vardır.",
  },
  {
    id: "p-kardes",
    line: "Öküzleriyle kardeş gibiydi Elif.",
    answer: "benzetme",
    why: "“Gibi” benzetme edatıdır. Elif’in öküzleriyle bağı kardeşliğe benzetilmiştir.",
  },
  {
    id: "p-dag",
    line: "İnliyordu dağın ardı, yasla.",
    answer: "kisilestirme",
    why: "İnlemek ve yas tutmak insana özgüdür. Bu hâller dağa verildiği için kişileştirme vardır.",
  },
  {
    id: "p-ihtiyar",
    line: "Kocabaş, çok ihtiyardı, çok zayıftı.",
    answer: "yok",
    why: "İhtiyarlık ve zayıflık düz anlatımdır. Benzetme, kişileştirme ya da abartma kurulmamıştır.",
  },
];

export const GAMES = [
  {
    id: "match",
    name: "Eşleştir",
    detail: "Dizeyi doğru söz sanatına bağla.",
    count: "6 dize",
  },
  {
    id: "quiz",
    name: "Hangi sanat?",
    detail: "Dizeyi oku, sanatın adını seç.",
    count: "6 soru",
  },
  {
    id: "hunt",
    name: "Sözcüğü yakala",
    detail: "Sanatı kuran sözcüğü dizede işaretle.",
    count: "5 soru",
  },
  {
    id: "judge",
    name: "Doğru mu?",
    detail: "İddia bu dizeye uyuyor mu, karar ver.",
    count: "6 soru",
  },
];

export function choicesFor(item) {
  return item.options || ART_CHOICES;
}

export function evidenceHits(item) {
  return item.tokens.filter((token) => token.hit).map((token) => token.id);
}
