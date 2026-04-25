import "./cta.css";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Cta() {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            initGsap();
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    function initGsap() {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: sectionRef.current,
                start: "top top",
                end: "+=800",
                scrub: 1,
                pin: true,
                pinSpacing: true,
            }
        });

        tl.to(".cta-bg-blue", { opacity: 1, duration: 1 }, 0)
            .to(".cta-title", {
                y: -100,
                scale: 0.6,
                color: "var(--yellow)",
                transformOrigin: "center top",
                duration: 1
            }, 0)
            .to(".cta-btn", {
                opacity: 1,
                y: 0,
                duration: 0.8
            }, 0.3);
    }

    function handleClick() {
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    return (
        <section className="cta" ref={sectionRef}>
            <div className="cta-bg-black" />
            <div className="cta-bg-blue" />
            <div className="cta-content">
                <h2 className="cta-title">Ready to<br />Build?</h2>
                <button className="cta-btn" onClick={handleClick}>Start Animating</button>
            </div>
        </section>
    );
}