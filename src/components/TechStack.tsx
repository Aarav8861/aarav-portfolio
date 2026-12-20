import * as THREE from "three";
import { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import { EffectComposer, N8AO } from "@react-three/postprocessing";
import {
  BallCollider,
  Physics,
  RigidBody,
  CylinderCollider,
  RapierRigidBody,
} from "@react-three/rapier";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface StackBadge {
  label: string;
  sub: string;
  bg1: string;
  bg2: string;
  accent: string;
}

const AARAV_STACK: StackBadge[] = [
  { label: "JAVA 21", sub: "BACKEND", bg1: "#2a1a4a", bg2: "#100a1c", accent: "#f89820" },
  { label: "GO", sub: "PROXY / GW", bg1: "#122f3c", bg2: "#07141a", accent: "#00add8" },
  { label: "SPRING", sub: "BOOT", bg1: "#183823", bg2: "#0a160e", accent: "#6db33f" },
  { label: "KAFKA", sub: "STREAMS", bg1: "#261b3d", bg2: "#0e0a16", accent: "#c2a4ff" },
  { label: "PYTHON", sub: "AI / ML", bg1: "#1a2f4d", bg2: "#0a1220", accent: "#ffd43b" },
  { label: "LANGGRAPH", sub: "AGENTS", bg1: "#2d1847", bg2: "#11091d", accent: "#b88cff" },
  { label: "BEDROCK", sub: "AWS AI", bg1: "#1d293e", bg2: "#090f18", accent: "#ff9900" },
  { label: "PINECONE", sub: "VECTOR DB", bg1: "#14353a", bg2: "#071417", accent: "#4de1d0" },
  { label: "POSTGRES", sub: "SQL / DB", bg1: "#1a2d4a", bg2: "#09101d", accent: "#69a6ff" },
  { label: "FASTAPI", sub: "REST / MCP", bg1: "#13362f", bg2: "#071613", accent: "#38d9a9" },
  { label: "DOCKER", sub: "CONTAINERS", bg1: "#152b4a", bg2: "#081220", accent: "#4dabf7" },
  { label: "K8S", sub: "PLATFORM", bg1: "#1c2852", bg2: "#090e22", accent: "#748ffc" },
  { label: "REACT", sub: "TS / UI", bg1: "#142f42", bg2: "#07131c", accent: "#61dafb" },
];

const STACK_ROWS = [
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

function createTechTexture(item: StackBadge): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  const grad = ctx.createRadialGradient(256, 210, 40, 256, 256, 280);
  grad.addColorStop(0, item.bg1);
  grad.addColorStop(1, item.bg2);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  ctx.strokeStyle = item.accent;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(0, 178);
  ctx.lineTo(512, 178);
  ctx.moveTo(0, 334);
  ctx.lineTo(512, 334);
  ctx.stroke();

  [128, 384].forEach((cx) => {
    ctx.fillStyle = "#ffffff";
    ctx.font = "700 42px Inter, Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(item.label, cx, 242);

    ctx.fillStyle = item.accent;
    ctx.font = "600 20px monospace";
    ctx.fillText(item.sub, cx, 288);
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

const sphereGeometry = new THREE.SphereGeometry(1, 28, 28);

const spheres = [...Array(30)].map(() => ({
  scale: [0.7, 1, 0.8, 1, 1][Math.floor(Math.random() * 5)],
}));

type SphereProps = {
  vec?: THREE.Vector3;
  scale: number;
  r?: typeof THREE.MathUtils.randFloatSpread;
  material: THREE.MeshPhysicalMaterial;
  isActive: boolean;
};

function SphereGeo({
  vec = new THREE.Vector3(),
  scale,
  r = THREE.MathUtils.randFloatSpread,
  material,
  isActive,
}: SphereProps) {
  const api = useRef<RapierRigidBody | null>(null);

  useFrame((_state, delta) => {
    if (!isActive || !api.current) return;
    delta = Math.min(0.1, delta);
    const impulse = vec
      .copy(api.current.translation())
      .normalize()
      .multiply(
        new THREE.Vector3(
          -50 * delta * scale,
          -150 * delta * scale,
          -50 * delta * scale
        )
      );

    api.current.applyImpulse(impulse, true);
  });

  return (
    <RigidBody
      linearDamping={0.75}
      angularDamping={0.15}
      friction={0.2}
      position={[r(20), r(20) - 25, r(20) - 10]}
      ref={api}
      colliders={false}
    >
      <BallCollider args={[scale]} />
      <CylinderCollider
        rotation={[Math.PI / 2, 0, 0]}
        position={[0, 0, 1.2 * scale]}
        args={[0.15 * scale, 0.275 * scale]}
      />
      <mesh
        castShadow
        receiveShadow
        scale={scale}
        geometry={sphereGeometry}
        material={material}
        rotation={[0.3, 1, 1]}
      />
    </RigidBody>
  );
}

type PointerProps = {
  vec?: THREE.Vector3;
  isActive: boolean;
};

function Pointer({ vec = new THREE.Vector3(), isActive }: PointerProps) {
  const ref = useRef<RapierRigidBody>(null);

  useFrame(({ pointer, viewport }) => {
    if (!isActive) return;
    const targetVec = vec.lerp(
      new THREE.Vector3(
        (pointer.x * viewport.width) / 2,
        (pointer.y * viewport.height) / 2,
        0
      ),
      0.2
    );
    ref.current?.setNextKinematicTranslation(targetVec);
  });

  return (
    <RigidBody
      position={[100, 100, 100]}
      type="kinematicPosition"
      colliders={false}
      ref={ref}
    >
      <BallCollider args={[2]} />
    </RigidBody>
  );
}

const TechStack = () => {
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState<"spheres" | "list">(() =>
    typeof window !== "undefined" && window.innerWidth <= 1024 ? "list" : "spheres"
  );
  const [hoveredRow, setHoveredRow] = useState<string | null>(null);
  const [listRevealed, setListRevealed] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ScrollTrigger.refresh();
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? false;
        setIsActive(visible);
        if (visible) setListRevealed(true);
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 100);
    return () => window.clearTimeout(id);
  }, [mode]);

  const materials = useMemo(() => {
    return AARAV_STACK.map((item) => {
      const texture = createTechTexture(item);
      return new THREE.MeshPhysicalMaterial({
        map: texture,
        emissive: "#ffffff",
        emissiveMap: texture,
        emissiveIntensity: 0.35,
        metalness: 0.45,
        roughness: 0.85,
        clearcoat: 0.25,
      });
    });
  }, []);

  return (
    <div
      ref={containerRef}
      className="techstack"
      style={{
        position: "relative",
        zIndex: 6,
        backgroundColor: "var(--backgroundColor)",
        height: mode === "list" ? "auto" : "100vh",
        minHeight: mode === "list" ? "auto" : "100vh",
        paddingBottom: mode === "list" ? 80 : 0,
        width: "100%",
        overflow: mode === "list" ? "visible" : "hidden",
      }}
    >
      {/* Use relative flow in INDEX VIEW and absolute overlay in 3D SPHERES so zero overlap can happen */}
      <div
        style={{
          position: mode === "spheres" ? "absolute" : "relative",
          top: mode === "spheres" ? 112 : undefined,
          left: mode === "spheres" ? "50%" : undefined,
          transform: mode === "spheres" ? "translateX(-50%)" : undefined,
          paddingTop: mode === "list" ? 112 : 0,
          margin: mode === "list" ? "0 auto 36px" : undefined,
          zIndex: 20,
          width: "min(1160px, calc(100% - 64px))",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
          pointerEvents: "none",
        }}
      >
        <h2
          style={{
            position: "static",
            width: "auto",
            margin: 0,
            transform: "none",
            textAlign: "left",
            fontSize: "clamp(30px, 3.6vw, 52px)",
            lineHeight: 1.05,
            color: "#ffffff",
            background: "none",
            WebkitTextFillColor: "#ffffff",
            whiteSpace: "nowrap",
          }}
        >
          My <span style={{ color: "#c2a4ff", WebkitTextFillColor: "#c2a4ff" }}>Techstack</span>
        </h2>

        <div
          role="tablist"
          aria-label="Tech stack view mode"
          data-cursor="disable"
          style={{
            pointerEvents: "auto",
            display: "inline-flex",
            border: "1px solid rgba(194, 164, 255, 0.35)",
            borderRadius: 999,
            background: "rgba(11, 8, 12, 0.78)",
            backdropFilter: "blur(10px)",
            padding: 4,
            gap: 4,
          }}
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === "spheres"}
            onClick={() => setMode("spheres")}
            style={{
              border: 0,
              borderRadius: 999,
              padding: "8px 18px",
              fontSize: 11,
              letterSpacing: "0.14em",
              fontWeight: 600,
              cursor: "pointer",
              background: mode === "spheres" ? "#c2a4ff" : "transparent",
              color: mode === "spheres" ? "#0b080c" : "#eae5ec",
            }}
          >
            3D SPHERES
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "list"}
            onClick={() => setMode("list")}
            style={{
              border: 0,
              borderRadius: 999,
              padding: "8px 18px",
              fontSize: 11,
              letterSpacing: "0.14em",
              fontWeight: 600,
              cursor: "pointer",
              background: mode === "list" ? "#c2a4ff" : "transparent",
              color: mode === "list" ? "#0b080c" : "#eae5ec",
            }}
          >
            INDEX VIEW
          </button>
        </div>
      </div>

      {mode === "spheres" ? (
        <div
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
          }}
        >
          <Canvas
            shadows
            dpr={[1, 1.5]}
            gl={{ alpha: true, stencil: false, depth: false, antialias: false }}
            camera={{ position: [0, 0, 20], fov: 32.5, near: 1, far: 100 }}
            onCreated={(state) => (state.gl.toneMappingExposure = 1.5)}
            className="tech-canvas"
            style={{ width: "100%", height: "100%" }}
          >
            <ambientLight intensity={1} />
            <spotLight
              position={[20, 20, 25]}
              penumbra={1}
              angle={0.2}
              color="white"
              castShadow
              shadow-mapSize={[512, 512]}
            />
            <directionalLight position={[0, 5, -4]} intensity={2} />
            <Physics gravity={[0, 0, 0]}>
              <Pointer isActive={isActive} />
              {spheres.map((props, i) => (
                <SphereGeo
                  key={i}
                  {...props}
                  material={materials[i % materials.length]}
                  isActive={isActive}
                />
              ))}
            </Physics>
            <Environment
              files="/models/char_enviorment.hdr"
              environmentIntensity={0.5}
              environmentRotation={[0, 4, 2]}
            />
            <EffectComposer enableNormalPass={false}>
              <N8AO color="#0f002c" aoRadius={2} intensity={1.15} />
            </EffectComposer>
          </Canvas>
        </div>
      ) : (
        /* Overworld Audio /work + Mecha inspired hairline architectural index */
        <div
          style={{
            position: "relative",
            zIndex: 15,
            paddingTop: 12,
            margin: "0 auto",
            width: "min(1160px, calc(100% - 80px))",
          }}
        >
          <div style={{ borderTop: "1px solid rgba(194, 164, 255, 0.2)" }}>
            {STACK_ROWS.map((row, idx) => {
              const dimmed = hoveredRow !== null && hoveredRow !== row.num;
              const active = hoveredRow === row.num;
              return (
                <div
                  key={row.num}
                  className={`techstack-row ${listRevealed ? "is-revealed" : ""}`}
                  onMouseEnter={() => setHoveredRow(row.num)}
                  onMouseLeave={() => setHoveredRow(null)}
                  onClick={() => setHoveredRow(active ? null : row.num)}
                  style={{
                    position: "relative",
                    display: "grid",
                    gridTemplateColumns: "64px 240px 1fr",
                    alignItems: "center",
                    gap: 24,
                    padding: "24px 16px",
                    borderBottom: "1px solid rgba(194, 164, 255, 0.16)",
                    background: active
                      ? "linear-gradient(90deg, rgba(194, 164, 255, 0.14), transparent 78%)"
                      : "transparent",
                    opacity: listRevealed ? (dimmed ? 0.42 : 1) : 0,
                    transform: listRevealed ? "translateY(0)" : "translateY(20px)",
                    transition: `opacity 0.55s cubic-bezier(0.22, 1, 0.36, 1) ${idx * 75}ms, transform 0.55s cubic-bezier(0.22, 1, 0.36, 1) ${idx * 75}ms, background 0.25s ease, padding 0.25s ease`,
                    paddingLeft: active ? 26 : 16,
                  }}
                >
                  <span
                    className="techstack-row-sweep"
                    style={{
                      transform: listRevealed ? "scaleX(1)" : "scaleX(0)",
                      transitionDelay: `${idx * 90 + 120}ms`,
                    }}
                  />
                  <span
                    style={{
                      fontFamily: "monospace",
                      fontSize: 13,
                      color: "#c2a4ff",
                      letterSpacing: "0.12em",
                    }}
                  >
                    {row.num}
                  </span>
                  <strong
                    style={{
                      fontSize: 20,
                      fontWeight: 500,
                      letterSpacing: "-0.02em",
                      color: "#ffffff",
                    }}
                  >
                    {row.title}
                  </strong>
                  <span
                    className="techstack-row-items"
                    style={{
                      fontSize: 14,
                      lineHeight: 1.6,
                      color: "rgba(234, 229, 236, 0.82)",
                      letterSpacing: "0.02em",
                    }}
                  >
                    {row.items}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default TechStack;
