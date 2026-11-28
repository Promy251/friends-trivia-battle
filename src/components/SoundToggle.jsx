import { useState } from "react";
import { isMuted, toggleMute } from "../utils/sounds";

export default function SoundToggle() {
  const [muted, setMuted] = useState(isMuted());

  return (
    <button
      className="sound-toggle"
      onClick={() => setMuted(toggleMute())}
      title={muted ? "Turn sound on" : "Turn sound off"}
    >
      {muted ? "🔇" : "🔊"}
    </button>
  );
}
