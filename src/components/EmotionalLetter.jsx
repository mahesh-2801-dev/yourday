import React from 'react';
import { motion } from 'framer-motion';

const letterText = [
    "You're Mine & I'm not ever letting you go,",
    "because you're my special and favourite person,",
    "dont ever tell me that 'You're bad for me' or 'I deserve someone better'",
    "because no one can make me happy as you do,",
    "I wont lie to you, I wont ever make you sad I promise,",
    "I know I fight with you, I may have acted worse",
    "but I can never stop caring or loving you because you matter to me alot,",
    "from the day we met to the present day",
    "you're the one I always look forward to when I need someone,",
    "you may think I have alot of people in my life, yes that's true",
    "but none are important like you, none have wiped my tears,",
    "none have made me smile, you have, you have heard my stories",
    "to you have made me laugh, I dont want anyone else I just want you,",
    "I dont care about others, I know I can never have someone like you in my life,",
    "if I ever made you sad 'I'm sorry', I will never make you angry,",
    "I will irritate you that's my birthright but I will never make you cry,",
    "I promise because you're that important to me.",
    "",
    "Happy Birthday to the most important person in my life —",
    "today I celebrate you and the love you bring into my world. 🎉❤️"
];

const EmotionalLetter = () => {
    return (
        <section className="relative min-h-screen bg-[#0A0D14] flex items-center justify-center py-24 overflow-hidden">
            {/* Starry Background */}
            <div className="absolute inset-0">
                {[...Array(50)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute bg-white rounded-full"
                        style={{
                            width: Math.random() * 2 + 1,
                            height: Math.random() * 2 + 1,
                            left: Math.random() * 100 + "%",
                            top: Math.random() * 100 + "%",
                        }}
                        animate={{
                            opacity: [0.2, 1, 0.2],
                            scale: [1, 1.5, 1]
                        }}
                        transition={{
                            duration: 2 + Math.random() * 3,
                            repeat: Infinity,
                            delay: Math.random() * 5
                        }}
                    />
                ))}
            </div>

            <div className="relative z-10 container mx-auto px-4 max-w-3xl">
                <div className="space-y-6">
                    {letterText.map((line, index) => (
                        <motion.p
                            key={index}
                            initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
                            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{
                                duration: 1.5,
                                delay: index * 0.1,
                                ease: "easeOut"
                            }}
                            className={`text-lg md:text-2xl font-light tracking-wide text-center leading-relaxed ${line === "" ? "h-8" : "text-white/80"
                                } ${index >= letterText.length - 2 ? "text-accent font-serif font-bold text-3xl md:text-5xl mt-12" : ""}`}
                        >
                            {line}
                        </motion.p>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 3, duration: 2 }}
                    className="mt-24 text-center"
                >
                    <div className="inline-block px-8 py-3 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm">
                        <span className="text-white/40 uppercase tracking-[0.5em] text-xs">Forever Yours</span>
                    </div>
                </motion.div>
            </div>

            {/* Subtle Aura */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-accent/10 blur-[120px] rounded-full pointer-events-none" />
        </section>
    );
};

export default EmotionalLetter;
