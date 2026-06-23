import React from 'react';
import { motion } from 'framer-motion';

const NightSkyFinale = () => {
    const birthdayNote = "You're Mine & I'm not ever letting you go, because you're my special and favourite person, dont ever tell me that 'You're bad for me' or 'I deserve someone better' because no one can make me happy as you do, I wont lie to you, I wont ever make you sad I promise, I know I fight with you, I may have acted worse but I can never stop caring or loving you because you matter to me alot, from the day we met to the present day you're the one I always look forward to when I need someone, you may think I have alot of people in my life, yes that's true but none are important like you, none have wiped my tears, none have made me smile, you have, you have heard my stories to you have made me laugh, I dont want anyone else I just want you, I dont care about others, I know I can never have someone like you in my life, if I ever made you sad 'I'm sorry', I will never make you angry, I will irritate you that's my birthright but I will never make you cry, I promise because you're that important to me.\n\nHappy Birthday to the most important person in my life — today I celebrate you and the love you bring into my world. 🎉❤️";

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.05,
                delayChildren: 0.5
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: "easeOut" }
        }
    };

    return (
        <section className="relative min-h-screen w-full bg-[#020617] flex flex-col items-center justify-center px-6 py-20 overflow-hidden">
            {/* Twinkling Stars Background (CSS Driven) */}
            <div className="absolute inset-0 z-0">
                {[...Array(50)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute bg-white rounded-full animate-pulse opacity-30"
                        style={{
                            width: Math.random() * 3 + 'px',
                            height: Math.random() * 3 + 'px',
                            top: Math.random() * 100 + '%',
                            left: Math.random() * 100 + '%',
                            animationDelay: Math.random() * 5 + 's',
                            animationDuration: (Math.random() * 3 + 2) + 's'
                        }}
                    />
                ))}
            </div>

            {/* Crescent Moon */}
            <motion.div
                initial={{ opacity: 0, x: 20, y: -20 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 2, ease: "easeOut" }}
                className="absolute top-20 right-10 md:right-32 w-24 h-24 rounded-full shadow-[inset_15px_-15px_0_0_#fef3c7] opacity-80"
            />

            {/* Birthday Note Container */}
            <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                className="relative z-10 max-w-2xl w-full text-center space-y-8"
            >
                <motion.h2 variants={itemVariants} className="text-3xl md:text-5xl font-serif text-accent drop-shadow-glow">
                    A Final Note
                </motion.h2>

                <div className="space-y-6">
                    {birthdayNote.split('\n\n').map((paragraph, pIndex) => (
                        <motion.p
                            key={pIndex}
                            variants={itemVariants}
                            className={`${pIndex === 1 ? 'text-2xl md:text-3xl text-white font-serif italic mt-8' : 'text-base md:text-lg text-white/80 font-light leading-relaxed tracking-wide'} text-center px-4`}
                        >
                            {paragraph}
                        </motion.p>
                    ))}
                </div>
            </motion.div>

            {/* Floating Hearts */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {[...Array(10)].map((_, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 100 }}
                        animate={{
                            opacity: [0, 0.4, 0],
                            y: [-100, -500],
                            x: [0, Math.sin(i) * 50]
                        }}
                        transition={{
                            duration: 10 + Math.random() * 10,
                            repeat: Infinity,
                            delay: Math.random() * 20
                        }}
                        className="absolute text-pink-500/20 text-xl"
                        style={{ left: Math.random() * 100 + '%' }}
                    >
                        ❤️
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default NightSkyFinale;
