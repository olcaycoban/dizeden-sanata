import { useEffect, useMemo, useReducer } from "react";
import "./App.css";
import {
  SKILLS,
  choicesFor,
  evidence,
  evidenceHits,
  guide,
  quiz,
  spot,
  whyItems,
} from "./data";

const STORAGE_KEY = "dizeden-sanata-v1";
const FLOW = ["guide", "quiz", "evidence", "why", "spot", "report"];

const initialState = {
  name: "",
  station: "home",
  guideStep: 0,
  guideOpen: false,
  quizStep: 0,
  quiz: {},
  evidenceStep: 0,
  evidencePicks: [],
  evidence: {},
  whyStep: 0,
  why: {},
  spotStep: 0,
  spot: {},
};

function initState() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return initialState;
    const saved = JSON.parse(raw);
    return {
      ...initialState,
      ...saved,
      evidencePicks: Array.isArray(saved.evidencePicks) ? saved.evidencePicks : [],
      quiz: saved.quiz || {},
      evidence: saved.evidence || {},
      why: saved.why || {},
      spot: saved.spot || {},
    };
  } catch {
    return initialState;
  }
}

function reducer(state, action) {
  switch (action.type) {
    case "name":
      return { ...state, name: action.name.slice(0, 24) };
    case "goto":
      return { ...state, station: action.station };
    case "guide":
      return { ...state, guideStep: action.step, guideOpen: false };
    case "reveal":
      return { ...state, guideOpen: true };
    case "quiz":
      if (state.quiz[action.id]) return state;
      return {
        ...state,
        quiz: {
          ...state.quiz,
          [action.id]: { choice: action.choice, correct: action.correct, skill: action.skill },
        },
      };
    case "quiz-next":
      return { ...state, quizStep: state.quizStep + 1 };
    case "pick": {
      const picks = state.evidencePicks.includes(action.id)
        ? state.evidencePicks.filter((id) => id !== action.id)
        : [...state.evidencePicks, action.id];
      return { ...state, evidencePicks: picks };
    }
    case "evidence":
      if (state.evidence[action.id]) return state;
      return {
        ...state,
        evidence: {
          ...state.evidence,
          [action.id]: { correct: action.correct, skill: action.skill },
        },
      };
    case "evidence-next":
      return { ...state, evidenceStep: state.evidenceStep + 1, evidencePicks: [] };
    case "why":
      if (state.why[action.id]) return state;
      return {
        ...state,
        why: {
          ...state.why,
          [action.id]: { choice: action.choice, correct: action.correct, skill: action.skill },
        },
      };
    case "why-next":
      return { ...state, whyStep: state.whyStep + 1 };
    case "spot":
      if (state.spot[action.id]) return state;
      return {
        ...state,
        spot: {
          ...state.spot,
          [action.id]: { choice: action.choice, correct: action.correct, skill: action.skill },
        },
      };
    case "spot-next":
      return { ...state, spotStep: state.spotStep + 1 };
    case "reset":
      return { ...initialState, name: state.name };
    default:
      return state;
  }
}

function Crescent() {
  return (
    <svg className="crescent" viewBox="0 0 48 48" aria-hidden="true">
      <path
        fill="currentColor"
        d="M30 6a18 18 0 1 0 0 36 13.5 13.5 0 1 1 0-36z"
      />
    </svg>
  );
}

function Quote({ line, marks }) {
  const parts = marks?.length ? splitMarks(line, marks) : [{ text: line, hit: false }];
  return (
    <blockquote className="quote">
      <p>
        {parts.map((part, index) =>
          part.hit ? <mark key={index}>{part.text}</mark> : <span key={index}>{part.text}</span>
        )}
      </p>
      <footer>Mustafa Kemal’in Kağnısı · Fazıl Hüsnü Dağlarca</footer>
    </blockquote>
  );
}

function splitMarks(line, marks) {
  const escaped = [...marks]
    .sort((a, b) => b.length - a.length)
    .map((mark) => mark.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const pattern = new RegExp(`(${escaped.join("|")})`, "g");
  return line
    .split(pattern)
    .filter(Boolean)
    .map((text) => ({
      text,
      hit: marks.includes(text),
    }));
}

function Feedback({ ok, children }) {
  return (
    <div className={ok ? "feedback ok" : "feedback bad"} role="status">
      <strong>{ok ? "Doğru." : "Kanıt başka."}</strong>
      <p>{children}</p>
    </div>
  );
}

function choiceClass(id, record, answer) {
  if (!record) return "";
  if (id === answer) return "is-right";
  if (id === record.choice) return "is-wrong";
  return "is-dim";
}

function collectRecords(state) {
  return [state.quiz, state.evidence, state.why, state.spot].flatMap((group) =>
    Object.entries(group).map(([id, value]) => ({ id, ...value }))
  );
}

function skillStats(records) {
  const stats = {};
  records.forEach((record) => {
    if (!SKILLS[record.skill]) return;
    if (!stats[record.skill]) stats[record.skill] = { correct: 0, total: 0 };
    stats[record.skill].total += 1;
    if (record.correct) stats[record.skill].correct += 1;
  });
  return stats;
}

function judgement(percent) {
  if (percent >= 85) return "Dizelerdeki kanıtı yerinde buldun.";
  if (percent >= 70) return "Sanatların çoğunu dizeden ayırt ettin.";
  if (percent >= 50) return "Birkaç dizede kanıt karıştı. Açıklamalara bir kez daha bak.";
  return "Sanatlar, dizedeki tek bir söze bakınca netleşir. Yeniden çözmek işe yarar.";
}

function missedItems(state) {
  const buckets = [
    ["Hangi sanat?", quiz, state.quiz],
    ["Kanıtı işaretle", evidence, state.evidence],
    ["Neden bu sanat?", whyItems, state.why],
    ["Ayırt et", spot, state.spot],
  ];
  return buckets.flatMap(([station, items, answers]) =>
    items
      .filter((item) => answers[item.id] && !answers[item.id].correct)
      .map((item) => ({
        station,
        line: item.line || item.tokens.map((token) => token.text).join(" "),
        why: item.why,
      }))
  );
}

function reportText(name, records, stats, misses) {
  const correct = records.filter((record) => record.correct).length;
  const total = records.length;
  const percent = total ? Math.round((correct / total) * 100) : 0;
  const lines = [
    `Dizeden Sanata · Mustafa Kemal’in Kağnısı`,
    `Öğrenci: ${name.trim() || "Adsız"}`,
    `Puan: ${correct}/${total} (%${percent})`,
    judgement(percent),
    "",
    ...Object.entries(stats).map(
      ([skill, stat]) => `${SKILLS[skill]}: ${stat.correct}/${stat.total}`
    ),
  ];
  if (misses.length) {
    lines.push("", "Yeniden bakılacak dizeler:");
    misses.forEach((miss) => {
      lines.push(`- ${miss.station}: ${miss.line}`);
      lines.push(`  ${miss.why}`);
    });
  }
  return lines.join("\n");
}

export default function App() {
  const [state, dispatch] = useReducer(reducer, null, initState);

  useEffect(() => {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const records = useMemo(() => collectRecords(state), [state]);
  const flowIndex = FLOW.indexOf(state.station);

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <Crescent />
          <div>
            <p className="eyebrow">7. Sınıf Türkçe</p>
            <strong>Dizeden Sanata</strong>
          </div>
        </div>
        {state.station !== "home" && (
          <button
            className="text-button"
            type="button"
            onClick={() => {
              const started = records.length > 0 || state.station !== "home";
              if (!started || window.confirm("Yanıtların silinsin ve başa dönülsün mü?")) {
                dispatch({ type: "reset" });
              }
            }}
          >
            Başa dön
          </button>
        )}
      </header>

      {flowIndex >= 0 && (
        <div className="progress" aria-hidden="true">
          <span style={{ width: `${((flowIndex + 1) / FLOW.length) * 100}%` }} />
        </div>
      )}

      {state.station === "home" && <Home state={state} dispatch={dispatch} />}
      {state.station === "guide" && <Guide state={state} dispatch={dispatch} />}
      {state.station === "quiz" && <Quiz state={state} dispatch={dispatch} />}
      {state.station === "evidence" && <Evidence state={state} dispatch={dispatch} />}
      {state.station === "why" && <Why state={state} dispatch={dispatch} />}
      {state.station === "spot" && <Spot state={state} dispatch={dispatch} />}
      {state.station === "report" && <Report state={state} dispatch={dispatch} records={records} />}

      <p className="fine">
        Dizeler, Fazıl Hüsnü Dağlarca’nın Mustafa Kemal’in Kağnısı şiirinden etkinlik için
        kısa alıntıdır. Ölçülen sanatlar 7. sınıf Türkçe kapsamındaki benzetme, kişileştirme,
        konuşturma ve abartmadır.
      </p>
    </div>
  );
}

function Home({ state, dispatch }) {
  return (
    <section className="hero">
      <h1>Mustafa Kemal’in Kağnısı</h1>
      <p className="lede">
        Mustafa Kemal’in Kağnısı şiirindeki dizeleri oku. Söz sanatını hazır bir tanımla değil,
        dizenin kendi sözleriyle bul.
      </p>
      <div className="context">
        <p>
          <strong>Kısa bağlam.</strong> Şiir, Kurtuluş Savaşı’nda kağnısıyla cepheye mermi
          taşıyan Elif’i anlatır. Kocabaş ve Sarıkız, kağnıya koşulu öküzlerdir.
        </p>
      </div>
      <label className="field">
        Adın
        <input
          value={state.name}
          placeholder="İstersen yaz"
          autoComplete="nickname"
          maxLength={24}
          onChange={(event) => dispatch({ type: "name", name: event.target.value })}
        />
      </label>
      <div className="actions">
        <button className="primary" type="button" onClick={() => dispatch({ type: "goto", station: "guide" })}>
          Hatırlatmayla başla
        </button>
        <button className="ghost" type="button" onClick={() => dispatch({ type: "goto", station: "quiz" })}>
          Doğrudan ölçmeye geç
        </button>
      </div>
      <ol className="stations">
        <li>
          <span>1</span>
          <div>
            <strong>Hangi sanat?</strong>
            <p>Dizeyi oku, sanatın adını seç.</p>
          </div>
        </li>
        <li>
          <span>2</span>
          <div>
            <strong>Kanıtı işaretle</strong>
            <p>Sanatı kuran sözcüğü dizenin içinde bul.</p>
          </div>
        </li>
        <li>
          <span>3</span>
          <div>
            <strong>Neden bu sanat?</strong>
            <p>Gerekçeyi yine dizeden seç.</p>
          </div>
        </li>
        <li>
          <span>4</span>
          <div>
            <strong>Ayırt et</strong>
            <p>İddia bu dizeye uyuyor mu, karar ver.</p>
          </div>
        </li>
      </ol>
    </section>
  );
}

function Guide({ state, dispatch }) {
  const item = guide[state.guideStep];
  const last = state.guideStep === guide.length - 1;
  return (
    <section className="panel">
      <header>
        <p className="meter">Isınma · puana yazılmaz · {state.guideStep + 1}/{guide.length}</p>
        <h1>{item.name}</h1>
      </header>
      <p>{item.definition}</p>
      <p>{item.hunt}</p>
      <Quote line={item.line} marks={state.guideOpen ? item.marks : []} />
      {state.guideOpen ? (
        <div className="feedback" role="status">
          <p>{item.why}</p>
        </div>
      ) : (
        <button className="ghost" type="button" onClick={() => dispatch({ type: "reveal" })}>
          {item.caution ? "Neden konuşturma olmadığını gör" : "Dizedeki kanıtı gör"}
        </button>
      )}
      <div className="nav-row">
        {state.guideStep > 0 && (
          <button
            className="nav secondary"
            type="button"
            onClick={() => dispatch({ type: "guide", step: state.guideStep - 1 })}
          >
            Önceki
          </button>
        )}
        <button
          className="nav primary"
          type="button"
          disabled={!state.guideOpen}
          onClick={() => {
            if (last) dispatch({ type: "goto", station: "quiz" });
            else dispatch({ type: "guide", step: state.guideStep + 1 });
          }}
        >
          {last ? "Ölçmeye geç" : "Sonraki sanat"}
        </button>
      </div>
    </section>
  );
}

function Quiz({ state, dispatch }) {
  const item = quiz[state.quizStep];
  const record = state.quiz[item.id];
  const options = choicesFor(item);
  const stacked = options.some((option) => option.label.length > 22);
  const last = state.quizStep === quiz.length - 1;

  return (
    <section className="panel">
      <header>
        <p className="meter">1 · Hangi sanat? · {state.quizStep + 1}/{quiz.length}</p>
        <h1>Sanatın adını dizeden seç</h1>
      </header>
      <Quote line={item.line} />
      <p className="prompt">{item.prompt}</p>
      <div className={stacked ? "stack" : "grid2"}>
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            className={`choice ${choiceClass(option.id, record, item.answer)}`}
            disabled={Boolean(record)}
            onClick={() =>
              dispatch({
                type: "quiz",
                id: item.id,
                choice: option.id,
                correct: option.id === item.answer,
                skill: item.skill,
              })
            }
          >
            {option.label}
          </button>
        ))}
      </div>
      {record && <Feedback ok={record.correct}>{item.why}</Feedback>}
      {record && (
        <div className="nav-row">
          <button
            className="nav primary"
            type="button"
            onClick={() => {
              if (last) dispatch({ type: "goto", station: "evidence" });
              else dispatch({ type: "quiz-next" });
            }}
          >
            {last ? "Kanıt istasyonuna geç" : "Sonraki dize"}
          </button>
        </div>
      )}
    </section>
  );
}

function Evidence({ state, dispatch }) {
  const item = evidence[state.evidenceStep];
  const record = state.evidence[item.id];
  const hits = evidenceHits(item);
  const last = state.evidenceStep === evidence.length - 1;

  function tokenClass(token) {
    const picked = state.evidencePicks.includes(token.id);
    if (!record) return picked ? "is-picked" : "";
    if (token.hit && (picked || record)) return picked ? "is-right" : "is-missed";
    if (picked) return "is-wrong";
    return "is-dim";
  }

  return (
    <section className="panel">
      <header>
        <p className="meter">2 · Kanıtı işaretle · {state.evidenceStep + 1}/{evidence.length}</p>
        <h1>Sanatı kuran sözü bul</h1>
      </header>
      <p className="prompt">{item.prompt}</p>
      {hits.length > 1 && <p className="note">{hits.length} sözcük seç, sonra kontrol et.</p>}
      <div className="tokens">
        {item.tokens.map((token) => (
          <button
            key={token.id}
            type="button"
            className={`token ${tokenClass(token)}`}
            disabled={Boolean(record)}
            onClick={() => dispatch({ type: "pick", id: token.id })}
          >
            {token.text}
          </button>
        ))}
      </div>
      {!record && (
        <div className="nav-row">
          <button
            className="nav primary"
            type="button"
            disabled={state.evidencePicks.length === 0}
            onClick={() => {
              const correct =
                state.evidencePicks.length === hits.length &&
                hits.every((id) => state.evidencePicks.includes(id));
              dispatch({
                type: "evidence",
                id: item.id,
                correct,
                skill: item.skill,
              });
            }}
          >
            Kontrol et
          </button>
        </div>
      )}
      {record && <Feedback ok={record.correct}>{item.why}</Feedback>}
      {record && (
        <div className="nav-row">
          <button
            className="nav primary"
            type="button"
            onClick={() => {
              if (last) dispatch({ type: "goto", station: "why" });
              else dispatch({ type: "evidence-next" });
            }}
          >
            {last ? "Gerekçe istasyonuna geç" : "Sonraki dize"}
          </button>
        </div>
      )}
    </section>
  );
}

function Why({ state, dispatch }) {
  const item = whyItems[state.whyStep];
  const record = state.why[item.id];
  const last = state.whyStep === whyItems.length - 1;
  return (
    <section className="panel">
      <header>
        <p className="meter">3 · Neden bu sanat? · {state.whyStep + 1}/{whyItems.length}</p>
        <h1>Gerekçeyi dizeden seç</h1>
      </header>
      <Quote line={item.line} />
      <p className="prompt">{item.prompt}</p>
      <div className="stack">
        {item.options.map((option) => (
          <button
            key={option.id}
            type="button"
            className={`choice ${choiceClass(option.id, record, item.answer)}`}
            disabled={Boolean(record)}
            onClick={() =>
              dispatch({
                type: "why",
                id: item.id,
                choice: option.id,
                correct: option.id === item.answer,
                skill: item.skill,
              })
            }
          >
            {option.label}
          </button>
        ))}
      </div>
      {record && <Feedback ok={record.correct}>{item.why}</Feedback>}
      {record && (
        <div className="nav-row">
          <button
            className="nav primary"
            type="button"
            onClick={() => {
              if (last) dispatch({ type: "goto", station: "spot" });
              else dispatch({ type: "why-next" });
            }}
          >
            {last ? "Ayırt etme istasyonuna geç" : "Sonraki dize"}
          </button>
        </div>
      )}
    </section>
  );
}

function Spot({ state, dispatch }) {
  const item = spot[state.spotStep];
  const record = state.spot[item.id];
  const last = state.spotStep === spot.length - 1;

  function judgeClass(value) {
    if (!record) return "";
    if (value === item.answer) return "is-right";
    if (value === record.choice) return "is-wrong";
    return "is-dim";
  }

  return (
    <section className="panel">
      <header>
        <p className="meter">4 · Ayırt et · {state.spotStep + 1}/{spot.length}</p>
        <h1>İddia bu dizeye uyuyor mu?</h1>
      </header>
      <Quote line={item.line} />
      <p className="prompt">{item.claim}</p>
      <div className="grid2">
        {[
          [true, "Doğru"],
          [false, "Yanlış"],
        ].map(([value, label]) => (
          <button
            key={label}
            type="button"
            className={`judge ${judgeClass(value)}`}
            disabled={Boolean(record)}
            onClick={() =>
              dispatch({
                type: "spot",
                id: item.id,
                choice: value,
                correct: value === item.answer,
                skill: item.skill,
              })
            }
          >
            {label}
          </button>
        ))}
      </div>
      {record && <Feedback ok={record.correct}>{item.why}</Feedback>}
      {record && (
        <div className="nav-row">
          <button
            className="nav primary"
            type="button"
            onClick={() => {
              if (last) dispatch({ type: "goto", station: "report" });
              else dispatch({ type: "spot-next" });
            }}
          >
            {last ? "Karneni gör" : "Sonraki dize"}
          </button>
        </div>
      )}
    </section>
  );
}

function Report({ state, dispatch, records }) {
  const correct = records.filter((record) => record.correct).length;
  const total = records.length;
  const percent = total ? Math.round((correct / total) * 100) : 0;
  const stats = skillStats(records);
  const misses = missedItems(state);
  const student = state.name.trim();

  async function copy() {
    const text = reportText(student, records, stats, misses);
    try {
      await navigator.clipboard.writeText(text);
      window.alert("Karne kopyalandı. Öğretmenine yapıştırabilirsin.");
    } catch {
      window.prompt("Karneni kopyala:", text);
    }
  }

  return (
    <section className="panel">
      <header>
        <p className="meter">Karne</p>
        <h1>{student ? `${student}, dizeler konuştu.` : "Dizeler konuştu."}</h1>
      </header>
      <div className="score-layout">
        <div className="ring" style={{ "--p": percent }}>
          <div>
            <strong>%{percent}</strong>
            <span>
              {correct}/{total}
            </span>
          </div>
        </div>
        <p className="lede">{judgement(percent)}</p>
      </div>
      <div className="skills">
        {Object.entries(stats).map(([skill, stat]) => (
          <article className="skill" key={skill}>
            <strong>{SKILLS[skill]}</strong>
            <em>
              {stat.correct}/{stat.total} doğru
            </em>
            <div className="bar" aria-hidden="true">
              <span style={{ width: `${(stat.correct / stat.total) * 100}%` }} />
            </div>
          </article>
        ))}
      </div>
      {misses.length > 0 && (
        <div className="misses">
          <h2>Yeniden bakılacak dizeler</h2>
          {misses.map((miss) => (
            <article key={`${miss.station}-${miss.line}`}>
              <h3>{miss.station}</h3>
              <p>{miss.line}</p>
              <p>{miss.why}</p>
            </article>
          ))}
        </div>
      )}
      {misses.length === 0 && total > 0 && (
        <Feedback ok>Dört sanatın kanıtını da dizelerin içinden ayırt ettin.</Feedback>
      )}
      <div className="actions">
        <button className="primary" type="button" onClick={copy}>
          Karneyi kopyala
        </button>
        <button className="ghost" type="button" onClick={() => dispatch({ type: "reset" })}>
          Baştan çöz
        </button>
      </div>
      <p className="note">Bu karne ders içi ölçme içindir. Her madde bir dizeye ve o dizedeki kanıta bağlıdır.</p>
    </section>
  );
}
