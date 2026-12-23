import React, { useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, SplitText, ScrollTrigger);

export default function Hero() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create(".hero-title", { type: "words, chars" });

        gsap
          .timeline({ delay: 0.6 })
          .from(".hero-bar", {
            scaleX: 0,
            transformOrigin: "left center",
            duration: 0.6,
            ease: "power3.out",
          })
          .from(
            split.chars,
            { opacity: 0, y: 24, stagger: 0.04, duration: 0.5, ease: "power2.out" },
            "-=0.2"
          )
          .from(".hero-text", { opacity: 0, y: 16, duration: 0.6 }, "-=0.2")
          .from(
            ".hero-btn",
            { opacity: 0, y: 16, stagger: 0.12, duration: 0.5, clearProps: "all" },
            "-=0.3"
          );

        // parallax: card drifts and fades as you scroll past
        gsap.to(".hero-parallax", {
          y: -60,
          opacity: 0.3,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });

        return () => split.revert();
      });
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      className="min-h-screen flex items-center justify-center p-8 m-2"
      id="home"
    >
      <div className="hero-parallax max-w-3xl w-full">
        <motion.div
          className="w-full rounded-[2rem] border border-white/10 bg-white/5 p-6 sm:p-10 shadow-2xl shadow-black/20 backdrop-blur-xl"
          initial={{ opacity: 0, y: -60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="mb-8">
            <p
              data-scramble
              className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.35em] text-white/70"
            >
              <span className="hero-bar inline-block h-1.5 w-12 rounded-full bg-white" />
              Welcome
            </p>
          </div>
          <h2 className="hero-title text-3xl sm:text-4xl md:text-6xl font-bold leading-tight text-white">
            Hi, I'm Iyobosa
          </h2>
          <p className="hero-text mt-6 text-base md:text-xl leading-relaxed text-white/80">
            A Fullstack Engineer building clean, modern, and scalable solutions
            with strong focus on usability and performance.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row sm:justify-center gap-4">
            <a
              href="#projects"
              className="hero-btn inline-flex items-center justify-center rounded-full border border-white bg-white text-black px-8 py-3 text-sm font-semibold transition-colors hover:bg-transparent hover:text-white active:opacity-80"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="hero-btn inline-flex items-center justify-center rounded-full border border-white text-white px-8 py-3 text-sm font-semibold transition-colors hover:bg-white hover:text-black active:opacity-80"
            >
              Contact Me
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}