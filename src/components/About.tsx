import "./styles/About.css";

const STATS = [
  { value: "1,500+", label: "DSA PROBLEMS", sub: "LeetCode, GFG & HackerRank" },
  { value: "<15 min", label: "PROJECT LOTUS", sub: "Security fix turnaround" },
  { value: "+60%", label: "PAYMENT SPEED", sub: "Across 5+ global rails" },
  { value: "105+", label: "RED-TEAM CASES", sub: "CHAMBER adversarial suite" },
];

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <div
          style={{
            fontFamily: "monospace",
            fontSize: 11,
            letterSpacing: "0.18em",
            color: "#c2a4ff",
            marginBottom: 10,
          }}
        >
          01 · MISSION BRIEFING
        </div>
        <h3 className="title">About Me</h3>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, margin: "12px 0 18px" }}>
          {["✦ Distributed Systems", "✦ Agentic AI & Security", "✦ High-Reliability Backends"].map(
            (chip) => (
              <span
                key={chip}
                style={{
                  fontSize: 11.5,
                  padding: "4px 11px",
                  borderRadius: 999,
                  border: "1px solid rgba(194, 164, 255, 0.42)",
                  background: "rgba(194, 164, 255, 0.08)",
                  color: "#e6d8ff",
                }}
              >
                {chip}
              </span>
            )
          )}
        </div>

        <p className="para" style={{ textWrap: "pretty" }}>
          I scale global payment rails at Barclays, built RAG pipelines at
          Boston Scientific, and engineer zero-trust AI gateways like CHAMBER.
          I thrive where hard distributed-systems problems meet real-world
          impact. Whether orchestrating autonomous agents or hardening
          production backends, I care deeply about correctness, speed, and
          craft.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            gap: 10,
            marginTop: 22,
          }}
        >
          {STATS.map((s) => (
            <div
              key={s.label}
              style={{
                borderRadius: 12,
                padding: "12px 14px",
                border: "1px solid rgba(194, 164, 255, 0.22)",
                background: "rgba(194, 164, 255, 0.05)",
              }}
            >
              <div style={{ fontSize: 22, fontWeight: 700, color: "#c2a4ff" }}>{s.value}</div>
              <div
                style={{
                  fontFamily: "monospace",
                  fontSize: 9.5,
                  letterSpacing: "0.12em",
                  color: "#eae5ec",
                  marginTop: 2,
                }}
              >
                {s.label}
              </div>
              <div style={{ fontSize: 11, opacity: 0.65, marginTop: 2 }}>{s.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
