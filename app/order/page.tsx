'use client';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { products } from '@/data/products';
import { ShoppingBag, Plus, Minus } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function OrderPage() {
    return (
        <main className="bg-surface min-h-screen">
            <Navbar />

            <div className="pt-28 md:pt-36 pb-16 md:pb-28 px-5 md:px-8 max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16 md:mb-24 mt-4 md:mt-0"
                >
                    <p className="text-[10px] md:text-[11px] uppercase tracking-luxury text-on-surface-variant/50 font-medium mb-4 md:mb-5">Small Batch · Ethically Sourced · Impeccably Roasted</p>
                    <h1 className="text-4xl md:text-7xl font-serif text-gradient-gold mb-4 md:mb-6">The Collection</h1>

                    {/* Diamond Ornament */}
                    <div className="diamond-ornament mt-6 md:mt-8">
                        <span className="w-1.5 h-1.5 md:w-2 md:h-2 bg-gold-400/40 rotate-45 block" />
                    </div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
                    {products.map((product, i) => (
                        <ProductCard key={product.id} product={product} index={i} />
                    ))}
                </div>
            </div>

            <Footer />
        </main>
    );
}

function ProductCard({ product, index }: { product: any, index: number }) {
    const { addToCart, items, decreaseQuantity } = useCart();
    const cartItem = items.find(item => item.id === product.id);

    return (
        <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: index * 0.12, duration: 0.6 }}
            whileHover={{ y: -6, transition: { duration: 0.4 } }}
            className="group relative bg-surface-low rounded-2xl overflow-hidden transition-all duration-700 hover:shadow-[0_40px_80px_-10px_rgba(0,0,0,0.5)]"
        >
            {/* Image Section — full-bleed */}
            <div className="h-64 md:h-80 overflow-hidden relative">
                <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
                    style={{ backgroundImage: `url('${product.detailsSection.imageSrc}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-low via-[#151312]/20 to-transparent" />

                {/* Origin Badge */}
                <div className="absolute top-4 left-4">
                    <span className="text-[8px] md:text-[9px] uppercase tracking-luxury bg-surface/70 backdrop-blur-sm text-on-surface-variant px-2.5 md:px-3 py-1.5 rounded-full font-medium">
                        {product.stats.find((s: any) => s.label === 'Origin')?.val || 'Blend'}
                    </span>
                </div>

                {/* Weight Badge */}
                <div className="absolute top-4 right-4">
                    <span className="text-[8px] md:text-[9px] uppercase tracking-luxury bg-gold-400/10 backdrop-blur-sm text-gold-400 px-2.5 md:px-3 py-1.5 rounded-full font-bold">
                        {product.buyNowSection.unit}
                    </span>
                </div>
            </div>

            {/* Content */}
            <div className="p-6 md:p-8 relative">
                <div className="flex justify-between items-start mb-2">
                    <div>
                        <h3 className="text-lg md:text-xl font-serif text-on-surface mb-0.5">{product.name}</h3>
                        <p className="text-gold-400/60 text-[9px] md:text-[10px] uppercase tracking-luxury font-bold">{product.subName}</p>
                    </div>
                    <div className="flex flex-col gap-1.5 items-end">
                        {product.buyNowSection.processingParams.slice(0, 2).map((param: string, i: number) => (
                            <span key={i} className="text-[8px] md:text-[9px] uppercase tracking-luxury text-on-surface-variant/30 bg-surface-high/50 px-2.5 py-0.5 rounded-full">
                                {param}
                            </span>
                        ))}
                    </div>
                </div>

                <p className="text-on-surface-variant/40 text-xs md:text-sm mb-8 md:mb-10 min-h-[40px] md:min-h-[48px] line-clamp-2 leading-relaxed mt-3">{product.description}</p>

                <div className="flex items-center justify-between">
                    <span className="text-2xl md:text-3xl text-on-surface font-bold font-serif">{product.price}</span>

                    {cartItem ? (
                        <div className="flex items-center gap-3 bg-surface-high rounded-xl px-3 md:px-4 py-2 ghost-border min-w-[100px] md:min-w-[120px] justify-between">
                            <button
                                onClick={(e) => { e.stopPropagation(); decreaseQuantity(product.id); }}
                                className="text-on-surface-variant hover:text-gold-400 transition-colors w-5 md:w-6 h-5 md:h-6 flex items-center justify-center"
                            >
                                <Minus size={14} strokeWidth={1.5} />
                            </button>
                            <span className="text-on-surface font-bold text-sm md:text-base">{cartItem.quantity}</span>
                            <button
                                onClick={(e) => { e.stopPropagation(); addToCart(product, false); }}
                                className="text-on-surface-variant hover:text-gold-400 transition-colors w-5 md:w-6 h-5 md:h-6 flex items-center justify-center"
                            >
                                <Plus size={14} strokeWidth={1.5} />
                            </button>
                        </div>
                    ) : (
                        <button
                            onClick={() => addToCart(product)}
                            className="p-3 md:p-3.5 rounded-xl transition-all duration-300 bg-gold-400 hover:bg-gold-bright text-[#151312] hover:scale-105 glow-gold group/btn"
                        >
                            <ShoppingBag size={16} strokeWidth={2} className="md:w-[18px] md:h-[18px] group-hover/btn:rotate-[-8deg] transition-transform" />
                        </button>
                    )}
                </div>
            </div>
        </motion.div>
    );
}
