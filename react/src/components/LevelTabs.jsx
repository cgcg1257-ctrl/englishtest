import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import curriculum from "../data/curriculum.js";

/** 커리큘럼 레벨 탭: 클릭 또는 좌우 화살표 키로 전환 */
export default function LevelTabs() {
  const [active, setActive] = useState(curriculum[0].id);
  const tabRefs = useRef([]);

  const onKeyDown = (e, i) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const dir = e.key === "ArrowRight" ? 1 : -1;
    const n = (i + dir + curriculum.length) % curriculum.length;
    setActive(curriculum[n].id);
    tabRefs.current[n].focus();
  };

  return (
    <div className="tabs">
      <div className="tabs__list" role="tablist" aria-label="레벨 선택">
        {curriculum.map((level, i) => {
          const on = level.id === active;
          return (
            <button
              key={level.id}
              ref={(el) => { tabRefs.current[i] = el; }}
              className={`tabs__tab${on ? " is-active" : ""}`}
              type="button"
              role="tab"
              aria-selected={on}
              aria-controls={`panel-${level.id}`}
              id={`tab-${level.id}`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(level.id)}
              onKeyDown={(e) => onKeyDown(e, i)}
            >
              {level.name} <small>{level.en}</small>
            </button>
          );
        })}
      </div>

      {curriculum.map((level) => {
        const on = level.id === active;
        return (
          <div
            key={level.id}
            className={`tabs__panel${on ? " is-active" : ""}`}
            role="tabpanel"
            id={`panel-${level.id}`}
            aria-labelledby={`tab-${level.id}`}
            hidden={!on}
          >
            <div className="panel__intro">
              <h2>{level.title}</h2>
              <p>{level.desc}</p>
              <p className="panel__meta">{level.meta}</p>
              <div className="panel__cta">
                <Link to={`/apply?level=${level.id}`} className="btn btn--small">{level.cta}</Link>
              </div>
            </div>
            <ol className="weeks">
              {level.weeks.map((week) => (
                <li key={week.range}>
                  <span>{week.range}</span>
                  <div>
                    <strong>{week.title}</strong>
                    <p>{week.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        );
      })}
    </div>
  );
}
