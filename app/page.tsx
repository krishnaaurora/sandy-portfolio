"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Globe2,
  QrCode,
  X,
  Copy,
  Check,
  Phone,
  MapPin,
  FileText,
} from "lucide-react";

import Elias from "@/components/ui/elias-author-hero";
import type { EliasLetter } from "@/components/ui/elias-author-hero";
import {
  DeveloperDeskDrawing,
  MncOfficeDrawing,
} from "@/components/ui/experience-drawings";
import "./journey.css";
import "./footer.css";
import CircuitScene from "@/components/ui/circuit-scene";
import SkillsConsole from "@/components/ui/skills-console";
import ProfileViewer from "@/components/ui/profile-game";
import Computer from "./computer";
const Model = dynamic(() => import("./model"), { ssr: false });
const email = "sandeepbotla2004@gmail.com";
const phone = "+91-9390630612";
const city = "Uppal, Hyderabad, Telangana";
const github = "https://github.com/Sandeep-0807";
const linkedin = "https://www.linkedin.com/in/sandeep-botla-343563275";
const resume = "/Botla-Sandeep.pdf";
const projects = [
  [
    "Certificate Verification",
    "Java / SQL",
    "I built a platform that issues digital certificates with unique IDs. Users sign in to issue a certificate, and recipients can verify it with a QR code.",
  ],
  [
    "Agro-Loop",
    "Python / JavaScript",
    "I built a marketplace where farmers list produce and connect directly with buyers. A shared database keeps prices visible to both sides.",
  ],
  [
    "Smart Route Planner",
    "Python / A* search",
    "I modeled a route network as a graph and used A* search to find a path between two points. A distance estimate guides which nodes the planner explores first.",
  ],
  [
    "Laser Security Alarm",
    "Arduino / Embedded C",
    "I connected a light sensor to an Arduino and wrote the control logic that triggers an alert when the laser beam breaks.",
  ],
  [
    "Support Assistant",
    "MXC Ignite LLP internship",
    "I built a retrieval system for in-app support. Better query normalization and synonym matching improved retrieval accuracy by 25%.",
  ],
];
const jobs = [
  [
    "MXC Ignite LLP",
    "Product Development Intern",
    "2026 – 2027",
    "I built the search behind an in-app support assistant. I added synonym matching so people could find articles even when they used different words. I tested the ranking logic and deployed the Flask APIs with Docker.",
  ],
  [
    "CodSoft",
    "C Programming Intern",
    "May – Jun 2025",
    "I built a calculator and other small C programs during a four-week virtual internship. I split the arithmetic into reusable functions and simplified how each operation processed input.",
  ],
];
const recognition = [
  [
    "Java Programming Fundamentals",
    "Certification",
    "I used Java and SQL to build a certificate platform with unique IDs and QR verification.",
    "#project-0",
  ],
  [
    "Programming Fundamentals using Python",
    "Certification · Parts 1 & 2",
    "I used Python for two different problems, connecting farmers with buyers and finding routes with A* search.",
    "#project-2",
  ],
  [
    "Hack with Hyderabad",
    "Hackathon participation",
    "I took part in Hack with Hyderabad alongside my computer science studies at Aurora Deemed to be University.",
    resume,
  ],
  [
    "Dynamic Public Speaking",
    "Certification",
    "Public speaking is part of how I approach engineering. I want to explain technical decisions clearly to people across a team.",
    resume,
  ],
];

function Print({ index }: { index: number }) {
  return (
    <span className="cover" data-image={index} aria-hidden="true">
      <svg
        viewBox="0 0 480 270"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        {Array.from({ length: 42 }, (_, i) => {
          switch (index) {
            case 0:
              return (
                <ellipse
                  key={i}
                  cx="240"
                  cy="135"
                  rx="106"
                  ry="61"
                  transform={`rotate(${i * 3} 240 135) translate(${i - 21} 0)`}
                />
              );
            case 1:
              return (
                <path
                  key={i}
                  d={`M-10 ${i * 5 + 30} Q130 ${i * 9 - 180} 240 135 T500 ${i * 5 + 30}`}
                />
              );
            case 2:
              return (
                <rect
                  key={i}
                  x="155"
                  y="50"
                  width="170"
                  height="170"
                  transform={`rotate(${i * 2} 240 135) translate(${i * 2 - 42} 0)`}
                />
              );
            default:
              return (
                <ellipse
                  key={i}
                  cx={96 + i * 7}
                  cy="135"
                  rx={20 + i * 0.36}
                  ry={25 + Math.abs(21 - i) * 3.9}
                  transform={`rotate(${i - 21} 240 135)`}
                />
              );
          }
        })}
      </svg>
    </span>
  );
}
// A single scroll position drives the ink, moving cursor and pinned artwork.
function useJourney() {
  const track = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const list = track.current!;
    const entries = Array.from(list.children) as HTMLElement[];
    const chapter = list.parentElement!.parentElement!;
    let frame = 0;
    let last = -1;
    function paint() {
      frame = 0;
      const rect = list.getBoundingClientRect();
      const y = Math.min(
        rect.height,
        Math.max(0, innerHeight * 0.46 - rect.top),
      );
      if (y === last) return;
      last = y;
      const stops = entries.map((entry) => entry.offsetTop);
      const index = stops.filter((top) => top <= y + 18).length - 1;
      setActive(Math.max(0, index));
      chapter.style.setProperty("--distance", y + "px");
      chapter.style.setProperty(
        "--progress",
        String(y / Math.max(1, rect.height)),
      );
      entries.forEach((entry, i) => {
        entry.style.setProperty(
          "--offset",
          String(Math.max(-1, Math.min(1, (stops[i] - y) / innerHeight))),
        );
      });
    }
    function request() {
      if (!frame) frame = requestAnimationFrame(paint);
    }
    const resize = new ResizeObserver(() => {
      last = -1;
      request();
    });
    resize.observe(list);
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    paint();
    return () => {
      resize.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, []);
  return { track, active };
}

function Trail() {
  return (
    <div className="trail" aria-hidden="true">
      <div className="trailCursor">
        <svg viewBox="0 0 40 40" stroke="currentColor" strokeWidth="4.5">
          {[0, 45, 90, 135].map((angle) => (
            <path
              key={angle}
              d="M20 2V38"
              transform={`rotate(${angle} 20 20)`}
            />
          ))}
        </svg>
      </div>
    </div>
  );
}

function Milestones() {
  const modal = useRef<HTMLDialogElement>(null);
  const [selected, select] = useState(0);
  const [title, type, description, link] = recognition[selected];
  function open(i: number) {
    select(i);
    modal.current?.showModal();
  }
  return (
    <section
      className="journey"
      id="milestones"
      aria-labelledby="milestoneTitle"
    >
      <header className="galleryTitle">
        <div className="journeyMeta">Events &amp; certifications</div>
        <h2 id="milestoneTitle">
          Milestones<i>.</i>
        </h2>
      </header>
      <ul className="ticketGallery">
        {recognition.map(([name, label], i) => (
          <li key={name}>
            <button
              className="ticket"
              data-image={i}
              type="button"
              aria-haspopup="dialog"
              onClick={() => open(i)}
            >
              <span className="ticketTop">
                <span>BS &nbsp;/&nbsp; 0{i + 1}</span>
                <ArrowUpRight aria-hidden="true" />
              </span>
              <Print index={i} />
              <span className="ticketTitle">{name}</span>
              <span className="ticketStub">{label}</span>
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={modal}
        aria-labelledby="detailTitle"
        onClick={(e) => {
          if (e.currentTarget === e.target) modal.current?.close();
        }}
      >
        <div className="detail">
          <button
            className="dismiss"
            aria-label="Close milestone"
            onClick={() => modal.current?.close()}
          >
            <X />
          </button>
          <Print index={selected} />
          <div className="detailCopy">
            <div className="kicker">{type}</div>
            <h3 id="detailTitle">{title}</h3>
            <p>{description}</p>
            <a
              href={link}
              target={link === resume ? "_blank" : undefined}
              onClick={() => modal.current?.close()}
            >
              {link === resume ? "View resume" : "See related project"}{" "}
              <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </dialog>
    </section>
  );
}

function Clock({ compact = false }: { compact?: boolean }) {
  const [time, setTime] = useState("");
  useEffect(() => {
    const tick = () =>
      setTime(
        new Date().toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "Asia/Kolkata",
        }),
      );
    tick();
    const timer = setInterval(tick, 10000);
    return () => clearInterval(timer);
  }, []);
  return (
    <span className="clock">
      {!compact && (
        <>
          <Globe2 size={17} /> Hyderabad, IN <i />
        </>
      )}{" "}
      {time} IST
    </span>
  );
}

const heroLetter: EliasLetter = {
  eyebrow: "Note to tomorrow",
  greeting: "Dear tomorrow,",
  stamp: "Ship it",
  postmark: "HYD",
  seal: "BS",
  sealing: "Sealing note",
  counter: "Note",
  messages: [
    "Keep every API predictable, tested, and easy for the next engineer to read.",
    "Measure the bottleneck first, then optimize the algorithm before scaling the box.",
    "Build tools that solve real problems cleanly—from graph routes to farm markets.",
  ],
};

function Hero() {
  const [phase, setPhase] = useState<"ready" | "opening" | "open">("ready");
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (location.hash || window.scrollY > 0)
      queueMicrotask(() => setPhase("open"));
  }, []);

  useEffect(() => {
    if (phase === "open") {
      // A stacked hero can be taller than the initial computer viewport.
      const target = document.getElementById(location.hash.slice(1));
      if (!target || target.id === "top") return;
      const frame = requestAnimationFrame(() =>
        target.scrollIntoView({ block: "start", behavior: "instant" }),
      );
      return () => cancelAnimationFrame(frame);
    }
    const root = stage.current!;
    const content = document.getElementById("content")!;
    const about = document.getElementById("about")!;
    about.inert = true;
    content.inert = true;
    function enter(e: KeyboardEvent) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        setPhase("opening");
      }
      if (e.key === "Escape") setPhase("open");
    }
    window.addEventListener("keydown", enter);
    root.focus({ preventScroll: true });
    return () => {
      window.removeEventListener("keydown", enter);
      about.inert = false;
      content.inert = false;
    };
  }, [phase]);

  return (
    <div
      className="entry"
      id="top"
      data-phase={phase}
      ref={stage}
      tabIndex={-1}
    >
      {phase !== "open" && (
        <Computer
          opening={phase === "opening"}
          onEnter={() => setPhase("opening")}
          onDone={() => setPhase("open")}
        />
      )}
      <div className="glass" inert={phase !== "open"}>
        <div className="profilePage">
          <Elias
            skipSplash
            navCta={{ label: "Contact", href: "#contact" }}
            name={{ first: "Botla", last: "Sandeep" }}
            intro={{
              roles: ["Software Engineer", "Backend Developer"],
              headline: [
                "Building reliable",
                "systems from first",
                "principles.",
              ],
              description:
                "Computer science student in Hyderabad building backend APIs, search pipelines, and embedded systems in Java, Python, and C.",
            }}
            letter={heroLetter}
            motion={{
              delays: {
                nav: 0,
                first: 0.05,
                last: 0.12,
                portrait: 0.2,
                book: 0.25,
                pad: 0.22,
                intro: 0.18,
                socials: 0.32,
              },
            }}
            socialLinks={[
              { label: "GitHub", href: github },
              { label: "LinkedIn", href: linkedin },
              { label: "Resume", href: resume },
            ]}
          />
        </div>
        {phase !== "open" && (
          <div className="crt" aria-hidden="true">
            <span className="clickLabel">Click</span>
            <svg className="pixelPointer" viewBox="0 0 32 36">
              <path
                d="M2 2L29 21L17 22L23 33L17 35L11 23L2 31Z"
                fill="#101526"
                stroke="white"
                strokeWidth="2"
              />
            </svg>
          </div>
        )}
      </div>
    </div>
  );
}

const projectImages = [
  "/projects/certificate-verification.jpg",
  "/projects/agro-loop.jpg",
  "/projects/smart-route-planner.jpg",
  "/projects/laser-security-alarm.jpg",
  "/projects/support-assistant.jpg",
];

function CardArt({ index }: { index: number }) {
  return (
    <Image
      width={800}
      height={480}
      sizes="(max-width: 460px) 90vw, 390px"
      src={projectImages[index]}
      alt=""
      aria-hidden="true"
      loading="lazy"
      decoding="async"
    />
  );
}
function Work() {
  const [selected, select] = useState(-1);
  const [model, setModel] = useState(0);
  const modal = useRef<HTMLDialogElement>(null);
  const section = useRef<HTMLElement>(null);
  useEffect(() => {
    function follow() {
      const match = location.hash.match(/^#project-([0-4])$/);
      if (match) {
        select(Number(match[1]));
        section.current?.scrollIntoView({ block: "start" });
      }
    }
    queueMicrotask(follow);
    window.addEventListener("hashchange", follow);
    return () => window.removeEventListener("hashchange", follow);
  }, []);
  function choose(i: number) {
    select(i);
    history.replaceState(null, "", i < 0 ? "#work" : "#project-" + i);
  }
  return (
    <section
      id="work"
      ref={section}
      className={selected < 0 ? "" : "expanded"}
      onKeyDown={(e) => {
        if (e.key === "Escape" && !modal.current?.open) choose(-1);
      }}
    >
      <div className="workHeading">
        <h2>Selected work</h2>
      </div>
      <div className="fan">
        {projects.map(([title, stack, desc], i) => {
          const active = selected === i;
          const order = i - (i > selected ? 1 : 0);
          return (
            <article
              key={title}
              className={"projectCard card" + i + (active ? " active" : "")}
              data-order={order}
            >
              <button
                className="cardToggle"
                aria-label={active ? "Close " + title : "Open " + title}
                aria-expanded={active}
                onClick={() => choose(active ? -1 : i)}
              >
                <CardArt index={i} />
                <span className="cardTitleWrap">
                  <small className="cardIndex">0{i + 1}</small>
                  <span className="cardTitle">{title}</span>
                </span>
              </button>
              <div className="cardInfo" inert={!active} aria-hidden={!active}>
                <strong className="cardStack">{stack}</strong>
                <p>{desc}</p>
                {i === 4 ? (
                  <a href="#experience">
                    View experience <ArrowDown size={15} />
                  </a>
                ) : (
                  <button
                    onClick={() => {
                      setModel(i);
                      modal.current?.showModal();
                    }}
                  >
                    View in 3D <ArrowUpRight size={16} />
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>
      {selected >= 0 && (
        <button className="allCards" onClick={() => choose(-1)}>
          <X size={16} /> All projects
        </button>
      )}
      <dialog
        ref={modal}
        aria-labelledby="projectName"
        onClick={(e) => {
          if (e.currentTarget === e.target) modal.current?.close();
        }}
      >
        <div className="detail">
          <button
            className="dismiss"
            aria-label="Close project"
            onClick={() => modal.current?.close()}
          >
            <X />
          </button>
          <div className="modelView">
            <Model project={model} />
          </div>
          <div className="detailCopy">
            <div className="kicker">{projects[model][1]}</div>
            <h3 id="projectName">{projects[model][0]}</h3>
            <p>{projects[model][2]}</p>
          </div>
        </div>
      </dialog>
    </section>
  );
}

function Experience() {
  const { track, active } = useJourney();
  return (
    <section
      className="journey"
      id="experience"
      aria-labelledby="experienceTitle"
    >
      <div className="journeyInner">
        <div className="journeyAside">
          <div className="journeyMeta">Internships / 2025–27</div>
          <h2 id="experienceTitle">
            Experience<i>.</i>
          </h2>
          <div className="experienceArt" aria-hidden="true">
            <div className="experienceArtLayer" data-visible={active === 0}>
              <MncOfficeDrawing />
            </div>
            <div className="experienceArtLayer" data-visible={active === 1}>
              <DeveloperDeskDrawing />
            </div>
          </div>
        </div>
        <div className="journeyLine">
          <Trail />
          <ol ref={track}>
            {jobs.map(([org, role, date, desc], i) => (
              <li
                key={org}
                data-current={active === i}
                data-reached={i <= active}
              >
                <article>
                  <div className="journeyCardHead">
                    <span className="journeyMeta">{date}</span>
                    <span className="journeyBadge">
                      {i === 0 ? "Internship · Hyderabad" : "Virtual Internship"}
                    </span>
                  </div>
                  <h3>{org}</h3>
                  <h4>{role}</h4>
                  <p>{desc}</p>
                  <div className="journeyCardFoot">
                    <div className="jobTools">
                      {(i === 0
                        ? ["Python", "Flask", "TF-IDF / BM25", "Docker"]
                        : ["C", "Algorithms", "Debugging"]
                      ).map((tool) => (
                        <span key={tool}>{tool}</span>
                      ))}
                    </div>
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const contactQR = useRef<HTMLDialogElement>(null);
  const [copied, setCopied] = useState(false);
  const gameStage = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const stageBox = gameStage.current;
    if (!stageBox) return;
    const hero = document.getElementById("top")!;
    const about = stageBox.parentElement!;
    const sequence = hero.parentElement!;
    const work = document.getElementById("work")!;
    let lastExit = -1;
    const clamp = (n: number) => Math.min(1, Math.max(0, n));
    let frame = 0;
    let previous = -1;

    // Measure layout coordinates, excluding the pointer and scroll transforms.
    function measure() {
      if (!stageBox || hero.dataset.phase !== "open") return;
      const width = hero.clientWidth;
      const height = hero.offsetHeight;
      const inset = Math.min(width * 0.024, 36);
      const stacked = width < 1000 && width <= window.innerHeight;
      const available = window.innerHeight * (stacked ? 0.79 : 0.91);
      // Give a short screen extra scroll room instead of shrinking the controls indefinitely.
      const fit = Math.max(0.9, Math.min(1, available / stageBox.offsetHeight));
      const extra = Math.max(0, stageBox.offsetHeight * fit - available);
      stageBox.style.setProperty("--fit", String(fit));
      about.style.setProperty("--reading-space", extra + "px");
      const overflow = Math.max(0, height - window.innerHeight);
      sequence.style.setProperty("--pin", -overflow + "px");
      hero
        .querySelectorAll<HTMLElement>(
          ".ea-name-first,.ea-name-last,.ea-intro,.ea-pad",
        )
        .forEach((el) => {
          const right = el.matches(".ea-name-last,.ea-pad");
          const lower = el.matches(".ea-intro,.ea-pad");
          let left = 0;
          let top = 0;
          for (
            let node: HTMLElement | null = el;
            node && node !== hero;
            node = node.offsetParent as HTMLElement | null
          ) {
            left += node.offsetLeft;
            top += node.offsetTop;
          }
          const targetWidth = width * (stacked ? 0.36 : 0.15);
          const scale = Math.min(
            0.58,
            targetWidth / Math.max(1, el.offsetWidth),
            (window.innerHeight * (stacked ? 0.115 : 0.28) - inset) /
              Math.max(1, el.offsetHeight),
          );
          const x = right ? width - inset - el.offsetWidth * scale : inset;
          const y = lower
            ? height - inset - el.offsetHeight * scale + (stacked ? extra : 0)
            : overflow + inset;
          el.style.setProperty("--dx", x - left + "px");
          el.style.setProperty("--dy", y - top + "px");
          el.style.setProperty("--shrink", String(1 - scale));
        });
      previous = -1;
      queueUpdate();
    }

    function update() {
      frame = 0;
      if (!stageBox) return;
      const vh = window.innerHeight;
      // Measure the non-sticky track so progress stays at 1 while the scene exits.
      const track = sequence.getBoundingClientRect();
      const top = track.top + hero.offsetHeight;
      const exit = clamp(1 - track.bottom / vh);
      if (exit !== lastExit) {
        lastExit = exit;
        const fan = clamp((exit - 0.32) / 0.61);
        about.style.setProperty("--depart", String(exit));
        work.style.setProperty(
          "--stack",
          String(1 - fan * fan * (3 - 2 * fan)),
        );
        work.style.setProperty("--rise", String(1 - clamp(exit / 0.62)));
      }
      const travel = clamp(1 - top / vh);
      if (travel === previous && travel > 0) return;
      previous = travel;
      hero.toggleAttribute("data-scrolling", travel > 0);
      const split = clamp(
        (vh - top + Math.max(0, hero.offsetHeight - vh)) /
          (hero.offsetHeight * 0.72),
      );
      const spread = split * split * (3 - 2 * split);
      sequence.style.setProperty("--spread", String(spread));
      about.style.setProperty("--lift", String(Math.sin(Math.PI * travel)));
      stageBox.style.setProperty("--parallax", String(1 - travel));
    }
    function queueUpdate() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    const resize = new ResizeObserver(measure);
    const phase = new MutationObserver(() => {
      measure();
      requestAnimationFrame(measure);
    });
    phase.observe(hero, { attributes: true, attributeFilter: ["data-phase"] });
    document.fonts?.ready.then(measure);
    resize.observe(hero);
    resize.observe(stageBox);
    measure();
    window.addEventListener("scroll", queueUpdate, { passive: true });
    window.addEventListener("resize", measure);
    update();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      phase.disconnect();
      window.removeEventListener("scroll", queueUpdate);
      window.removeEventListener("resize", measure);
    };
  }, []);
  return (
    <>
      <div>
        <div className="heroSequence">
          <Hero />
          <section id="about" aria-labelledby="aboutTitle">
            <div ref={gameStage} className="gameStage">
              <ProfileViewer
                github={github}
                linkedin={linkedin}
                resume={resume}
              />
            </div>
          </section>
        </div>
        <div id="content">
          <Work />
          <Experience />
          <SkillsConsole />
          <Milestones />
          <footer id="contact">
            <div className="labIntro">
              <h2>
                Botla Sandeep<i>.</i>
              </h2>
              <p>
                I’m a software developer in Hyderabad. I build backend systems
                and explore how AI can help people find the information they
                need.
              </p>
              <a className="labMail" href={"mailto:" + email}>
                Get in touch <ArrowUpRight size={18} />
              </a>
            </div>
            <CircuitScene />
            <div className="contactMeta">
              <a href={"tel:" + phone.replaceAll("-", "")}>
                <Phone size={15} aria-hidden="true" /> {phone}
              </a>
              <span>
                <MapPin size={15} aria-hidden="true" /> {city}
              </span>
            </div>
            <div className="contactLinks">
              <div className="email">
                <a href={"mailto:" + email}>{email}</a>
                <button
                  aria-label="Copy email address"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(email);
                      setCopied(true);
                      setTimeout(() => setCopied(false), 2000);
                    } catch {
                      window.prompt("Copy email address", email);
                    }
                  }}
                >
                  {copied ? <Check /> : <Copy />}
                </button>
                <button
                  aria-label="Show contact QR code"
                  onClick={() => contactQR.current?.showModal()}
                >
                  <QrCode />
                </button>
                <dialog
                  ref={contactQR}
                  aria-label="Save contact"
                  onClick={(e) => {
                    if (e.target === e.currentTarget)
                      contactQR.current?.close();
                  }}
                >
                  <div>
                    <button
                      className="dismiss"
                      aria-label="Close"
                      onClick={() => contactQR.current?.close()}
                    >
                      <X />
                    </button>
                    <Image
                      src="/contact-qr.png"
                      width={230}
                      height={230}
                      alt="Contact QR code"
                    />
                    Scan to save Sandeep’s contact
                  </div>
                </dialog>
              </div>
              <div className="social">
                <a href={github} target="_blank" rel="noreferrer">
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14 0 1.54-.01 2.79-.01 3.17 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                  </svg>
                  GitHub ↗
                </a>
                <a href={linkedin} target="_blank" rel="noreferrer">
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M4.98 3.5a2.48 2.48 0 1 1 0 4.96 2.48 2.48 0 0 1 0-4.96ZM3 9.75h3.96V21H3V9.75Zm6.65 0h3.8v1.54h.05c.53-1 1.82-2.05 3.75-2.05 4.01 0 4.75 2.64 4.75 6.07V21h-3.96v-5.04c0-1.2-.02-2.75-1.67-2.75-1.68 0-1.94 1.31-1.94 2.66V21H9.65V9.75Z" />
                  </svg>
                  LinkedIn ↗
                </a>
                <a href={resume} target="_blank" rel="noreferrer">
                  <FileText size={15} aria-hidden="true" /> Resume ↗
                </a>
              </div>
            </div>
            <div className="end">
              <Clock />
              <a href="#top">
                Back to top <ArrowUp size={16} />
              </a>
            </div>
          </footer>
        </div>
      </div>
    </>
  );
}
