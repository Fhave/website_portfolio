import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";

gsap.registerPlugin(useGSAP, ScrollTrigger, ScrambleTextPlugin);

export function useSiteAnimations(scope) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // 1. Text scramble on section labels
        gsap.utils.toArray("[data-scramble]").forEach((el) => {
          const finalText = el.textContent;
          gsap.set(el, { opacity: 0 });
          ScrollTrigger.create({
            trigger: el,
            start: "top 90%",
            once: true,
            onEnter: () => {
              gsap.set(el, { opacity: 1 });
              gsap.to(el, {
                duration: 1.2,
                scrambleText: {
                  text: finalText,
                  chars: "01<>/{}_",
                  speed: 0.5,
                },
              });
            },
          });
        });

        // 2. Staggered groups (skills grid, tags, etc.)
        gsap.utils.toArray("[data-stagger]").forEach((group) => {
          gsap.from(group.querySelectorAll("[data-item]"), {
            opacity: 0,
            scale: 0.85,
            y: 20,
            duration: 0.5,
            stagger: 0.07,
            ease: "back.out(1.4)",
            clearProps: "all",
            scrollTrigger: { trigger: group, start: "top 85%", once: true },
          });
        });

        // 3. Project cards slide up, then their tags pop in
        gsap.utils.toArray("[data-card]").forEach((card) => {
          const tl = gsap.timeline({
            scrollTrigger: { trigger: card, start: "top 88%", once: true },
          });
          tl.from(card, {
            opacity: 0,
            y: 50,
            duration: 0.7,
            ease: "power3.out",
            clearProps: "all",
          }).from(
            card.querySelectorAll("[data-tag]"),
            {
              opacity: 0,
              scale: 0.8,
              stagger: 0.06,
              duration: 0.35,
              clearProps: "all",
            },
            "-=0.3"
          );
        });

        // 4. Divider lines draw in
        gsap.utils.toArray("[data-line]").forEach((line) => {
          gsap.from(line, {
            scaleX: 0,
            transformOrigin: "left center",
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: line, start: "top 92%", once: true },
          });
        });

        // 5. Pulsing status dot
        gsap.to("[data-pulse]", {
          scale: 1.8,
          opacity: 0.35,
          duration: 1,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });
    },
    { scope }
  );
}