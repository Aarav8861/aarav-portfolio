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
            background: "rgba(7, 5, 10, 0.88)",
            backdropFilter: "blur(12px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 20,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: 920,
              height: "90vh",
              display: "flex",
              flexDirection: "column",
              background: "#120e18",
              border: "1px solid rgba(194, 164, 255, 0.35)",
              borderRadius: 16,
              overflow: "hidden",
              color: "#eae5ec",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderBottom: "1px solid rgba(194,164,255,0.2)",
                padding: "14px 22px",
                gap: 12,
                flexWrap: "wrap",
              }}
            >
              <div>
                <h2 style={{ margin: 0, fontSize: 20 }}>Aarav Gupta — Resume</h2>
                <div style={{ fontSize: 11.5, color: "#c2a4ff" }}>
                  Exact PDF preview &amp; download (Aarav_Gupta_Resume_Master.pdf)
                </div>
              </div>
              <div style={{ display: "flex", gap: 10 }}>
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
                    cursor: "pointer",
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
                  Open in Tab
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
            <iframe
              src="/Aarav_Gupta_Resume_Master.pdf"
              title="Aarav Gupta Resume PDF"
              style={{ width: "100%", flex: 1, border: "none", background: "#1b1624" }}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default SocialIcons;
