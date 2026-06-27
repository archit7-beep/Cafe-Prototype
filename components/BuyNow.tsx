'use client';
import { Product } from '@/data/products';
import { motion } from 'framer-motion';
import { Check, ShoppingBag, Truck, Shield, Coffee, Plus, Minus } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function BuyNow({ product }: { product: Product }) {
    const { addToCart, items, decreaseQuantity } = useCart();
    const cartItem = items.find(item => item.id === product.id);

    return (
        <section className="relative z-10 bg-surface py-16 md:py-28 px-5 md:px-8">
            <div className="max-w-5xl mx-auto bg-surface-low rounded-2xl overflow-hidden ambient-shadow relative">
                <div className="absolute inset-0 bg-gradient-to-r from-gold-400/[0.02] to-transparent pointer-events-none" />

                <div className="grid grid-cols-1 md:grid-cols-2">
                    {/* Left: Pitch */}
                    <div className="p-8 md:p-14 flex flex-col justify-center">
                        <p className="text-[11px] uppercase tracking-luxury text-gold-400/50 font-medium mb-3">Invest in Your Ritual</p>
                        <h2 className="text-2xl md:text-4xl text-on-surface font-bold mb-6 md:mb-8 leading-tight">Every Cup, A Ceremony.</h2>

                        <div className="space-y-3 mb-8 md:mb-10">
                            {product.buyNowSection.processingParams.map((param, i) => (
                                <div key={i} className="flex items-center gap-3 text-on-surface-variant/50">
                                    <span className="bg-gold-400/10 p-1.5 rounded-lg text-gold-400 flex-shrink-0">
                                        <Check size={12} strokeWidth={1.5} />
                                    </span>
                                    <span className="text-sm font-medium">{param}</span>
                                </div>
                            ))}
                        </div>

                        {/* Trust Badges */}
                        <div className="grid grid-cols-3 gap-2 md:gap-3">
                            {[
                                { icon: Truck, label: 'Free Shipping' },
                                { icon: Coffee, label: 'Roasted Fresh' },
                                { icon: Shield, label: 'Guaranteed' },
                            ].map(({ icon: Icon, label }, i) => (
                                <div key={i} className="flex flex-col items-center gap-2 p-2 md:p-3 bg-surface-high/40 rounded-xl">
                                    <Icon size={14} strokeWidth={1.5} className="text-gold-400/40" />
                                    <span className="text-[8px] md:text-[9px] uppercase tracking-luxury text-on-surface-variant/25 font-medium text-center">{label}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right: Action */}
                    <div className="bg-surface-mid p-8 md:p-14 flex flex-col justify-center items-center text-center border-t md:border-t-0 md:border-l border-white/[0.04]">
                        <h3 className="text-lg md:text-xl text-on-surface font-serif italic mb-2">{product.name}</h3>
                        <p className="text-gradient-gold text-4xl md:text-5xl font-bold mb-1.5">{product.buyNowSection.price}</p>
                        <p className="text-on-surface-variant/25 text-sm mb-8 md:mb-10">{product.buyNowSection.unit}</p>

                        {cartItem ? (
                            <div className="w-full flex items-center justify-center gap-6 bg-surface-high/50 rounded-xl py-4 px-6">
                                <button
                                    onClick={() => decreaseQuantity(product.id)}
                                    className="w-10 h-10 rounded-full bg-surface-highest/50 hover:bg-gold-400/20 text-on-surface-variant hover:text-gold-400 transition-all flex items-center justify-center"
                                >
                                    <Minus size={16} strokeWidth={1.5} />
                                </button>
                                <span className="text-on-surface font-bold text-xl w-8 text-center">{cartItem.quantity}</span>
                                <button
                                    onClick={() => addToCart(product, false)}
                                    className="w-10 h-10 rounded-full bg-surface-highest/50 hover:bg-gold-400/20 text-on-surface-variant hover:text-gold-400 transition-all flex items-center justify-center"
                                >
                                    <Plus size={16} strokeWidth={1.5} />
                                </button>
                            </div>
                        ) : (
                            <button
                                onClick={() => addToCart(product)}
                                className="shimmer w-full font-bold py-4 rounded-full transition-all duration-300 flex justify-center items-center gap-2 group bg-gold-400 hover:bg-gold-bright text-[#151312] glow-gold"
                            >
                                <span className="text-sm uppercase tracking-luxury">Add to Cart</span>
                                <ShoppingBag size={18} strokeWidth={2} className="group-hover:scale-110 group-hover:rotate-[-5deg] transition-transform" />
                            </button>
                        )}

                        <p className="mt-5 text-on-surface-variant/15 text-xs">{product.buyNowSection.returnPolicy}</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
