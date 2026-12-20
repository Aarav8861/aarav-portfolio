import { useState } from "react";
import "./styles/Career.css";

interface CareerRole {
  id: string;
  title: string;
  company: string;
  period: string;
  periodSub: string;
  summary: string;
  bullets: string[];
  tags: string[];
  defaultOpen?: boolean;
}

const ROLES: CareerRole[] = [
  {
    id: "barclays-swe2",
    title: "Software Engineer II",
    company: "Barclays · Pune",
    period: "NOW",
    periodSub: "MAR 2025 – PRESENT",
    summary:
      "Scaling distributed payment microservices while building autonomous Python-based Agentic AI remediation workflows.",
    bullets: [
      "Architected Project Lotus — a 5-agent Python remediation platform (LangGraph, FastAPI, Bedrock, Pinecone RAG, S3 snapshots, PostgreSQL audit) paired with Kafka Outbox to cut security fix turnaround from days to under 15 minutes.",
      "Accelerated payment file processing efficiency by 60% across 5+ global rails (PAIN.001 V9, MT103, CHAPS/FPS, FX) in Java 21 & Spring Boot via schema validation, duplicate prevention, IBAN matching, and optimized PostgreSQL batches.",
      "Eliminated CI OOM crashes by refactoring legacy PowerMock/EasyMock suites, and cut incident triage MTTR by 35% across 8+ services using Grafana & Kibana.",
      "Drove automated test coverage to 90% (-30% post-release defects), built a financial payload data-masking utility, and mentored 3+ peers.",
    ],
    tags: ["Java 21", "Python", "LangGraph", "Kafka", "AWS", "Kubernetes"],
    defaultOpen: true,
  },
  {
    id: "barclays-swe1",
    title: "Software Engineer I",
    company: "Barclays · Pune",
    period: "2024–25",
    periodSub: "JUL 2024 – FEB 2025",
    summary:
      "Built event-driven payment routing microservices and replaced costly reporting tools with a streaming engine.",
    bullets: [
      "Engineered Apache Kafka + Spring Boot payment routing services handling 50K+ daily events with idempotent consumers and retry/DLQ safeguards (99.95% availability).",
      "Built a streaming Excel/PDF reporting engine (JXLS, PDFBox, Apache POI) backed by direct DB-fetching REST APIs, cutting latency by 45% and JVM heap usage by 50%.",
    ],
    tags: ["Apache Kafka", "Spring Boot", "JXLS / PDFBox", "REST APIs", "PostgreSQL"],
  },
  {
    id: "boston-scientific",
    title: "Machine Learning Intern",
    company: "Boston Scientific · Gurugram",
    period: "2024",
    periodSub: "JAN – JUN 2024",
    summary:
      "Built an enterprise RAG knowledge platform and NLP ticket-automation pipelines for support engineering.",
    bullets: [
      "Reduced manual research effort by 50% and boosted answer accuracy by 35% by building a RAG platform over 1,000+ technical documents (Python, Bedrock, LangChain, Pinecone).",
      "Accelerated ticket resolution by 30% and cut response latency by 20% across 2,000+ monthly support tickets using NLP classification and semantic context retrieval.",
    ],
    tags: ["Python", "Amazon Bedrock", "LangChain", "Pinecone", "RAG"],
  },
  {
    id: "thapar",
    title: "B.E. Computer Engineering",
    company: "Thapar Institute · Patiala",
    period: "2020–24",
    periodSub: "JUL 2020 – JUN 2024",
    summary:
      "CGPA: 8.94 / 10 · Strong foundation in algorithms, operating systems, DBMS, and cloud computing.",
    bullets: [
      "Solved 1,500+ Data Structures & Algorithms problems across LeetCode, GeeksforGeeks, and HackerRank.",
      "Earned AWS Certified AI Practitioner and AWS Certified Cloud Practitioner certifications.",
    ],
    tags: ["CGPA 8.94", "1,500+ DSA", "AWS AI Cert", "AWS Cloud Cert"],
  },
];

const Career = () => {
  const [open, setOpen] = useState<Record<string, boolean>>({ "barclays-swe2": true });

  const toggle = (id: string) => setOpen((p) => ({ ...p, [id]: !p[id] }));

  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&amp;</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>

          {ROLES.map((role) => {
            const isOpen = !!open[role.id];
            return (
              <div className="career-info-box" key={role.id}>
                <div className="career-info-in">
                  <div className="career-role">
                    <h4>{role.title}</h4>
                    <h5>{role.company}</h5>
                  </div>
                  <div style={{ textAlign: "right", flexShrink: 0 }}>
                    <h3 style={{ whiteSpace: "nowrap", fontSize: 32, lineHeight: "34px" }}>
                      {role.period}
                    </h3>
                    <div
                      style={{
                        fontFamily: "monospace",
                        fontSize: 10,
                        letterSpacing: "0.1em",
                        color: "rgba(194, 164, 255, 0.85)",
                        marginTop: 4,
                        whiteSpace: "nowrap",
                      }}
                    >
                      {role.periodSub}
                    </div>
                  </div>
                </div>

                <div className="career-detail">
                  <p style={{ width: "100%", marginBottom: 10 }}>{role.summary}</p>
                  <button
                    type="button"
                    data-cursor="disable"
                    onClick={() => toggle(role.id)}
                    style={{
                      background: "transparent",
                      border: "none",
                      color: "#c2a4ff",
                      fontFamily: "monospace",
                      fontSize: 11.5,
                      letterSpacing: "0.08em",
                      padding: 0,
                      cursor: "pointer",
                      marginBottom: isOpen ? 10 : 8,
                    }}
                  >
                    {isOpen ? "Hide mission log ▲" : "Read mission log ▼"}
                  </button>

                  {isOpen && (
                    <ul
                      style={{
                        margin: "0 0 12px 0",
                        paddingLeft: 18,
                        display: "flex",
                        flexDirection: "column",
                        gap: 6,
                        fontSize: 13.5,
                        lineHeight: 1.55,
                        color: "rgba(234, 229, 236, 0.82)",
                      }}
                    >
                      {role.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}

                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {role.tags.map((t) => (
                      <span
                        key={t}
                        style={{
                          fontSize: 11,
                          padding: "3px 9px",
                          borderRadius: 999,
                          border: "1px solid rgba(194, 164, 255, 0.28)",
                          background: "rgba(194, 164, 255, 0.06)",
                          color: "#e6d8ff",
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Career;
