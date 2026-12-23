import { useEffect, useRef, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLinks from "./HoverLinks";
import { gsap } from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import "./styles/Navbar.css";

gsap.registerPlugin(ScrollSmoother, ScrollTrigger);
export let smoother: ScrollSmoother;

type AudioRig = { context: AudioContext; master: GainNode };

const Navbar = () => {
  const [clock, setClock] = useState("");
  const [soundOn, setSoundOn] = useState(false);
  const audioRef = useRef<AudioRig | null>(null);
  const mp3Ref = useRef<HTMLAudioElement | null>(null);
  const userMutedRef = useRef(false);

  useEffect(() => {
    const updateClock = () => {
      try {
        const str = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setClock(`${str} IST`);
      } catch {
        setClock("IST");
      }
    };
    updateClock();
    const id = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 1.7,
      speed: 1.7,
      effects: true,
      autoResize: true,
      ignoreMobileResize: true,
    });

    smoother.scrollTop(0);
    smoother.paused(true);

    const links = document.querySelectorAll(".header a[data-href]");
    links.forEach((elem) => {
      const element = elem as HTMLAnchorElement;
      element.addEventListener("click", (e) => {
        if (window.innerWidth > 1024) {
          e.preventDefault();
          const target = e.currentTarget as HTMLAnchorElement;
          const section = target.getAttribute("data-href");
          if (section) smoother.scrollTo(section, true, "top top");
        }
      });
    });

    const onResize = () => ScrollSmoother.refresh(true);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      if (mp3Ref.current) {
        mp3Ref.current.pause();
        mp3Ref.current = null;
      }
      const rig = audioRef.current;
      if (rig) {
        rig.master.gain.setTargetAtTime(0, rig.context.currentTime, 0.08);
        window.setTimeout(() => void rig.context.close(), 250);
      }
    };
  }, []);

  const startAudio = async (): Promise<boolean> => {
    if (userMutedRef.current) return false;
    // Try custom /ambient.mp3 first; fall back to ambient synth pad
    try {
      if (!mp3Ref.current) {
        const check = await fetch("/ambient.mp3", { method: "HEAD" });
        if (check.ok && (check.headers.get("content-type") || "").startsWith("audio")) {
          const el = new Audio("/ambient.mp3");
          el.loop = true;
          el.volume = 0.35;
          mp3Ref.current = el;
        }
      }
      if (mp3Ref.current) {
        await mp3Ref.current.play();
        setSoundOn(true);
        return true;
      }
    } catch {
      // Blocked by browser autoplay policy or missing file
      if (mp3Ref.current) return false;
    }
    try {
      let rig = audioRef.current;
      if (!rig) {
        // Lush atmospheric space pad: warm detuned fifth chord + slow LFO filter sweep
        const context = new window.AudioContext();
        const master = context.createGain();
        master.gain.value = 0;
        master.connect(context.destination);

        const filter = context.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 280;
        filter.Q.value = 1.8;
        filter.connect(master);

        const lfo = context.createOscillator();
        const lfoGain = context.createGain();
        lfo.frequency.value = 0.08;
        lfoGain.gain.value = 180;
        lfo.connect(lfoGain);
        lfoGain.connect(filter.frequency);
        lfo.start();

        const voices: { freq: number; detune: number; type: OscillatorType; gain: number }[] = [
          { freq: 55.0, detune: -4, type: "sawtooth", gain: 0.055 },
          { freq: 55.0, detune: 4, type: "triangle", gain: 0.065 },
          { freq: 82.41, detune: -3, type: "sine", gain: 0.048 },
          { freq: 110.0, detune: 5, type: "triangle", gain: 0.032 },
          { freq: 164.81, detune: -2, type: "sine", gain: 0.022 },
          { freq: 220.0, detune: 6, type: "sine", gain: 0.012 },
        ];
        voices.forEach((v) => {
          const osc = context.createOscillator();
          const g = context.createGain();
          osc.type = v.type;
          osc.frequency.value = v.freq;
          osc.detune.value = v.detune;
          g.gain.value = v.gain;
          osc.connect(g);
          g.connect(filter);
          osc.start();
        });
        rig = { context, master };
        audioRef.current = rig;
      }
      await rig.context.resume();
      rig.master.gain.setTargetAtTime(0.16, rig.context.currentTime, 1.4);
      setSoundOn(true);
      return true;
    } catch {
      return false;
    }
  };

  useEffect(() => {
    let unlocked = false;
    const tryUnlock = async (e?: Event) => {
      if (unlocked || userMutedRef.current) return;
      const target = e?.target as HTMLElement | null;
      if (target?.closest?.("[data-sound-toggle]")) return;
      const ok = await startAudio();
      if (ok) {
        unlocked = true;
        window.removeEventListener("pointerdown", tryUnlock);
        window.removeEventListener("click", tryUnlock);
        window.removeEventListener("touchstart", tryUnlock);
        window.removeEventListener("keydown", tryUnlock);
      }
    };
    void tryUnlock();
    window.addEventListener("pointerdown", tryUnlock, { passive: true });
    window.addEventListener("click", tryUnlock, { passive: true });
    window.addEventListener("touchstart", tryUnlock, { passive: true });
    window.addEventListener("keydown", tryUnlock);
    return () => {
      window.removeEventListener("pointerdown", tryUnlock);
      window.removeEventListener("click", tryUnlock);
      window.removeEventListener("touchstart", tryUnlock);
      window.removeEventListener("keydown", tryUnlock);
    };
  }, []);

  const toggleSound = async () => {
    if (soundOn) {
      userMutedRef.current = true;
      if (mp3Ref.current) {
        mp3Ref.current.pause();
      }
      const rig = audioRef.current;
      if (rig) rig.master.gain.setTargetAtTime(0, rig.context.currentTime, 0.45);
      setSoundOn(false);
      return;
    }
    userMutedRef.current = false;
    const ok = await startAudio();
    if (!ok) setSoundOn(false);
  };

  return (
    <>
      <div className="header">
        <a
          href="#landingDiv"
          data-href="#landingDiv"
          className="navbar-title"
          data-cursor="disable"
          aria-label="Aarav Gupta — Top"
        >
          AG<span style={{ color: "var(--accentColor)" }}>.</span>
        </a>
        <a
          href="mailto:guptaaarav44@gmail.com"
          className="navbar-connect"
          data-cursor="disable"
        >
          guptaaarav44@gmail.com{clock ? ` · ${clock}` : ""}
        </a>
        <ul>
          <li>
            <button
              type="button"
              onClick={toggleSound}
              aria-pressed={soundOn}
              data-cursor="disable"
              data-sound-toggle="true"
              style={{
                background: "transparent",
                border: "1px solid rgba(194,164,255,0.35)",
                color: soundOn ? "#c2a4ff" : "inherit",
                borderRadius: 999,
                padding: "4px 10px",
                fontSize: 11,
                letterSpacing: "0.1em",
                cursor: "pointer",
              }}
            >
              {soundOn ? "SOUND ON" : "SOUND OFF"}
            </button>
          </li>
          <li>
            <a data-href="#about" href="#about">
              <HoverLinks text="ABOUT" />
            </a>
          </li>
          <li>
            <a data-href="#work" href="#work">
              <HoverLinks text="WORK" />
            </a>
          </li>
          <li>
            <a data-href="#contact" href="#contact">
              <HoverLinks text="CONTACT" />
            </a>
          </li>
        </ul>
      </div>

      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;
