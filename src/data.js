export const ART_CHOICES = [
  { id: "benzetme", label: "Benzetme" },
  { id: "kisilestirme", label: "Kişileştirme" },
  { id: "konusurma", label: "Konuşturma" },
  { id: "abartma", label: "Abartma" },
  { id: "tezat", label: "Tezat" },
];

export const SKILLS = {
  benzetme: "Benzetme",
  kisilestirme: "Kişileştirme",
  abartma: "Abartma",
  konusurma: "Konuşturma",
  tezat: "Tezat",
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
    id: "konusurma",
    name: "Konuşturma",
    definition: "İnsan dışındaki bir varlık konuşturulur ya da insan gibi muhatap alınır.",
    hunt: "Hayvana ya da cansıza söylenen sözü ara. Seslenen insan olsa da muhatap hayvan ya da cansızsa konuşturma vardır.",
    line: "Aman Kocabaş, ayağını öpeyim Kocabaş.",
    marks: ["Aman Kocabaş"],
    why: "Elif, öküz olan Kocabaş’a seslenir. Hayvan insan gibi muhatap alındığı için konuşturma vardır.",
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
    id: "tezat",
    name: "Tezat",
    definition: "Birbirine karşıt kavramlar aynı sözün içinde yan yana getirilir.",
    hunt: "Ağır ile hafif, gece ile gündüz gibi zıt sözcükler bir aradaysa tezat vardır.",
    line: "Gecenin ulu ağırlığına karşı hafifletir, inceden inceden.",
    marks: ["ağırlığına", "hafifletir"],
    why: "Gece “ulu ağırlık” diye çok ağır anlatılır; hemen yanında “hafifletir” vardır. Ağır ile hafif karşı karşıya geldiği için tezat vardır.",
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
    prompt: "Bu dizede hangi söz sanatı vardır?",
    answer: "abartma",
    why: "Göz gerçekte yürek kadar büyümez. Kocabaş’ın acısı olduğundan büyük gösterildiği için abartma vardır.",
  },
  {
    id: "q-sanki",
    skill: "benzetme",
    line: "Sankim elif elif uzuyordu, inceliyordu.",
    prompt: "Bu dizede hangi söz sanatı vardır?",
    answer: "benzetme",
    why: "“Sankim”, sanki demektir. Elif, ince elif harfine benzetilerek uzayıp incelmiş anlatılır.",
  },
  {
    id: "q-tezat",
    skill: "tezat",
    line: "Gecenin ulu ağırlığına karşı hafifletir, inceden inceden.",
    prompt: "Bu dizede hangi söz sanatı vardır?",
    answer: "tezat",
    why: "“Ulu ağırlık” ile “hafifletir” karşıttır. Ağır ve hafif aynı dizede yan yana geldiği için tezat vardır.",
  },
  {
    id: "q-kocabas",
    skill: "konusurma",
    line: "Aman Kocabaş, ayağını öpeyim Kocabaş.",
    prompt: "Bu dizede hangi söz sanatı vardır?",
    answer: "konusurma",
    why: "Elif, öküz olan Kocabaş’a seslenir. Hayvan insan gibi muhatap alındığı için konuşturma vardır.",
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
    prompt: "Dağa insan duygusu veren sözcüğü seç.",
    tokens: [
      { id: "inle", text: "İnliyordu", hit: true },
      { id: "dagin", text: "dağın" },
      { id: "ardi", text: "ardı." },
    ],
    why: "Kanıt sözcük “İnliyordu”dur. İnlemek insana özgüdür ve dağa verilmiştir. Bu yüzden kişileştirme vardır.",
  },
  {
    id: "e-elma",
    skill: "benzetme",
    prompt: "Yanakların benzetildiği sözcüğü seç.",
    tokens: [
      { id: "elma", text: "Elma", hit: true },
      { id: "elmaydi", text: "elmaydı" },
      { id: "yanak", text: "yanakları." },
    ],
    why: "Yanaklar elmaya benzetilmiştir. Kanıt sözcük “Elma”dır.",
  },
  {
    id: "e-tezat",
    skill: "tezat",
    prompt: "Ağırlığın karşıtı olan sözcüğü seç.",
    tokens: [
      { id: "gece", text: "Gecenin" },
      { id: "agir", text: "ağırlığına" },
      { id: "hafif", text: "hafifletir,", hit: true },
      { id: "ince", text: "inceden." },
    ],
    why: "Kanıt sözcük “hafifletir”dir. “Ağırlığına” ile karşıttır. Bu karşıtlık tezatı kurar.",
  },
  {
    id: "e-aman",
    skill: "konusurma",
    prompt: "Kocabaş’a seslenişi başlatan sözü seç.",
    tokens: [
      { id: "aman", text: "Aman", hit: true },
      { id: "kocabas", text: "Kocabaş," },
      { id: "ayak", text: "ayağını" },
      { id: "opeyim", text: "öpeyim." },
    ],
    why: "Kanıt sözcük “Aman”dır. Elif bu sözle öküz olan Kocabaş’a seslenir. Hayvan muhatap alındığı için konuşturma vardır.",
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
    id: "s-kardes",
    skill: "benzetme",
    line: "Öküzleriyle kardeş gibiydi Elif.",
    claim: "Bu dizede benzetme vardır.",
    answer: true,
    why: "“Gibi” benzetme edatıdır. Elif’in öküzleriyle bağı kardeşliğe benzetilmiştir.",
  },
  {
    id: "s-toprak",
    skill: "kisilestirme",
    line: "Toprak gülümserdi çarıklı ayaklarına.",
    claim: "Bu dizede kişileştirme vardır.",
    answer: true,
    why: "Gülümsemek insana özgüdür ve toprağa verilmiştir.",
  },
  {
    id: "s-yurek",
    skill: "abartma",
    line: "Büyüdü gözleri, büyüdü yürek kadar.",
    claim: "Bu dizede abartma vardır.",
    answer: true,
    why: "Göz gerçekte yürek kadar büyümez. Acı olduğundan büyük gösterilmiştir.",
  },
  {
    id: "s-elma",
    skill: "benzetme",
    line: "Elma elmaydı yanakları, üzüm üzümdü gözleri.",
    claim: "Bu dizede benzetme vardır.",
    answer: true,
    why: "Yanaklar elmaya, gözler üzüme benzetilmiştir.",
  },
  {
    id: "s-dag",
    skill: "kisilestirme",
    line: "İnliyordu dağın ardı, yasla.",
    claim: "Bu dizede kişileştirme vardır.",
    answer: true,
    why: "İnlemek insana özgüdür. Bu hâl dağa verildiği için kişileştirme vardır.",
  },
  {
    id: "s-gicirti",
    skill: "benzetme",
    line: "Uzak cephelerin acısıydı gıcırtılar.",
    claim: "Bu dizede benzetme vardır.",
    answer: true,
    why: "Kağnının gıcırtıları, uzak cephelerin acısına benzetilmiştir.",
  },
  {
    id: "s-tezat",
    skill: "tezat",
    line: "Gecenin ulu ağırlığına karşı hafifletir, inceden inceden.",
    claim: "Bu dizede tezat vardır.",
    answer: true,
    why: "“Ulu ağırlık” ile “hafifletir” karşıt kavramlardır. Yan yana geldikleri için tezat vardır.",
  },
  {
    id: "s-kocabas",
    skill: "konusurma",
    line: "Aman Kocabaş, ayağını öpeyim Kocabaş.",
    claim: "Bu dizede konuşturma vardır.",
    answer: true,
    why: "Elif, öküz olan Kocabaş’a seslenir. Hayvan insan gibi muhatap alındığı için konuşturma vardır.",
  },
];

export const MATCH_BINS = [
  { id: "benzetme", label: "Benzetme" },
  { id: "kisilestirme", label: "Kişileştirme" },
  { id: "konusurma", label: "Konuşturma" },
  { id: "abartma", label: "Abartma" },
  { id: "tezat", label: "Tezat" },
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
    id: "p-gicirti",
    line: "Uzak cephelerin acısıydı gıcırtılar.",
    answer: "benzetme",
    why: "Gıcırtılar, uzak cephelerin acısına benzetilmiştir.",
  },
  {
    id: "p-tezat",
    line: "Gecenin ulu ağırlığına karşı hafifletir, inceden inceden.",
    answer: "tezat",
    why: "“Ulu ağırlık” ile “hafifletir” karşıttır. Bu dize tezattır.",
  },
  {
    id: "p-kocabas",
    line: "Aman Kocabaş, ayağını öpeyim Kocabaş.",
    answer: "konusurma",
    why: "Elif, öküz olan Kocabaş’a seslenir. Bu dize konuşturmadır.",
  },
];

export const GAMES = [
  {
    id: "match",
    name: "Eşleştir",
    detail: "Dizeyi doğru söz sanatına bağla.",
    count: "8 dize",
  },
  {
    id: "quiz",
    name: "Hangi sanat?",
    detail: "Dizeyi oku, sanatın adını seç.",
    count: "8 soru",
  },
  {
    id: "hunt",
    name: "Sözcüğü yakala",
    detail: "Sanatı kuran sözcüğü dizede işaretle.",
    count: "7 soru",
  },
  {
    id: "judge",
    name: "Doğru mu?",
    detail: "İddia bu dizeye uyuyor mu, karar ver.",
    count: "8 soru",
  },
];

export function choicesFor(item) {
  return item.options || ART_CHOICES;
}

export function evidenceHits(item) {
  return item.tokens.filter((token) => token.hit).map((token) => token.id);
}
