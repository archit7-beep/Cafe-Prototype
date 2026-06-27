'use client';
import { Product } from '@/data/products';
import { motion } from 'framer-motion';

export default function ProductDetails({ product }: { product: Product }) {
    return (
        <section className="relative z-10 bg-surface py-20 md:py-36 px-5 md:px-8 overflow-hidden">
            {/* Asymmetric grid: 2/5 text + 3/5 image — stacks on mobile */}
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-12 md:gap-20 items-center">

                {/* Left: Text Info */}
                <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="md:col-span-2"
                >
                    <p className="text-[11px] uppercase tracking-luxury text-gold-400/50 font-medium mb-3">The Blend</p>
                    <h3 className="text-gold-400 font-serif text-xl md:text-2xl mb-3 italic">{product.name}</h3>
                    <h2 className="text-3xl md:text-5xl text-on-surface font-bold mb-6 md:mb-8 leading-tight">{product.detailsSection.title}</h2>
                    <p className="text-on-surface-variant/40 text-sm md:text-base leading-relaxed mb-10 md:mb-12">
                        {product.detailsSection.description}
                    </p>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-3 md:gap-4 bg-surface-low p-4 md:p-6 rounded-xl">
                        {product.stats.map((stat, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <div className="text-gradient-gold text-xl md:text-3xl font-serif font-bold mb-1.5">{stat.val}</div>
                                <div className="text-on-surface-variant/25 text-[9px] md:text-[10px] uppercase tracking-luxury font-medium">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Right: Image */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="relative aspect-square rounded-2xl overflow-hidden bg-surface-low group md:col-span-3 ambient-shadow"
                    style={{ animation: 'float 6s ease-in-out infinite' }}
                >
                    <img
                        src={product.detailsSection.imageSrc}
                        alt={product.detailsSection.imageAlt}
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent opacity-70" />

                    {/* Editorial corner accents */}
                    <div className="absolute top-6 left-6 w-12 h-12 border-t border-l border-gold-400/15" />
                    <div className="absolute bottom-6 right-6 w-12 h-12 border-b border-r border-gold-400/15" />

                    <div className="absolute bottom-6 left-6 right-6 md:bottom-8 md:left-8 md:right-8">
                        <p className="text-gold-400/50 uppercase tracking-luxury text-[10px] font-bold mb-2">The Texture</p>
                        <p className="text-on-surface/80 text-base md:text-lg font-serif italic">&ldquo;{product.description}&rdquo;</p>
                    </div>
                </motion.div>

            </div>

            {/* Freshness Section */}
            <div className="max-w-3xl mx-auto mt-20 md:mt-32 text-center px-2">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <div className="diamond-ornament mb-8">
                        <span className="w-1.5 h-1.5 bg-gold-400/40 rotate-45 block" />
                    </div>
                    <h3 className="text-gold-400 font-serif text-lg md:text-xl mb-4 italic">
                        {product.freshnessSection.title}
                    </h3>
                </motion.div>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.15 }}
                    className="text-on-surface/70 text-xl md:text-3xl font-light leading-snug"
                >
                    &ldquo;{product.freshnessSection.description}&rdquo;
                </motion.p>
            </div>
        </section>
    );
}
