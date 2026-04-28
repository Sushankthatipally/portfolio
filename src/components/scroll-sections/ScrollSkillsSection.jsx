import { useEffect, useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  SiBootstrap,
  SiCss3,
  SiExpress,
  SiFirebase,
  SiFlutter,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiReact,
  SiSqlite,
  SiTailwindcss,
  SiVercel,
} from "react-icons/si";
import { FaAws } from "react-icons/fa6";

const NODES = [
  {
    id: "react",
    name: "React.js",
    Icon: SiReact,
    x: 50,
    y: 50,
    size: 116,
    depth: 1,
  },
  {
    id: "js",
    name: "JavaScript",
    Icon: SiJavascript,
    x: 24,
    y: 30,
    size: 80,
    depth: 0.9,
  },
  {
    id: "html",
    name: "HTML5",
    Icon: SiHtml5,
    x: 38,
    y: 16,
    size: 70,
    depth: 0.6,
  },
  {
    id: "css",
    name: "CSS3",
    Icon: SiCss3,
    x: 56,
    y: 14,
    size: 64,
    depth: 0.45,
  },
  {
    id: "tw",
    name: "Tailwind CSS",
    Icon: SiTailwindcss,
    x: 30,
    y: 50,
    size: 58,
    depth: 0.35,
  },
  {
    id: "bs",
    name: "Bootstrap",
    Icon: SiBootstrap,
    x: 14,
    y: 50,
    size: 56,
    depth: 0.3,
  },
  {
    id: "node",
    name: "Node.js",
    Icon: SiNodedotjs,
    x: 72,
    y: 32,
    size: 78,
    depth: 0.85,
  },
  {
    id: "express",
    name: "Express.js",
    Icon: SiExpress,
    x: 86,
    y: 22,
    size: 60,
    depth: 0.4,
  },
  {
    id: "mongo",
    name: "MongoDB",
    Icon: SiMongodb,
    x: 74,
    y: 70,
    size: 76,
    depth: 0.75,
  },
  {
    id: "mysql",
    name: "MySQL",
    Icon: SiMysql,
    x: 88,
    y: 60,
    size: 60,
    depth: 0.4,
  },
  {
    id: "sqlite",
    name: "SQLite",
    Icon: SiSqlite,
    x: 90,
    y: 80,
    size: 56,
    depth: 0.3,
  },
  {
    id: "firebase",
    name: "Firebase",
    Icon: SiFirebase,
    x: 60,
    y: 78,
    size: 64,
    depth: 0.55,
  },
  {
    id: "git",
    name: "Git",
    Icon: SiGit,
    x: 28,
    y: 78,
    size: 70,
    depth: 0.7,
  },
  {
    id: "aws",
    name: "AWS",
    Icon: FaAws,
    x: 14,
    y: 70,
    size: 64,
    depth: 0.45,
  },
  {
    id: "vercel",
    name: "Vercel",
    Icon: SiVercel,
    x: 44,
    y: 84,
    size: 58,
    depth: 0.35,
  },
  {
    id: "flutter",
    name: "Flutter",
    Icon: SiFlutter,
    x: 70,
    y: 50,
    size: 72,
    depth: 0.7,
  },
];

const CONNECTIONS = [
  ["react", "js"],
  ["react", "html"],
  ["react", "css"],
  ["react", "tw"],
  ["react", "bs"],
  ["js", "html"],
  ["html", "css"],
  ["css", "tw"],
  ["css", "bs"],
  ["tw", "bs"],
  ["react", "node"],
  ["node", "express"],
  ["js", "node"],
  ["node", "mongo"],
  ["express", "mongo"],
  ["express", "mysql"],
  ["mongo", "mysql"],
  ["mysql", "sqlite"],
  ["react", "firebase"],
  ["firebase", "mongo"],
  ["react", "vercel"],
  ["react", "git"],
  ["git", "vercel"],
  ["git", "aws"],
  ["aws", "mongo"],
  ["aws", "express"],
  ["react", "flutter"],
  ["flutter", "firebase"],
  ["flutter", "git"],
];

const PARALLAX_STRENGTH = 36;
const MotionDiv = motion.div;
const MotionLine = motion.line;

function Connection({ from, to, isActive, mx, my }) {
  const x1 = useTransform(mx, (v) => `calc(${from.x}% + ${v * from.depth}px)`);
  const y1 = useTransform(my, (v) => `calc(${from.y}% + ${v * from.depth}px)`);
  const x2 = useTransform(mx, (v) => `calc(${to.x}% + ${v * to.depth}px)`);
  const y2 = useTransform(my, (v) => `calc(${to.y}% + ${v * to.depth}px)`);

  return (
    <MotionLine
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      stroke={isActive ? "rgba(255,255,255,0.85)" : "var(--skills-line)"}
      strokeWidth={isActive ? 1.2 : 0.7}
      strokeDasharray="4 6"
      className={isActive ? "skills-dash-flow" : ""}
    />
  );
}

function Node({ node, isHovered, isDimmed, onHover, onLeave, mx, my }) {
  const { Icon } = node;
  const tx = useTransform(mx, (v) => v * node.depth);
  const ty = useTransform(my, (v) => v * node.depth);
  const baseScale = 0.85 + node.depth * 0.25;
  const baseOpacity = 0.55 + node.depth * 0.45;

  return (
    <MotionDiv
      onMouseEnter={() => onHover(node.id)}
      onMouseLeave={onLeave}
      className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer select-none"
      style={{
        left: `${node.x}%`,
        top: `${node.y}%`,
        width: node.size,
        height: node.size,
        zIndex: Math.round(node.depth * 100),
      }}
      animate={{
        opacity: isDimmed ? 0.18 : baseOpacity,
      }}
      transition={{ duration: 0.25 }}
    >
      <MotionDiv
        className="relative h-full w-full"
        style={{ x: tx, y: ty }}
        animate={{
          scale: isHovered ? baseScale * 1.18 : baseScale,
        }}
        transition={{ type: "spring", stiffness: 260, damping: 18 }}
      >
        <AnimatePresence>
          {isHovered && (
            <>
              <MotionDiv
                key="ring1"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="skills-pulse-ring absolute inset-0 rounded-full border border-white/40"
              />
              <MotionDiv
                key="ring2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                style={{ animationDelay: "0.4s" }}
                className="skills-pulse-ring absolute inset-0 rounded-full border border-white/25"
              />
            </>
          )}
        </AnimatePresence>

        <MotionDiv
          className="absolute inset-0 flex items-center justify-center rounded-full backdrop-blur-sm"
          animate={{
            backgroundColor: isHovered
              ? "rgba(255,255,255,0.95)"
              : "rgba(255,255,255,0.04)",
            borderColor: isHovered
              ? "rgba(255,255,255,1)"
              : "rgba(255,255,255,0.22)",
            boxShadow: isHovered
              ? "0 0 32px rgba(255,255,255,0.35), inset 0 0 12px rgba(255,255,255,0.4)"
              : "0 0 0 rgba(0,0,0,0)",
          }}
          transition={{ duration: 0.25 }}
          style={{ borderWidth: 1, borderStyle: "solid" }}
        >
          <MotionDiv
            animate={{
              color: isHovered ? "#000000" : "#ffffff",
            }}
            transition={{ color: { duration: 0.2 } }}
            style={{ fontSize: node.size * 0.42 }}
          >
            <Icon />
          </MotionDiv>
        </MotionDiv>

        <AnimatePresence>
          {isHovered && (
            <MotionDiv
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="absolute -bottom-12 left-1/2 -translate-x-1/2 whitespace-nowrap"
            >
              <div className="bg-white px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-black">
                {node.name}
              </div>
              <div className="mx-auto h-3 w-px bg-white/60" />
            </MotionDiv>
          )}
        </AnimatePresence>
      </MotionDiv>
    </MotionDiv>
  );
}

function SkillsGraph() {
  const [hoveredId, setHoveredId] = useState(null);
  const containerRef = useRef(null);
  const rawMx = useMotionValue(0);
  const rawMy = useMotionValue(0);
  const mx = useSpring(rawMx, { stiffness: 80, damping: 18, mass: 0.6 });
  const my = useSpring(rawMy, { stiffness: 80, damping: 18, mass: 0.6 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;

    const handleMove = (event) => {
      const rect = el.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;
      rawMx.set(-nx * 2 * PARALLAX_STRENGTH);
      rawMy.set(-ny * 2 * PARALLAX_STRENGTH);
    };

    const handleLeave = () => {
      rawMx.set(0);
      rawMy.set(0);
      setHoveredId(null);
    };

    el.addEventListener("mousemove", handleMove);
    el.addEventListener("mouseleave", handleLeave);

    return () => {
      el.removeEventListener("mousemove", handleMove);
      el.removeEventListener("mouseleave", handleLeave);
    };
  }, [rawMx, rawMy]);

  const neighborIds = useMemo(() => {
    if (!hoveredId) return new Set();

    const set = new Set([hoveredId]);
    for (const [a, b] of CONNECTIONS) {
      if (a === hoveredId) set.add(b);
      if (b === hoveredId) set.add(a);
    }
    return set;
  }, [hoveredId]);

  const nodeMap = useMemo(() => {
    const map = new Map();
    for (const node of NODES) {
      map.set(node.id, node);
    }
    return map;
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0">
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        preserveAspectRatio="none"
      >
        {CONNECTIONS.map(([a, b]) => {
          const from = nodeMap.get(a);
          const to = nodeMap.get(b);
          const active = Boolean(hoveredId && (a === hoveredId || b === hoveredId));

          return (
            <Connection
              key={`${a}-${b}`}
              from={from}
              to={to}
              isActive={active}
              mx={mx}
              my={my}
            />
          );
        })}
      </svg>

      {NODES.map((node) => {
        const isHovered = hoveredId === node.id;
        const isDimmed = Boolean(hoveredId && !neighborIds.has(node.id));

        return (
          <Node
            key={node.id}
            node={node}
            isHovered={isHovered}
            isDimmed={isDimmed}
            onHover={setHoveredId}
            onLeave={() => setHoveredId(null)}
            mx={mx}
            my={my}
          />
        );
      })}
    </div>
  );
}

function ScrollSkillsSection() {
  return (
    <section
      className="skills-node-section relative min-h-screen w-full overflow-hidden bg-black text-white"
      aria-label="Interactive skills graph"
    >
      <div className="skills-grid-bg absolute inset-0" />
      <div className="skills-vignette pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute left-4 top-10 z-20 sm:left-8 md:left-12 md:top-16 lg:left-16">
        <h2
          className="text-4xl font-bold text-white md:text-6xl lg:text-7xl"
          style={{ fontFamily: "Space Grotesk, sans-serif" }}
        >
          Skills
        </h2>
      </div>
      <SkillsGraph />
    </section>
  );
}

export default ScrollSkillsSection;
