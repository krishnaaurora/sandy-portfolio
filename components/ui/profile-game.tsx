"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  ArrowDown,
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { drawSkyline } from "./profile-world";
import "@fontsource/press-start-2p/latin-400.css";
import "./profile-game.css";

const topics = [
  [
    "About",
    "Botla Sandeep",
    "I’m a software developer in Hyderabad. I build search tools and backend APIs with Python and Java.",
  ],
  [
    "Skills",
    "My toolkit",
    "I use Flask for APIs, PostgreSQL for data and Docker for deployment. I also write C for small devices.",
  ],
  [
    "AI & ML",
    "My focus",
    "I study computer science at Aurora Deemed to be University. I’m exploring how AI can understand search queries.",
  ],
  [
    "Projects",
    "My projects",
    "I built a route planner using A* search and a marketplace where farmers can connect directly with buyers.",
  ],
];

export default function ProfileViewer({
  github,
  linkedin,
  resume,
}: {
  github: string;
  linkedin: string;
  resume: string;
}) {
  const [page, setPage] = useState(0);
  const skyline = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const ctx = skyline.current?.getContext("2d");
    if (ctx) drawSkyline(ctx, page);
  }, [page]);
  const previous = () =>
    setPage((i) => (i + topics.length - 1) % topics.length);
  const next = () => setPage((i) => (i + 1) % topics.length);
  return (
    <>
      <div className="questIntro">
        <span>01 / About me</span>
        <h2 id="aboutTitle">
          Meet
          <br /> <i>Sandeep.</i>
        </h2>
        <p>
          Computer science student and software developer focused on AI, machine
          learning and search.
        </p>
      </div>
      <div
        className="handheld"
        role="group"
        aria-label="Sandeep’s profile"
        onKeyDown={(e) => {
          if (e.altKey || e.ctrlKey || e.metaKey) return;
          if (e.key === "ArrowRight") next();
          if (e.key === "ArrowLeft") previous();
        }}
      >
        <div className="questTrim" aria-hidden="true" />
        <div className="questFrame">
          <div className="questStripe" aria-hidden="true">
            DOT MATRIX DISPLAY
          </div>
          <div
            className="questLCD"
            id="profile-display"
            aria-live="polite"
            aria-atomic="true"
          >
            <canvas width={160} height={48} ref={skyline} aria-hidden="true" />
            <div className="profileText" key={page}>
              <h3>
                {topics[page][1]}
                <small>
                  {page + 1}/{topics.length}
                </small>
              </h3>
              <p>{topics[page][2]}</p>
            </div>
          </div>
        </div>
        <div className="questBrand">
          BOTLA <i>POCKET</i>
          <sup> 01</sup>
        </div>
        <div className="questPad">
          <button type="button" aria-label="Previous topic" onClick={previous}>
            <ChevronLeft />
          </button>
          <button type="button" aria-label="Next topic" onClick={next}>
            <ChevronRight />
          </button>
          <button type="button" aria-label="Previous page" onClick={previous}>
            <ChevronUp />
          </button>
          <button type="button" aria-label="Next page" onClick={next}>
            <ChevronDown />
          </button>
        </div>
        <div className="questActions">
          <button type="button" aria-label="Back" onClick={previous}>
            <ArrowLeft />
          </button>
          <button type="button" aria-label="Forward" onClick={next}>
            <ArrowRight />
          </button>
        </div>
        <div className="questMenu">
          <a href="#work">Work</a>
          <a href="#contact">Contact</a>
        </div>
        <div className="questSpeaker" aria-hidden="true" />
      </div>
      <div className="questGuide">
        <span>Profile</span>
        <nav aria-label="Profile topics">
          {topics.map(([label], i) => (
            <button
              key={label}
              type="button"
              aria-pressed={i === page}
              aria-controls="profile-display"
              onClick={() => setPage(i)}
            >
              <small aria-hidden="true">0{i + 1}</small>
              {label}
              <ArrowRight size={16} />
            </button>
          ))}
        </nav>
      </div>
      <div className="questLinks">
        <a href="#work" className="workLink">
          View work <ArrowDown size={14} />
        </a>
        {[
          [github, "GitHub"],
          [linkedin, "LinkedIn"],
          [resume, "Resume"],
        ].map(([href, label]) => (
          <a key={label} href={href} target="_blank" rel="noreferrer">
            {label} <ArrowUpRight size={14} />
          </a>
        ))}
      </div>
    </>
  );
}
