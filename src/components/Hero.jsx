import "./hero.css";
import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Hero() {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            initGsap();
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    function initGsap() {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.from(".hero-heading", { y: 70, opacity: 0, duration: 1 })
            .from(".hero-subtitle", { opacity: 0, duration: 0.8 }, "-=0.4")

            .fromTo(
                ".box-1",
                { y: -250, opacity: 0, rotation: 0 },
                { y: 0, opacity: 1, rotation: 360, duration: 1.4, ease: "power2.out" },
                "-=0.3"
            )

            .fromTo(
                ".box-2",
                { x: -250, opacity: 0, rotation: 0 },
                { x: 0, opacity: 1, rotation: 360, duration: 1.4, ease: "power2.out" },
                "-=1.0"
            )

            .fromTo(
                ".box-3",
                { x: 250, opacity: 0, rotation: 0 },
                { x: 0, opacity: 1, rotation: 360, duration: 1.4, ease: "power2.out" },
                "-=1.0"
            )

            .add(() => startFloat());
    }

    function startFloat() {
        gsap.to(".box-1", {
            y: -16,
            rotation: "+=6",
            duration: 2,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
        });

        gsap.to(".box-2", {
            y: -12,
            rotation: "-=6",
            duration: 2.6,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
        });

        gsap.to(".box-3", {
            y: -18,
            rotation: "+=8",
            duration: 2.3,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
        });
    }

    return (
        <section id="hero" className="hero" ref={sectionRef}>
            <div className="hero-content">
                <h1 className="hero-heading">
                    <span className="span">Animate</span><br /><span className="span">Your Ideas</span>
                </h1>
                <p className="hero-subtitle">Create Immersive Experiences with GSAP</p>
            </div>
            <div className="deco-box box-1" />
            <div className="deco-box box-2" />
            <div className="deco-box box-3" />
        </section>
    );
}