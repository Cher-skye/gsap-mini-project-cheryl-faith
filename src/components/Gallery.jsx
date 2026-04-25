import "./gallery.css";
import { useEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const panels = [
    {
        num: 1,
        bg: "#0a0a0f",
        title: "Speed",
        img: "https://media.istockphoto.com/id/2164196571/pl/zdj%C4%99cie/lekkie-szlaki-na-drodze-w-mie%C5%9Bcie-w-nocy.jpg?s=612x612&w=0&k=20&c=XHqgYXlWBTMgf1P8GuVVM063mG7uBO0O_6jC0fN6tyg=",
        headingColor: "#00e1ff",
        textColor: "#a0a3b0",
        accent: "#00b7ff",
    },
    {
        num: 2,
        bg: "#0d0d1a",
        title: "Control",
        img: "https://burst.shopifycdn.com/photos/hands-typing-code-on-laptop.jpg?exif=0&iptc=0",
        headingColor: "#7b61ff",
        textColor: "#a0a0c0",
        accent: "#7b61ff",
    },
    {
        num: 3,
        bg: "#0f0a00",
        title: "Creativity",
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzk1kwZAnp0DkIm3Udztj9-4oq70-LhMDQxQ&s",
        headingColor: "#ff9500",
        textColor: "#b0a090",
        accent: "#ff9500",
    },
    {
        num: 4,
        bg: "#00080f",
        title: "Innovation",
        img: "https://robllewellyn.com/wp-content/uploads/2023/02/Innovation-Definition-1024x576.jpg",
        headingColor: "#00d4ff",
        textColor: "#90b0c0",
        accent: "#00d4ff",
    },
];

export default function Gallery() {
    useEffect(() => {
        const ctx = gsap.context(() => {
            initGsap();
        });

        return () => ctx.revert();
    }, []);

    function initGsap() {
        const track = document.querySelector(".h-track");
        const panelEls = gsap.utils.toArray(".h-panel");

        gsap.set(".h-panel-text", { opacity: 0, y: 40 });

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: ".h-section",
                start: "top top",
                end: () => `+=${track.scrollWidth - window.innerWidth}`,
                pin: true,
                scrub: 0.5,
                invalidateOnRefresh: true,
            },
        });

        tl.to(track, {
            x: () => -(track.scrollWidth - window.innerWidth),
            ease: "none",
        });

        panelEls.forEach((panel) => {
            const text = panel.querySelector(".h-panel-text");

            gsap.to(text, {
                opacity: 1,
                y: 0,
                duration: 0.6,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: panel,
                    containerAnimation: tl,
                    start: "left center",
                    end: "right center",
                    toggleActions: "play reverse play reverse",
                },
            });
        });
    }

    return (
        <section className="h-section">
            <div className="h-track">
                {panels.map((panel) => (
                    <div
                        className="h-panel"
                        key={panel.num}
                        style={{ background: panel.bg }}
                    >
                        <div
                            className="h-panel-glow"
                            style={{ background: `radial-gradient(ellipse at 50% 60%, ${panel.accent}22 0%, transparent 70%)` }}
                        />
                        <div className="h-panel-text">
                            <span className="h-panel-label" style={{ color: panel.accent }}>
                                0{panel.num}
                            </span>
                            <h2 className="h-panel-heading" style={{ color: panel.headingColor }}>
                                {panel.title}
                            </h2>
                            <div className="h-panel-image">
                                <img src={panel.img} alt={panel.title} />
                                <div
                                    className="h-panel-image-border"
                                    style={{ borderColor: `${panel.accent}44` }}
                                />
                            </div>
                            <p className="h-panel-paragraph" style={{ color: panel.textColor }}>
                                This is the description content about GSAP {panel.title}. It appears as the panel reaches center.
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}