export default function PillPicker({ label, options, value, onChange }) {
  return (
    <div className="picker">
      <p className="picker-label">{label}</p>
      <div className="pills">
        {options.map((opt) => {
          // Options can be plain values (10) or objects ({ id: "love", label: "💘 Love" })
          const optValue = typeof opt === "object" ? opt.id : opt;
          const optLabel = typeof opt === "object" ? opt.label : opt;
          return (
            <button
              key={optValue}
              className={`pill ${value === optValue ? "selected" : ""}`}
              onClick={() => onChange(optValue)}
            >
              {optLabel}
            </button>
          );
        })}
      </div>
    </div>
  );
}