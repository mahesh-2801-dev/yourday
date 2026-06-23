import React from 'react';
import { motion } from 'framer-motion';

const media = [
    { type: 'image', src: '/pics/img19.jpeg' },
    { type: 'video', src: '/vide/video.mp4' },
    { type: 'image', src: '/pics/img20.jpeg' },
    { type: 'image', src: '/pics/img24.jpeg' },
    { type: 'video', src: '/vide/video2.mp4' },
    { type: 'image', src: '/pics/img2.jpeg' },
    { type: 'image', src: '/pics/img3.jpeg' },
    { type: 'image', src: '/pics/img4.jpeg' },
    { type: 'image', src: '/pics/img5.jpeg' },
    { type: 'image', src: '/pics/WhatsApp Image 2026-06-23 at 7.57.59 PM.jpeg' },
    { type: 'image', src: '/pics/WhatsApp Image 2026-06-23 at 7.58.10 PM.jpeg' },
    { type: 'image', src: '/pics/img14.jpeg' },
];

const MediaPourGrid = () => {
    return (
        <section className="relative w-full bg-[#020617] py-20 px-4 flex flex-col items-center">
            <h2 className="text-4xl md:text-6xl font-serif text-white mb-16 text-center">Our Media Pour</h2>

            <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4 w-full max-w-7xl">
                {media.map((item, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 100 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ delay: (index % 4) * 0.1, duration: 0.8 }}
                        className="break-inside-avoid relative group rounded-2xl overflow-hidden shadow-lg border border-white/5"
                    >
                        {item.type === 'image' ? (
                            <img
                                src={item.src}
                                alt="Memory"
                                className="w-full h-auto grayscale group-hover:grayscale-0 transition-all duration-500 scale-100 group-hover:scale-105"
                                loading="lazy"
                            />
                        ) : (
                            <video
                                src={item.src}
                                className="w-full h-auto grayscale group-hover:grayscale-0 transition-all duration-500"
                                autoPlay
                                muted
                                loop
                                playsInline
                            />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                            <span className="text-white text-xs font-light tracking-widest uppercase">Relive Moment</span>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default MediaPourGrid;
