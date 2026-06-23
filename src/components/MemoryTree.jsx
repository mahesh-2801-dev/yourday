import React from 'react';
import { motion } from 'framer-motion';

const allImages = [
    '/pics/WhatsApp Image 2026-06-23 at 7.57.59 PM.jpeg',
    '/pics/WhatsApp Image 2026-06-23 at 7.58.10 PM.jpeg',
    '/pics/WhatsApp Image 2026-06-23 at 8.26.22 PM.jpeg',
    '/pics/WhatsApp Image 2026-06-23 at 8.26.24 PM.jpeg',
    '/pics/WhatsApp Image 2026-06-23 at 8.26.jpeg',
    '/pics/WhatsApp Image 2026-06-23 at 8.31.35 PM.jpeg',
    '/pics/WhatsApp Image 2026-06-23 at 8.jpeg',
    '/pics/WhatsApp Image 2026-06-23.jpeg',
    '/pics/img10.jpeg',
    '/pics/img11.jpeg',
    '/pics/img13.jpeg',
    '/pics/img14.jpeg',
    '/pics/img15.jpeg',
    '/pics/img16.jpeg',
    '/pics/img17.jpeg',
    '/pics/img18.jpeg',
    '/pics/img19.jpeg',
    '/pics/img2.jpeg',
    '/pics/img20.jpeg',
    '/pics/img24.jpeg',
    '/pics/img3.jpeg',
    '/pics/img4.jpeg',
    '/pics/img5.jpeg',
    '/pics/img6.jpeg',
    '/pics/img7.jpeg',
    '/pics/img8.jpeg',
    '/pics/img9.jpeg',
];

const MemoryTree = () => {
    return (
        <section className="relative min-h-screen w-full bg-[#020617] py-20 overflow-hidden flex flex-col items-center justify-center">
            <h2 className="text-4xl md:text-6xl font-serif text-white mb-16 z-10 text-center px-4">Our Memory Tree</h2>

            <div className="relative w-full max-w-5xl aspect-[4/3] flex items-center justify-center">
                {/* Simplified Tree Illustration using CSS Shapes/SVG */}
                <svg className="absolute w-full h-full opacity-20" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
                    <path d="M50 85 L50 40 M50 50 L30 30 M50 55 L70 35 M50 60 L20 45 M50 65 L80 50" stroke="white" strokeWidth="2" strokeLinecap="round" fill="none" />
                    <circle cx="50" cy="30" r="15" fill="none" stroke="white" strokeWidth="1" strokeDasharray="2 4" />
                </svg>

                {/* Hanging Polaroids */}
                <div className="absolute inset-0 flex flex-wrap items-center justify-center gap-4 md:gap-8 px-10">
                    {allImages.slice(0, 15).map((src, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: -20, rotate: index % 2 === 0 ? -10 : 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ delay: index * 0.1, duration: 0.8, ease: "easeOut" }}
                            className="relative w-16 md:w-24 p-1 bg-white shadow-xl origin-top flex-shrink-0"
                            style={{
                                marginTop: Math.sin(index) * 20 + 'px',
                                marginLeft: Math.cos(index) * 10 + 'px'
                            }}
                        >
                            <motion.div
                                animate={{ rotate: [index % 2 === 0 ? -5 : 5, index % 2 === 0 ? 5 : -5] }}
                                transition={{ repeat: Infinity, duration: 3 + (index % 5), ease: "easeInOut", repeatType: "mirror" }}
                                className="w-full"
                            >
                                <div className="w-full aspect-square bg-gray-200 overflow-hidden mb-0.5">
                                    <img src={src} alt="Memory" className="w-full h-full object-cover" />
                                </div>
                            </motion.div>
                            <div className="w-full h-[15px] bg-gray-400/20 absolute -top-[15px] left-1/2 -translate-x-1/2" style={{ width: '1px' }}></div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <p className="mt-16 text-white/50 italic font-handwriting text-xl px-4 text-center">
                Rooted in love, blooming with every moment we share.
            </p>
        </section>
    );
};

export default MemoryTree;
