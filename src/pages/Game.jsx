import { useState, useEffect } from "react";
import { Link, useLocation, Navigate } from "react-router-dom";
import { getQuestions, categories, POINTS } from "../data/questions";
import PowerUps from "../components/PowerUps";
import { sounds } from "../utils/sounds";
import { bigConfetti, smallBurst } from "../utils/celebrate";

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

// deck  = questions we will play (always an even number)
// spare = leftover questions, used by the PIVOT! power-up
function buildDeck(category, difficulty, rounds) {
  const pool = shuffle(getQuestions(category, difficulty));
  const count = Math.min(rounds, pool.length);
  const size = count - (count % 2);
  return { deck: pool.slice(0, size), spare: pool.slice(size) };
}

const freshPowerUps = () => [
  { fifty: true, pivot: true },
  { fifty: true, pivot: true },
];

export default function Game() {
  const location = useLocation();
  const settings = location.state;

  const names = settings?.names ?? ["Player 1", "Player 2"];
  const rounds = settings?.rounds ?? 10;
  const timeLimit = settings?.time ?? 15;
  const category = settings?.category ?? "all";
  const difficulty = settings?.difficulty ?? "all";

  const [screen, setScreen] = useState("countdown"); // countdown | game | end
  const [count, setCount] = useState(3);
  const [scores, setScores] = useState([0, 0]);
  const [turn, setTurn] = useState(0);
  const [cards, setCards] = useState(() => buildDeck(category, difficulty, rounds));
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(null);
  const [timeLeft, setTimeLeft] = useState(timeLimit);
  const [powerUps, setPowerUps] = useState(freshPowerUps);
  const [hidden, setHidden] = useState([]);
  const [lastPoints, setLastPoints] = useState({ base: 0, bonus: 0 });
  const [pop, setPop] = useState(null); // floating "+3" above a score

  // 3... 2... 1... GO!
  useEffect(() => {
    if (screen !== "countdown") return;
    const t = setTimeout(() => {
      if (count === 0) {
        setScreen("game");
      } else {
        const next = count - 1;
        setCount(next);
        if (next === 0) sounds.go();
        else sounds.countdown();
      }
    }, 800);
    return () => clearTimeout(t);
  }, [screen, count]);

  // Question timer
  useEffect(() => {
    if (screen !== "game" || picked !== null) return;
    const t = setTimeout(() => {
      if (timeLeft <= 1) {
        setTimeLeft(0);
        setPicked("timeout");
        sounds.wrong();
      } else {
        setTimeLeft(timeLeft - 1);
        if (timeLeft - 1 <= 3) sounds.tick(); // tick in the last 3 seconds
      }
    }, 1000);
    return () => clearTimeout(t);
  }, [screen, timeLeft, picked]);

  const deck = cards.deck;

  if (!settings || deck.length === 0) return <Navigate to="/" replace />;

  function resetQuestion() {
    setPicked(null);
    setHidden([]);
    setTimeLeft(timeLimit);
    setPop(null);
  }

  function playAgain() {
    setCards(buildDeck(category, difficulty, rounds));
    setIndex(0);
    setScores([0, 0]);
    setTurn(0);
    setPowerUps(freshPowerUps());
    resetQuestion();
    setCount(3);
    setScreen("countdown");
    sounds.countdown();
  }

  function spendPowerUp(type) {
    const updated = powerUps.map((p, i) => (i === turn ? { ...p, [type]: false } : p));
    setPowerUps(updated);
    sounds.powerUp();
  }

  function applyFiftyFifty() {
    const q = deck[index];
    const wrongOptions = q.options.filter((o) => o !== q.answer);
    setHidden(shuffle(wrongOptions).slice(0, 2));
    spendPowerUp("fifty");
  }

  function applyPivot() {
    const [replacement, ...rest] = cards.spare;
    const newDeck = [...deck];
    newDeck[index] = replacement;
    setCards({ deck: newDeck, spare: rest });
    spendPowerUp("pivot");
    resetQuestion();
  }

  function choose(option) {
    if (picked !== null) return;
    setPicked(option);
    const q = deck[index];

    if (option === q.answer) {
      const base = POINTS[q.difficulty];
      const elapsed = timeLimit - timeLeft;
      const bonus = elapsed < timeLimit / 3 ? 1 : 0;
      setLastPoints({ base, bonus });

      const newScores = [...scores];
      newScores[turn] += base + bonus;
      setScores(newScores);

      setPop({ player: turn, amount: base + bonus, id: Date.now() });
      sounds.correct();
      if (bonus) smallBurst();
    } else {
      sounds.wrong();
    }
  }

  function nextQuestion() {
    if (index + 1 >= deck.length) {
      setScreen("end");
      const [a, b] = scores;
      if (a !== b) {
        sounds.win();
        bigConfetti();
      } else {
        sounds.correct();
      }
      return;
    }
    setIndex(index + 1);
    setTurn(turn === 0 ? 1 : 0);
    resetQuestion();
  }

  // ---------- COUNTDOWN SCREEN ----------
  if (screen === "countdown") {
    return (
      <div className="app">
        <p className="turn">{names[0]} 🆚 {names[1]}</p>
        <div key={count} className="countdown-number">
          {count === 0 ? "GO!" : count}
        </div>
        <p>Get ready...</p>
      </div>
    );
  }

  // ---------- END SCREEN ----------
  if (screen === "end") {
    const [a, b] = scores;
    const winner = a === b ? null : a > b ? 0 : 1;
    const loser = winner === null ? null : winner === 0 ? 1 : 0;
    const result =
      winner === null
        ? "It's a tie! You both keep the apartment. 🤝"
        : `${names[winner]} wins! ${names[loser]} has to give up the apartment!`;

    return (
      <div className="app">
        <div className="trophy">{winner === null ? "🤝" : "🏆"}</div>
        <h1>Game Over</h1>

        <div className="final-scores">
          {names.map((name, i) => (
            <div
              key={i}
              className={`final-card ${winner === i ? "winner" : ""} ${loser === i ? "loser" : ""}`}
            >
              {winner === i && <div className="crown">👑</div>}
              <p>{name}</p>
              <strong>{scores[i]}</strong>
              {loser === i && <div className="moving-box">📦</div>}
            </div>
          ))}
        </div>

        <h2>{result}</h2>
        <button className="big" onClick={playAgain}>Play Again 🔁</button>
        <br />
        <Link to="/" className="small-link">Change players or settings</Link>
      </div>
    );
  }

  // ---------- GAME SCREEN ----------
  const q = deck[index];
  const points = POINTS[q.difficulty];
  const categoryLabel = categories.find((c) => c.id === q.category)?.label;

  return (
    <div className="app">
      <div className="scoreboard">
        {names.map((name, i) => (
          <div key={i} className={`player ${turn === i ? "active" : ""}`}>
            {pop && pop.player === i && (
              <span key={pop.id} className="score-pop">+{pop.amount}</span>
            )}
            {name}
            <strong>{scores[i]}</strong>
            <div className="mini-powers">
              <span className={powerUps[i].fifty ? "" : "used"}>✂️</span>
              <span className={powerUps[i].pivot ? "" : "used"}>🛋️</span>
            </div>
          </div>
        ))}
      </div>

      <p className="meta">
        Question {index + 1} of {deck.length} · ⏱ {timeLeft}s
      </p>

      <div className="timer-bar">
        <div
          className={`timer-fill ${timeLeft <= 5 ? "low" : ""}`}
          style={{ width: `${(timeLeft / timeLimit) * 100}%` }}
        />
      </div>

      <p className="turn">{names[turn]}'s turn</p>

      <div className="q-tags">
        <span className="tag">{categoryLabel}</span>
        <span className={`tag diff-${q.difficulty}`}>
          {q.difficulty === "hard" ? "🔥 Unagi" : q.difficulty} · +{points}
        </span>
      </div>

      <h2>{q.question}</h2>

      <div className="options">
        {q.options.map((opt) => {
          const isHidden = hidden.includes(opt);
          let cls = "option";
          if (isHidden) cls += " hidden-option";
          else if (picked !== null && opt === q.answer) cls += " correct";
          else if (picked === opt) cls += " wrong";
          return (
            <button key={opt} className={cls} onClick={() => choose(opt)} disabled={isHidden}>
              {opt}
            </button>
          );
        })}
      </div>

      <PowerUps
        available={powerUps[turn]}
        onFifty={applyFiftyFifty}
        onPivot={applyPivot}
        disabled={picked !== null}
        canPivot={cards.spare.length > 0}
      />

      {picked !== null && (
        <div className="feedback">
          {picked === "timeout" ? (
            <p>Time's up! ⏰</p>
          ) : picked === q.answer ? (
            <p>
              Correct! +{lastPoints.base} point{lastPoints.base > 1 ? "s" : ""} 🎉
              {lastPoints.bonus > 0 && <span className="bonus">⚡ +1 speed bonus</span>}
            </p>
          ) : (
            <p>Wrong! The answer was {q.answer}.</p>
          )}
          <button className="big" onClick={nextQuestion}>Next ➜</button>
        </div>
      )}
    </div>
  );
}