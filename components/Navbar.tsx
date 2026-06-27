'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useState, useEffect } from 'react';

export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { href: '/#menu', label: 'Menu' },
        { href: '/atmosphere', label: 'Atmosphere' },
        { href: '/visit', label: 'Visit' },
    ];

    return (
        <>
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className={`fixed top-0 w-full z-50 transition-all duration-700 ${scrolled
                        ? 'bg-[#221F1E]/70 backdrop-blur-[20px] py-4'
                        : 'bg-gradient-to-b from-[#151312]/80 to-transparent py-6'
                    }`}
            >
                <div className="flex justify-between items-center px-6 md:px-12 max-w-[1400px] mx-auto">
                    <Link
                        href="/"
                        className="text-2xl md:text-3xl font-serif font-bold tracking-[0.3em] text-gradient-gold hover:opacity-80 transition-opacity"
                    >
                        LUXE BREW
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex gap-10 text-[11px] uppercase tracking-[0.15em] font-medium text-on-surface-variant/60">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={`relative py-1 hover:text-on-surface transition-colors duration-300 ${pathname === link.href ? 'text-on-surface' : ''
                                    }`}
                            >
                                {link.label}
                                {pathname === link.href && (
                                    <motion.div
                                        layoutId="nav-indicator"
                                        className="absolute -bottom-1.5 left-0 right-0 h-[0.5px] bg-gold-400/60"
                                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                                    />
                                )}
                            </Link>
                        ))}
                    </div>

                    <div className="flex items-center gap-4">
                        <Link href="/order" className="hidden md:block">
                            <button className="flex items-center gap-3 bg-gold-400 hover:bg-gold-bright text-[#151312] px-7 py-2.5 rounded-full font-bold text-[10px] uppercase tracking-luxury transition-all duration-300 hover:scale-[1.02] glow-gold">
                                <span>Order Now</span>
                                <ShoppingBag size={14} strokeWidth={2} />
                            </button>
                        </Link>

                        <CartTrigger />

                        {/* Hamburger */}
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="md:hidden relative w-10 h-10 flex items-center justify-center text-on-surface hover:text-gold-400 transition-colors"
                        >
                            <AnimatePresence mode="wait">
                                {isMenuOpen ? (
                                    <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                                        <X size={24} strokeWidth={1.5} />
                                    </motion.div>
                                ) : (
                                    <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                                        <Menu size={24} strokeWidth={1.5} />
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </button>
                    </div>
                </div>
            </motion.nav>

            {/* ── Mobile Fullscreen Overlay ──────────────── */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="fixed inset-0 z-40 bg-[#151312]/98 backdrop-blur-2xl flex flex-col items-center justify-center"
                    >
                        <nav className="flex flex-col items-center gap-8">
                            {navLinks.map((link, i) => (
                                <motion.div
                                    key={link.href}
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    transition={{ delay: i * 0.08, duration: 0.4 }}
                                >
                                    <Link
                                        href={link.href}
                                        onClick={() => setIsMenuOpen(false)}
                                        className={`text-3xl font-serif tracking-widest transition-colors duration-300 ${pathname === link.href
                                                ? 'text-gold-400'
                                                : 'text-on-surface/50 hover:text-on-surface'
                                            }`}
                                    >
                                        {link.label}
                                    </Link>
                                </motion.div>
                            ))}

                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ delay: navLinks.length * 0.08, duration: 0.4 }}
                                className="mt-8"
                            >
                                <Link href="/order" onClick={() => setIsMenuOpen(false)}>
                                    <button className="flex items-center gap-3 bg-gold-400 hover:bg-gold-bright text-[#151312] px-10 py-3.5 rounded-full font-bold text-xs uppercase tracking-luxury glow-gold">
                                        <span>Shop Collection</span>
                                        <ShoppingBag size={16} strokeWidth={2} />
                                    </button>
                                </Link>
                            </motion.div>
                        </nav>

                        {/* Decorative bottom text */}
                        <div className="absolute bottom-10 text-[10px] uppercase tracking-luxury text-on-surface-variant/20 font-medium">
                            Est. 2019 · Paris
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}

function CartTrigger() {
    const { items, toggleCart } = useCart();
    const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);

    return (
        <button onClick={toggleCart} className="relative text-on-surface/70 hover:text-gold-400 transition-colors p-2">
            <ShoppingBag size={22} strokeWidth={1.5} />
            {totalItems > 0 && (
                <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 bg-gold-400 text-[#151312] text-[9px] font-bold w-5 h-5 flex items-center justify-center rounded-full"
                >
                    {totalItems}
                </motion.span>
            )}
        </button>
    );
}
