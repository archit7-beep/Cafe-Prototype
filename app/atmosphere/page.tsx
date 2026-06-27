'use client';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

function Marquee({ items }: { items: string[] }) {
    return (
        <div className="overflow-hidden py-4 md:py-5 bg-surface-low">
            <div className="flex whitespace-nowrap" style={{ animation: 'marquee 25s linear infinite' }}>
                {[...items, ...items].map((item, i) => (
                    <span key={i} className="mx-6 md:mx-8 text-[9px] md:text-[10px] uppercase tracking-luxury text-on-surface-variant/15 font-medium flex items-center gap-6 md:gap-8">
                        {item}
                        <span className="w-1 h-1 bg-gold-400/20 rotate-45" />
                    </span>
                ))}
            </div>
        </div>
    );
}

export default function AtmospherePage() {
    return (
        <main className="bg-surface min-h-screen text-on-surface">
            <Navbar />

            {/* Hero Section */}
            <section className="relative h-[80vh] md:h-screen flex items-center justify-center overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: "url('/images/coffee_shop.png')" }}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-surface/60 via-surface/30 to-surface" />

                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.3 }}
                    className="relative z-10 text-center px-5 md:px-6 max-w-3xl mt-12 md:mt-0"
                >
                    <p className="text-[10px] md:text-[11px] uppercase tracking-luxury text-gold-400/50 font-medium mb-4 md:mb-6">The Experience</p>
                    <h1 className="text-4xl md:text-7xl font-serif text-gradient-gold leading-tight italic mb-6 md:mb-8">
                        where craft<br />meets calm
                    </h1>
                    <p className="text-on-surface-variant/40 text-base md:text-lg font-light max-w-lg mx-auto leading-relaxed">
                        Step into a world where every detail has been considered — from the grain of the wood to the aroma in the air.
                    </p>
                </motion.div>

                {/* Scroll indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5 }}
                    className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 md:gap-3"
                >
                    <span className="text-[8px] md:text-[9px] uppercase tracking-luxury text-on-surface-variant/15">Scroll</span>
                    <div className="w-px h-8 md:h-10 bg-gradient-to-b from-gold-400/30 to-transparent" />
                </motion.div>
            </section>

            <Marquee items={['Atmosphere', 'Craftsmanship', 'Ambience', 'Ritual', 'Precision', 'Heritage']} />

            {/* The Space Section */}
            <section className="py-20 md:py-36 px-5 md:px-8">
                <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-12 md:gap-20 items-center">
                    {/* Image — takes 3/5 width (asymmetric) */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="relative aspect-[4/5] rounded-2xl overflow-hidden group md:col-span-3 order-2 md:order-1"
                    >
                        <div
                            className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
                            style={{ backgroundImage: "url('/images/atmosphere-interior.png')" }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-surface/90 to-transparent" />

                        {/* Editorial corner borders */}
                        <div className="absolute top-6 left-6 md:top-8 md:left-8 w-12 h-12 md:w-16 md:h-16 border-t border-l border-gold-400/20" />
                        <div className="absolute bottom-6 right-6 md:bottom-8 md:right-8 w-12 h-12 md:w-16 md:h-16 border-b border-r border-gold-400/20" />
                    </motion.div>

                    {/* Text — takes 2/5 width */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="md:col-span-2 order-1 md:order-2 mb-8 md:mb-0"
                    >
                        <p className="text-[10px] md:text-[11px] uppercase tracking-luxury text-gold-400/50 font-medium mb-3">The Space</p>
                        <h2 className="text-3xl md:text-5xl font-serif text-on-surface mb-6 md:mb-8 leading-tight italic">Designed For<br />The Senses</h2>
                        <p className="text-on-surface-variant/40 text-sm md:text-base leading-relaxed mb-8 md:mb-12">
                            Our interiors draw from Japanese minimalism and Parisian elegance — natural stone, blackened oak, and hand-finished copper surfaces. The lighting shifts from dawn warmth to evening intimacy, echoing the rhythm of the day.
                        </p>
                        <div className="grid grid-cols-2 gap-4 md:gap-6">
                            {[
                                { val: '5.2m', label: 'Ceiling Height' },
                                { val: '38', label: 'Seats' },
                                { val: '16mm', label: 'Oak Thickness' },
                                { val: '240V', label: 'Brew Power' },
                            ].map((stat, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 15 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className="bg-surface-low p-4 rounded-xl"
                                >
                                    <div className="text-gradient-gold text-xl md:text-2xl font-serif font-bold">{stat.val}</div>
                                    <div className="text-on-surface-variant/25 text-[9px] md:text-[10px] uppercase tracking-luxury font-medium mt-1">{stat.label}</div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* The Craft Section */}
            <section className="relative py-20 md:py-36 px-5 md:px-8 overflow-hidden">
                <div className="absolute inset-0 bg-cover bg-center opacity-[0.06]"
                    style={{ backgroundImage: "url('/images/roastery_bg.png')" }} />
                <div className="absolute inset-0 bg-gradient-to-b from-surface via-transparent to-surface" />

                <div className="max-w-4xl mx-auto relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16 md:mb-24"
                    >
                        <div className="diamond-ornament mb-6 md:mb-8">
                            <span className="w-1.5 h-1.5 md:w-2 md:h-2 bg-gold-400/30 rotate-45 block" />
                        </div>
                        <p className="text-[10px] md:text-[11px] uppercase tracking-luxury text-gold-400/50 font-medium mb-3 md:mb-4">Behind the Scenes</p>
                        <h2 className="text-3xl md:text-6xl font-serif text-gradient-gold italic">The Craft</h2>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[
                            { title: 'Source', desc: 'Direct relationships with 23 farms across Ethiopia, Colombia, and Guatemala. Every bean is traceable to its exact lot.', icon: '01' },
                            { title: 'Roast', desc: 'Small-batch roasting on a Loring S35 — profile-controlled to ±0.5°C precision. Each origin receives its own curve.', icon: '02' },
                            { title: 'Serve', desc: 'Extracted at precisely 93°C with 9 bars of pressure. Water filtered through a 5-stage mineralization system.', icon: '03' },
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.15 }}
                                className="bg-surface-high rounded-2xl p-6 md:p-8 transition-all duration-500 group hover:bg-surface-highest"
                            >
                                <span className="text-gradient-gold text-3xl md:text-4xl font-serif font-bold mb-4 block group-hover:scale-110 transition-transform origin-left">{item.icon}</span>
                                <h3 className="text-on-surface text-lg md:text-xl font-serif mb-2 md:mb-3">{item.title}</h3>
                                <p className="text-on-surface-variant/35 text-xs md:text-sm leading-relaxed">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <Marquee items={['Precision Roasting', 'Single Origin', 'Ethically Sourced', 'Small Batch', 'Hand Crafted']} />

            {/* Quote Section */}
            <section className="py-20 md:py-36 px-5 md:px-8">
                <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="max-w-3xl mx-auto text-center"
                >
                    <div className="diamond-ornament mb-8 md:mb-10">
                        <span className="w-1.5 h-1.5 md:w-2 md:h-2 bg-gold-400/30 rotate-45 block" />
                    </div>
                    <blockquote className="text-2xl md:text-4xl font-serif text-on-surface/70 leading-snug italic mb-6 md:mb-8">
                        &ldquo;Coffee is the last legal drug we have. It should be treated with the respect it deserves.&rdquo;
                    </blockquote>
                    <p className="text-[10px] md:text-[11px] uppercase tracking-luxury text-gold-400/30 font-bold">— The Founders</p>
                </motion.div>
            </section>

            <Footer />
        </main>
    );
}
