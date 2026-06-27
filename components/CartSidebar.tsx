'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, ShoppingBag, Sparkles } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function CartSidebar() {
    const { isCartOpen, toggleCart, items, removeFromCart, cartTotal, addToCart, decreaseQuantity } = useCart();

    return (
        <AnimatePresence>
            {isCartOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={toggleCart}
                        className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[60]"
                    />

                    {/* Sidebar */}
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 30, stiffness: 250 }}
                        className="fixed right-0 top-0 h-full w-full md:w-[420px] bg-warm-900/95 backdrop-blur-2xl border-l border-white/[0.06] z-[70] p-7 flex flex-col shadow-2xl"
                    >
                        {/* Header */}
                        <div className="flex justify-between items-center mb-8 pb-5 border-b border-white/[0.06]">
                            <div>
                                <h2 className="text-2xl font-serif text-gradient-gold">Your Selection</h2>
                                <p className="text-[10px] uppercase tracking-[0.2em] text-cream-300/30 mt-1">
                                    {items.length} {items.length === 1 ? 'item' : 'items'}
                                </p>
                            </div>
                            <button
                                onClick={toggleCart}
                                className="p-2.5 hover:bg-white/[0.05] rounded-full transition-colors text-cream-300/60 hover:text-cream-100"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {items.length === 0 ? (
                            <div className="flex-1 flex flex-col items-center justify-center text-cream-300/20 gap-5">
                                <div className="w-20 h-20 rounded-full bg-white/[0.03] flex items-center justify-center border border-white/[0.05]">
                                    <ShoppingBag size={32} />
                                </div>
                                <p className="uppercase tracking-[0.2em] text-[11px]">Your cart is empty</p>
                                <button
                                    onClick={toggleCart}
                                    className="text-gold-400 text-xs uppercase tracking-widest hover:underline underline-offset-4 mt-2"
                                >
                                    Continue Shopping
                                </button>
                            </div>
                        ) : (
                            <div className="flex-1 overflow-y-auto space-y-4 pr-1">
                                <AnimatePresence>
                                    {items.map((item, i) => (
                                        <motion.div
                                            key={item.id}
                                            layout
                                            initial={{ opacity: 0, x: 30 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -30, height: 0, marginBottom: 0 }}
                                            transition={{ delay: i * 0.05 }}
                                            className="flex gap-4 bg-white/[0.03] p-4 rounded-2xl border border-white/[0.04] hover:border-white/[0.08] transition-colors"
                                        >
                                            <div className="w-16 h-16 bg-warm-800 rounded-xl overflow-hidden relative flex-shrink-0">
                                                <img
                                                    src={item.detailsSection.imageSrc}
                                                    alt={item.name}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="flex justify-between items-start gap-2">
                                                    <h3 className="text-cream-100 font-serif text-base truncate">{item.name}</h3>
                                                    <p className="text-gold-400 font-bold text-sm whitespace-nowrap">{item.price}</p>
                                                </div>
                                                <p className="text-cream-300/30 text-[10px] uppercase tracking-wider mb-2.5">{item.buyNowSection.unit}</p>
                                                <div className="flex justify-between items-center">
                                                    <div className="flex items-center gap-2.5 bg-warm-800/80 rounded-full px-3 py-1 border border-white/[0.06]">
                                                        <button
                                                            onClick={() => decreaseQuantity(item.id)}
                                                            className="text-cream-300/50 hover:text-cream-100 transition-colors w-4 h-4 flex items-center justify-center text-sm"
                                                        >
                                                            -
                                                        </button>
                                                        <span className="text-xs font-bold text-cream-100 w-4 text-center">{item.quantity}</span>
                                                        <button
                                                            onClick={() => addToCart(item, false)}
                                                            className="text-cream-300/50 hover:text-gold-400 transition-colors w-4 h-4 flex items-center justify-center text-sm"
                                                        >
                                                            +
                                                        </button>
                                                    </div>
                                                    <button
                                                        onClick={() => removeFromCart(item.id)}
                                                        className="text-red-400/50 hover:text-red-400 transition-colors p-1.5 hover:bg-red-400/5 rounded-full"
                                                    >
                                                        <Trash2 size={14} />
                                                    </button>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            </div>
                        )}

                        {/* Footer */}
                        <div className="border-t border-white/[0.06] pt-6 mt-4 space-y-5">
                            <div className="flex justify-between items-center">
                                <span className="text-cream-300/40 uppercase tracking-[0.2em] text-[11px]">Total</span>
                                <span className="text-2xl font-serif text-cream-100">${cartTotal.toFixed(2)}</span>
                            </div>

                            <p className="text-[10px] text-cream-300/20 uppercase tracking-widest text-center">
                                Estimated delivery: 2-4 business days
                            </p>

                            <button
                                disabled={items.length === 0}
                                className="shimmer w-full bg-gold-400 text-warm-900 font-bold uppercase tracking-[0.15em] text-[11px] py-4 rounded-full hover:bg-cream-100 transition-all disabled:opacity-30 disabled:cursor-not-allowed glow-gold flex items-center justify-center gap-2"
                            >
                                <Sparkles size={14} />
                                Checkout
                            </button>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
