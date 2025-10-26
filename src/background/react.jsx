import React from "react";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";

function Background() {
    async function loadParticle(main) {
        await loadFull(main);
    }

    const spaceStyle = {
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: `
            radial-gradient(ellipse at center, rgba(255,255,255,0) 0%, rgba(255,255,255,0) 37%, rgba(0,0,0,0.6) 100%),
            radial-gradient(ellipse at center, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 20%, rgba(0,0,40,0.7) 100%),
            linear-gradient(135deg, #000000 0%, #1a1a2e 25%, #16213e 50%, #0f3460 100%)
        `,
        animation: 'spaceMove 20s ease-in-out infinite alternate',
        zIndex: -2,
    };

    return (
        <>
            {/* Animated space background */}
            <div style={spaceStyle}></div>
            
            {/* CSS for animation */}
            <style>{`
                @keyframes spaceMove {
                    0% {
                        background-position: 0% 0%, 100% 100%, 0% 0%;
                    }
                    50% {
                        background-position: 100% 0%, 0% 100%, 50% 50%;
                    }
                    100% {
                        background-position: 0% 100%, 100% 0%, 100% 100%;
                    }
                }
                
                @keyframes twinkle {
                    0%, 100% { opacity: 0.3; }
                    50% { opacity: 1; }
                }
            `}</style>
            
            <Particles
                id="tsparticles"
                init={loadFull}
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    zIndex: -1,
                    pointerEvents: 'none', 
                }}
                options={{
                    background: {
                        color: {
                            value: "transparent", // Let the animated background show through
                        },
                    },
                    fpsLimit: 120,
                    interactivity: {
                        detectsOn: "canvas",
                        events: {
                            onClick: {
                                enable: true,
                                mode: "push",
                            },
                            onHover: {
                                enable: true,
                                mode: "grab",
                            },
                            resize: true,
                        },
                        modes: {
                            push: {
                                quantity: 6,
                            },
                            grab: {
                                distance: 150,
                                links: {
                                    opacity: 0.8,
                                },
                            },
                        },
                    },
                    particles: {
                        color: {
                            value: ["#ffffff", "#ffd700", "#ff69b4", "#00ffff", "#ff4500"],
                        },
                        links: {
                            color: "#ffffff",
                            distance: 120,
                            enable: true,
                            opacity: 0.15,
                            width: 0.8,
                        },
                        move: {
                            direction: "none",
                            enable: true,
                            outModes: {
                                default: "bounce",
                            },
                            random: true,
                            speed: 1.5,
                            straight: false,
                        },
                        number: {
                            density: {
                                enable: true,
                                area: 800,
                            },
                            value: 80,
                        },
                        opacity: {
                            value: { min: 0.2, max: 0.8 },
                            random: true,
                            animation: {
                                enable: true,
                                speed: 0.8,
                                minimumValue: 0.2,
                            },
                        },
                        shape: {
                            type: "circle",
                        },
                        size: {
                            value: { min: 0.5, max: 3 },
                            random: true,
                            animation: {
                                enable: true,
                                speed: 1.5,
                                minimumValue: 0.5,
                            },
                        },
                    },
                    detectRetina: true,
                }}
            />
        </>
    );
}

export default Background;