import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const images = [
    "/pics/img2.jpeg", "/pics/img3.jpeg", "/pics/img4.jpeg", "/pics/img5.jpeg",
    "/pics/img6.jpeg", "/pics/img7.jpeg", "/pics/img8.jpeg", "/pics/img9.jpeg",
    "/pics/img10.jpeg", "/pics/img11.jpeg", "/pics/img13.jpeg", "/pics/img14.jpeg",
    "/pics/img15.jpeg", "/pics/img16.jpeg", "/pics/img17.jpeg", "/pics/img18.jpeg",
    "/pics/img19.jpeg", "/pics/img20.jpeg"
];

const MemoriesSection = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    // Scroll transitions for background
    const backgroundOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
    const backgroundColor = useTransform(
        scrollYProgress,
        [0, 0.5, 1],
        ["#faf9f6", "#e8f5e9", "#fce4ec"]
    );

    return (
        <div ref={containerRef} className="relative min-h-[300vh] w-full">
            {/* Sticky Background & Nature Layer */}
            <motion.div
                style={{ backgroundColor }}
                className="fixed inset-0 z-0"
            >
                <AmbientNature scrollYProgress={scrollYProgress} />
            </motion.div>

            <div className="relative z-10 pt-20">
                <div className="sticky top-0 h-screen flex flex-col items-center justify-center overflow-hidden">
                    <motion.h2
                        style={{ opacity: backgroundOpacity }}
                        className="mb-12 text-4xl md:text-6xl font-serif text-gray-800 text-center"
                    >
                        Beautiful <span className="italic text-accent">Memories</span>
                    </motion.h2>

                    <div className="relative w-full max-w-4xl h-[60vh] px-4">
                        {images.map((src, index) => (
                            <ImageCard
                                key={index}
                                src={src}
                                index={index}
                                total={images.length}
                                scrollYProgress={scrollYProgress}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

const ImageCard = ({ src, index, total, scrollYProgress }) => {
    const start = index / total;
    const end = (index + 1) / total;

    const duration = end - start;
    const padding = duration * 0.1;
    const opacity = useTransform(
        scrollYProgress,
        [start, start + padding, end - padding, end],
        [0, 1, 1, 0]
    );
    const scale = useTransform(scrollYProgress, [start, start + 0.05, end], [0.8, 1, 1.1]);
    const rotate = useTransform(scrollYProgress, [start, end], [index % 2 === 0 ? -5 : 5, index % 2 === 0 ? 5 : -5]);

    return (
        <motion.div
            style={{ opacity, scale, rotate }}
            className="absolute inset-0 flex items-center justify-center"
        >
            <div className="relative group overflow-hidden rounded-2xl shadow-2xl border-8 border-white bg-white w-full max-w-md aspect-[3/4]">
                <img
                    src={src}
                    alt={`Memory ${index}`}
                    className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
        </motion.div>
    );
};

const AmbientNature = ({ scrollYProgress }) => {
    const leafOpacity = useTransform(scrollYProgress, [0, 0.1], [0, 0.3]);

    return (
        <motion.div style={{ opacity: leafOpacity }} className="absolute inset-0 pointer-events-none overflow-hidden">
            {/* Floating Leaves */}
            {[...Array(12)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute text-3xl"
                    initial={{
                        x: Math.random() * 100 + "%",
                        y: "-10%"
                    }}
                    animate={{
                        y: ["0%", "100%"],
                        x: ["-5%", "5%"],
                        rotate: [0, 360]
                    }}
                    transition={{
                        duration: 15 + Math.random() * 10,
                        repeat: Infinity,
                        delay: i * 1,
                        ease: "linear"
                    }}
                >
                    {['🍃', '🌿', '🌸'][Math.floor(Math.random() * 3)]}
                </motion.div>
            ))}

            {/* Subtle Butterflies */}
            {[...Array(3)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute text-xl"
                    animate={{
                        x: ["0%", "100%", "0%"],
                        y: ["20%", "50%", "20%"],
                    }}
                    transition={{
                        duration: 20,
                        repeat: Infinity,
                        delay: i * 5,
                    }}
                >
                    🦋
                </motion.div>
            ))}
        </motion.div>
    );
};

export default MemoriesSection;
