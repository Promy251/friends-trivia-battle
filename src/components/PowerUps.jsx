export default function PowerUps({ available, onFifty, onPivot, disabled, canPivot }) {
  return (
    <div className="power-ups">
      <button
        className="power-up"
        onClick={onFifty}
        disabled={disabled || !available.fifty}
        title="Remove two wrong answers"
      >
        ✂️ 50/50
      </button>
      <button
        className="power-up pivot"
        onClick={onPivot}
        disabled={disabled || !available.pivot || !canPivot}
        title="Swap this question for a new one"
      >
        🛋️ PIVOT!
      </button>
    </div>
  );
}