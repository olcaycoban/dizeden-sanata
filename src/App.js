import { useEffect, useReducer } from "react";
import "./App.css";
import {
  GAMES,
  MATCH_BINS,
  choicesFor,
  evidence,
  evidenceHits,
  guide,
  pairs,
  quiz,
  spot,
} from "./data";

const STORAGE_KEY = "dizeden-sanata-v2";

const blankPlay = {
  screen: "menu",
  game: null,
  step: 0,
  answers: {},
  picks: [],
  matchMap: {},
  checked: false,
  selectedLine: null,
};

const initialState = {
  ...blankPlay,
  name: "",
  scores: {},
};

function initState() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || "{}");
    return {
      ...initialState,
      name: typeof saved.name === "string" ? saved.name : "",
      scores: saved.scores || {},
    };
  } catch {
    return initialState;
  }
}

function reducer(state, action) {
  switch (action.type) {
    case "name":
      return { ...state, name: action.name.slice(0, 24) };
    case "menu":
      return { ...state, ...blankPlay, name: state.name, scores: state.scores };
    case "play":
      return {
        ...state,
        ...blankPlay,
        name: state.name,
        scores: state.scores,
        screen: action.game,
        game: action.game,
      };
    case "select-line":
      if (state.checked) return state;
      return { ...state, selectedLine: action.id };
    case "assign":
      if (state.checked || !state.selectedLine) return state;
      return {
        ...state,
        matchMap: { ...state.matchMap, [state.selectedLine]: action.art },
      };
    case "check-match":
      return { ...state, checked: true, selectedLine: null };
    case "answer":
      if (state.answers[action.id]) return state;
      return {
        ...state,
        answers: {
          ...state.answers,
          [action.id]: { choice: action.choice, correct: action.correct },
        },
      };
    case "pick": {
      const picks = state.picks.includes(action.id)
        ? state.picks.filter((id) => id !== action.id)
        : [...state.picks, action.id];
      return { ...state, picks };
    }
    case "next":
      return { ...state, step: state.step + 1, picks: [] };
    case "score":
      return {
        ...state,
        screen: "result",
        scores: { ...state.scores, [state.game]: action.percent },
      };
    default:
      return state;
  }
}

function Crescent() {
  return (
    <svg className="crescent" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="currentColor" d="M30 6a18 18 0 1 0 0 36 13.5 13.5 0 1 1 0-36z" />
    </svg>
  );
}

function Quote({ line }) {
  return (
    <blockquote className="quote">
      <p>{line}</p>
      <footer>Mustafa Kemal’in Kağnısı · Fazıl Hüsnü Dağlarca</footer>
    </blockquote>
  );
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

function percentOf(correct, total) {
  return total ? Math.round((correct / total) * 100) : 0;
}

const GAME_ITEMS = { quiz, hunt: evidence, judge: spot };

export default function App() {
  const [state, dispatch] = useReducer(reducer, null, initState);

  useEffect(() => {
    sessionStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ name: state.name, scores: state.scores })
    );
  }, [state.name, state.scores]);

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
        {state.screen !== "menu" && (
          <button className="text-button" type="button" onClick={() => dispatch({ type: "menu" })}>
            Oyunlar
          </button>
        )}
      </header>

      {state.screen === "menu" && <Menu state={state} dispatch={dispatch} />}
      {state.screen === "match" && <Match state={state} dispatch={dispatch} />}
      {state.screen === "quiz" && (
        <Quiz state={state} dispatch={dispatch} items={quiz} title="Sanatın adını seç" />
      )}
      {state.screen === "hunt" && <Hunt state={state} dispatch={dispatch} />}
      {state.screen === "judge" && <Judge state={state} dispatch={dispatch} />}
      {state.screen === "result" && <Result state={state} dispatch={dispatch} />}

      <p className="fine">
        Dizeler, Fazıl Hüsnü Dağlarca’nın Mustafa Kemal’in Kağnısı şiirinden kısa alıntıdır.
        Sanatlar 7. sınıf kapsamındaki benzetme, kişileştirme, konuşturma ve abartmadır.
      </p>
    </div>
  );
}

function Menu({ state, dispatch }) {
  return (
    <section className="hero">
      <h1>Mustafa Kemal’in Kağnısı</h1>
      <p className="lede">
        Dört oyundan birini seç. İstediğin oyunu, istediğin sırayla oynayabilirsin.
        Her oyunda söz sanatını şiirin kendi dizesinden bulursun.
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
      <div className="games">
        {GAMES.map((game) => (
          <button
            key={game.id}
            type="button"
            className={`game-card ${game.id}`}
            onClick={() => dispatch({ type: "play", game: game.id })}
          >
            <em>{game.count}</em>
            <strong>{game.name}</strong>
            <span>{game.detail}</span>
            {state.scores[game.id] != null && <span>Son puan %{state.scores[game.id]}</span>}
          </button>
        ))}
      </div>
      <details className="remind">
        <summary>Dört sanatı kısaca gör</summary>
        <div className="legend">
          {guide.map((item) => (
            <span key={item.id} className={`chip ${item.id}`}>
              {item.name}
            </span>
          ))}
        </div>
        {guide.map((item) => (
          <p key={item.id}>
            <strong>{item.name}. </strong>
            {item.definition} Örnek dize: {item.line} {item.why}
          </p>
        ))}
      </details>
    </section>
  );
}

function Match({ state, dispatch }) {
  const linked = Object.keys(state.matchMap).length;
  const correct = pairs.filter((pair) => state.matchMap[pair.id] === pair.answer).length;

  return (
    <section className="panel match">
      <p className="meter">Eşleştir · {linked}/{pairs.length} bağlandı</p>
      <h1>Dizeyi sanatına bağla</h1>
      <p className="hint">
        {state.checked
          ? "Bağlar kilitlendi. Yeşil doğru, kırmızı yeniden bakılacak dize."
          : state.selectedLine
            ? "Şimdi bu dizenin sanatını seç."
            : "Önce bir dize seç, sonra sanatına dokun."}
      </p>
      <div className="bins" role="group" aria-label="Söz sanatları">
        {MATCH_BINS.map((bin) => (
          <button
            key={bin.id}
            type="button"
            className={`bin ${bin.id}`}
            disabled={!state.selectedLine || state.checked}
            onClick={() => dispatch({ type: "assign", art: bin.id })}
          >
            {bin.label}
          </button>
        ))}
      </div>
      <div className="line-list">
        {pairs.map((pair) => {
          const given = state.matchMap[pair.id];
          const label = MATCH_BINS.find((bin) => bin.id === given)?.label;
          let status = "";
          if (state.checked) status = given === pair.answer ? "is-right" : "is-wrong";
          else if (state.selectedLine === pair.id) status = "is-on";
          return (
            <div key={pair.id}>
              <button
                type="button"
                className={`line-card ${status}`}
                disabled={state.checked}
                onClick={() => dispatch({ type: "select-line", id: pair.id })}
              >
                {pair.line}
                {label && (
                  <span className={`chip ${given}`} aria-hidden="true">
                    {label}
                  </span>
                )}
              </button>
              {state.checked && <p className="why-line">{pair.why}</p>}
            </div>
          );
        })}
      </div>
      <div className="actions">
        {!state.checked ? (
          <button
            className="primary"
            type="button"
            disabled={linked < pairs.length}
            onClick={() => dispatch({ type: "check-match" })}
          >
            Eşleşmeleri kontrol et
          </button>
        ) : (
          <>
            <button
              className="primary"
              type="button"
              onClick={() =>
                dispatch({ type: "score", percent: percentOf(correct, pairs.length) })
              }
            >
              Sonucu gör · {correct}/{pairs.length}
            </button>
            <button className="ghost" type="button" onClick={() => dispatch({ type: "menu" })}>
              Oyunlara dön
            </button>
          </>
        )}
      </div>
    </section>
  );
}

function Quiz({ state, dispatch, items, title }) {
  const item = items[state.step];
  const record = state.answers[item.id];
  const options = choicesFor(item);
  const stacked = options.some((option) => option.label.length > 22);
  const last = state.step === items.length - 1;
  const correctCount = Object.values(state.answers).filter((answer) => answer.correct).length;

  return (
    <section className={`panel ${state.game}`}>
      <p className="meter">
        {GAMES.find((game) => game.id === state.game)?.name} · {state.step + 1}/{items.length}
      </p>
      <h1>{title}</h1>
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
                type: "answer",
                id: item.id,
                choice: option.id,
                correct: option.id === item.answer,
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
            className="primary"
            type="button"
            onClick={() => {
              if (last) {
                dispatch({
                  type: "score",
                  percent: percentOf(correctCount, items.length),
                });
              } else dispatch({ type: "next" });
            }}
          >
            {last ? "Sonucu gör" : "Sonraki dize"}
          </button>
        </div>
      )}
    </section>
  );
}

function Hunt({ state, dispatch }) {
  const item = evidence[state.step];
  const record = state.answers[item.id];
  const hits = evidenceHits(item);
  const last = state.step === evidence.length - 1;
  const correctCount = Object.values(state.answers).filter((answer) => answer.correct).length;

  function tokenClass(token) {
    const picked = state.picks.includes(token.id);
    if (!record) return picked ? "is-picked" : "";
    if (token.hit) return picked ? "is-right" : "is-missed";
    if (picked) return "is-wrong";
    return "is-dim";
  }

  return (
    <section className="panel hunt">
      <p className="meter">Sözcüğü yakala · {state.step + 1}/{evidence.length}</p>
      <h1>Sanatı kuran sözü bul</h1>
      <p className="prompt">{item.prompt}</p>
      {hits.length > 1 && !record && <p className="hint">{hits.length} sözcük seç, sonra kontrol et.</p>}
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
            className="primary"
            type="button"
            disabled={state.picks.length === 0}
            onClick={() => {
              const correct =
                state.picks.length === hits.length &&
                hits.every((id) => state.picks.includes(id));
              dispatch({ type: "answer", id: item.id, choice: state.picks, correct });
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
            className="primary"
            type="button"
            onClick={() => {
              if (last) dispatch({ type: "score", percent: percentOf(correctCount, evidence.length) });
              else dispatch({ type: "next" });
            }}
          >
            {last ? "Sonucu gör" : "Sonraki dize"}
          </button>
        </div>
      )}
    </section>
  );
}

function Judge({ state, dispatch }) {
  const item = spot[state.step];
  const record = state.answers[item.id];
  const last = state.step === spot.length - 1;
  const correctCount = Object.values(state.answers).filter((answer) => answer.correct).length;

  function judgeClass(value) {
    if (!record) return "";
    if (value === item.answer) return "is-right";
    if (value === record.choice) return "is-wrong";
    return "is-dim";
  }

  return (
    <section className="panel judge">
      <p className="meter">Doğru mu? · {state.step + 1}/{spot.length}</p>
      <h1>İddia bu dizeye uyuyor mu?</h1>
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
            className={`judge-btn ${judgeClass(value)}`}
            disabled={Boolean(record)}
            onClick={() =>
              dispatch({
                type: "answer",
                id: item.id,
                choice: value,
                correct: value === item.answer,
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
            className="primary"
            type="button"
            onClick={() => {
              if (last) dispatch({ type: "score", percent: percentOf(correctCount, spot.length) });
              else dispatch({ type: "next" });
            }}
          >
            {last ? "Sonucu gör" : "Sonraki dize"}
          </button>
        </div>
      )}
    </section>
  );
}

function Result({ state, dispatch }) {
  const game = GAMES.find((item) => item.id === state.game);
  const percent = state.scores[state.game] ?? 0;
  const items = GAME_ITEMS[state.game];
  const misses =
    state.game === "match"
      ? pairs
          .filter((pair) => state.matchMap[pair.id] !== pair.answer)
          .map((pair) => ({ id: pair.id, line: pair.line, why: pair.why }))
      : (items || [])
          .filter((item) => state.answers[item.id] && !state.answers[item.id].correct)
          .map((item) => ({
            id: item.id,
            line: item.line || item.tokens.map((token) => token.text).join(" "),
            why: item.why,
          }));
  const student = state.name.trim();
  const note =
    percent >= 85
      ? "Bu oyunda dizelerdeki kanıtı yerinde buldun."
      : percent >= 50
        ? "Birkaç dizede kanıt karıştı. Açıklamaya bir kez daha bak."
        : "Sanat, dizedeki tek bir söze bakınca netleşir. Aynı oyunu yeniden deneyebilirsin.";

  return (
    <section className={`panel ${state.game || "quiz"}`}>
      <p className="meter">{game?.name}</p>
      <h1>{student ? `${student}, oyun bitti.` : "Oyun bitti."}</h1>
      <div className="score-layout">
        <div className="ring" style={{ "--p": percent }}>
          <div>
            <strong>%{percent}</strong>
            <span>puan</span>
          </div>
        </div>
        <p className="lede">{note}</p>
      </div>
      {misses.length > 0 && (
        <div className="misses">
          <h2>Yeniden bakılacak dizeler</h2>
          {misses.map((miss) => (
            <article key={miss.id}>
              <h3>{miss.line}</h3>
              <p>{miss.why}</p>
            </article>
          ))}
        </div>
      )}
      <div className="actions">
        <button className="primary" type="button" onClick={() => dispatch({ type: "menu" })}>
          Başka oyun seç
        </button>
        <button
          className="ghost"
          type="button"
          onClick={() => dispatch({ type: "play", game: state.game })}
        >
          Yeniden oyna
        </button>
      </div>
    </section>
  );
}
