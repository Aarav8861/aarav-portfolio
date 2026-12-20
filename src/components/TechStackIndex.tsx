import { useState } from "react";

export const STACK_ROWS = [
  {
    num: "01",
    title: "Languages",
    items: "Go · Java (17, 21) · Python · TypeScript · JavaScript · SQL · C++ · Bash",
  },
  {
    num: "02",
    title: "Backend & Systems",
    items:
      "Spring Boot · Spring Cloud · Spring Security · FastAPI · Node.js · Apache Kafka · Transactional Outbox · REST APIs",
  },
  {
    num: "03",
    title: "AI & Agentic Systems",
    items:
      "LangGraph · LangChain · MCP · Amazon Bedrock · Azure OpenAI · RAG · Multi-Agent Systems · Pydantic",
  },
  {
    num: "04",
    title: "Cloud & Platform",
    items: "AWS (EC2, S3, Lambda) · Azure · Docker · Kubernetes · CI/CD · Linux · Maven · Gradle",
  },
  {
    num: "05",
    title: "Data & Observability",
    items: "PostgreSQL · Pinecone (Vector DB) · Redis · MongoDB · Oracle PL/SQL · Grafana · Kibana · JUnit",
  },
];

const TechStackIndex = () => {
  const [activeRow, setActiveRow] = useState<string | null>(null);

  return (
    <section
      className="techstack-mobile"
      id="techstack"
      style={{
        position: "relative",
        zIndex: 6,
        backgroundColor: "var(--backgroundColor)",
        width: "var(--cWidth)",
        margin: "0 auto",
        padding: "56px 0 32px",
      }}
    >
      <h2
        style={{
          margin: "0 0 24px",
          fontSize: "clamp(32px, 8.5vw, 48px)",
          lineHeight: 1.05,
          fontWeight: 500,
          textTransform: "uppercase",
          color: "#ffffff",
        }}
      >
        My <span style={{ color: "#c2a4ff" }}>Techstack</span>
      </h2>

      <div style={{ borderTop: "1px solid rgba(194, 164, 255, 0.22)" }}>
        {STACK_ROWS.map((row) => {
          const isActive = activeRow === row.num;
          return (
            <div
              key={row.num}
              onClick={() => setActiveRow(isActive ? null : row.num)}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 6,
                padding: "18px 8px",
                borderBottom: "1px solid rgba(194, 164, 255, 0.16)",
                background: isActive
                  ? "linear-gradient(90deg, rgba(194, 164, 255, 0.11), transparent 85%)"
                  : "transparent",
                transition: "background 0.2s ease",
              }}
            >
              <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
                <span
                  style={{
                    fontFamily: "monospace",
                    fontSize: 12,
                    color: "#c2a4ff",
                    letterSpacing: "0.12em",
                  }}
                >
                  {row.num}
                </span>
                <strong
                  style={{
                    fontSize: 18,
                    fontWeight: 500,
                    letterSpacing: "-0.01em",
                    color: "#ffffff",
                  }}
                >
                  {row.title}
                </strong>
              </div>
              <span
                style={{
                  fontSize: 13.5,
                  lineHeight: 1.55,
                  color: "rgba(234, 229, 236, 0.82)",
                  paddingLeft: 28,
                }}
              >
                {row.items}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default TechStackIndex;
