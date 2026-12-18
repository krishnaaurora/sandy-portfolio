"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import { Binary, Database, Plus, X } from "lucide-react";
import "./skills-console.css";

const skills = [
  ["Java", "Issuing certificates with unique IDs."],
  ["Python", "Finding routes with A* search in Smart Route Planner."],
  ["JavaScript", "Building the marketplace interface for Agro-Loop."],
  ["C", "Reading sensor input for the laser alarm."],
  ["PostgreSQL", "Storing and querying related records."],
  ["Flask", "Serving search results through the support API."],
  ["Supabase", "Connecting apps to a hosted PostgreSQL database."],
  ["SQL", "Looking up certificate records for QR verification."],
  ["Docker", "Packaging the Flask API for deployment at MXC Ignite."],
  ["Git", "Tracking code changes and managing branches."],
  ["VS Code", "Writing code and debugging it step by step."],
  ["GitHub", "Hosting repositories and reviewing code changes."],
  ["Postman", "Testing API requests and inspecting responses."],
  ["Linux", "Running apps and scripts from the command line."],
  ["Arduino", "Detecting when the beam breaks in the laser alarm."],
  ["Nginx", "Routing web requests to an application server."],
  ["DSA", "Solving graph, search, and algorithmic problems in Java and Python."],
];

const offsets = [7, -10, 3, 8, -6, 5, 9, -5, 6, 10, -7, 4, -6, 4, 8, -5, 4];
const angles = [-2, 2, -1.5, -3, 2, -2, -3, 2, -2, -3, 2, -1.5, 2, -2, 2, -2, -2];

// Follow the window centres, alternating direction on each row.
function Connections({ columns }: { columns: number }) {
  const points = skills.map((_, i) => {
    const row = Math.floor(i / columns);
    const col = row % 2 ? columns - 1 - (i % columns) : i % columns;
    return [col * 100 + 50, row * 100 + 50 + offsets[row * columns + col]].join(
      ",",
    );
  });

  return (
    <svg
      className={columns === 4 ? "skill-path wide" : "skill-path narrow"}
      viewBox={`0 0 ${columns * 100} ${Math.ceil(skills.length / columns) * 100}`}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <polyline points={points.join(" ")} vectorEffect="non-scaling-stroke" />
      <polyline
        className="skill-progress"
        points={points.join(" ")}
        pathLength="100"
      />
    </svg>
  );
}

export default function SkillsConsole() {
  const [selected, setSelected] = useState("");
  return (
    <section id="toolkit" aria-labelledby="knowledge">
      <header className="tech-heading">
        <div className="journeyMeta">Languages &amp; tools</div>
        <h2 id="knowledge">
          Knowledge<i>.</i>
        </h2>
        <p>Open a window to see how I use each tool.</p>
      </header>
      <div className="skill-map">
        <Connections columns={4} />
        <Connections columns={2} />
        {skills.map(([name, use], i) => {
          const icon = name.toLowerCase().replaceAll(" ", "");
          const open = selected === name;
          return (
            <div
              key={name}
              className="skill-space"
              style={
                {
                  "--shift": offsets[i] + "%",
                  "--angle": angles[i] + "deg",
                } as CSSProperties
              }
            >
              <button
                className="skill-window"
                type="button"
                aria-expanded={open}
                aria-controls={`use-${icon}`}
                aria-label={name}
                onClick={() => setSelected(open ? "" : name)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") setSelected("");
                }}
              >
                <span className="skill-bar" aria-hidden="true">
                  <span>{open ? name : "✦"}</span>
                  {open ? <X /> : <Plus />}
                </span>
                <span className="skill-logo" hidden={open}>
                  {icon === "sql" ? (
                    <Database aria-hidden="true" />
                  ) : icon === "dsa" ? (
                    <Binary aria-hidden="true" />
                  ) : (
                    <Image
                      src={`/tech/${icon}.svg`}
                      width={48}
                      height={48}
                      alt=""
                      unoptimized
                    />
                  )}
                  {name}
                </span>
                <span
                  id={`use-${icon}`}
                  className="skill-use"
                  hidden={!open}
                  aria-live="polite"
                >
                  {open ? use : ""}
                </span>
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
