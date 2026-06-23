import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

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

const cards = [
    { id: 1, src: '/pics/img8.jpeg', title: 'A Moment in Time', rotation: -5 },
    { id: 2, src: '/pics/img9.jpeg', title: 'Smiles & Sunshine', rotation: 3 },
    { id: 3, src: '/pics/img10.jpeg', title: 'The Best Days', rotation: -2 },
    { id: 4, src: '/pics/img11.jpeg', title: 'Infinite Joy', rotation: 6 },
    { id: 5, src: '/pics/WhatsApp Image 2026-06-23 at 8.jpeg', title: 'Cherished Memories', rotation: -4 },
];

const PolaroidGallery = () => {
    const [bgIndex, setBgIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setBgIndex((prev) => (prev + 1) % allImages.length);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section className="relative min-h-[150vh] w-full bg-[#020617] py-20 overflow-hidden">
            {/* Smooth Slideshow Background */}
            <div className="sticky top-0 h-screen w-full overflow-hidden">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={bgIndex}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.2 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 2 }}
                        className="absolute inset-0 bg-contain bg-center bg-no-repeat"
                        style={{ backgroundImage: `url('${allImages[bgIndex]}')` }}
                    />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-b from-[#020617] via-transparent to-[#020617]" />
            </div>

            {/* Foreground: Interactive Card Deck */}
            <div className="relative z-10 -mt-[100vh] flex flex-col items-center justify-center min-h-screen px-4">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-6xl font-serif text-white mb-4">Our Memories</h2>
                    <p className="text-white/40 uppercase tracking-[0.4em] text-xs">Drag, Interact, and Relive</p>
                </div>

                <div className="relative w-full max-w-4xl h-[500px] flex items-center justify-center">
                    {cards.map((card, index) => (
                        <motion.div
                            key={card.id}
                            drag
                            dragConstraints={{ left: -200, right: 200, top: -200, bottom: 200 }}
                            whileHover={{ scale: 1.05, zIndex: 50, rotate: 0 }}
                            whileDrag={{ scale: 1.1, zIndex: 100 }}
                            initial={{ opacity: 0, scale: 0.8, rotate: card.rotation }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ type: "spring", stiffness: 260, damping: 20 }}
                            className="absolute bg-white p-3 pb-10 shadow-2xl cursor-grab active:cursor-grabbing w-[200px] md:w-[280px]"
                            style={{
                                left: `${(index - 2) * 50}px`,
                                top: `${(index % 2 === 0 ? 20 : -20)}px`
                            }}
                        >
                            <div className="relative w-full aspect-[4/5] bg-gray-100 overflow-hidden mb-4">
                                <img
                                    src={card.src}
                                    alt={card.title}
                                    className="w-full h-full object-cover select-none pointer-events-none"
                                />
                            </div>
                            <p className="font-handwriting text-gray-800 text-lg md:text-xl text-center">
                                {card.title}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PolaroidGallery;
