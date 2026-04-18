import { useEffect, useState } from "react";
import Item from "./Item";
import "./App.css";

function App() {
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    const controller = new AbortController();

    async function loadItems() {
      try {
        setStatus("loading");
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts",
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Failed to load items");
        }

        const data = await response.json();
        setItems(
          data.slice(0, 6).map((item, index) => ({
            ...item,
            title: `Project update ${index + 1}`,
            body: [
              "This section gives a short and clear summary of the project card. It is written in simple English so the page is easy to understand at a glance.",
              "The layout is designed to feel clean, readable, and modern. Each card opens smoothly and keeps the content simple for quick browsing.",
              "This sample text shows how project information can be presented without clutter. The goal is to make the page look polished and easy to use.",
              "A good interface should be simple and focused. This card keeps the message short, clear, and friendly for anyone visiting the page.",
              "The content here is only placeholder text, but it is fully in English and fits the minimal style of the website.",
              "This final card completes the set with readable text, balanced spacing, and a straightforward presentation."
            ][index],
          }))
        );
        setStatus("ready");
      } catch (error) {
        if (error.name !== "AbortError") {
          setStatus("error");
        }
      }
    }

    loadItems();

    return () => controller.abort();
  }, []);

  return (
    <div className="app-shell">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Simple reading dashboard</p>
          <h1>Manav webl exp4</h1>
          <p className="hero-text">
            A small interface for browsing short articles without clutter. Open
            any card to read the details and keep the overview easy to scan.
          </p>
        </div>

        <div className="hero-panel">
          <div className="hero-stat">
            <span className="hero-stat-label">Loaded</span>
            <strong>{items.length || "--"} posts</strong>
          </div>
          <div className="hero-stat">
            <span className="hero-stat-label">Layout</span>
            <strong>Responsive cards</strong>
          </div>
          <div className="hero-stat">
            <span className="hero-stat-label">Style</span>
            <strong>Minimal + warm</strong>
          </div>
        </div>
      </section>

      <section className="content">
        <div className="section-heading">
          <div>
            <p className="section-label">Latest posts</p>
            <h2>Browse the collection</h2>
          </div>
          <p className="section-note">
            Click a card to expand the full description.
          </p>
        </div>

        {status === "loading" && (
          <div className="item-grid" aria-live="polite">
            {Array.from({ length: 3 }).map((_, index) => (
              <article className="item-card item-card-skeleton" key={index}>
                <div className="skeleton-line skeleton-chip" />
                <div className="skeleton-line skeleton-title" />
                <div className="skeleton-line skeleton-text" />
                <div className="skeleton-line skeleton-text short" />
              </article>
            ))}
          </div>
        )}

        {status === "error" && (
          <div className="empty-state" role="alert">
            <h3>Could not load the posts</h3>
            <p>Check the connection and refresh the page.</p>
          </div>
        )}

        {status === "ready" && (
          <div className="item-grid">
            {items.map((item, index) => (
              <Item
                key={item.id}
                index={index + 1}
                title={item.title}
                body={item.body}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default App;
