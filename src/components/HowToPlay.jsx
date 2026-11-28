const steps = [
  { icon: "👯", title: "Pick your players", text: "Two players share one screen and take turns." },
  { icon: "⚡", title: "Be fast & sneaky", text: "Quick answers earn bonus points. Use power-ups wisely!" },
  { icon: "🏠", title: "Win the apartment", text: "Most points wins. The loser moves out!" },
];

export default function HowToPlay() {
  return (
    <div className="how-to-play">
      <h3>How to play</h3>
      <div className="steps">
        {steps.map((step, i) => (
          <div className="step-card" key={i}>
            <div className="step-icon">{step.icon}</div>
            <h4>{step.title}</h4>
            <p>{step.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}