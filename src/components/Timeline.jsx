import React from 'react';
import { motion } from 'framer-motion';

const milestones = [
    { year: '2020', title: 'The First Hello', desc: 'Where it all started. A simple greeting that changed everything.' },
    { year: '2021', title: 'Inside Joke Era', desc: 'Remember when we couldn\'t stop laughing at that one thing?' },
    { year: '2022', title: 'Partners in Crime', desc: 'Late night talks and endless adventures.' },
    { year: '2023', title: 'Stronger Than Ever', desc: 'Supporting each other through thick and thin.' },
    { year: '2024', title: 'The Big Year', desc: 'Another year of beautiful chaos together.' },
];

const Timeline = () => {
    return (
        <section className="relative py-24">
            <div className="container mx-auto px-4">
                <div className="relative mx-auto max-w-4xl">
                    {/* Vertical Line */}
                    <div className="absolute left-1/2 h-full w-0.5 -translate-x-1/2 bg-accent/20" />

                    <div className="space-y-24">
                        {milestones.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.8, ease: "easeOut" }}
                                className={`flex w-full items-center justify-between ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                                    }`}
                            >
                                <div className="w-5/12">
                                    <div className="glass rounded-2xl p-6 text-right">
                                        <span className="text-sm font-bold tracking-widest text-accent">{item.year}</span>
                                        <h3 className="mt-2 text-2xl font-bold">{item.title}</h3>
                                        <p className="mt-2 text-white/60">{item.desc}</p>
                                    </div>
                                </div>

                                <div className="relative z-10 flex h-12 w-12 items-center justify-center">
                                    <div className="h-4 w-4 rounded-full bg-accent shadow-[0_0_15px_rgba(229,183,161,0.8)]" />
                                </div>

                                <div className="w-5/12" />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Timeline;
