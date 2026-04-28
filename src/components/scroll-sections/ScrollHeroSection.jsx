import { useRef, useEffect } from "react";
import { gsap, BREAKPOINTS } from "../../utils/gsapConfig";
import { splitText, revertSplit } from "../../utils/textSplit";

function ScrollHeroSection() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const scrollIndicatorRef = useRef(null);
  const lineRefs = useRef([]);
  const particlesRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    let splitResult = null;

    mm.add(BREAKPOINTS.reducedMotion, () => {
      gsap.set(titleRef.current, { opacity: 1, scale: 1, filter: "blur(0px)" });
      gsap.set(subtitleRef.current, { opacity: 1, x: 0 });
      gsap.set(scrollIndicatorRef.current, { opacity: 1, y: 0 });
      lineRefs.current.forEach((line) => {
        if (line) gsap.set(line, { scaleX: 1, scaleY: 1 });
      });
      return () => {};
    });

    mm.add(BREAKPOINTS.mobile, () => {
      const ctx = gsap.context(() => {
        const entranceTl = gsap.timeline({ delay: 0.2 });

        gsap.set(titleRef.current, {
          scale: 3,
          opacity: 0,
          filter: "blur(20px)",
        });

        entranceTl.to(titleRef.current, {
          scale: 1,
          opacity: 1,
          filter: "blur(0px)",
          duration: 1.4,
          ease: "expo.out",
        });

        gsap.set(subtitleRef.current, {
          clipPath: "inset(0 100% 0 0)",
          opacity: 1,
        });

        entranceTl.to(
          subtitleRef.current,
          {
            clipPath: "inset(0 0% 0 0)",
            duration: 0.8,
            ease: "power3.inOut",
          },
          "-=0.6",
        );

        gsap.set(scrollIndicatorRef.current, { opacity: 0, y: 20 });
        entranceTl.to(
          scrollIndicatorRef.current,
          { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
          "-=0.3",
        );
      }, sectionRef);

      return () => ctx.revert();
    });

    mm.add(BREAKPOINTS.tablet, () => {
      const ctx = gsap.context(() => {
        const entranceTl = gsap.timeline({ delay: 0.2 });

        gsap.set(titleRef.current, {
          scale: 4,
          opacity: 0,
          filter: "blur(25px)",
          rotateX: 15,
        });

        entranceTl.to(titleRef.current, {
          scale: 1,
          opacity: 1,
          filter: "blur(0px)",
          rotateX: 0,
          duration: 1.6,
          ease: "expo.out",
        });

        gsap.set(subtitleRef.current, {
          clipPath: "inset(0 100% 0 0)",
          opacity: 1,
        });

        entranceTl.to(
          subtitleRef.current,
          {
            clipPath: "inset(0 0% 0 0)",
            duration: 0.8,
            ease: "power3.inOut",
          },
          "-=0.8",
        );

        lineRefs.current.forEach((line, i) => {
          if (!line) return;
          const isVertical = line.classList.contains("h-full");
          gsap.set(line, {
            scaleY: isVertical ? 0 : 1,
            scaleX: isVertical ? 1 : 0,
          });
          entranceTl.to(
            line,
            { scaleY: 1, scaleX: 1, duration: 1, ease: "power2.inOut" },
            0.3 + i * 0.12,
          );
        });

        gsap.set(scrollIndicatorRef.current, { opacity: 0, y: 20 });
        entranceTl.to(
          scrollIndicatorRef.current,
          { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
          "-=0.3",
        );
      }, sectionRef);

      return () => ctx.revert();
    });

    mm.add(BREAKPOINTS.desktop, () => {
      const ctx = gsap.context(() => {
        if (titleRef.current) {
          splitResult = splitText(titleRef.current, { type: "chars" });
        }

        const entranceTl = gsap.timeline({ delay: 0.15 });

        if (splitResult?.chars.length > 0) {
          splitResult.chars.forEach((char, i) => {
            gsap.set(char, {
              x: gsap.utils.random(-300, 300),
              y: gsap.utils.random(-200, 200),
              rotation: gsap.utils.random(-180, 180),
              rotateX: gsap.utils.random(-90, 90),
              scale: gsap.utils.random(0.3, 2),
              opacity: 0,
              filter: "blur(15px)",
              transformOrigin: "center center",
            });

            entranceTl.to(
              char,
              {
                x: 0,
                y: 0,
                rotation: 0,
                rotateX: 0,
                scale: 1,
                opacity: 1,
                filter: "blur(0px)",
                duration: 1.2,
                ease: "expo.out",
              },
              i * 0.06,
            );
          });
        } else {
          gsap.set(titleRef.current, { scale: 5, opacity: 0, filter: "blur(30px)" });
          entranceTl.to(titleRef.current, {
            scale: 1,
            opacity: 1,
            filter: "blur(0px)",
            duration: 1.5,
            ease: "expo.out",
          });
        }

        gsap.set(subtitleRef.current, {
          clipPath: "inset(0 100% 0 0)",
          opacity: 1,
          letterSpacing: "0.8em",
        });

        entranceTl.to(
          subtitleRef.current,
          {
            clipPath: "inset(0 0% 0 0)",
            letterSpacing: "0.3em",
            duration: 1,
            ease: "power3.inOut",
          },
          0.6,
        );

        lineRefs.current.forEach((line, i) => {
          if (!line) return;
          const isVertical = line.classList.contains("h-full");
          gsap.set(line, {
            scaleY: isVertical ? 0 : 1,
            scaleX: isVertical ? 1 : 0,
          });
          entranceTl.to(
            line,
            { scaleY: 1, scaleX: 1, duration: 1.2, ease: "power2.inOut" },
            0.3 + i * 0.15,
          );
        });

        gsap.set(scrollIndicatorRef.current, { opacity: 0, y: 30 });
        entranceTl.to(
          scrollIndicatorRef.current,
          { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" },
          "-=0.5",
        );

        if (particlesRef.current) {
          const particles = particlesRef.current.children;
          gsap.set(particles, { opacity: 0, scale: 0 });
          entranceTl.to(
            particles,
            {
              opacity: 1,
              scale: 1,
              duration: 0.6,
              stagger: 0.05,
              ease: "power2.out",
            },
            0.5,
          );

          Array.from(particles).forEach((p, i) => {
            gsap.to(p, {
              y: gsap.utils.random(-30, 30),
              x: gsap.utils.random(-20, 20),
              duration: gsap.utils.random(3, 6),
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
              delay: i * 0.3,
            });
          });
        }
      }, sectionRef);

      return () => {
        ctx.revert();
        if (titleRef.current) revertSplit(titleRef.current);
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="h-screen w-full flex flex-col items-center justify-center relative overflow-hidden bg-black"
    >
      <div
        ref={particlesRef}
        className="hidden lg:block absolute inset-0 pointer-events-none z-0"
      >
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white/20"
            style={{
              width: `${gsap.utils.random(2, 6)}px`,
              height: `${gsap.utils.random(2, 6)}px`,
              top: `${gsap.utils.random(10, 90)}%`,
              left: `${gsap.utils.random(5, 95)}%`,
            }}
          />
        ))}
      </div>

      <div
        ref={(el) => (lineRefs.current[0] = el)}
        className="hero-line hidden md:block absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-neutral-600 to-transparent opacity-30 origin-top"
      />
      <div
        ref={(el) => (lineRefs.current[1] = el)}
        className="hero-line hidden md:block absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-neutral-600 to-transparent opacity-20 origin-top"
      />
      <div
        ref={(el) => (lineRefs.current[2] = el)}
        className="hero-line hidden md:block absolute top-1/3 left-0 w-full h-px bg-gradient-to-r from-transparent via-neutral-600 to-transparent opacity-20 origin-left"
      />

      <div className="relative z-10 text-center px-4 md:px-6" style={{ perspective: "1200px" }}>
        <h1
          ref={titleRef}
          className="font-black tracking-[-0.05em] leading-none"
          style={{
            fontSize: "clamp(3rem, 18vw, 16rem)",
            fontFamily: "Space Grotesk, sans-serif",
          }}
        >
          SUSHANK
        </h1>

        <p
          ref={subtitleRef}
          className="font-mono text-[10px] md:text-sm uppercase tracking-[0.15em] md:tracking-[0.3em] text-neutral-400 mt-4 md:mt-8 opacity-0"
          style={{ fontFamily: "JetBrains Mono, monospace" }}
        >
          Full Stack Developer
        </p>
      </div>

      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-mono text-[10px] md:text-xs uppercase tracking-[0.2em] text-neutral-500">
          Scroll
        </span>
        <div className="w-px h-8 md:h-12 bg-gradient-to-b from-neutral-400 to-transparent animate-pulse" />
      </div>
    </section>
  );
}

export default ScrollHeroSection;
