import { useState } from "react";
import faq from "../data/faq.js";

/** FAQ 아코디언: 한 번에 하나만 열림 */
export default function Faq() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className="faq">
      {faq.map((item, i) => {
        const open = openIndex === i;
        return (
          <div key={item.q} className={`faq__item${open ? " is-open" : ""}`}>
            <button
              className="faq__q"
              type="button"
              aria-expanded={open}
              onClick={() => setOpenIndex(open ? null : i)}
            >
              {item.q}<span className="faq__icon" aria-hidden="true"></span>
            </button>
            <div className="faq__a"><p>{item.a}</p></div>
          </div>
        );
      })}
    </div>
  );
}
