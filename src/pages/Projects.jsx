import { useEffect, useId, useRef, useState } from "react";
import Heading from "./Heading.jsx";
import { projects, defaultImage, defaultImageCredit } from "../data.js";

const PAGE_SIZE = 6;

const SORTS = {
  newest: {
    label: "Newest first",
    fn: (a, b) =>
      b.start.localeCompare(a.start) || a.title.localeCompare(b.title),
  },
  oldest: {
    label: "Oldest first",
    fn: (a, b) =>
      a.start.localeCompare(b.start) || a.title.localeCompare(b.title),
  },
  name: { label: "Name A–Z", fn: (a, b) => a.title.localeCompare(b.title) },
};

const types = [...new Set(projects.map((p) => p.type))].sort();

function matchesQuery(p, query) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return true;
  const text = [p.title, p.description, p.dates, ...p.tags]
    .join(" ")
    .toLowerCase();
  return words.every((w) => text.includes(w));
}

function ImageCredit({ text }) {
  const [hover, setHover] = useState(false);
  const [pinned, setPinned] = useState(false);
  const ref = useRef(null);
  const id = useId();
  const open = hover || pinned;

  useEffect(() => {
    if (!pinned) return;
    const close = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setPinned(false);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [pinned]);

  return (
    <div
      className="credit"
      ref={ref}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setPinned(false);
          setHover(false);
        }
      }}
    >
      <button
        type="button"
        className="credit-button"
        aria-label="Image credits"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setPinned((v) => !v)}
        onBlur={() => setPinned(false)}
      >
        <svg
          viewBox="0 0 24 24"
          width="18"
          height="18"
          aria-hidden="true"
          focusable="false"
        >
          <circle
            cx="12"
            cy="12"
            r="10"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="M12 11v6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="12" cy="7.5" r="1.25" fill="currentColor" />
        </svg>
      </button>
      <p id={id} className="credit-popup" role="tooltip" hidden={!open}>
        {text}
      </p>
    </div>
  );
}

function ProjectMedia({ p }) {
  const candidates = [p.image, defaultImage].filter(Boolean);
  const [index, setIndex] = useState(0);
  const src = candidates[index];
  if (!src) return null;

  const usingDefault = src === defaultImage && p.image !== defaultImage;
  const credit = usingDefault ? defaultImageCredit : p.imageCredit;
  const alt = usingDefault ? "" : (p.imageAlt ?? `Screenshot of ${p.title}`);

  return (
    <div className="card-media">
      <img
        className="card-image"
        src={`${import.meta.env.BASE_URL}${src}`}
        alt={alt}
        loading="lazy"
        onError={() => setIndex((i) => i + 1)}
      />
      {credit && <ImageCredit text={credit} />}
    </div>
  );
}

function ProjectCard({ p }) {
  return (
    <article className={p.link ? "card has-link" : "card"}>
      <ProjectMedia p={p} />
      <h2 className="card-title">
        {p.link ? (
          <a
            className="card-link"
            href={p.link}
            target="_blank"
            rel="noreferrer"
          >
            {p.title}
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        ) : (
          p.title
        )}
      </h2>
      {p.dates && <p className="card-dates">{p.dates}</p>}
      <p className="card-text">{p.description}</p>
      <ul className="pills">
        {p.tags.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </article>
  );
}

export default function Projects() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("all");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);
  const topRef = useRef(null);

  const change = (setter) => (e) => {
    setter(e.target.value);
    setPage(1);
  };

  const results = projects
    .filter((p) => matchesQuery(p, query))
    .filter((p) => type === "all" || p.type === type)
    .sort(SORTS[sort].fn);

  const totalPages = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const current = Math.min(page, totalPages);
  const start = (current - 1) * PAGE_SIZE;
  const visible = results.slice(start, start + PAGE_SIZE);

  const filtering = query.trim() !== "" || type !== "all";
  const clearAll = () => {
    setQuery("");
    setType("all");
    setPage(1);
  };

  const goTo = (n) => {
    setPage(n);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="page page-wide">
      <Heading
        small="things i have made!!"
        title="projects"
        sub="click on any of the cards for external links (if available)"
      />

      <div className="toolbar" ref={topRef}>
        <div className="toolbar-row">
          <label htmlFor="project-search" className="visually-hidden">
            Search projects
          </label>
          <input
            id="project-search"
            className="search-input"
            type="search"
            placeholder="search by name, tool or topic"
            value={query}
            onChange={change(setQuery)}
            autoComplete="off"
          />

          <label className="visually-hidden" htmlFor="filter-type">
            Filter by type
          </label>
          <select id="filter-type" value={type} onChange={change(setType)}>
            <option value="all">All types</option>
            {types.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>

          <label className="visually-hidden" htmlFor="sort-by">
            Sort projects
          </label>
          <select id="sort-by" value={sort} onChange={change(setSort)}>
            {Object.entries(SORTS).map(([key, s]) => (
              <option key={key} value={key}>
                {s.label}
              </option>
            ))}
          </select>
        </div>

        <p className="search-count" aria-live="polite">
          {results.length === 0
            ? "0 projects"
            : `Showing ${start + 1}–${start + visible.length} of ${results.length} project${results.length === 1 ? "" : "s"}`}
          {filtering && (
            <>
              {" "}
              <button type="button" className="link-button" onClick={clearAll}>
                Clear filters
              </button>
            </>
          )}
        </p>
      </div>

      {visible.length > 0 ? (
        <div className="project-grid">
          {visible.map((p) => (
            <ProjectCard key={p.title} p={p} />
          ))}
        </div>
      ) : (
        <div className="search-empty">
          <p>
            No projects match these filters. Try a different tool or topic, or
            clear the filters.
          </p>
          <button type="button" onClick={clearAll}>
            Clear filters
          </button>
        </div>
      )}

      {totalPages > 1 && (
        <nav className="pagination" aria-label="Projects pages">
          <button
            type="button"
            onClick={() => goTo(current - 1)}
            disabled={current === 1}
          >
            Previous
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => goTo(n)}
              aria-label={`Page ${n}`}
              aria-current={n === current ? "page" : undefined}
              className={n === current ? "is-current" : undefined}
            >
              {n}
            </button>
          ))}
          <button
            type="button"
            onClick={() => goTo(current + 1)}
            disabled={current === totalPages}
          >
            Next
          </button>
        </nav>
      )}
    </section>
  );
}
