import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { MdMailOutline } from "react-icons/md";
import "./styles/SocialIcons.css";
import { TbNotes } from "react-icons/tb";
import { useEffect, useState } from "react";
import HoverLinks from "./HoverLinks";

const SocialIcons = () => {
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    const social = document.getElementById("social") as HTMLElement | null;
    if (!social) return;

    const cleanups: (() => void)[] = [];
    social.querySelectorAll("span").forEach((item) => {
      const elem = item as HTMLElement;
      const link = elem.querySelector("a") as HTMLElement | null;
      if (!link) return;

      const rect = elem.getBoundingClientRect();
      let mouseX = rect.width / 2;
      let mouseY = rect.height / 2;
      let currentX = 0;
      let currentY = 0;
      let raf = 0;

      const updatePosition = () => {
        currentX += (mouseX - currentX) * 0.1;
        currentY += (mouseY - currentY) * 0.1;
        link.style.setProperty("--siLeft", `${currentX}px`);
        link.style.setProperty("--siTop", `${currentY}px`);
        raf = requestAnimationFrame(updatePosition);
      };

      const onMouseMove = (e: MouseEvent) => {
        const r = elem.getBoundingClientRect();
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;

        if (x < 40 && x > 10 && y < 40 && y > 5) {
          mouseX = x;
          mouseY = y;
        } else {
          mouseX = r.width / 2;
          mouseY = r.height / 2;
        }
      };

      document.addEventListener("mousemove", onMouseMove);
      raf = requestAnimationFrame(updatePosition);
      cleanups.push(() => {
        cancelAnimationFrame(raf);
        document.removeEventListener("mousemove", onMouseMove);
      });
    });

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return (
    <>
      <div className="icons-section">
        <div className="social-icons" data-cursor="icons" id="social">
          <span>
            <a
              href="https://github.com/Aarav8861"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
          </span>
          <span>
            <a
              href="https://www.linkedin.com/in/aarav-gupta-software-developer"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn />
            </a>
          </span>
          <span>
            <a href="mailto:guptaaarav44@gmail.com" aria-label="Email">
              <MdMailOutline />
            </a>
          </span>
        </div>
        <button
          type="button"
          className="resume-button"
          style={{ background: "transparent", border: "none", cursor: "pointer" }}
          onClick={() => setResumeOpen(true)}
          data-cursor="disable"
        >
          <HoverLinks text="RESUME" />
          <span>
            <TbNotes />
          </span>
        </button>
      </div>

      {resumeOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Aarav Gupta Resume"
          onClick={() => setResumeOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            background: "rgba(7, 5, 10, 0.85)",
            backdropFilter: "blur(12px)",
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
              maxWidth: 780,
              maxHeight: "86vh",
              overflowY: "auto",
              background: "#120e18",
              border: "1px solid rgba(194, 164, 255, 0.35)",
              borderRadius: 16,
              padding: "28px 32px",
              color: "#eae5ec",
              lineHeight: 1.6,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderBottom: "1px solid rgba(194,164,255,0.2)",
                paddingBottom: 14,
                marginBottom: 18,
                gap: 12,
                flexWrap: "wrap",
              }}
            >
              <div>
                <h2 style={{ margin: 0, fontSize: 26 }}>Aarav Gupta</h2>
                <div style={{ fontSize: 13, color: "#c2a4ff" }}>
                  Software Engineer II · Pune, India · guptaaarav44@gmail.com · +91 7006316570
                </div>
              </div>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                <a
                  href="/Aarav_Gupta_Resume_Master.pdf"
                  download="Aarav_Gupta_Resume.pdf"
                  style={{
                    background: "#c2a4ff",
                    color: "#0b080c",
                    border: "none",
                    borderRadius: 999,
                    padding: "8px 16px",
                    fontWeight: 700,
                    fontSize: 12.5,
                    textDecoration: "none",
                  }}
                >
                  Download PDF
                </a>
                <a
                  href="/Aarav_Gupta_Resume_Master.pdf"
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    background: "transparent",
                    color: "#eae5ec",
                    border: "1px solid rgba(194,164,255,0.4)",
                    borderRadius: 999,
                    padding: "8px 14px",
                    fontSize: 12.5,
                    textDecoration: "none",
                  }}
                >
                  Preview PDF
                </a>
                <button
                  type="button"
                  onClick={() => setResumeOpen(false)}
                  style={{
                    background: "transparent",
                    color: "#eae5ec",
                    border: "1px solid rgba(255,255,255,0.25)",
                    borderRadius: 999,
                    padding: "8px 14px",
                    cursor: "pointer",
                  }}
                >
                  Close
                </button>
              </div>
            </div>

            <p style={{ fontSize: 14, opacity: 0.9 }}>
              Software Engineer II at Barclays with 2+ years of experience scaling distributed
              payment microservices (Java 21, Spring Boot, Apache Kafka, PostgreSQL, AWS) and
              production Agentic AI systems.
            </p>
            <h4 style={{ color: "#c2a4ff", marginBottom: 6 }}>EXPERIENCE</h4>
            <p style={{ fontSize: 13.5, marginTop: 0 }}>
              <strong>Barclays — Software Engineer II</strong> (Mar 2025 – Present, Pune): Architected
              Project Lotus (&lt;15m remediation); accelerated global payment file processing by 60%
              (PAIN.001, MT103, CHAPS/FPS, FX); eliminated CI OOMs &amp; cut MTTR by 35%; drove test
              coverage to 90% (-30% post-release defects).
            </p>
            <p style={{ fontSize: 13.5 }}>
              <strong>Barclays — Software Engineer I</strong> (Jul 2024 – Feb 2025, Pune): Kafka
              payment routing microservices handling 50K+ daily events (99.95% availability);
              streaming Excel/PDF reporting engine (-45% latency, -50% JVM heap).
            </p>
            <p style={{ fontSize: 13.5 }}>
              <strong>Boston Scientific — Machine Learning Intern</strong> (Jan 2024 – Jun 2024,
              Gurugram): Enterprise RAG over 1,000+ docs (-50% manual effort, +35% accuracy); NLP
              ticket pipeline across 2,000+ monthly tickets (-30% resolution time, -20% latency).
            </p>
            <h4 style={{ color: "#c2a4ff", marginBottom: 6 }}>PROJECTS &amp; EDUCATION</h4>
            <p style={{ fontSize: 13.5, marginTop: 0 }}>
              <strong>CHAMBER — MCP AI Security Proxy:</strong> Go hot path (OPA Rego, Redis Lua
              circuit breakers, SSRF lock, HITL gate) + Python guardrail sidecar (sqlglot AST,
              PII scrub, 105-case red-team suite).
            </p>
            <p style={{ fontSize: 13.5 }}>
              <strong>PRISMA — AI-Powered Solvency Risk Platform:</strong> 4 LangGraph agents +
              GNNs + RL for anomaly detection and contagion risk.
            </p>
            <p style={{ fontSize: 13.5, marginBottom: 0 }}>
              <strong>Thapar Institute of Engineering &amp; Technology:</strong> B.E. Computer
              Engineering (CGPA: 8.94/10) · AWS Certified AI &amp; Cloud Practitioner · 1,500+
              DSA problems.
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default SocialIcons;
