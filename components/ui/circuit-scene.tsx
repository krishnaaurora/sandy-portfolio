"use client";

import { useState } from "react";
import { CodeXml, Network } from "lucide-react";

const modes = [
  {
    title: "Software",
    icon: CodeXml,
    text: "I write APIs in Python and Java.",
  },
  {
    title: "AI & ML",
    icon: Network,
    text: "I explore how search engines understand intent.",
  },
];

function Programmer() {
  return (
    <svg
      className="labCoder"
      viewBox="0 0 196 172"
      fill="none"
      stroke="#302e2a"
      strokeWidth="2.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-label="A programmer writing code"
    >
      <ellipse cx="99" cy="164" rx="93" ry="5" fill="#332b2020" stroke="none" />
      {/* Desk and chair */}
      <path d="M36 123v29m-21 7 21-7 24 7" strokeWidth="5" />
      <circle cx="15" cy="160" r="4" fill="#797973" />
      <circle cx="60" cy="160" r="4" fill="#797973" />
      <path
        d="M12 68l9 47h47q7 1 5 9H19q-6 0-7-8L4 71q0-9 8-3Z"
        fill="#749991"
      />
      <path
        d="M40 99l54 6q10 2 10 13l-1 36H86l-5-30-44-5q-14-3-9-18Z"
        fill="#41506a"
      />
      <path d="M86 152h17l13 6v5H85Z" fill="#fff8dc" />
      <path d="M46 46q-23 4-24 31l-1 30h49L63 61Z" fill="#ff9247" />
      <path d="M42 40v12q12 11 17 0V40" fill="#d48659" />
      <g className="labCoderHead">
        <path
          d="M36 25Q32 5 57 7q17 0 18 17l3 11-5 1q-1 17-20 10L41 39Z"
          fill="#f3b47c"
        />
        <path
          d="M72 18Q82 3 66 5Q53-2 40 9Q26 10 34 34l9 7 6-13 5 1 3-12Z"
          fill="#373534"
        />
        <path d="M48 29q-8-6-6 3l5 4" fill="#f3b47c" />
        <path d="M51 25l12 2m2-3h11v8H65Z" fill="#fdf7e9" />
        <path d="M66 40h5" />
      </g>
      <path d="M35 72l13 20 39-2v-9l-31-1-6-14" fill="#ffac63" />
      <path className="labTyping" d="M85 81q9-8 20 4l-1 4H85Z" fill="#f3b47c" />
      <path d="M73 98v65m103-65v65" strokeWidth="6" />
      <rect x="62" y="91" width="127" height="9" rx="3" fill="#e9c794" />
      <path d="M95 90l14-41h54l-14 41H81" fill="#444e53" />
      <path d="M122 62l-7 6 5 6m17-12 5 6-8 6m-4-14-5 17" stroke="#a2f5d9" />
      <path d="M164 76h15v14h-15Zm15 3q12 0 0 8" fill="#fff9df" />
    </svg>
  );
}

export default function CircuitScene() {
  const [mode, setMode] = useState(0);
  return (
    <div className="labScene">
      <div className="labControls">
        <div className="labModes">
          I work with
          {modes.map(({ title, icon: Icon }, i) => (
            <button
              key={title}
              aria-label={title}
              title={title}
              aria-pressed={mode === i}
              onClick={() => setMode(i)}
            >
              <Icon />
            </button>
          ))}
        </div>
        <p aria-live="polite">{modes[mode].text}</p>
      </div>
      <Programmer />
    </div>
  );
}
