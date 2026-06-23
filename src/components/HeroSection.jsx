import React, { useState, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import confetti from 'canvas-confetti';
import GiftBox3D from './GiftBox3D';

const HeroSection = ({ onReveal }) => {
    const [isOpen, setIsOpen] = useState(false);

    const handleOpen = () => {
        setIsOpen(true);
        confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#E5B7A1', '#B026FF', '#ffffff', '#2D0B5A']
        });
        setTimeout(() => onReveal(), 1000);
    };

    return (
        <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden">
            <AnimatePresence>
                {!isOpen && (
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 2, opacity: 0, filter: 'blur(20px)' }}
                        transition={{ type: 'spring', damping: 20, stiffness: 100 }}
                        className="group relative cursor-pointer"
                        onClick={handleOpen}
                    >
                        {/* Pulsing Aura */}
                        <div className="absolute -inset-16 animate-pulse rounded-full bg-accent/10 blur-3xl" />

                        {/* 3D Canvas Container */}
                        <div className="h-80 w-80">
                            <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
                                <ambientLight intensity={0.5} />
                                <pointLight position={[10, 10, 10]} intensity={1} />
                                <spotLight position={[-10, 10, 10]} angle={0.15} penumbra={1} />
                                <Suspense fallback={null}>
                                    <GiftBox3D />
                                </Suspense>
                            </Canvas>
                        </div>

                        <motion.div
                            animate={{ y: [0, 10, 0] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap text-xl font-bold tracking-[0.4em] text-accent/80"
                        >
                            TAP TO OPEN
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 1 }}
                        className="z-10 text-center"
                    >
                        <motion.h1
                            className="bg-gradient-to-r from-accent via-white to-neon-purple bg-clip-text text-6xl font-black text-transparent md:text-8xl"
                            animate={{
                                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                            }}
                            transition={{ duration: 5, repeat: Infinity }}
                            style={{ backgroundSize: '200% 200%' }}
                        >
                            Happy Birthday, <br />
                            <span className="text-glow">Kisaa!</span>
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1.5 }}
                            className="mt-6 text-lg tracking-widest text-white/60 md:text-xl"
                        >
                            SCROLL TO RELIVE THE MAGIC
                        </motion.p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default HeroSection;
