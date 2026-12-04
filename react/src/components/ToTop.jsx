import useScrollY from "../hooks/useScrollY.js";
import useReducedMotion from "../hooks/useReducedMotion.js";

export default function ToTop() {
  const visible = useScrollY() > 600;
  const reduceMotion = useReducedMotion();

  return (
    <button
      className={`to-top${visible ? " is-visible" : ""}`}
      id="toTop"
      type="button"
      aria-label="맨 위로"
      onClick={() => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" })}
    >
      ↑
    </button>
  );
}
