import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { SplitText } from "gsap/SplitText";

interface ParaElement extends HTMLElement {
  anim?: gsap.core.Animation;
  split?: SplitText;
}

gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);

export default function setSplitText() {
  ScrollTrigger.config({ ignoreMobileResize: true });
  if (window.innerWidth < 900) {
    // Use native IntersectionObserver on mobile so text animates reliably and never stays blank
    const section = document.querySelector(".about-section");
    const mTitles: NodeListOf<ParaElement> = document.querySelectorAll(".about-section .title");
    const mParas: NodeListOf<ParaElement> = document.querySelectorAll(".about-section .para");
    if (!section) return;

    const cleanSplits = () => {
      mTitles.forEach((t) => {
        t.anim?.kill();
        t.split?.revert();
        t.style.opacity = "1";
        t.style.visibility = "visible";
      });
      mParas.forEach((p) => {
        p.anim?.kill();
        p.split?.revert();
        p.style.opacity = "1";
        p.style.visibility = "visible";
      });
    };

    const runReveal = () => {
      mTitles.forEach((title: ParaElement) => {
        title.anim?.kill();
        title.split?.revert();
        title.split = new SplitText(title, {
          type: "chars,lines",
          linesClass: "split-line",
        });
        title.anim = gsap.from(title.split.chars, {
          autoAlpha: 0,
          y: 36,
          rotate: 8,
          duration: 0.7,
          ease: "power2.out",
          stagger: 0.025,
          clearProps: "transform,opacity,visibility",
        });
      });

      mParas.forEach((para: ParaElement) => {
        para.classList.add("visible");
        para.anim?.kill();
        para.split?.revert();
        para.split = new SplitText(para, {
          type: "lines,words",
          linesClass: "split-line",
        });
        para.anim = gsap.from(para.split.words, {
          autoAlpha: 0,
          y: 28,
          duration: 0.75,
          ease: "power3.out",
          stagger: 0.014,
          clearProps: "transform,opacity,visibility",
        });
      });
    };

    // Never leave elements invisible while waiting
    cleanSplits();

    if (typeof IntersectionObserver === "undefined") return;
    let played = false;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !played) {
          played = true;
          runReveal();
          obs.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    obs.observe(section);
    return;
  }
  const paras: NodeListOf<ParaElement> = document.querySelectorAll(".para");
  const titles: NodeListOf<ParaElement> = document.querySelectorAll(".title");

  const TriggerStart = window.innerWidth <= 1024 ? "top 60%" : "20% 60%";
  const ToggleAction = "play pause resume reverse";

  paras.forEach((para: ParaElement) => {
    para.classList.add("visible");
    if (para.anim) {
      para.anim.progress(1).kill();
      para.split?.revert();
    }

    para.split = new SplitText(para, {
      type: "lines,words",
      linesClass: "split-line",
    });

    para.anim = gsap.fromTo(
      para.split.words,
      { autoAlpha: 0, y: 80 },
      {
        autoAlpha: 1,
        scrollTrigger: {
          trigger: para.parentElement?.parentElement,
          toggleActions: ToggleAction,
          start: TriggerStart,
        },
        duration: 1,
        ease: "power3.out",
        y: 0,
        stagger: 0.02,
      }
    );
  });
  titles.forEach((title: ParaElement) => {
    if (title.anim) {
      title.anim.progress(1).kill();
      title.split?.revert();
    }
    title.split = new SplitText(title, {
      type: "chars,lines",
      linesClass: "split-line",
    });
    title.anim = gsap.fromTo(
      title.split.chars,
      { autoAlpha: 0, y: 80, rotate: 10 },
      {
        autoAlpha: 1,
        scrollTrigger: {
          trigger: title.parentElement?.parentElement,
          toggleActions: ToggleAction,
          start: TriggerStart,
        },
        duration: 0.8,
        ease: "power2.inOut",
        y: 0,
        rotate: 0,
        stagger: 0.03,
      }
    );
  });

  ScrollTrigger.addEventListener("refresh", () => setSplitText());
}
