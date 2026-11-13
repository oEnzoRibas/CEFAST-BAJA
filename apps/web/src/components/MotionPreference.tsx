import { useEffect, useState, useSyncExternalStore } from "react";

const query = "(prefers-reduced-motion: reduce)";
function subscribe(callback: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

export function MotionPreference() {
  const systemReduced = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
  );
  const [requested, setRequested] = useState(false);
  const reduced = systemReduced || requested;

  useEffect(() => {
    document.documentElement.dataset.motion = reduced ? "reduce" : "normal";
    return () => {
      delete document.documentElement.dataset.motion;
    };
  }, [reduced]);

  return (
    <label className="motion-preference">
      <input
        type="checkbox"
        checked={reduced}
        disabled={systemReduced}
        onChange={(event) => setRequested(event.target.checked)}
      />
      <span>
        Reduzir movimento
        {systemReduced && <small>Preferência do sistema</small>}
      </span>
    </label>
  );
}
