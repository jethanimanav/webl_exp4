import { useState } from "react";

function Item({ title, body }) {
  const [show, setShow] = useState(false);

  return (
    <div style={{ border: "1px solid black", margin: "10px", padding: "10px" }}>
      <h3>{title}</h3>
      <button onClick={() => setShow(!show)}>
        {show ? "Hide" : "Show"} Details
      </button>
      {show && <p>{body}</p>}
    </div>
  );
}

export default Item;