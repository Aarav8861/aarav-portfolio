import { useState } from "react";
import { MdArrowOutward, MdCheck, MdContentCopy, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const copyEmail = () => {
    void navigator.clipboard?.writeText("guptaaarav44@gmail.com");
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
            gap: "clamp(28px, 5vw, 72px)",
            alignItems: "center",
          }}
        >
          {/* Left: Bold Editorial Closing + One-Click Copy Email */}
          <div>
            <div
              style={{
                fontFamily: "monospace",
                fontSize: 11,
                letterSpacing: "0.18em",
                color: "#c2a4ff",
                marginBottom: 14,
              }}
            >
              OPEN TO BACKEND &amp; APPLIED AI ROLES
            </div>
            <h3
              style={{
                fontSize: "clamp(38px, 4.6vw, 62px)",
                lineHeight: 0.98,
                fontWeight: 500,
                letterSpacing: "-0.03em",
                margin: "0 0 22px 0",
                textTransform: "none",
              }}
            >
              Let&apos;s build something{" "}
              <span style={{ color: "#c2a4ff" }}>worth shipping.</span>
            </h3>

            <button
              type="button"
              onClick={copyEmail}
              data-cursor="disable"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                background: "rgba(194, 164, 255, 0.08)",
                border: "1px solid rgba(194, 164, 255, 0.35)",
                borderRadius: 999,
                padding: "11px 18px",
                color: "#ffffff",
                fontSize: 14,
                fontFamily: "monospace",
                cursor: "pointer",
                marginBottom: 24,
              }}
            >
              <span>guptaaarav44@gmail.com</span>
              {copied ? (
                <MdCheck style={{ color: "#7ee3a8" }} />
              ) : (
                <MdContentCopy style={{ opacity: 0.7 }} />
              )}
              {copied && (
                <span style={{ fontSize: 11, color: "#7ee3a8", fontWeight: 700 }}>
                  COPIED
                </span>
              )}
            </button>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: 24,
                fontSize: 16,
                fontWeight: 500,
              }}
            >
              <a
                href="tel:+917006316570"
                data-cursor="disable"
                style={{
                  color: "rgba(234, 229, 236, 0.88)",
                  textDecoration: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  lineHeight: 1,
                }}
              >
                +91 7006316570
              </a>
              <a
                href="https://www.linkedin.com/in/aarav-gupta-software-developer"
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
                style={{
                  color: "rgba(234, 229, 236, 0.88)",
                  textDecoration: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 4,
                  lineHeight: 1,
                }}
              >
                LinkedIn <MdArrowOutward size={15} />
              </a>
              <a
                href="https://github.com/Aarav8861"
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
                style={{
                  color: "rgba(234, 229, 236, 0.88)",
                  textDecoration: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 4,
                  lineHeight: 1,
                }}
              >
                GitHub <MdArrowOutward size={15} />
              </a>
            </div>
          </div>

          {/* Right: Clean Minimal Message Card */}
          <div style={{ perspective: 1000 }} data-cursor="disable">
            <div
              style={{
                position: "relative",
                transformStyle: "preserve-3d",
                transition: "transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)",
                transform: sent ? "rotateY(180deg)" : "rotateY(0deg)",
                minHeight: 270,
              }}
            >
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
                  const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
                  window.location.href = `mailto:guptaaarav44@gmail.com?subject=${subject}&body=${body}`;
                  setSent(true);
                }}
                style={{
                  backfaceVisibility: "hidden",
                  border: "1px solid rgba(194, 164, 255, 0.24)",
                  borderRadius: 18,
                  padding: 24,
                  background: "rgba(18, 13, 28, 0.72)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                }}
              >
                <div style={{ fontSize: 16, fontWeight: 500, color: "#fff", marginBottom: 2 }}>
                  Send a quick note
                </div>
                <input
                  type="text"
                  required
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(194,164,255,0.22)",
                    borderRadius: 10,
                    padding: "11px 13px",
                    color: "#fff",
                    fontSize: 13.5,
                    outline: "none",
                  }}
                />
                <input
                  type="email"
                  required
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(194,164,255,0.22)",
                    borderRadius: 10,
                    padding: "11px 13px",
                    color: "#fff",
                    fontSize: 13.5,
                    outline: "none",
                  }}
                />
                <textarea
                  required
                  placeholder="Tell me about the role, project, or idea..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={3}
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(194,164,255,0.22)",
                    borderRadius: 10,
                    padding: "11px 13px",
                    color: "#fff",
                    fontSize: 13.5,
                    resize: "vertical",
                    outline: "none",
                  }}
                />
                <button
                  type="submit"
                  style={{
                    background: "#c2a4ff",
                    color: "#0b080c",
                    border: "none",
                    borderRadius: 999,
                    padding: "12px 18px",
                    fontWeight: 700,
                    fontSize: 13,
                    cursor: "pointer",
                  }}
                >
                  Send message ↗
                </button>
              </form>

              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                  border: "1px solid rgba(194, 164, 255, 0.35)",
                  borderRadius: 18,
                  padding: 24,
                  background: "rgba(18, 13, 28, 0.92)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 14,
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    border: "2px dashed #c2a4ff",
                    color: "#c2a4ff",
                    padding: "8px 18px",
                    borderRadius: 10,
                    fontFamily: "monospace",
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: "0.14em",
                    transform: "rotate(-5deg)",
                  }}
                >
                  TRANSMISSION LOGGED
                </div>
                <div style={{ fontSize: 16, fontWeight: 600, color: "#fff" }}>
                  Thanks{name ? `, ${name}` : ""}!
                </div>
                <p style={{ fontSize: 13, margin: 0, opacity: 0.85 }}>
                  Your note is stamped. Opening your email app addressed to{" "}
                  <span style={{ color: "#c2a4ff" }}>guptaaarav44@gmail.com</span>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setName("");
                    setEmail("");
                    setMessage("");
                  }}
                  style={{
                    background: "transparent",
                    color: "#eae5ec",
                    border: "1px solid rgba(194,164,255,0.4)",
                    borderRadius: 999,
                    padding: "8px 16px",
                    fontSize: 12,
                    cursor: "pointer",
                  }}
                >
                  Send another
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Clean single-line footer */}
        <div
          style={{
            marginTop: 56,
            paddingTop: 20,
            borderTop: "1px solid rgba(255, 255, 255, 0.1)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 12,
            fontFamily: "monospace",
            fontSize: 11.5,
            letterSpacing: "0.1em",
            color: "rgba(234, 229, 236, 0.55)",
          }}
        >
          <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <MdCopyright /> 2026 AARAV GUPTA
          </span>
          <span>PUNE, INDIA</span>
        </div>
      </div>
    </div>
  );
};

export default Contact;
