import { useMemo, useState } from "react";

const skillInfo = [
  {
    key: "awareness",
    title: "Awareness",
    icon: "🎧",
    desc: "Footsteps, doors, plates, parachutes, minimap, UAVs, teammate comms.",
  },
  {
    key: "accuracy",
    title: "Accuracy",
    icon: "🎯",
    desc: "Centering, tracking, recoil control, target switching, damage conversion.",
  },
  {
    key: "movement",
    title: "Movement",
    icon: "🏃",
    desc: "Cover usage, slide timing, rechallenges, rotations, stair/window fights.",
  },
  {
    key: "decisionMaking",
    title: "Decision Making",
    icon: "🧠",
    desc: "Push timing, plating, resets, buy station choices, zone rotation.",
  },
];

const reports = {
  Beginner: {
    scores: { awareness: 6, accuracy: 7, movement: 6, decisionMaking: 6 },
    summary:
      "You are missing major Warzone information cues before fights. Your fastest improvement will come from slowing down before pushes, listening for enemy position, and using cover before shooting.",
    moments: [
      ["00:07", "Audio Cue", "Enemy footsteps are above you, but you keep sprinting forward.", "Stop tac sprinting near buildings and pre-aim stairs, ladders, and doors."],
      ["00:18", "Accuracy", "Your crosshair starts low before the fight.", "Keep your crosshair chest-high before rounding corners."],
      ["00:31", "Decision", "You rechallenge while cracked instead of resetting.", "Break line of sight, plate once, then re-peek from a different angle."],
    ],
  },
  Competitive: {
    scores: { awareness: 10, accuracy: 11, movement: 10, decisionMaking: 9 },
    summary:
      "You have solid gunskill, but you give away advantages through loud movement, predictable rechallenges, and late resets after taking damage.",
    moments: [
      ["00:09", "Audio Cue", "A door opens to your right, but you keep watching the same angle.", "Treat door audio as a high-priority cue and snap to the likely entry path."],
      ["00:21", "Movement", "You slide into the open without a cover destination.", "Only slide when it changes timing or takes you to cover."],
      ["00:37", "Decision", "You chase a downed player while the teammate is still alive.", "Use the down as bait and force the second enemy to move first."],
    ],
  },
  Advanced: {
    scores: { awareness: 13, accuracy: 13, movement: 12, decisionMaking: 12 },
    summary:
      "You are playing at a strong level. Most mistakes are timing errors, overextensions, and missed chances to turn audio information into pre-aims.",
    moments: [
      ["00:12", "Audio Cue", "You hear plating behind cover but push directly through the expected pre-aim.", "Use a shoulder fake, tactical, or off-angle wrap before committing."],
      ["00:26", "Accuracy", "You overcorrect while tracking a jumping enemy.", "Use smoother tracking instead of panic flicking once centered."],
      ["00:44", "Rotation", "You rotate late and gas forces you into a low-cover lane.", "Rotate 10–15 seconds earlier when you already have kills and information."],
    ],
  },
  Pro: {
    scores: { awareness: 15, accuracy: 15, movement: 15, decisionMaking: 14 },
    summary:
      "This is high-level Warzone play. The review should focus on tiny optimization windows: earlier rotations, cleaner trade setups, and reducing unnecessary exposure.",
    moments: [
      ["00:10", "Audio Cue", "You correctly identify the enemy below but expose your full body checking stairs.", "Use a tighter shoulder peek or jump spot before committing camera."],
      ["00:29", "Decision", "You win the first knock but delay your reposition by about one second.", "Instantly change elevation or angle after the knock to deny the trade."],
      ["00:52", "Rotation", "Your late-game route depends on winning one forced cross.", "Take the earlier ridge route when carrying streaks, cash, or durable gas resources."],
    ],
  },
};

function clamp(value) {
  return Math.max(5, Math.min(16, Math.round(value)));
}

function overall(scores) {
  const values = Object.values(scores);
  return clamp(values.reduce((a, b) => a + b, 0) / values.length);
}

function rankName(score) {
  if (score >= 15) return "Pro / Elite";
  if (score >= 13) return "Advanced";
  if (score >= 11) return "Competitive";
  if (score >= 8) return "Developing";
  return "Beginner";
}

function ScoreCard({ item, score }) {
  const width = `${((score - 5) / 11) * 100}%`;

  return (
    <div className="score-card">
      <div className="score-top">
        <div className="score-icon">{item.icon}</div>
        <div>
          <h3>{item.title}</h3>
          <p>{item.desc}</p>
        </div>
        <strong>{score}</strong>
      </div>
      <div className="bar">
        <div style={{ width }} />
      </div>
    </div>
  );
}

export default function WarzoneClipCoachApp() {
  const [level, setLevel] = useState("Competitive");
  const [focus, setFocus] = useState("Full review");
  const [clip, setClip] = useState("");
  const [analyzed, setAnalyzed] = useState(false);

  const report = useMemo(() => {
    const base = reports[level];
    const bonus =
      focus === "Audio awareness"
        ? { awareness: 1, decisionMaking: 1 }
        : focus === "Gunfights"
        ? { accuracy: 1, movement: 1 }
        : focus === "Rotations"
        ? { awareness: 1, decisionMaking: 2 }
        : focus === "Endgame"
        ? { awareness: 1, movement: 1, decisionMaking: 1 }
        : {};

    const scores = Object.fromEntries(
      Object.entries(base.scores).map(([key, value]) => [key, clamp(value + (bonus[key] || 0))])
    );

    return { ...base, scores, overall: overall(scores) };
  }, [level, focus]);

  return (
    <main className="app-shell">
      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; background: #070707; }
        .app-shell {
          min-height: 100vh;
          color: white;
          font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
          background:
            radial-gradient(circle at top left, rgba(255, 180, 60, 0.32), transparent 34rem),
            radial-gradient(circle at 85% 10%, rgba(120, 255, 190, 0.12), transparent 28rem),
            linear-gradient(135deg, #080808 0%, #151515 55%, #080808 100%);
          padding: 18px;
        }
        .container { width: min(1160px, 100%); margin: 0 auto; }
        .hero {
          border: 1px solid rgba(255,255,255,0.12);
          background: rgba(255,255,255,0.07);
          backdrop-filter: blur(18px);
          border-radius: 34px;
          padding: 28px;
          box-shadow: 0 28px 80px rgba(0,0,0,0.42);
          overflow: hidden;
          position: relative;
        }
        .hero::after {
          content: "";
          position: absolute;
          inset: auto -80px -120px auto;
          width: 260px;
          height: 260px;
          background: rgba(255, 184, 77, 0.18);
          border-radius: 999px;
          filter: blur(6px);
        }
        .hero-grid {
          display: grid;
          grid-template-columns: 1.3fr 0.7fr;
          gap: 22px;
          align-items: center;
          position: relative;
          z-index: 1;
        }
        .pill {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 9px 13px;
          border-radius: 999px;
          background: rgba(255,255,255,0.12);
          color: rgba(255,255,255,0.82);
          font-size: 13px;
          font-weight: 700;
          margin-bottom: 14px;
        }
        h1 {
          font-size: clamp(38px, 8vw, 82px);
          line-height: 0.9;
          margin: 0;
          letter-spacing: -0.07em;
        }
        .hero p {
          margin: 18px 0 0;
          color: rgba(255,255,255,0.72);
          font-size: clamp(16px, 2vw, 19px);
          line-height: 1.6;
          max-width: 720px;
        }
        .tag-row { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 20px; }
        .tag {
          padding: 10px 13px;
          border-radius: 999px;
          background: rgba(255,255,255,0.11);
          color: rgba(255,255,255,0.8);
          font-size: 13px;
          font-weight: 700;
        }
        .overall-card {
          border-radius: 30px;
          padding: 24px;
          background: linear-gradient(180deg, rgba(255,255,255,0.18), rgba(255,255,255,0.07));
          border: 1px solid rgba(255,255,255,0.12);
          text-align: center;
        }
        .overall-number { font-size: 86px; font-weight: 950; letter-spacing: -0.08em; line-height: 0.9; }
        .overall-label { color: rgba(255,255,255,0.68); font-weight: 800; margin-top: 10px; }
        .grid { display: grid; grid-template-columns: 390px 1fr; gap: 18px; margin-top: 18px; }
        .panel {
          border-radius: 30px;
          border: 1px solid rgba(255,255,255,0.1);
          background: rgba(255,255,255,0.075);
          box-shadow: 0 22px 60px rgba(0,0,0,0.28);
          padding: 20px;
          backdrop-filter: blur(16px);
        }
        .panel h2 { margin: 0 0 6px; font-size: 22px; letter-spacing: -0.03em; }
        .muted { margin: 0; color: rgba(255,255,255,0.58); font-size: 14px; line-height: 1.5; }
        label { display: block; margin-top: 16px; font-size: 13px; color: rgba(255,255,255,0.74); font-weight: 800; }
        input, select {
          width: 100%;
          margin-top: 8px;
          border: 1px solid rgba(255,255,255,0.12);
          background: rgba(0,0,0,0.36);
          color: white;
          border-radius: 18px;
          padding: 14px 14px;
          outline: none;
          font-size: 15px;
        }
        input:focus, select:focus { border-color: rgba(255,184,77,0.8); box-shadow: 0 0 0 4px rgba(255,184,77,0.14); }
        .button {
          width: 100%;
          margin-top: 18px;
          border: 0;
          border-radius: 20px;
          padding: 16px 18px;
          background: #ffb84d;
          color: #111;
          font-weight: 950;
          font-size: 16px;
          cursor: pointer;
          box-shadow: 0 16px 32px rgba(255,184,77,0.22);
        }
        .button:hover { transform: translateY(-1px); filter: brightness(1.04); }
        .note {
          margin-top: 16px;
          padding: 14px;
          border-radius: 20px;
          background: rgba(255,184,77,0.12);
          color: rgba(255,255,255,0.76);
          border: 1px solid rgba(255,184,77,0.2);
          font-size: 13px;
          line-height: 1.5;
        }
        .scores { display: grid; gap: 14px; }
        .score-card {
          border-radius: 24px;
          padding: 16px;
          background: rgba(0,0,0,0.28);
          border: 1px solid rgba(255,255,255,0.08);
        }
        .score-top { display: grid; grid-template-columns: 44px 1fr auto; gap: 12px; align-items: start; }
        .score-icon {
          width: 44px;
          height: 44px;
          display: grid;
          place-items: center;
          border-radius: 16px;
          background: rgba(255,255,255,0.12);
          font-size: 21px;
        }
        .score-card h3 { margin: 0; font-size: 16px; }
        .score-card p { margin: 4px 0 0; color: rgba(255,255,255,0.58); font-size: 13px; line-height: 1.45; }
        .score-card strong { font-size: 30px; letter-spacing: -0.06em; }
        .bar { height: 10px; border-radius: 99px; background: rgba(255,255,255,0.1); overflow: hidden; margin-top: 13px; }
        .bar div { height: 100%; border-radius: 99px; background: linear-gradient(90deg, #ffb84d, #ffe1a8); }
        .summary { margin-top: 18px; }
        .summary-box {
          margin-top: 12px;
          padding: 18px;
          border-radius: 24px;
          background: rgba(0,0,0,0.28);
          color: rgba(255,255,255,0.78);
          line-height: 1.6;
          border: 1px solid rgba(255,255,255,0.08);
        }
        .moments { margin-top: 18px; display: grid; gap: 12px; }
        .moment {
          padding: 16px;
          border-radius: 24px;
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.09);
        }
        .moment-head { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 9px; }
        .time, .type { border-radius: 999px; padding: 7px 10px; font-size: 12px; font-weight: 950; }
        .time { background: #ffb84d; color: #111; }
        .type { background: rgba(255,255,255,0.12); color: rgba(255,255,255,0.8); }
        .moment b { display: block; font-size: 15px; margin-bottom: 6px; }
        .moment p { margin: 0; color: rgba(255,255,255,0.62); font-size: 14px; line-height: 1.5; }
        .empty {
          min-height: 320px;
          display: grid;
          place-items: center;
          text-align: center;
          border-radius: 28px;
          border: 1px dashed rgba(255,255,255,0.16);
          color: rgba(255,255,255,0.55);
          padding: 28px;
        }
        @media (max-width: 900px) {
          .hero-grid, .grid { grid-template-columns: 1fr; }
          .overall-card { text-align: left; }
          .overall-number { font-size: 70px; }
        }
        @media (max-width: 560px) {
          .app-shell { padding: 10px; }
          .hero, .panel { border-radius: 24px; padding: 18px; }
          .tag { font-size: 12px; }
          .score-top { grid-template-columns: 40px 1fr; }
          .score-card strong { grid-column: 1 / -1; font-size: 40px; }
        }
      `}</style>

      <div className="container">
        <section className="hero">
          <div className="hero-grid">
            <div>
              <div className="pill">⚡ Warzone AI Gameplay Review</div>
              <h1>ClipCoach AI</h1>
              <p>
                Upload or paste a Warzone clip and get a clean coaching report with ratings for awareness,
                accuracy, movement, and decision making on a 5–16 scale.
              </p>
              <div className="tag-row">
                <span className="tag">5 = lowest</span>
                <span className="tag">16 = pro</span>
                <span className="tag">Audio cues</span>
                <span className="tag">Gunfights</span>
                <span className="tag">Rotations</span>
              </div>
            </div>

            <div className="overall-card">
              <div className="muted">Overall Rating</div>
              <div className="overall-number">{analyzed ? report.overall : "--"}</div>
              <div className="overall-label">{analyzed ? rankName(report.overall) : "Run analysis"}</div>
            </div>
          </div>
        </section>

        <section className="grid">
          <aside className="panel">
            <h2>Clip Input</h2>
            <p className="muted">This webview-friendly version works in CodeSandbox, StackBlitz, Replit, and Vercel.</p>

            <label>
              YouTube / Twitch / Upload URL
              <input
                value={clip}
                onChange={(e) => setClip(e.target.value)}
                placeholder="Paste your Warzone clip link"
              />
            </label>

            <label>
              Review Focus
              <select value={focus} onChange={(e) => setFocus(e.target.value)}>
                <option>Full review</option>
                <option>Audio awareness</option>
                <option>Gunfights</option>
                <option>Rotations</option>
                <option>Endgame</option>
              </select>
            </label>

            <label>
              Demo Player Level
              <select value={level} onChange={(e) => setLevel(e.target.value)}>
                <option>Beginner</option>
                <option>Competitive</option>
                <option>Advanced</option>
                <option>Pro</option>
              </select>
            </label>

            <button className="button" onClick={() => setAnalyzed(true)}>
              Run Warzone Analysis
            </button>

            <div className="note">
              Production note: this is the front-end demo. Real video review needs a backend, OpenAI API calls,
              frame extraction, and audio processing.
            </div>
          </aside>

          <div>
            <section className="panel">
              <h2>Rating Breakdown</h2>
              <p className="muted">Each skill is scored from 5 to 16.</p>

              {analyzed ? (
                <div className="scores" style={{ marginTop: 16 }}>
                  {skillInfo.map((item) => (
                    <ScoreCard key={item.key} item={item} score={report.scores[item.key]} />
                  ))}
                </div>
              ) : (
                <div className="empty" style={{ marginTop: 16 }}>
                  <div>
                    <h2>Ready to review</h2>
                    <p className="muted">Paste a clip link, choose a focus, and run the analysis.</p>
                  </div>
                </div>
              )}
            </section>

            {analyzed && (
              <>
                <section className="panel summary">
                  <h2>Coach Summary</h2>
                  <div className="summary-box">{report.summary}</div>
                </section>

                <section className="panel summary">
                  <h2>Timestamped Coaching</h2>
                  <p className="muted">Warzone-specific audio, movement, aim, and decision feedback.</p>
                  <div className="moments">
                    {report.moments.map(([time, type, issue, fix]) => (
                      <article className="moment" key={`${time}-${type}`}>
                        <div className="moment-head">
                          <span className="time">{time}</span>
                          <span className="type">{type}</span>
                        </div>
                        <b>{issue}</b>
                        <p>Fix: {fix}</p>
                      </article>
                    ))}
                  </div>
                </section>
              </>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}