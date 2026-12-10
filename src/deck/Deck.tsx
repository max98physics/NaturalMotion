import { Children, isValidElement, useCallback, useEffect, useRef, useState, type ReactElement, type ReactNode } from "react";
import { ThemeToggle } from "../components/ui";
import { SlideActive } from "../lib/slide";
import { useTheme, type Theme } from "../lib/theme";
import "./deck.css";

const W = 1920;
const H = 1080;

interface SlideProps {
  /** Shown in the overview while a hidden slide is not loaded. */
  title: string;
  /** Part of the talk this slide belongs to; the parts form the header at the top of every slide. */
  section?: string;
  /** Kept in the deck but skipped by the arrow keys and left out of the PDF. Reachable from the overview. */
  hidden?: boolean;
  /** No padding: the content fills the whole 1920 x 1080 canvas. */
  bare?: boolean;
  /** Leave out the date at the bottom of this slide. */
  noDate?: boolean;
  children: ReactNode;
}

/** One slide. Only carries its settings; <Deck> does the rendering. */
export function Slide(_props: SlideProps) {
  return null;
}

const isField = (t: EventTarget | null) => t instanceof HTMLElement && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable);

/**
 * Shows its <Slide> children one at a time on a fixed 1920 x 1080 canvas that is scaled to the window.
 * The header on every slide lists the parts of the talk; a click jumps to the first slide of a part.
 * The footer of every slide shows today's date.
 *
 * Keys: right / space / page down = next, left / page up = back, Home / End,
 * F = full screen, O or Esc = overview, P = print (one slide per page).
 *
 * `pdf` names a ready-made PDF of the deck per theme; the PDF button downloads it.
 * Not every browser lets a page choose the paper size (Safari prints the slides on
 * upright A4), so the file is more reliable than printing. Without `pdf` the button prints.
 */
export function Deck({ children, pdf }: { children: ReactNode; pdf?: Record<Theme, string> }) {
  const [theme] = useTheme();
  const slides = Children.toArray(children).filter((c): c is ReactElement<SlideProps> => isValidElement(c));
  const shown = slides.map((s, i) => (s.props.hidden ? -1 : i)).filter((i) => i >= 0);
  const sections = [...new Set(slides.map((s) => s.props.section).filter((x): x is string => !!x))];
  const goSection = (name: string) => {
    const first = shown.find((i) => slides[i].props.section === name);
    if (first !== undefined) setCur(first);
  };
  const fromHash = () => {
    const m = /^#(\d+)$/.exec(window.location.hash);
    return m ? shown[Math.min(shown.length, Math.max(1, +m[1])) - 1] : shown[0];
  };
  const [cur, setCur] = useState(fromHash);
  const [overview, setOverview] = useState(false);
  const [ui, setUi] = useState(false);
  // today's date, read once when the page is opened
  const [today] = useState(() => new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }));
  // hidden slides are loaded when they are first opened
  const visited = useRef(new Set<number>());
  visited.current.add(cur);

  const pos = shown.indexOf(cur);
  const next = () => setCur((c) => shown.find((i) => i > c) ?? c);
  const prev = () => setCur((c) => shown.filter((i) => i < c).pop() ?? c);
  const fullscreen = () => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else document.documentElement.requestFullscreen?.().catch(() => {});
  };

  // scale: fit the window, or a grid of small slides in the overview
  const fit = useCallback(() => {
    let s = Math.min(window.innerWidth / W, window.innerHeight / H);
    if (overview) {
      const cols = window.innerWidth < 700 ? 1 : window.innerWidth < 1300 ? 2 : window.innerWidth < 2000 ? 3 : 4;
      s = (window.innerWidth - 56 - 22 * (cols - 1)) / cols / W;
    }
    document.documentElement.style.setProperty("--deck-scale", String(s));
  }, [overview]);
  useEffect(() => {
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [fit]);

  useEffect(() => {
    document.body.classList.toggle("overview", overview);
    if (overview) document.querySelector(".frame.active")?.scrollIntoView({ block: "center" });
    else window.scrollTo(0, 0);
  }, [overview]);

  // the address carries the slide number, so a reload stays on the slide
  useEffect(() => {
    if (pos >= 0 && window.location.hash !== `#${pos + 1}`) window.history.replaceState(null, "", `#${pos + 1}`);
  }, [pos]);
  useEffect(() => {
    const onHash = () => setCur(fromHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key;
      // a focused slider keeps its arrow keys; page up / down still turn the slide
      if (isField(e.target) && k !== "PageDown" && k !== "PageUp") return;
      const button = e.target instanceof HTMLElement && e.target.tagName === "BUTTON";
      if (k === "ArrowRight" || k === "PageDown" || (!button && (k === " " || k === "Enter"))) next();
      else if (k === "ArrowLeft" || k === "PageUp") prev();
      else if (k === "Home") setCur(shown[0]);
      else if (k === "End") setCur(shown[shown.length - 1]);
      else if (k === "f" || k === "F") fullscreen();
      else if (k === "o" || k === "O") setOverview((o) => !o);
      else if (k === "Escape" && !document.fullscreenElement) setOverview((o) => !o);
      else if (k === "p" || k === "P") window.print();
      else return;
      e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // a slider dragged with the mouse gives the arrow keys back to the deck
  useEffect(() => {
    const release = () => {
      const el = document.activeElement;
      if (el instanceof HTMLInputElement && el.type === "range") el.blur();
    };
    window.addEventListener("pointerup", release);
    return () => window.removeEventListener("pointerup", release);
  }, []);

  // the control bar shows while the mouse moves
  useEffect(() => {
    let t = 0;
    const onMove = () => {
      setUi(true);
      window.clearTimeout(t);
      t = window.setTimeout(() => setUi(false), 1800);
    };
    window.addEventListener("mousemove", onMove);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.clearTimeout(t);
    };
  }, []);

  return (
    <>
      <div id="deck">
        {slides.map((s, i) => {
          const { title, section, hidden, bare, noDate, children: content } = s.props;
          const active = i === cur;
          const loaded = !hidden || visited.current.has(i);
          return (
            <div
              key={i}
              className={`frame${active ? " active" : ""}${hidden ? " is-hidden" : ""}`}
              data-n={hidden ? "hidden" : shown.indexOf(i) + 1}
              onClick={
                overview
                  ? () => {
                      setCur(i);
                      setOverview(false);
                    }
                  : undefined
              }
            >
              <div className={`slide${bare ? " bare" : ""}`}>
                {sections.length > 0 && (
                  <nav className="deck-nav" aria-label="Parts of the talk">
                    {sections.map((name) => (
                      <button
                        key={name}
                        className={name === section ? "active" : ""}
                        aria-current={name === section ? "true" : undefined}
                        onClick={(e) => {
                          e.currentTarget.blur();
                          goSection(name);
                        }}
                      >
                        {name}
                      </button>
                    ))}
                  </nav>
                )}
                <SlideActive.Provider value={active && !overview}>
                  {loaded ? content : <p className="slide-title-only">{title}</p>}
                </SlideActive.Provider>
                {!noDate && <p className="deck-date">{today}</p>}
              </div>
            </div>
          );
        })}
      </div>
      <div id="deck-progress" style={{ width: pos >= 0 ? `${((pos + 1) / shown.length) * 100}%` : 0 }} />
      <nav id="deck-bar" className={ui || overview ? "show" : ""} aria-label="Slide controls">
        <button onClick={prev} title="Back (left arrow)" aria-label="Previous slide">
          ←
        </button>
        <span className="count">
          {pos >= 0 ? pos + 1 : "–"} / {shown.length}
        </span>
        <button onClick={next} title="Next (right arrow or space)" aria-label="Next slide">
          →
        </button>
        <button onClick={() => setOverview((o) => !o)} title="Overview (O)">
          Overview
        </button>
        <button onClick={fullscreen} title="Full screen (F)">
          Full screen
        </button>
        {pdf ? (
          <a className="button" href={pdf[theme]} download title="Download the slides as a PDF in landscape format">
            PDF
          </a>
        ) : (
          <button onClick={() => window.print()} title="Print or save as PDF (P)">
            PDF
          </button>
        )}
        <ThemeToggle />
      </nav>
    </>
  );
}
