import { useRef, useState, useEffect } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Observer from "gsap/src/Observer";
import useKeysModel from "./Keychains/KeyLoader.jsx";
import { EightBallKey } from "./Keychains/EightBallKey.jsx";
import { BoardKey } from "./Keychains/BoardKey.jsx";
import { GoKey } from "./Keychains/GoKey.jsx";
import { Canvas} from "@react-three/fiber";
import AISD1 from "../assets/AISD1.png";
import AISD2 from "../assets/AISD2.png";
import ATAMA1 from "../assets/Atama1.png";
import ATAMA2 from "../assets/Atama2.png";
import AISD3 from "../assets/AISD3.png";
import SPG1 from "../assets/SPG1-1.png";
import SPG2 from "../assets/SPG2-1.png";
import SPG3 from "../assets/SPG3-1.png";
import {
  PerspectiveCamera,
  Environment,
  Lightformer,
  Html,
  useProgress,
} from "@react-three/drei";

function getWindowDimensions() {
  return window.innerWidth;
}


gsap.registerPlugin(ScrollTrigger, useGSAP, Observer);

export default function CardStack() {
  const { nodes, materials } = useKeysModel();
  const containerRef = useRef(null);
  const [windowDimensions, setWindowDimensions] = useState(getWindowDimensions());

  useEffect(() => {
    function handleResize() {
      setWindowDimensions(getWindowDimensions());
    }
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  console.log(windowDimensions["width"])

  const cards = [
  { id: 0, 
    label: "ATAMA",   
    bg: "#014f86", 
    w: `${windowDimensions - 125}px`, 
    border: '20px',
    model: <BoardKey nodes={nodes} materials={materials} />,
    camera: <PerspectiveCamera makeDefault position={[-2.7, 7, 8]} rotation={[0, 0, 0.4]}/>,
    image: [ATAMA1, ATAMA2],
  },
  { id: 5, 
    label: "ALPHAGO",   
    bg: "#01497c", 
    w: `${windowDimensions - 97}px`, 
    border: '36px',
    model: <GoKey nodes={nodes} materials={materials} />,
    camera: <PerspectiveCamera makeDefault position={[3.5, 6.5, 11]} />,
    image: [SPG2, SPG1, SPG3],  
  },
  { 
    id: 15, 
    label: "AI FOR SAFE", 
    bg: "#013a63", w: `${windowDimensions - 67}px`, 
    border: '50px',
    model: <EightBallKey nodes={nodes} materials={materials} />,
    camera: <PerspectiveCamera makeDefault position={[0.2, 0, 10]} />,
    image: [AISD1, AISD2, AISD3],
  },
  { id: 30, 
    label: "Card Four",  
    bg: "#012a4a", 
    w: "100%", 
    border: '60px',
    model: <EightBallKey nodes={nodes} materials={materials} />,
    camera: <PerspectiveCamera makeDefault position={[0.2, 0, 10]} />,
    image: [AISD1, AISD2, AISD3],
  },
  ];

  useGSAP(
    () => {
      const time = 0.5;
      let animating = false;
      let allowScroll = true;
      const scrollTimeout = gsap
        .delayedCall(1, () => (allowScroll = true))
        .pause();

      // Progressive enhancement: stagger cards downward
      gsap.set(".card", {
        y: (index) => index * 25,
        x: (index) => index * 10,
        transformOrigin: "center top",
      });

      // ── Timeline ──────────────────────────────────────────
      const tl = gsap.timeline({ paused: true });

      tl.add("card2");
      tl.to(".card:nth-child(1)", { duration: time });
      tl.from(".card:nth-child(2)", { y: () => window.innerHeight, duration: time }, "<",);

      tl.add("card3");
      tl.to(".card:nth-child(2)", {  duration: time });
      tl.from(".card:nth-child(3)", { y: () => window.innerHeight, duration: time }, "<");

      tl.add("card4");
      tl.to(".card:nth-child(3)", {  duration: time});
      tl.from(".card:nth-child(4)", { y: () => window.innerHeight, duration: time }, "<");

      tl.add("card5");
      // ── End Timeline ──────────────────────────────────────

      // ── Observer ──────────────────────────────────────────
      function tweenToLabel(direction, isScrollingDown) {
        if (
          (!tl.nextLabel()     &&  isScrollingDown) ||
          (!tl.previousLabel() && !isScrollingDown)
        ) {
          cardsObserver.disable();
          return;
        }
        if (!animating && direction) {
          animating = true;
          tl.tweenTo(direction, { onComplete: () => (animating = false) });
        }
      }

      const cardsObserver = Observer.create({
        wheelSpeed: -1,
        onDown: () => tweenToLabel(tl.previousLabel(), false),
        onUp:   () => tweenToLabel(tl.nextLabel(),     true),
        tolerance: 10,
        preventDefault: true,
        onEnable(self) {
          allowScroll = false;
          scrollTimeout.restart(true);
          const savedScroll = self.scrollY();
          self._restoreScroll = () => self.scrollY(savedScroll);
          document.addEventListener("scroll", self._restoreScroll, { passive: false });
        },
        onDisable: (self) =>
          document.removeEventListener("scroll", self._restoreScroll),
      });

      cardsObserver.disable(); // disabled on load
      // ── End Observer ──────────────────────────────────────

      // ── ScrollTrigger ─────────────────────────────────────
      ScrollTrigger.create({
        id: "STOP-SCROLL",
        trigger: ".cards-section",
        pin: true,
        start: "top -2%",
        end: "+=100",
        onEnter: () => { if (!cardsObserver.isEnabled) cardsObserver.enable(); },
        onEnterBack: () => { if (!cardsObserver.isEnabled) cardsObserver.enable(); },
      });
      // ── End ScrollTrigger ─────────────────────────────────
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef}>
      <section
        className="cards-section"
        style={{
          position: "relative",         
          height: "100vw",
          top: 0,
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "start",
          overflow: "hidden",
          zIndex: 10
        }}
      >
        {cards.map((c, i) => (
          <div
            key={c.id}
            className="card folder bg-primary"
            style={{ 
              borderTop: `${c.bg} solid 40px` , 
              width: c.w, 
              borderRadius: "20px 0px 20px 20px",
              borderLeft: `${c.bg} solid 11px`,
              borderBottom: `${c.bg} solid 11px`
            }}
          >
            {/* <div style={{ borderTop: `${c.bg} solid 40px` , width: c.w}}></div> */}
            <div className="panel-content w-full h-[95%] absolute font-display font-semibold p-4" >
                <h1 className="text-8xl ">
                    {c.label}
                </h1>
                <Canvas 
                  style={{
                    position:"relative",
                    top: "-10px",
                    bottom: 0,
                    height: "70vh",
                    width: "50%",
                    right: "-30em",
                    overflow: "hidden",
                  }}
                  className=""
                >
                  {c.model}
                  <ambientLight intensity={0.5 * Math.PI} />
                  <pointLight position={[-10, -10, -10]} color="white" decay={0} intensity={3 * Math.PI} />
                  <pointLight position={[0, -5, 5]} decay={0} intensity={0.5 * Math.PI} />
                  <directionalLight position={[0, -5, 0]} color="blue" decay={0} intensity={2 * Math.PI} />
                  {c.camera}
                </Canvas>
                <div className="w-[50%] border-red-500  h-[87%] flex flex-col absolute top-28">

                </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}