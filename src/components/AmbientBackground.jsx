import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

const AmbientBackground = () => {
    const stars = useMemo(() => Array.from({ length: 150 }).map((_, i) => ({
        id: i,
        size: Math.random() * 2 + 1,
        x: Math.random() * 100,
        y: Math.random() * 100,
        duration: Math.random() * 3 + 2,
        delay: Math.random() * 5,
    })), []);

    const bokeh = useMemo(() => Array.from({ length: 15 }).map((_, i) => ({
        id: i,
        size: Math.random() * 300 + 100,
        x: Math.random() * 100,
        y: Math.random() * 100,
        color: ['bg-purple-500/10', 'bg-blue-500/10', 'bg-pink-500/10'][Math.floor(Math.random() * 3)],
        duration: Math.random() * 10 + 10,
    })), []);

    return (
        <div className="fixed inset-0 z-0 overflow-hidden bg-[#0A0E27]">
            {/* Stars */}
            {stars.map((star) => (
                <motion.div
                    key={star.id}
                    className="absolute rounded-full bg-white"
                    style={{
                        width: star.size,
                        height: star.size,
                        left: `${star.x}%`,
                        top: `${star.y}%`,
                    }}
                    animate={{
                        opacity: [0.2, 0.8, 0.2],
                        scale: [1, 1.2, 1],
                    }}
                    transition={{
                        duration: star.duration,
                        repeat: Infinity,
                        delay: star.delay,
                        ease: "easeInOut",
                    }}
                />
            ))}

            {/* Bokeh Lights */}
            {bokeh.map((light) => (
                <motion.div
                    key={light.id}
                    className={`absolute rounded-full blur-[100px] ${light.color}`}
                    style={{
                        width: light.size,
                        height: light.size,
                        left: `${light.x}%`,
                        top: `${light.y}%`,
                    }}
                    animate={{
                        x: [0, 50, -50, 0],
                        y: [0, -50, 50, 0],
                    }}
                    transition={{
                        duration: light.duration,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                />
            ))}

            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0A0E27]/50 to-[#0A0E27]" />
        </div>
    );
};

export default AmbientBackground;
