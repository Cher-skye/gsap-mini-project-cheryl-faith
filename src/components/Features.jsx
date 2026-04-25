import "./features.css";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Features() {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            initGsap();
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    function initGsap() {
        const cards = document.querySelectorAll(".feature-card");

        cards.forEach((card) => {
            gsap.from(card, {
                y: 80,
                opacity: 0,
                duration: 0.9,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: card,
                    start: "top 85%",
                    toggleActions: "play reverse play reverse",
                },
            });
        });
    }

    return (
        <section className="features" ref={sectionRef}>
            <p className="features-label">Features - What We Do</p>
            <div className="features-cards">
                <div className="feature-card">
                    <span className="card-number">01</span>
                    <h3 className="card-title">Speed</h3>
                    <p className="card-desc">We deliver our services in speed. Lightning-fast results that keep your project moving forward.</p>
                </div>
                <div className="feature-card">
                    <span className="card-number">02</span>
                    <h3 className="card-title">Control</h3>
                    <p className="card-desc">We deliver our services in control. Precise, intentional motion over every detail.</p>
                </div>
                <div className="feature-card">
                    <span className="card-number">03</span>
                    <h3 className="card-title">Creativity</h3>
                    <p className="card-desc">We deliver our services in creativity. Bold ideas through expressive animation.</p>
                </div>
            </div>
        </section>
    );
}
