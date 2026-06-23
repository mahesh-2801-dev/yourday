import React from 'react';
import { motion } from 'framer-motion';

const GardenIntro = () => {
    return (
        <section className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-green-900">
            {/* Background Garden */}
            <div
                className="absolute inset-0 garden-bg opacity-40 lg:opacity-70"
                style={{ backgroundImage: "url('/assets/garden_background.png')" }}
            >
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/80" />
            </div>

            {/* Content Container */}
            <div className="relative z-10 w-full max-w-7xl px-4 flex flex-col lg:flex-row items-center justify-between">
                {/* Girl Illustration */}
                <motion.div
                    initial={{ opacity: 0, x: -100 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="w-full lg:w-1/2 flex justify-center lg:justify-start mb-8 lg:mb-0"
                >
                    <img
                        src="/assets/girl_sprite.png"
                        alt="Girl in Garden"
                        className="w-[280px] md:w-[400px] lg:w-[500px] drop-shadow-2xl"
                    />
                </motion.div>

                {/* Welcome Text */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
                    className="w-full lg:w-1/2 text-center lg:text-right"
                >
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white mb-4 drop-shadow-lg leading-tight">
                        Happiest Birthday <br />
                        <span className="text-accent underline decoration-accent/30 italic">Kisaa</span>
                    </h1>
                    <p className="text-lg md:text-2xl text-white/80 font-handwriting tracking-wide">
                        To the one who makes everyday feel like spring.
                    </p>
                </motion.div>
            </div>

            {/* Butterflies */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="butterfly butterfly-delay-1 absolute top-[20%] left-[15%] w-8 h-8 opacity-60">
                    🦋
                </div>
                <div className="butterfly butterfly-delay-2 absolute top-[40%] right-[20%] w-6 h-6 opacity-80">
                    🦋
                </div>
                <div className="butterfly butterfly-delay-3 absolute bottom-[30%] left-[40%] w-10 h-10 opacity-70">
                    🦋
                </div>
                <div className="butterfly butterfly-delay-1 absolute top-[60%] right-[10%] w-8 h-8 opacity-50">
                    🦋
                </div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            >
                <span className="text-white/60 text-sm uppercase tracking-widest font-light">Scroll Down</span>
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                    className="w-1 h-12 bg-gradient-to-b from-accent/80 to-transparent rounded-full"
                />
            </motion.div>
        </section>
    );
};

export default GardenIntro;
