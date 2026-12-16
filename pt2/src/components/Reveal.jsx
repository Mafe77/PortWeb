import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Reveal({ children, y = 60, className = "" }) {
  const ref = useRef(null);

  useGSAP(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.from(ref.current, {
      opacity: 0,
      y,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ref.current,
        start: "top 85%",      // when the top of the image hits 85% down the viewport
        toggleActions: "play none none none",
      },
    });
  }, { scope: ref });

  return <div ref={ref} className={className}>{children}</div>;
}