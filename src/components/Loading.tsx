import { useEffect, useState } from "react";
import "./styles/Loading.css";
import { useLoading } from "../context/LoadingProvider";

import Marquee from "react-fast-marquee";

const Loading = ({ percent }: { percent: number }) => {
  const { setIsLoading } = useLoading();
  const [loaded, setLoaded] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [clicked, setClicked] = useState(false);

  useEffect(() => {
    if (percent >= 100 && !loaded) {
      const t = window.setTimeout(() => setLoaded(true), 450);
      return () => window.clearTimeout(t);
    }
  }, [percent, loaded]);

  useEffect(() => {
    if (!isLoaded) return;
    let active = true;
    import("./utils/initialFX").then((module) => {
      if (!active) return;
      setClicked(true);
      window.setTimeout(() => {
        if (module.initialFX) {
          module.initialFX();
        }
        setIsLoading(false);
      }, 900);
    });
    return () => {
      active = false;
    };
  }, [isLoaded, setIsLoading]);

  const handleEnter = (withSound: boolean) => {
    if (!loaded || clicked) return;
    window.dispatchEvent(
      new CustomEvent("portfolio:enter", { detail: { sound: withSound } })
    );
    setIsLoaded(true);
  };

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    const { currentTarget: target } = e;
    const rect = target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    target.style.setProperty("--mouse-x", `${x}px`);
    target.style.setProperty("--mouse-y", `${y}px`);
  }

  return (
    <>
      <div className="loading-header">
        <a href="/#" className="loader-title" data-cursor="disable">
          AG<span style={{ color: "#c2a4ff" }}>.</span>
        </a>
        <div className={`loaderGame ${clicked && "loader-out"}`}>
          <div className="loaderGame-container">
            <div className="loaderGame-in">
              {[...Array(27)].map((_, index) => (
                <div className="loaderGame-line" key={index}></div>
              ))}
            </div>
            <div className="loaderGame-ball"></div>
          </div>
        </div>
      </div>
      <div className="loading-screen">
        <div className="loading-marquee">
          <Marquee>
            <span> Software Engineer</span> <span>Systems &amp; Applied AI</span>
            <span> Software Engineer</span> <span>Systems &amp; Applied AI</span>
          </Marquee>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 18,
            position: "relative",
            zIndex: 10,
          }}
        >
          <div
            className={`loading-wrap ${clicked ? "loading-clicked" : ""}`}
            onMouseMove={(e) => handleMouseMove(e)}
            onClick={() => handleEnter(true)}
            role={loaded ? "button" : undefined}
            tabIndex={loaded ? 0 : undefined}
            onKeyDown={(e) => {
              if (loaded && (e.key === "Enter" || e.key === " ")) {
                e.preventDefault();
                handleEnter(true);
              }
            }}
            style={{ cursor: loaded && !clicked ? "pointer" : "default" }}
          >
            <div className="loading-hover"></div>
            <div className={`loading-button ${loaded ? "loading-complete" : ""}`}>
              <div className="loading-container">
                <div className="loading-content">
                  <div className="loading-content-in">
                    Loading <span>{percent}%</span>
                  </div>
                </div>
                <div className="loading-box"></div>
              </div>
              <div className="loading-content2">
                <span>Enter</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => handleEnter(false)}
            style={{
              background: "transparent",
              border: "none",
              color: "rgba(234, 229, 236, 0.58)",
              fontFamily: "monospace",
              fontSize: 11,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              cursor: loaded && !clicked ? "pointer" : "default",
              opacity: loaded && !clicked ? 1 : 0,
              pointerEvents: loaded && !clicked ? "auto" : "none",
              transition: "opacity 0.5s ease 0.25s, color 0.2s ease",
              padding: "6px 12px",
            }}
          >
            continue muted
          </button>
        </div>
      </div>
    </>
  );
};

export default Loading;

export const setProgress = (setLoading: (value: number) => void) => {
  let percent: number = 0;

  let interval = setInterval(() => {
    if (percent <= 50) {
      let rand = Math.round(Math.random() * 5);
      percent = percent + rand;
      setLoading(percent);
    } else {
      clearInterval(interval);
      interval = setInterval(() => {
        percent = percent + Math.round(Math.random());
        setLoading(percent);
        if (percent > 91) {
          clearInterval(interval);
        }
      }, 2000);
    }
  }, 100);

  function clear() {
    clearInterval(interval);
    setLoading(100);
  }

  function loaded() {
    return new Promise<number>((resolve) => {
      clearInterval(interval);
      interval = setInterval(() => {
        if (percent < 100) {
          percent++;
          setLoading(percent);
        } else {
          resolve(percent);
          clearInterval(interval);
        }
      }, 2);
    });
  }
  return { loaded, percent, clear };
};
