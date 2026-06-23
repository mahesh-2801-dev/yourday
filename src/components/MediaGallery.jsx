import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const mediaItems = [
    { type: 'video', src: '/vide/video.mp4', title: 'Special Moment' },
    { type: 'image', src: '/pics/img8.jpeg', title: 'Smile' },
    { type: 'image', src: '/pics/img10.jpeg', title: 'Sunshine' },
    { type: 'video', src: '/vide/video2.mp4', title: 'Adventure' },
    { type: 'image', src: '/pics/img11.jpeg', title: 'Together' },
    { type: 'image', src: '/pics/img13.jpeg', title: 'Laughter' },
    { type: 'image', src: '/pics/img14.jpeg', title: 'Joy' },
    { type: 'image', src: '/pics/img15.jpeg', title: 'Peace' },
];

const MediaGallery = () => {
    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-4">
                <header className="mb-16 text-center">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-serif font-bold text-gray-900"
                    >
                        A Glimpse into <span className="text-accent">Our World</span>
                    </motion.h2>
                    <div className="mt-4 h-1 w-20 bg-accent/30 mx-auto rounded-full" />
                </header>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {mediaItems.map((item, index) => (
                        <MediaCard key={index} item={item} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

const MediaCard = ({ item, index }) => {
    const [isHovered, setIsHovered] = useState(false);
    const videoRef = useRef(null);

    const handleMouseEnter = () => {
        setIsHovered(true);
        if (item.type === 'video' && videoRef.current) {
            videoRef.current.play().catch(e => console.log("Autoplay blocked", e));
        }
    };

    const handleMouseLeave = () => {
        setIsHovered(false);
        if (item.type === 'video' && videoRef.current) {
            videoRef.current.pause();
            videoRef.current.currentTime = 0;
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: (index % 4) * 0.1 }}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="relative aspect-square overflow-hidden rounded-xl bg-gray-100 shadow-lg group cursor-pointer"
        >
            {item.type === 'image' ? (
                <img
                    src={item.src}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
            ) : (
                <video
                    ref={videoRef}
                    src={item.src}
                    muted
                    loop
                    playsInline
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
            )}

            {/* Overlay */}
            <div className={`absolute inset-0 bg-black/40 flex items-end p-6 transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
                <div>
                    <p className="text-white font-medium tracking-wider uppercase text-xs">{item.type}</p>
                    <h3 className="text-white text-xl font-bold">{item.title}</h3>
                </div>
                {item.type === 'video' && !isHovered && (
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-md p-4 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                        <svg className="w-8 h-8 text-white fill-current" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                    </div>
                )}
            </div>
        </motion.div>
    );
};

export default MediaGallery;
