import React, { useEffect, useState } from 'react';
import { motion, useAnimation } from 'framer-motion';

const NatureIntro = () => {
    const [isFinished, setIsFinished] = useState(false);
    const controls = useAnimation();

    useEffect(() => {
        // Automate the sequence
        const sequence = async () => {
            await controls.start("visible");
            // Give some time for the tree to grow
            await new Promise(resolve => setTimeout(resolve, 3000));
            setIsFinished(true);
        };
        sequence();
    }, [controls]);

    return (
        <div className="relative z-10 flex h-screen w-full items-center justify-center overflow-hidden bg-[#faf9f6]">
            {/* Background Nature Elements */}
            <div className="absolute inset-0 z-0">
                <Sun />
                <Birds />
            </div>

            {/* The Growing Tree */}
            <div className="relative z-10 w-full max-w-2xl px-4">
                <svg viewBox="0 0 200 200" className="w-full drop-shadow-xl">
                    {/* Tree Trunk & Branches */}
                    <motion.path
                        d="M100 180 Q100 140 100 100 Q100 60 70 40 M100 100 Q100 60 130 40 M100 130 Q100 110 80 90 M100 110 Q100 90 120 70"
                        fill="transparent"
                        stroke="#5D4037"
                        strokeWidth="3"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 3, ease: "easeInOut" }}
                    />

                    {/* Leaves/Flowers Blooming */}
                    <BloomingFlowers />
                </svg>

                {/* Happy Birthday Text */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 2, duration: 1.5 }}
                    className="absolute inset-0 flex items-center justify-center flex-col pointer-events-none"
                >
                    <h1 className="text-5xl md:text-7xl font-serif font-bold text-[#2D3436] text-center">
                        Happy Birthday <br />
                        <span className="text-[#d63031]">Kisaa</span>
                    </h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 3.5 }}
                        className="mt-4 text-gray-500 tracking-[0.2em] uppercase text-sm"
                    >
                        A beautiful day for a beautiful soul
                    </motion.p>
                </motion.div>
            </div>

            {/* Butterflies */}
            <Butterflies />

            {/* Bubu & Dudu Elements */}
            <BubuDuduInteraction />

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 5.5, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-400"
            >
                <span className="text-xs uppercase tracking-widest italic">Scroll to explore memories</span>
                <motion.div
                    animate={{ y: [0, 5, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                    className="w-px h-10 bg-gray-300"
                />
            </motion.div>
        </div>
    );
};

const BloomingFlowers = () => {
    const flowerPositions = [
        { x: 70, y: 40 }, { x: 130, y: 40 }, { x: 80, y: 90 }, { x: 120, y: 70 },
        { x: 100, y: 60 }, { x: 90, y: 50 }, { x: 110, y: 50 }
    ];

    return flowerPositions.map((pos, i) => (
        <motion.circle
            key={i}
            cx={pos.x}
            cy={pos.y}
            r="4"
            fill="#ff7675"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 2.5 + (i * 0.2), duration: 0.5 }}
        />
    ));
};

const Sun = () => (
    <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2 }}
        className="absolute top-10 right-10 w-24 h-24 rounded-full bg-yellow-100 blur-2xl"
    />
);

const Birds = () => (
    <div className="absolute top-20 left-20">
        <motion.div
            animate={{ x: [0, 1000], y: [0, -100] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="text-2xl text-gray-300"
        >
            🕊️
        </motion.div>
    </div>
);

const Butterflies = () => (
    <>
        {[...Array(5)].map((_, i) => (
            <motion.div
                key={i}
                className="absolute text-2xl z-20"
                initial={{
                    x: Math.random() * 100 - 50 + "%",
                    y: "110%",
                    rotate: 0
                }}
                animate={{
                    x: [
                        "0%",
                        Math.random() * 100 + "%",
                        Math.random() * 100 + "%",
                        Math.random() * 100 + "%"
                    ],
                    y: ["100%", "70%", "30%", "-10%"],
                    rotate: [0, 45, -45, 0]
                }}
                transition={{
                    duration: 10 + Math.random() * 5,
                    repeat: Infinity,
                    delay: i * 2,
                    ease: "easeInOut"
                }}
            >
                🦋
            </motion.div>
        ))}
    </>
);

const BubuDuduInteraction = () => (
    <div className="absolute bottom-20 w-full flex justify-center gap-10">
        <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 4, duration: 1 }}
            className="text-6xl"
        >
            🐼 {/* Dudu Placeholder */}
            <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ repeat: Infinity, duration: 1 }}
                className="text-sm text-center bg-white px-2 py-1 rounded-full shadow-sm"
            >
                Yay!
            </motion.div>
        </motion.div>
        <motion.div
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 4.2, duration: 1 }}
            className="text-6xl"
        >
            🐻 {/* Bubu Placeholder */}
            <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ repeat: Infinity, duration: 0.8 }}
                className="text-sm text-center bg-white px-2 py-1 rounded-full shadow-sm"
            >
                HBD Kisaa!
            </motion.div>
        </motion.div>
    </div>
);

export default NatureIntro;
