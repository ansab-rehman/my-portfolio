import { useEffect, useRef, useState } from "react";
import { profile } from "../content";
import portrait from "../assets/portrait.jpg";
import { useTheme } from "../hooks/useTheme";
import { emphasizeTech } from "../lib/emphasizeTech";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";

const CV_HREF = "/Ansab-Rehman-CV.pdf";
const CV_FILENAME = "Ansab-Rehman-CV.pdf";

function downloadCv() {
  const link = document.createElement("a");
  link.href = CV_HREF;
  link.download = CV_FILENAME;
  link.rel = "noopener";
  document.body.appendChild(link);
  link.click();
  link.remove();
}

function DownloadsMenu() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div className="opening__downloads" ref={rootRef}>
      <button
        type="button"
        className={`opening__nav-link opening__downloads-toggle ${open ? "is-open" : ""}`}
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((value) => !value)}
      >
        Downloads
        <span className="opening__downloads-caret" aria-hidden="true">
          ↓
        </span>
      </button>
      {open ? (
        <div className="opening__downloads-menu" role="menu">
          <button
            type="button"
            className="opening__downloads-link"
            role="menuitem"
            onClick={() => {
              downloadCv();
              setOpen(false);
            }}
          >
            CV <span aria-hidden="true">PDF ↓</span>
          </button>
        </div>
      ) : null}
    </div>
  );
}

export function Opening() {
  const stageRef = useRef<HTMLElement | null>(null);
  const { theme, toggle, isDay } = useTheme();

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    let raf = 0;
    let cx = 0;
    let cy = 0;
    const apply = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const x = ((cx - rect.left) / rect.width) * 100;
      const y = ((cy - rect.top) / rect.height) * 100;
      el.style.setProperty("--spot-x", `${x}%`);
      el.style.setProperty("--spot-y", `${y}%`);
    };
    const onMove = (e: PointerEvent) => {
      cx = e.clientX;
      cy = e.clientY;
      if (!raf) raf = requestAnimationFrame(apply);
    };

    el.addEventListener("pointermove", onMove);
    return () => {
      el.removeEventListener("pointermove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const [first, ...rest] = profile.name.split(" ");
  const last = rest.join(" ");

  return (
    <header className="opening" id="top" ref={stageRef}>
      <div className="opening__atmosphere" aria-hidden="true" />
      <div className="opening__spot" aria-hidden="true" />
      <div className="opening__topbar">
        <nav className="opening__nav" aria-label="Primary">
          <a className="opening__nav-link" href="#work">
            Products
          </a>
          <a className="opening__nav-link" href="#tenure">
            Work experience
          </a>
          <a className="opening__nav-link" href="#craft">
            Skills
          </a>
          <a className="opening__nav-link" href="#testimonials">
            Testimonials
          </a>
          <DownloadsMenu />
          <a className="opening__nav-link" href="#contact">
            Contact
          </a>
        </nav>

        <button
          type="button"
          className="theme-toggle"
          onClick={toggle}
          aria-label={isDay ? "Switch to night mode" : "Switch to day mode"}
          aria-pressed={isDay}
          title={isDay ? "Night mode" : "Day mode"}
        >
          <span className="theme-toggle__track" aria-hidden="true">
            <span className={`theme-toggle__thumb theme-toggle__thumb--${theme}`}>
              <span className="theme-toggle__icon" />
            </span>
          </span>
          <span className="theme-toggle__label">{isDay ? "Day" : "Night"}</span>
        </button>
      </div>

      <div className="opening__stage">
        <div className="opening__copy">
          <h1 className="opening__brand reveal-load reveal-load--1">
            <span className="opening__brand-first">{first}</span>
            {last ? (
              <>
                {" "}
                <span className="opening__brand-last">{last}</span>
              </>
            ) : null}
          </h1>
          <p className="opening__summary reveal-load reveal-load--2">
            {emphasizeTech(profile.summary)}
          </p>
          <div className="opening__cta reveal-load reveal-load--3">
            <a className="btn btn--primary" href="#work">
              View products
              <span className="btn__arrow" aria-hidden="true">
                ↓
              </span>
            </a>
            <button type="button" className="btn btn--ghost" onClick={downloadCv}>
              Download resume
            </button>
            <a className="btn btn--ghost" href={`mailto:${profile.email}`}>
              Email
            </a>
            <a
              className="btn btn--ghost btn--social"
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <LinkedInIcon className="btn__icon" />
              LinkedIn
            </a>
            <a
              className="btn btn--ghost btn--social"
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <GitHubIcon className="btn__icon" />
              GitHub
            </a>
          </div>
        </div>

        <figure className="opening__portrait reveal-load reveal-load--3">
          <img
            src={portrait}
            alt="Portrait of Ansab Rehman"
            width={720}
            height={720}
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </figure>
      </div>
    </header>
  );
}
