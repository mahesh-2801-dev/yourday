import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const pics = [
    "/pics/img1.jpeg", "/pics/img2.jpeg", "/pics/img3.jpeg", "/pics/img4.jpeg",
    "/pics/img5.jpeg", "/pics/img6.jpeg", "/pics/img7.jpeg", "/pics/img8.jpeg",
    "/pics/img9.jpeg", "/pics/img10.jpeg", "/pics/img11.jpeg", "/pics/img13.jpeg"
].filter(Boolean); // Ensure valid paths

const ScrollGallery = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    // Transform vertical scroll to horizontal movement for the cards
    const x = useTransform(scrollYProgress, [0, 1], ["0%", "-80%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.05, 0.95, 1], [0, 1, 1, 0]);

    return (
        <section ref={containerRef} className="relative h-[600vh] bg-[#050505]">
            {/* 1. Dynamic Background Slideshow (Fades as you scroll) */}
            <div className="sticky top-0 h-screen w-full overflow-hidden z-0">
                {pics.map((src, index) => (
                    <BackgroundSlide
                        key={index}
                        src={src}
                        index={index}
                        total={pics.length}
                        scrollYProgress={scrollYProgress}
                    />
                ))}
                {/* Subtle vignette/overlay for contrast */}
                <div className="absolute inset-0 bg-black/40 pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-transparent to-[#050505] opacity-60" />
            </div>

            {/* 2. Glassmorphic Horizontal Cards */}
            <div className="sticky top-0 h-screen w-full flex items-center overflow-hidden z-10">
                <div className="absolute left-[10%] top-[15%]">
                    <motion.div style={{ opacity }}>
                        <span className="text-pink-300 text-xs font-bold tracking-[0.8em] uppercase block mb-2">Portfolio of Us</span>
                        <h2 className="text-white text-5xl md:text-7xl font-serif font-black tracking-tight">
                            Captured <span className="italic text-pink-100 font-light">Memories</span>
                        </h2>
                    </motion.div>
                </div>

                <motion.div style={{ x }} className="flex gap-8 px-[10vw]">
                    {pics.map((src, index) => (
                        <MemoryCard key={index} src={src} index={index} />
                    ))}
                    {/* Spacer at the end */}
                    <div className="min-w-[40vw] h-1" />
                </motion.div>
            </div>

            {/* Horizontal Scroll Hint */}
            <div className="sticky top-[85%] left-1/2 -translate-x-1/2 z-20 pointer-events-none">
                <motion.div
                    style={{ opacity }}
                    className="flex flex-col items-center gap-2"
                >
                    <div className="w-32 h-[1px] bg-white/20 relative">
                        <motion.div
                            style={{ scaleX: scrollYProgress, originX: 0 }}
                            className="absolute inset-0 bg-pink-400/60"
                        />
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

const clamp = (val) => Math.max(0, Math.min(1, val));

const BackgroundSlide = ({ src, index, total, scrollYProgress }) => {
    const range = 1 / total;
    const start = index * range;
    const end = (index + 1) * range;

    // Smooth fade in/out for background
    const opacity = useTransform(
        scrollYProgress,
        [
            clamp(start - range * 0.5),
            clamp(start),
            clamp(end),
            clamp(end + range * 0.5)
        ],
        [0, 0.4, 0.4, 0]
    );

    return (
        <motion.div
            style={{ opacity }}
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        >
            <img
                src={src}
                alt=""
                className="w-full h-full object-cover filter blur-[2px] scale-105"
                loading="lazy"
            />
        </motion.div>
    );
};

const MemoryCard = ({ src, index }) => (
    <motion.div
        whileHover={{ y: -10, transition: { duration: 0.3 } }}
        className="relative min-w-[300px] md:min-w-[450px] h-[500px] rounded-[2rem] overflow-hidden border border-white/20 bg-white/5 backdrop-blur-xl shadow-2xl group flex-shrink-0"
    >
        <div className="absolute inset-0">
            <img
                src={src}
                alt={`Memory ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80" />
        </div>

        <div className="absolute bottom-0 left-0 p-8 w-full transform transition-transform duration-500">
            <span className="text-pink-300 text-[10px] font-black tracking-[0.4em] uppercase block mb-2 opacity-70">
                Moment #0{index + 1}
            </span>
            <h3 className="text-white text-2xl font-serif font-medium leading-tight">
                {index % 2 === 0 ? "A Beautiful Day" : "Forever With You"}
            </h3>
            <div className="h-[1px] w-0 bg-pink-400 group-hover:w-32 transition-all duration-700 mt-4" />
        </div>
    </motion.div>
);

export default ScrollGallery;
