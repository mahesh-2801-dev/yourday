import React, { Suspense } from 'react';
import GardenIntro from './components/GardenIntro';
import PolaroidGallery from './components/PolaroidGallery';
import MemoryTree from './components/MemoryTree';
import MediaPourGrid from './components/MediaPourGrid';
import NightSkyFinale from './components/NightSkyFinale';

function App() {
    return (
        <main className="relative w-full overflow-x-hidden bg-[#020617] selection:bg-pink-300/30 selection:text-pink-100">
            <Suspense fallback={
                <div className="h-screen w-full bg-[#020617] flex items-center justify-center">
                    <div className="flex flex-col items-center gap-4">
                        <div className="w-10 h-10 rounded-full border-2 border-pink-400 border-t-transparent animate-spin" />
                        <p className="text-white/30 text-xs tracking-[0.5em] uppercase">Preparing something beautiful…</p>
                    </div>
                </div>
            }>
                {/* 1. Hero — Lush Garden */}
                <GardenIntro />

                {/* 2. Interactive Polaroid Deck over Slideshow */}
                <PolaroidGallery />

                {/* 3. Memory Tree */}
                <MemoryTree />

                {/* 4. Media Pour Grid (Masonry) */}
                <MediaPourGrid />

                {/* 5. Night Sky Finale */}
                <NightSkyFinale />
            </Suspense>

            <footer className="py-10 bg-[#020617] text-center border-t border-white/5">
                <p className="text-[10px] uppercase tracking-[0.7em] text-white/10">Kisaa's Birthday • 2026 • Made with 💕</p>
            </footer>
        </main>
    );
}

export default App;
