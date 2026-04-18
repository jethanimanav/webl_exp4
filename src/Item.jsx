import { useState } from "react";

function Item({ index, title, body }) {
  const [show, setShow] = useState(false);

  return (
    <article className={`item-card ${show ? "is-open" : ""}`}>
      <div className="item-meta">
        <span className="item-number">{String(index).padStart(2, "0")}</span>
        <span className="item-tag">{show ? "Open" : "Preview"}</span>
      </div>

      <h3>{title}</h3>
      <p className="item-preview">
        {show ? body : `${body.slice(0, 88)}${body.length > 88 ? "..." : ""}`}
      </p>

      <button
        className="item-toggle"
        onClick={() => setShow(!show)}
        type="button"
      >
        {show ? "Hide details" : "Read more"}
      </button>
    </article>
  );
}

export default Item;
