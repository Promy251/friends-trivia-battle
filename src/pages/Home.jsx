import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import HowToPlay from "../components/HowToPlay";
import PillPicker from "../components/PillPicker";
import { categories, difficulties, getQuestions } from "../data/questions";
import { sounds } from "../utils/sounds";

export default function Home() {
  const navigate = useNavigate();
  const [names, setNames] = useState(["", ""]);
  const [rounds, setRounds] = useState(10);
  const [time, setTime] = useState(15);
  const [category, setCategory] = useState("all");
  const [difficulty, setDifficulty] = useState("all");

  // How many questions match the chosen category + difficulty?
  const available = getQuestions(category, difficulty).length;
  // Use an even number so both players get the same number of turns
  const willPlay = Math.min(rounds, available) - (Math.min(rounds, available) % 2);

  function updateName(i, value) {
    const newNames = [...names];
    newNames[i] = value;
    setNames(newNames);
  }

  function startGame() {
  sounds.countdown();
  const finalNames = names.map((n, i) => n.trim() || `Player ${i + 1}`);
  navigate("/play", {
    state: { names: finalNames, rounds, time, category, difficulty },
  });
}

  let infoText = `📚 ${available} questions in this mix`;
  if (available < 2) infoText = "😬 Not enough questions here. Pick another combo!";
  else if (willPlay < rounds) infoText = `📚 Only ${available} questions here, so you'll play ${willPlay}.`;

  return (
    <div className="app">
      <div className="emoji-row">
        <span>☕</span><span>🛋️</span><span>🍕</span>
        <span>🦃</span><span>🎸</span><span>🦖</span>
      </div>

      <h1>Friends Trivia Battle</h1>
      <p>How well do you <strong>really</strong> know the gang?</p>

      <HowToPlay />

      <div className="setup">
        <h3>🎮 Game Setup</h3>

        <div className="name-inputs">
          <input
            placeholder="Player 1 name"
            value={names[0]}
            maxLength={15}
            onChange={(e) => updateName(0, e.target.value)}
          />
          <span className="vs">VS</span>
          <input
            placeholder="Player 2 name"
            value={names[1]}
            maxLength={15}
            onChange={(e) => updateName(1, e.target.value)}
          />
        </div>

        <PillPicker label="Category" options={categories} value={category} onChange={setCategory} />
        <PillPicker label="Difficulty" options={difficulties} value={difficulty} onChange={setDifficulty} />
        <PillPicker label="Number of questions" options={[6, 10, 16]} value={rounds} onChange={setRounds} />
        <PillPicker label="Seconds per question" options={[10, 15, 20]} value={time} onChange={setTime} />

        <p className="info-text">{infoText}</p>
        <p className="points-info">😊 Easy = 1 pt · 😎 Medium = 2 pts · 🔥 Unagi = 3 pts · ⚡ Fast answer = +1</p>
        <p className="points-info">Each player gets one ✂️ 50/50 and one 🛋️ Pivot! per game</p>
      </div>

      <button className="big" onClick={startGame} disabled={available < 2}>
        Start the Battle 🏁
      </button>
      <br />
      <Link to="/leaderboard" className="small-link">🏆 Leaderboard</Link>
    </div>
  );
}