import { useState } from "react";
import { MdArrowOutward } from "react-icons/md";
import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

interface WorkProject {
  title: string;
  category: string;
  problem: string;
  solution: string;
  features: string;
  tools: string;
  image: string;
  github?: string;
  pipeline: { step: string; text: string }[];
  notes: string[];
}

const PROJECTS: WorkProject[] = [
  {
    title: "CHAMBER",
    category: "AI Security · Go + Python MCP Gateway",
    problem:
      "AI agents connected to MCP tools are exposed to SSRF, DNS rebinding, tool poisoning/rug pulls, cross-tenant SQL injection, secret/PII leakage, and runaway tool loops.",
    solution:
      "Built a protocol-native, horizontally scalable zero-trust security proxy for MCP agents: a low-latency Go hot path paired with a Python semantic & ML guardrail sidecar.",
    features:
      "Embedded OPA Rego v1 (50ms timeout), Redis Lua 3-state circuit breakers, SHA-256 manifest pinning, socket-level SSRF lock, sqlglot AST tenant isolation, async HITL gate & 105-case red-team suite.",
    tools: "Go, Python, OPA Rego, Redis Lua, PostgreSQL, sqlglot, ONNX, Prometheus",
    image: "/images/work-chamber.jpg",
    github: "https://github.com/Aarav8861/Chamber",
    pipeline: [
      { step: "01 / GO HOT PATH", text: "TransportGuard · JWT · OPA · Redis CB" },
      { step: "02 / HITL + SIDECAR", text: "202 TTL Gate · sqlglot AST · PII Scrub" },
      { step: "03 / PROXY LOCK", text: "Dialer.Control SSRF · SHA-256 Pin" },
    ],
    notes: [
      "Blocks DNS rebinding, JSON-RPC batch smuggling & cloud metadata theft (169.254.169.254) at net.Dialer.Control.",
      "sqlglot multi-scope AST parser rejects WITH...DELETE CTEs, wraps WHERE with tenant_id, and clamps LIMIT.",
      "Scrubs AWS keys, GitHub/OpenAI tokens, JWTs, PEM keys, DB URIs, emails & SSNs before LLM ingestion.",
      "Includes Go race-detector tests, k6 load benchmarks, and a 105-case adversarial Python red-team suite.",
    ],
  },
  {
    title: "Project Lotus",
    category: "Agentic AI · Python Multi-Agent Pipeline",
    problem:
      "Security scan findings are only the starting point — engineers still spend days triaging CVEs, locating affected code at the scanned commit SHA, authoring patches, validating builds, and raising MRs.",
    solution:
      "Designed a controlled, 5-agent Python remediation pipeline orchestrated with LangGraph — deliberately NOT 'LLM writes code and merges it', but deterministic validation + human approval.",
    features:
      "Cut security fix turnaround from days to <15 mins via Ingestion, Analysis, Remediation, Review & GitOps agents backed by Transactional Outbox, Kafka, S3 snapshots & PostgreSQL audit state.",
    tools: "Python, LangGraph, FastAPI, Pydantic, Kafka, PostgreSQL, AWS Bedrock, Pinecone, S3",
    image: "/images/work-lotus.jpg",
    pipeline: [
      { step: "01 / EVENT & INGEST", text: "Prisma → Outbox → Kafka → Exact SHA" },
      { step: "02 / PLAN & PATCH", text: "Analysis (RAG) → Remediation → Tests" },
      { step: "03 / REVIEW & GITOPS", text: "Review Agent → GitLab MR → Human" },
    ],
    notes: [
      "Exact commit SHA snapshot stored in S3 ensures agents analyze the scanned revision, never a drifted branch.",
      "Analysis Agent validates structured Pydantic remediation plans with Bedrock + Pinecone security guidance (RAG).",
      "Remediation Agent prefers deterministic edits for version bumps and runs builds/tests in an isolated workspace.",
      "Independent Review Agent gates patches before GitOps Agent opens an idempotent GitLab MR for human merge.",
    ],
  },
  {
    title: "PRISMA Risk Platform",
    category: "Agentic AI · Solvency Risk (GNN + RL)",
    problem:
      "Traditional solvency monitoring is reactive and fragmented — teams struggle to spot hidden liabilities, cross-entity contagion, or regulatory conflicts before liquidity risks escalate.",
    solution:
      "Built a multi-agent AI platform combining Graph Neural Networks (GNNs) for contagion detection, Reinforcement Learning (RL) for intervention planning, and automated compliance vetting.",
    features:
      "4 specialized agents transform financial statements, market indicators & multi-entity graphs into early-warning signals and executive-ready mitigation strategies.",
    tools: "Python, FastAPI, React, MCP, LangGraph, GNNs, Reinforcement Learning",
    image: "/images/work-prisma.jpg",
    github: "https://github.com/Aarav8861/PRISMA",
    pipeline: [
      { step: "01 / DETECT (GNN)", text: "Anomaly Detector on entity graphs" },
      { step: "02 / PLAN & VET", text: "RL Strategist → Compliance Sentinel" },
      { step: "03 / COMMUNICATE", text: "Executive insights dashboard" },
    ],
    notes: [
      "Anomaly Detector agent applies GNNs to uncover hidden liabilities and interconnected liquidity cascades.",
      "Mitigation Strategist agent uses reinforcement learning to propose concrete risk-intervention strategies.",
      "Compliance Sentinel agent automatically vets every proposed action against regulatory constraints.",
      "Communicator agent translates complex quantitative findings into actionable narrative briefs.",
    ],
  },
  {
    title: "Global Payment Rails",
    category: "Barclays · Financial Infrastructure",
    problem:
      "Corporate banking payment flows ingest diverse file formats where strict schema validation, duplicate prevention, and zero-leakage field masking are mandatory.",
    solution:
      "Engineered resilient Java 21 & Spring Boot microservices with Kafka event routing, idempotent consumers, retry/DLQ safeguards, and optimized PostgreSQL batch processing.",
    features:
      "Accelerated payment file processing by 60% across 5+ rails (PAIN.001 V9, MT103, CHAPS/FPS, FX) with 50K+ daily events, 99.95% uptime & 90% test coverage.",
    tools: "Java 21, Spring Boot, Apache Kafka, PostgreSQL, AWS, Kubernetes",
    image: "/images/work-payments.jpg",
    pipeline: [
      { step: "01 / RAILS", text: "PAIN.001 · MT103 · CHAPS/FPS" },
      { step: "02 / VALIDATE", text: "IBAN match · Masking · Batch" },
      { step: "03 / SCALE", text: "50K+ events/day · 99.95% SLA" },
    ],
    notes: [
      "Eliminated CI Out-of-Memory crashes by refactoring legacy PowerMock and EasyMock test suites.",
      "Reduced incident triage MTTR by 35% across 8+ services through cross-layer RCA in Grafana & Kibana.",
      "Built a reusable financial payload data-masking utility protecting sensitive banking fields in logs.",
    ],
  },
  {
    title: "Enterprise RAG & Ticket AI",
    category: "Boston Scientific · Applied AI",
    problem:
      "Engineers and support analysts spent significant time manually searching 1,000+ technical documents and drafting responses across 2,000+ monthly tickets.",
    solution:
      "Built a grounded retrieval-augmented generation (RAG) platform using token-aware chunking (400 / 20), Pinecone semantic search, and Amazon Bedrock / Claude.",
    features:
      "Cut manual research effort by 50% (+35% answer accuracy) and accelerated ticket resolution by 30% (-20% response latency).",
    tools: "Python, Amazon Bedrock, LangChain, Pinecone, tiktoken (400 / 20)",
    image: "/images/work-rag.jpg",
    pipeline: [
      { step: "01 / CHUNK", text: "tiktoken (400 / 20) over 1K+ docs" },
      { step: "02 / INDEX", text: "Pinecone vector similarity" },
      { step: "03 / ANSWER", text: "Amazon Bedrock / Claude" },
    ],
    notes: [
      "Automated ticket classification, semantic context retrieval, and draft reply generation.",
      "Tuned chunk size (400 tokens) and overlap (20 tokens) to balance recall and grounded citations.",
    ],
  },
  {
    title: "Streaming Report Engine",
    category: "Barclays · High-Throughput Reporting",
    problem:
      "Legacy third-party reporting tools were expensive, slow, and caused heavy JVM heap spikes on large financial Excel/PDF exports.",
    solution:
      "Built an in-house streaming export engine backed by direct DB-fetching REST APIs using JXLS, PDFBox, and Apache POI.",
    features:
      "Cut report generation latency by 45% and JVM heap usage by 50% while removing third-party licensing cost.",
    tools: "Java, Spring Boot, JXLS, PDFBox, Apache POI, PostgreSQL",
    image: "/images/work-reporting.jpg",
    pipeline: [
      { step: "01 / QUERY", text: "Direct DB-fetching REST API" },
      { step: "02 / STREAM", text: "JXLS · PDFBox · Apache POI" },
      { step: "03 / IMPACT", text: "-45% latency · -50% JVM heap" },
    ],
    notes: [
      "Replaced third-party export dependencies with streaming row writers to keep memory flat.",
      "Designed reusable templates for standardized financial compliance reporting.",
    ],
  },
];

const Work = () => {
  const [selected, setSelected] = useState<WorkProject | null>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1025px)", () => {
      let translateX = 0;

      function setTranslateX() {
        const box = document.getElementsByClassName("work-box");
        const rectLeft = document
          .querySelector(".work-container")!
          .getBoundingClientRect().left;
        const rect = box[0].getBoundingClientRect();
        const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
        const padding: number =
          parseInt(window.getComputedStyle(box[0]).padding) / 2;
        translateX = rect.width * box.length - (rectLeft + parentWidth) + padding;
      }

      function getTranslateX() {
        const box = document.getElementsByClassName("work-box");
        if (!box.length || !box[0].parentElement) return 0;
        const rectLeft = document
          .querySelector(".work-container")!
          .getBoundingClientRect().left;
        const rect = box[0].getBoundingClientRect();
        const parentWidth = box[0].parentElement.getBoundingClientRect().width;
        const padding = parseInt(window.getComputedStyle(box[0]).padding) / 2;
        return Math.max(
          200,
          rect.width * box.length - (rectLeft + parentWidth) + padding
        );
      }

      setTranslateX();

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: ".work-section",
          start: "top top",
          end: () => `+=${getTranslateX()}`,
          scrub: true,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          id: "work",
        },
      });

      timeline.to(".work-flex", {
        x: () => -getTranslateX(),
        ease: "none",
      });

      let roTimer: number | undefined;
      let lastHeight = 0;
      const scheduleRefresh = () => {
        if (roTimer) window.clearTimeout(roTimer);
        roTimer = window.setTimeout(() => ScrollTrigger.refresh(), 160);
      };

      const smoothContent = document.getElementById("smooth-content");
      const ro =
        typeof ResizeObserver !== "undefined" && smoothContent
          ? new ResizeObserver((entries) => {
              const h = entries[0]?.contentRect.height ?? 0;
              if (Math.abs(h - lastHeight) > 4) {
                lastHeight = h;
                scheduleRefresh();
              }
            })
          : null;
      if (ro && smoothContent) ro.observe(smoothContent);

      window.addEventListener("load", scheduleRefresh);
      const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 400);
      const refreshTimer2 = window.setTimeout(() => ScrollTrigger.refresh(), 1200);

      return () => {
        window.removeEventListener("load", scheduleRefresh);
        if (roTimer) window.clearTimeout(roTimer);
        window.clearTimeout(refreshTimer);
        window.clearTimeout(refreshTimer2);
        ro?.disconnect();
        timeline.kill();
        ScrollTrigger.getById("work")?.kill();
        void translateX;
      };
    });

    mm.add("(max-width: 1024px)", () => {
      const section = document.querySelector(".work-section") as HTMLElement | null;
      const container = document.querySelector(".work-container") as HTMLElement | null;
      const flex = document.querySelector(".work-flex") as HTMLElement | null;
      if (!section || !container || !flex) return;

      let rafId = 0;

      const update = () => {
        rafId = 0;
        const boxes = flex.getElementsByClassName("work-box");
        if (!boxes.length) return;
        const rect = boxes[0].getBoundingClientRect();
        const gap = 16;
        const totalWidth = (rect.width + gap) * boxes.length - gap;
        const visibleWidth = container.getBoundingClientRect().width;
        const maxShift = Math.max(0, totalWidth - visibleWidth + 24);

        const sRect = section.getBoundingClientRect();
        const scrollSpan = Math.max(1, section.offsetHeight - window.innerHeight);
        const progress = Math.min(1, Math.max(0, -sRect.top / scrollSpan));
        flex.style.transform = `translate3d(${(-progress * maxShift).toFixed(2)}px, 0, 0)`;
      };

      const onScroll = () => {
        if (!rafId) rafId = window.requestAnimationFrame(update);
      };

      update();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("touchmove", onScroll, { passive: true });
      window.addEventListener("resize", onScroll, { passive: true });
      const t1 = window.setTimeout(update, 300);

      return () => {
        window.clearTimeout(t1);
        if (rafId) window.cancelAnimationFrame(rafId);
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("touchmove", onScroll);
        window.removeEventListener("resize", onScroll);
        flex.style.transform = "";
      };
    });

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {PROJECTS.map((proj, index) => (
            <div
              className="work-box"
              key={proj.title}
              onClick={() => setSelected(proj)}
              style={{ cursor: "pointer" }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") setSelected(proj);
              }}
            >
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <h4>{proj.title}</h4>
                    <p>{proj.category}</p>
                  </div>
                </div>
                <h4>Key Features &amp; Impact</h4>
                <p style={{ marginBottom: 10 }}>{proj.features}</p>
                <h4>Tech Stack</h4>
                <p>{proj.tools}</p>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    marginTop: 12,
                    flexWrap: "wrap",
                  }}
                >
                  <span
                    style={{
                      fontSize: 11,
                      letterSpacing: "0.14em",
                      color: "var(--accentColor)",
                      fontFamily: "monospace",
                    }}
                  >
                    INSPECT ARCHITECTURE ↗
                  </span>

                  {proj.github && (
                    <a
                      href={proj.github}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      data-cursor="disable"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 4,
                        fontSize: 11,
                        fontFamily: "monospace",
                        letterSpacing: "0.1em",
                        padding: "4px 10px",
                        borderRadius: 999,
                        border: "1px solid rgba(194, 164, 255, 0.45)",
                        background: "rgba(194, 164, 255, 0.1)",
                        color: "#e6d8ff",
                        textDecoration: "none",
                      }}
                    >
                      GITHUB <MdArrowOutward />
                    </a>
                  )}
                </div>
              </div>
              <WorkImage image={proj.image} alt={proj.title} />
            </div>
          ))}
        </div>
      </div>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            background: "rgba(7, 5, 11, 0.88)",
            backdropFilter: "blur(14px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 24,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: 860,
              maxHeight: "90vh",
              overflowY: "auto",
              background: "#120e1a",
              border: "1px solid rgba(194, 164, 255, 0.35)",
              borderRadius: 18,
              padding: 30,
              color: "#eae5ec",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                gap: 16,
                marginBottom: 16,
                flexWrap: "wrap",
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: "monospace",
                    fontSize: 12,
                    color: "#c2a4ff",
                    letterSpacing: "0.14em",
                  }}
                >
                  {selected.category}
                </div>
                <h3 style={{ margin: "6px 0 0", fontSize: 32 }}>{selected.title}</h3>
              </div>
              <div style={{ display: "flex", gap: 10 }}>
                {selected.github && (
                  <a
                    href={selected.github}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 5,
                      background: "#c2a4ff",
                      color: "#0b080c",
                      borderRadius: 999,
                      padding: "8px 16px",
                      fontSize: 12,
                      fontWeight: 700,
                      textDecoration: "none",
                    }}
                  >
                    View on GitHub <MdArrowOutward />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  style={{
                    background: "transparent",
                    color: "#eae5ec",
                    border: "1px solid rgba(255,255,255,0.25)",
                    borderRadius: 999,
                    padding: "8px 14px",
                    cursor: "pointer",
                  }}
                >
                  Close ✕
                </button>
              </div>
            </div>

            <img
              src={selected.image}
              alt={selected.title}
              style={{
                width: "100%",
                maxHeight: 240,
                objectFit: "cover",
                borderRadius: 12,
                border: "1px solid rgba(194, 164, 255, 0.22)",
                marginBottom: 18,
              }}
            />

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                gap: 14,
                marginBottom: 18,
              }}
            >
              <div
                style={{
                  border: "1px solid rgba(194, 164, 255, 0.2)",
                  borderRadius: 12,
                  padding: "14px 16px",
                  background: "rgba(255, 255, 255, 0.03)",
                }}
              >
                <div style={{ fontFamily: "monospace", fontSize: 10.5, color: "#c2a4ff", marginBottom: 6, letterSpacing: "0.14em" }}>
                  PROBLEM SOLVED
                </div>
                <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.6, opacity: 0.88 }}>
                  {selected.problem}
                </p>
              </div>

              <div
                style={{
                  border: "1px solid rgba(194, 164, 255, 0.2)",
                  borderRadius: 12,
                  padding: "14px 16px",
                  background: "rgba(255, 255, 255, 0.03)",
                }}
              >
                <div style={{ fontFamily: "monospace", fontSize: 10.5, color: "#c2a4ff", marginBottom: 6, letterSpacing: "0.14em" }}>
                  HOW I SOLVED IT
                </div>
                <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.6, opacity: 0.88 }}>
                  {selected.solution}
                </p>
              </div>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                gap: 12,
                marginBottom: 18,
              }}
            >
              {selected.pipeline.map((node) => (
                <div
                  key={node.step}
                  style={{
                    border: "1px solid rgba(194, 164, 255, 0.25)",
                    borderRadius: 10,
                    padding: "12px 14px",
                    background: "rgba(194, 164, 255, 0.06)",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "monospace",
                      fontSize: 11,
                      color: "#c2a4ff",
                      marginBottom: 4,
                    }}
                  >
                    {node.step}
                  </div>
                  <div style={{ fontSize: 13 }}>{node.text}</div>
                </div>
              ))}
            </div>

            <div style={{ fontFamily: "monospace", fontSize: 10.5, color: "#c2a4ff", marginBottom: 8, letterSpacing: "0.14em" }}>
              ARCHITECTURE NOTES
            </div>
            <ul
              style={{
                margin: "0 0 18px 0",
                paddingLeft: 18,
                display: "flex",
                flexDirection: "column",
                gap: 6,
                fontSize: 13.5,
                lineHeight: 1.55,
                color: "rgba(234, 229, 236, 0.84)",
              }}
            >
              {selected.notes.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>

            <div
              style={{
                fontFamily: "monospace",
                fontSize: 12,
                color: "rgba(234, 229, 236, 0.72)",
              }}
            >
              STACK: {selected.tools}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Work;
