'use client';
import { useRef, useEffect, useState } from 'react';
import { useScroll, useTransform, motion } from 'framer-motion';

interface Props {
    folderPath: string; // e.g. "/images"
    numFrames: number;  // e.g. 147
}

export default function ProductBottleScroll({ folderPath, numFrames }: Props) {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [loaded, setLoaded] = useState(false);
    const [scrollFinished, setScrollFinished] = useState(false);

    // Scroll progress for the entire container
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    // Map scroll (0 to 1) to Frame Index (0 to numFrames - 1)
    const frameIndex = useTransform(scrollYProgress, [0, 1], [0, numFrames - 1]);

    // Check for hash navigation on mount
    useEffect(() => {
        if (window.location.hash === '#menu') {
            setScrollFinished(true);
            // Small timeout to allow render, then scroll
            setTimeout(() => {
                const menuElement = document.getElementById('menu');
                if (menuElement) {
                    menuElement.scrollIntoView({ behavior: 'smooth' });
                }
            }, 100);
        }
    }, []);

    // 1. Preload Images
    useEffect(() => {
        let isCancelled = false;
        const loadImages = async () => {
            const promises = [];
            for (let i = 1; i <= numFrames; i++) {
                promises.push(new Promise<HTMLImageElement>((resolve) => {
                    const img = new Image();
                    const filename = `frame-${i.toString().padStart(3, '0')}.jpg`;
                    img.src = `${folderPath}/${filename}`;
                    img.onload = () => resolve(img);
                    img.onerror = () => resolve(img);
                }));
            }
            const loadedImages = await Promise.all(promises);
            if (!isCancelled) {
                setImages(loadedImages);
                setLoaded(true);
            }
        };
        loadImages();
        return () => { isCancelled = true; };
    }, [folderPath, numFrames]);

    // 2. Render Canvas
    useEffect(() => {
        const render = () => {
            if (!loaded || !canvasRef.current || images.length === 0) return;

            const ctx = canvasRef.current.getContext('2d');
            if (!ctx) return;

            // Current Frame
            const idx = Math.floor(frameIndex.get());
            const safeIdx = Math.min(Math.max(idx, 0), numFrames - 1);
            const img = images[safeIdx];

            if (!img) return;

            // Responsive Draw
            canvasRef.current.width = window.innerWidth;
            canvasRef.current.height = window.innerHeight;

            const canvasRatio = canvasRef.current.width / canvasRef.current.height;
            const imgRatio = img.width / img.height;

            let drawWidth, drawHeight, offsetX, offsetY;

            // COVER FIT
            if (imgRatio > canvasRatio) {
                drawHeight = canvasRef.current.height;
                drawWidth = drawHeight * imgRatio;
                offsetY = 0;
                offsetX = (canvasRef.current.width - drawWidth) / 2;
            } else {
                drawWidth = canvasRef.current.width;
                drawHeight = drawWidth / imgRatio;
                offsetX = 0;
                offsetY = (canvasRef.current.height - drawHeight) / 2;
            }

            ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
            ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);

            requestAnimationFrame(render);
        };

        const unsubscribe = frameIndex.on("change", (latest) => {
            if (latest >= numFrames - 5) {
                setScrollFinished(true);
            } else {
                setScrollFinished(false);
            }
        });

        // Start loop
        const rAF = requestAnimationFrame(render);

        return () => {
            cancelAnimationFrame(rAF);
            unsubscribe();
        }
    }, [loaded, images, frameIndex, numFrames, setScrollFinished]);

    const handleDiscoverClick = () => {
        window.scrollBy({ top: window.innerHeight, behavior: 'smooth' });
    };

    return (
        <div ref={containerRef} className="relative h-[400vh] w-full bg-black">
            <div className="sticky top-0 h-screen w-full overflow-hidden">
                <canvas ref={canvasRef} className="block w-full h-full object-cover" />

                {/* Cinematic Grain/Overlay */}
                <div className="absolute inset-0 pointer-events-none opacity-20 bg-noise mix-blend-overlay"></div>
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black via-transparent to-transparent opacity-80"></div>

                {/* Intro Text (Fades out on Scroll) */}
                <motion.div
                    style={{ opacity: useTransform(scrollYProgress, [0, 0.1], [1, 0]) }}
                    className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
                >
                    <div className="text-center z-10 px-4">
                        <h1 className="text-black text-5xl sm:text-7xl md:text-9xl font-serif tracking-widest font-bold mb-6 md:mb-8 opacity-100"
                            style={{ textShadow: '3px 3px 0 #fff, -3px 3px 0 #fff, -3px -3px 0 #fff, 3px -3px 0 #fff, 0 5px 15px rgba(0,0,0,0.3)' }}
                        >
                            THE RITUAL
                        </h1>
                        <div className="inline-block">
                            <button
                                onClick={handleDiscoverClick}
                                className="text-[#151312] text-xs sm:text-sm md:text-base uppercase tracking-[0.2em] font-extrabold bg-gold-400 hover:bg-gold-bright px-6 sm:px-10 py-3 sm:py-4 rounded-full shadow-[0_10px_30px_rgba(212,175,55,0.3)] hover:scale-105 transition-transform cursor-pointer glow-gold"
                            >
                                Scroll to Brew
                            </button>
                        </div>
                    </div>
                </motion.div>

                {/* Completion Button (Appears at end) */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: scrollFinished ? 1 : 0, y: scrollFinished ? 0 : 50 }}
                    transition={{ duration: 0.8 }}
                    className="absolute bottom-12 left-0 w-full flex justify-center z-20 pointer-events-auto px-4"
                >
                    <button
                        onClick={handleDiscoverClick}
                        disabled={!scrollFinished}
                        className="bg-gold-400 hover:bg-gold-bright text-[#151312] px-8 sm:px-12 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg uppercase tracking-widest transition-all transform hover:scale-105 glow-gold"
                    >
                        Discover Collection
                    </button>
                </motion.div>

                {/* Skip Intro Button */}
                <motion.button
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2, duration: 1 }}
                    onClick={handleDiscoverClick}
                    className="absolute bottom-5 right-4 sm:bottom-8 sm:right-8 z-50 text-white/50 text-xs uppercase tracking-widest hover:text-white transition-colors border-b border-transparent hover:border-white pb-1"
                >
                    Skip Intro
                </motion.button>
            </div>
        </div>
    );
}
