import { useEffect, useReducer, useState } from "react";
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
const BOARD_KEY = "dizeden-sanata-board";

const blankPlay = {
  screen: "menu",
  game: null,
  step: 0,
  answers: {},
  picks: [],
  matchMap: {},
  checked: false,
  selectedLine: null,
  shownAt: 0,
  earned: 0,
  saved: false,
  rank: null,
};

function loadBoard() {
  try {
    const raw = JSON.parse(localStorage.getItem(BOARD_KEY) || "[]");
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function addToBoard(board, name, points) {
  const clean = name.trim().slice(0, 24);
  const next = board.map((row) => ({ ...row }));
  if (!clean || points <= 0) return { board: next, rank: null };
  const key = clean.toLocaleLowerCase("tr");
  const found = next.find((row) => row.name.toLocaleLowerCase("tr") === key);
  if (found) {
    found.points += points;
    found.games += 1;
    found.at = Date.now();
  } else {
    next.push({ name: clean, points, games: 1, at: Date.now() });
  }
  next.sort((a, b) => b.points - a.points || a.at - b.at);
  return {
    board: next,
    rank: next.findIndex((row) => row.name.toLocaleLowerCase("tr") === key) + 1,
  };
}

function pointsFor(correct, state) {
  if (!correct) return { points: 0, bonus: "" };
  const previous = Object.values(state.answers);
  const streak = previous.length > 0 && previous[previous.length - 1].correct;
  const fast = state.shownAt && Date.now() - state.shownAt < 12000;
  let points = 100;
  if (streak) points += 25;
  if (fast) points += 15;
  const bonus = [streak ? "seri" : "", fast ? "hızlı" : ""].filter(Boolean).join(" + ");
  return { points, bonus };
}

const initialState = {
  ...blankPlay,
  name: "",
  scores: {},
  board: [],
};

function initState() {
  let saved = {};
  try {
    saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    saved = {};
  }
  return {
    ...initialState,
    screen: "intro",
    name: typeof saved.name === "string" ? saved.name : "",
    scores: saved.scores || {},
    board: loadBoard(),
  };
}

function reducer(state, action) {
  switch (action.type) {
    case "name":
      return { ...state, name: action.name.slice(0, 24) };
    case "menu":
      return {
        ...state,
        ...blankPlay,
        name: state.name,
        scores: state.scores,
        board: state.board,
      };
    case "board":
      return { ...state, screen: "board", board: loadBoard() };
    case "reset-board":
      return { ...state, board: [] };
    case "play":
      return {
        ...state,
        ...blankPlay,
        name: state.name,
        scores: state.scores,
        board: state.board,
        screen: action.game,
        game: action.game,
        shownAt: Date.now(),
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
          [action.id]: {
            choice: action.choice,
            correct: action.correct,
            points: action.points,
            bonus: action.bonus,
          },
        },
      };
    case "pick": {
      const picks = state.picks.includes(action.id)
        ? state.picks.filter((id) => id !== action.id)
        : [...state.picks, action.id];
      return { ...state, picks };
    }
    case "next":
      return { ...state, step: state.step + 1, picks: [], shownAt: Date.now() };
    case "score": {
      const earned = action.points;
      const scores = { ...state.scores, [state.game]: earned };
      if (!state.name.trim() || earned <= 0) {
        return { ...state, screen: "result", earned, scores, saved: false, rank: null };
      }
      const { board, rank } = addToBoard(state.board, state.name, earned);
      return { ...state, screen: "result", earned, scores, board, rank, saved: true };
    }
    case "save-score": {
      const name = action.name.slice(0, 24);
      if (!name.trim() || state.saved || state.earned <= 0) {
        return { ...state, name };
      }
      const { board, rank } = addToBoard(state.board, name, state.earned);
      return { ...state, name, board, rank, saved: true };
    }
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

function TeacherCheer({ clapping, pose = "still", large = false, quiet = false }) {
  return (
    <div className={`hoca ${large ? "is-large" : ""} ${clapping ? "is-clapping" : ""} is-${pose}`}>
      <div className="hoca-stage">
        <img src={`${process.env.PUBLIC_URL}/hoca-cartoon-2.jpg`} alt="Hocanın çizimi" />
        <span className="hands" aria-hidden="true">
          <span className="hand left">👏</span>
          <span className="hand right">👏</span>
        </span>
      </div>
      {!quiet && <p className="hoca-say">{clapping ? "Alkış!" : "Doğru bilin, alkış gelsin."}</p>}
    </div>
  );
}

const INTRO = [
  {
    id: "hi",
    pose: "wave",
    kicker: "Hoş geldiniz",
    title: "Mustafa Kemal’in Kağnısı",
    text: "Merhaba. Elif, kağnısıyla cepheye mermi taşıyor. Biz de şiirin dizelerindeki söz sanatını bulacağız.",
  },
  {
    id: "games",
    pose: "talk",
    kicker: "Oyunlar",
    title: "Dört oyundan birini seç",
    text: "Sırayı sen belirlersin. Her oyunda kanıt, şiirin kendi dizesidir.",
    show: "games",
  },
  {
    id: "arts",
    pose: "talk",
    kicker: "Söz sanatları",
    title: "Bu testte beş sanat var",
    text: "Benzetme, kişileştirme, konuşturma, abartma ve tezat. Her birini şiirin kendi dizesinden bulursun.",
    show: "arts",
  },
  {
    id: "go",
    pose: "clap",
    kicker: "Hazırsın",
    title: "Adını yaz, oyunu seç",
    text: "Doğru bilin, alkış gelsin. Aynı adla oynadıkça sınıf sıralamasında puanın birikir.",
  },
];

function Intro({ dispatch }) {
  const [step, setStep] = useState(0);
  const slide = INTRO[step];
  const last = step === INTRO.length - 1;

  return (
    <section className="panel intro">
      <div className="intro-layout">
        <TeacherCheer
          large
          quiet
          pose={slide.pose}
          clapping={slide.pose === "clap"}
        />
        <div className="bubble" key={slide.id}>
          <p className="meter">{slide.kicker}</p>
          <h1>{slide.title}</h1>
          <p>{slide.text}</p>
          {slide.show === "games" && (
            <ul className="intro-list">
              {GAMES.map((game) => (
                <li key={game.id}>
                  <strong>{game.name}. </strong>
                  {game.detail}
                </li>
              ))}
            </ul>
          )}
          {slide.show === "arts" && (
            <ul className="intro-list">
              {guide.map((item) => (
                <li key={item.id}>
                  <strong>{item.name}. </strong>
                  {item.definition}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <div className="nav-row">
        {step > 0 && (
          <button className="ghost" type="button" onClick={() => setStep((value) => value - 1)}>
            Geri
          </button>
        )}
        {!last && (
          <button className="primary" type="button" onClick={() => setStep((value) => value + 1)}>
            İleri
          </button>
        )}
        <button
          className={last ? "primary" : "ghost"}
          type="button"
          onClick={() => dispatch({ type: "menu" })}
        >
          {last ? "Hadi başlayalım" : "Oyunlara geç"}
        </button>
      </div>
    </section>
  );
}

function Feedback({ ok, points, bonus, children }) {
  return (
    <div className={ok ? "feedback ok pop" : "feedback bad shake"} role="status">
      {ok && (
        <span className="burst" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
        </span>
      )}
      <strong>
        {ok ? "Doğru." : "Kanıt başka."}
        {ok && points > 0 && (
          <span className="points-pop">
            +{points}
            {bonus ? ` · ${bonus}` : ""}
          </span>
        )}
      </strong>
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

function sumPoints(answers) {
  return Object.values(answers).reduce((sum, item) => sum + (item.points || 0), 0);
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

  useEffect(() => {
    localStorage.setItem(BOARD_KEY, JSON.stringify(state.board));
  }, [state.board]);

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
        <div className="top-actions">
          {state.screen !== "menu" && state.screen !== "intro" && (
            <button className="text-button" type="button" onClick={() => dispatch({ type: "menu" })}>
              Oyunlar
            </button>
          )}
          {state.screen !== "board" && state.screen !== "intro" && (
            <button className="text-button" type="button" onClick={() => dispatch({ type: "board" })}>
              Sıralama
            </button>
          )}
        </div>
      </header>

      {state.screen === "intro" && <Intro dispatch={dispatch} />}
      {state.screen === "menu" && <Menu state={state} dispatch={dispatch} />}
      {state.screen === "match" && <Match state={state} dispatch={dispatch} />}
      {state.screen === "quiz" && (
        <Quiz state={state} dispatch={dispatch} items={quiz} title="Sanatın adını seç" />
      )}
      {state.screen === "hunt" && <Hunt state={state} dispatch={dispatch} />}
      {state.screen === "judge" && <Judge state={state} dispatch={dispatch} />}
      {state.screen === "result" && <Result state={state} dispatch={dispatch} />}
      {state.screen === "board" && <Board state={state} dispatch={dispatch} />}

      <p className="fine">
        Dizeler, Fazıl Hüsnü Dağlarca’nın Mustafa Kemal’in Kağnısı şiirinden kısa alıntıdır.
        Sanatlar benzetme, kişileştirme, konuşturma, abartma ve tezattır.
      </p>
    </div>
  );
}

function Menu({ state, dispatch }) {
  return (
    <section className="hero">
      <div className="home-intro">
        <TeacherCheer clapping />
        <div>
          <h1>Mustafa Kemal’in Kağnısı</h1>
          <p className="lede">
            Dört oyundan birini seç. İstediğin oyunu, istediğin sırayla oynayabilirsin.
            Her oyunda söz sanatını şiirin kendi dizesinden bulursun.
          </p>
        </div>
      </div>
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
          placeholder="Sıralama için yaz"
          autoComplete="nickname"
          maxLength={24}
          onChange={(event) => dispatch({ type: "name", name: event.target.value })}
        />
      </label>
      {state.board.length > 0 && (
        <button className="podium" type="button" onClick={() => dispatch({ type: "board" })}>
          {state.board.slice(0, 3).map((row, index) => (
            <span key={row.name}>
              {index + 1}. {row.name} · {row.points}
            </span>
          ))}
        </button>
      )}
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
            {state.scores[game.id] != null && <span>Son oyun {state.scores[game.id]} puan</span>}
          </button>
        ))}
      </div>
      <details className="remind">
        <summary>Sanatları kısaca gör</summary>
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
            {item.definition} Örnek: “{item.line}” {item.why}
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
      <div className="ask-head">
        <div>
          <p className="meter">Eşleştir · {linked}/{pairs.length} bağlandı</p>
          <h1>Dizeyi sanatına bağla</h1>
        </div>
        <TeacherCheer clapping={state.checked && correct > 0} />
      </div>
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
              onClick={() => {
                const bonus = correct === pairs.length ? 50 : 0;
                dispatch({ type: "score", points: correct * 100 + bonus });
              }}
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
  return (
    <section className={`panel ${state.game}`}>
      <div className="ask-head">
        <div>
          <p className="meter">
            {GAMES.find((game) => game.id === state.game)?.name} · {state.step + 1}/{items.length}
          </p>
          <h1>{title}</h1>
        </div>
        <TeacherCheer clapping={Boolean(record?.correct)} />
      </div>
      <Quote line={item.line} />
      <p className="prompt">{item.prompt}</p>
      <div className={stacked ? "stack" : "grid2"}>
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            className={`choice ${choiceClass(option.id, record, item.answer)}`}
            disabled={Boolean(record)}
            onClick={() => {
              const correct = option.id === item.answer;
              const scored = pointsFor(correct, state);
              dispatch({
                type: "answer",
                id: item.id,
                choice: option.id,
                correct,
                points: scored.points,
                bonus: scored.bonus,
              });
            }}
          >
            {option.label}
          </button>
        ))}
      </div>
      {record && (
        <Feedback ok={record.correct} points={record.points} bonus={record.bonus}>
          {item.why}
        </Feedback>
      )}
      {record && (
        <div className="nav-row">
          <button
            className="primary"
            type="button"
            onClick={() => {
              if (last) dispatch({ type: "score", points: sumPoints(state.answers) });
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

function Hunt({ state, dispatch }) {
  const item = evidence[state.step];
  const record = state.answers[item.id];
  const hits = evidenceHits(item);
  const last = state.step === evidence.length - 1;
  function tokenClass(token) {
    const picked = state.picks.includes(token.id);
    if (!record) return picked ? "is-picked" : "";
    if (token.hit) return picked ? "is-right" : "is-missed";
    if (picked) return "is-wrong";
    return "is-dim";
  }

  return (
    <section className="panel hunt">
      <div className="ask-head">
        <div>
          <p className="meter">Sözcüğü yakala · {state.step + 1}/{evidence.length}</p>
          <h1>Sanatı kuran sözü bul</h1>
        </div>
        <TeacherCheer clapping={Boolean(record?.correct)} />
      </div>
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
              const scored = pointsFor(correct, state);
              dispatch({
                type: "answer",
                id: item.id,
                choice: state.picks,
                correct,
                points: scored.points,
                bonus: scored.bonus,
              });
            }}
          >
            Kontrol et
          </button>
        </div>
      )}
      {record && (
        <Feedback ok={record.correct} points={record.points} bonus={record.bonus}>
          {item.why}
        </Feedback>
      )}
      {record && (
        <div className="nav-row">
          <button
            className="primary"
            type="button"
            onClick={() => {
              if (last) dispatch({ type: "score", points: sumPoints(state.answers) });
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
  function judgeClass(value) {
    if (!record) return "";
    if (value === item.answer) return "is-right";
    if (value === record.choice) return "is-wrong";
    return "is-dim";
  }

  return (
    <section className="panel judge">
      <div className="ask-head">
        <div>
          <p className="meter">Doğru mu? · {state.step + 1}/{spot.length}</p>
          <h1>İddia bu dizeye uyuyor mu?</h1>
        </div>
        <TeacherCheer clapping={Boolean(record?.correct)} />
      </div>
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
            onClick={() => {
              const correct = value === item.answer;
              const scored = pointsFor(correct, state);
              dispatch({
                type: "answer",
                id: item.id,
                choice: value,
                correct,
                points: scored.points,
                bonus: scored.bonus,
              });
            }}
          >
            {label}
          </button>
        ))}
      </div>
      {record && (
        <Feedback ok={record.correct} points={record.points} bonus={record.bonus}>
          {item.why}
        </Feedback>
      )}
      {record && (
        <div className="nav-row">
          <button
            className="primary"
            type="button"
            onClick={() => {
              if (last) dispatch({ type: "score", points: sumPoints(state.answers) });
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
  const earned = state.earned || 0;
  const count = state.game === "match" ? pairs.length : (GAME_ITEMS[state.game] || []).length;
  const fill = count ? Math.min(100, Math.round((earned / (count * 100)) * 100)) : 0;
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
  const [draft, setDraft] = useState(state.name);

  return (
    <section className={`panel ${state.game || "quiz"} pop`}>
      <p className="meter">{game?.name}</p>
      <div className="ask-head">
        <h1>{state.rank === 1 ? "Sınıfın birincisisin." : "Oyun bitti."}</h1>
        <TeacherCheer clapping={earned > 0} />
      </div>
      <div className="score-layout">
        <div className="ring" style={{ "--p": fill }}>
          <div>
            <strong>{earned}</strong>
            <span>puan</span>
          </div>
        </div>
        <div>
          {state.saved && state.rank && (
            <p className="lede">
              {state.name}, sıralamada {state.rank}. sıradasın. Başka oyun oynarsan puanın birikir.
            </p>
          )}
          {!state.saved && earned > 0 && (
            <form
              className="field"
              onSubmit={(event) => {
                event.preventDefault();
                dispatch({ type: "save-score", name: draft });
              }}
            >
              Adın
              <input
                value={draft}
                placeholder="Sıralamaya yazılacak ad"
                maxLength={24}
                onChange={(event) => setDraft(event.target.value)}
              />
              <button className="primary" type="submit">
                Sıralamaya ekle
              </button>
            </form>
          )}
          {earned === 0 && (
            <p className="lede">Bu turda puan çıkmadı. Dizelerdeki sanata bir kez daha bak.</p>
          )}
        </div>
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
        <button className="primary" type="button" onClick={() => dispatch({ type: "board" })}>
          Sıralamayı gör
        </button>
        <button className="ghost" type="button" onClick={() => dispatch({ type: "play", game: state.game })}>
          Yeniden oyna
        </button>
      </div>
    </section>
  );
}

function Board({ state, dispatch }) {
  const mine = state.name.trim().toLocaleLowerCase("tr");
  return (
    <section className="panel quiz">
      <p className="meter">Sınıf sıralaması</p>
      <h1>Kim önde?</h1>
      <p className="lede">
        Aynı adla oynadıkça puan birikir. Dört oyunu da çözmek sıralamada yükseltir.
        Liste bu tarayıcıda durur; akıllı tahtada bütün sınıf aynı tabloyu görür.
      </p>
      {state.board.length === 0 ? (
        <p className="hint">Henüz puan yok. Adını yazıp bir oyun bitir.</p>
      ) : (
        <ol className="board">
          {state.board.map((row, index) => (
            <li
              key={row.name}
              className={row.name.toLocaleLowerCase("tr") === mine ? "mine" : ""}
            >
              <span className={`place p${index + 1}`}>{index + 1}</span>
              <strong>{row.name}</strong>
              <em>
                {row.points} puan · {row.games} oyun
              </em>
            </li>
          ))}
        </ol>
      )}
      <div className="actions">
        <button className="primary" type="button" onClick={() => dispatch({ type: "menu" })}>
          Oyuna dön
        </button>
        {state.board.length > 0 && (
          <button
            className="ghost"
            type="button"
            onClick={() => {
              if (window.confirm("Sınıf sıralaması silinsin mi?")) {
                dispatch({ type: "reset-board" });
              }
            }}
          >
            Sıralamayı sıfırla
          </button>
        )}
      </div>
    </section>
  );
}
