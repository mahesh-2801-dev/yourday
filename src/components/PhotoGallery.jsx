import React from 'react';
import { motion } from 'framer-motion';

const photos = [
    { id: 1, url: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=2070', caption: 'The Beginning' },
    { id: 2, url: 'https://images.unsplash.com/photo-1530103043960-ef38714abb15?q=80&w=2070', caption: 'Golden Hour' },
    { id: 3, url: 'https://images.unsplash.com/photo-1496337589254-7e19d01ced44?q=80&w=2070', caption: 'Laughs & Vibes' },
    { id: 4, url: 'https://images.unsplash.com/photo-1464349153735-7db50ed83c84?q=80&w=1964', caption: 'Forever Friends' },
];

const PhotoGallery = () => {
    return (
        <section className="relative py-24">
            <div className="container mx-auto px-4 text-center">
                <motion.h2
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="mb-16 text-4xl font-bold tracking-tight text-accent"
                >
                    Our Favorite Memories
                </motion.h2>

                <div className="relative flex h-[600px] items-center justify-center">
                    {photos.map((photo, index) => (
                        <motion.div
                            key={photo.id}
                            drag
                            dragConstraints={{ left: -100, right: 100, top: -100, bottom: 100 }}
                            whileHover={{ scale: 1.05, rotate: 0, zIndex: 50 }}
                            initial={{
                                rotate: (index - 1.5) * 15,
                                x: (index - 1.5) * 50,
                                opacity: 0,
                                y: 50
                            }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ type: 'spring', stiffness: 100 }}
                            className="absolute w-64 cursor-grab bg-white p-4 shadow-2xl active:cursor-grabbing"
                        >
                            <div className="relative mb-4 aspect-square overflow-hidden bg-gray-200">
                                {/* 
                  INSERT KISAA PICTURE {photo.id} HERE 
                  Replace the URL below for specific memories
                */}
                                <img
                                    src={photo.url}
                                    alt={photo.caption}
                                    className="h-full w-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                                />
                            </div>
                            <p className="font-serif text-xl italic text-gray-800">{photo.caption}</p>
                        </motion.div>
                    ))}
                </div>

                <p className="mt-8 text-white/40 italic">Try dragging the photos around!</p>
            </div>
        </section>
    );
};

export default PhotoGallery;
