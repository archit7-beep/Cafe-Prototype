'use client';
import { Instagram, Twitter, Youtube, ArrowUp } from 'lucide-react';

export default function Footer() {
    const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

    return (
        <footer className="bg-[#100E0D] pt-16 md:pt-28 pb-10 px-5 md:px-8 text-on-surface-variant/35 font-sans relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                <div className="absolute -top-[25%] -left-[10%] w-[45%] h-[45%] bg-gold-400/[0.02] blur-[150px] rounded-full" />
                <div className="absolute top-[50%] right-[5%] w-[25%] h-[25%] bg-copper-400/[0.015] blur-[120px] rounded-full" />
            </div>

            <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-12 gap-10 md:gap-16 relative z-10">

                {/* Brand Column — full width on mobile */}
                <div className="col-span-2 md:col-span-4 space-y-6 md:space-y-7">
                    <h3 className="text-gradient-gold font-serif text-3xl md:text-4xl font-bold tracking-tight">LUXE BREW</h3>
                    <p className="text-sm md:text-base leading-relaxed text-on-surface-variant/40 font-light max-w-sm">
                        Elevating the coffee experience through craftsmanship, science, and a touch of the avant-garde.
                    </p>
                    <div className="flex gap-3 md:gap-4">
                        {[
                            { icon: Instagram, href: 'https://instagram.com' },
                            { icon: Twitter, href: 'https://twitter.com' },
                            { icon: Youtube, href: 'https://youtube.com' },
                        ].map(({ icon: Icon, href }, i) => (
                            <a key={i} href={href} target="_blank" rel="noopener noreferrer"
                                className="w-10 h-10 md:w-11 md:h-11 rounded-full bg-surface-high/50 hover:bg-gold-400 hover:text-[#151312] transition-all duration-300 flex items-center justify-center cursor-pointer group"
                            >
                                <Icon size={16} strokeWidth={1.5} className="group-hover:scale-110 transition-transform" />
                            </a>
                        ))}
                    </div>
                </div>

                {/* Collections */}
                <div className="col-span-1 md:col-span-2 md:col-start-6">
                    <h4 className="text-on-surface uppercase tracking-luxury text-[10px] font-bold mb-5 md:mb-7">Collections</h4>
                    <ul className="space-y-3 text-sm font-medium tracking-wide">
                        {['Signature Blends', 'Single Origin', 'Limited Release', 'Merchandise'].map((item) => (
                            <li key={item}>
                                <a href="/order" className="hover:text-gold-400 transition-colors duration-300 block py-0.5 hover:translate-x-1 transition-transform text-xs md:text-sm">{item}</a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Brand Links */}
                <div className="col-span-1 md:col-span-2">
                    <h4 className="text-on-surface uppercase tracking-luxury text-[10px] font-bold mb-5 md:mb-7">Brand</h4>
                    <ul className="space-y-3 text-sm font-medium tracking-wide">
                        {[
                            { label: 'Our Story', href: '/atmosphere' },
                            { label: 'Roastery', href: '/atmosphere' },
                            { label: 'Sustainability', href: '/atmosphere' },
                            { label: 'Careers', href: '/visit' },
                        ].map(({ label, href }) => (
                            <li key={label}>
                                <a href={href} className="hover:text-gold-400 transition-colors duration-300 block py-0.5 hover:translate-x-1 transition-transform text-xs md:text-sm">{label}</a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Newsletter — full width on mobile */}
                <div className="col-span-2 md:col-span-3">
                    <h4 className="text-on-surface uppercase tracking-luxury text-[10px] font-bold mb-5 md:mb-7">Stay Updated</h4>
                    <p className="text-xs md:text-sm mb-5 md:mb-6 text-on-surface-variant/25">Subscribe for early access to micro-lots and limited releases.</p>
                    <div className="space-y-3 md:space-y-4">
                        <input
                            type="email"
                            placeholder="your@email.com"
                            className="w-full bg-transparent border-b border-outline-variant/30 focus:border-gold-400/60 outline-none pb-3 text-sm text-on-surface placeholder-on-surface-variant/20 font-serif italic tracking-wide transition-colors duration-500"
                            suppressHydrationWarning
                        />
                        <button
                            suppressHydrationWarning
                            className="w-full bg-gold-400 hover:bg-gold-bright text-[#151312] py-3 rounded-full font-bold text-[10px] uppercase tracking-luxury transition-all glow-gold"
                        >
                            Subscribe
                        </button>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="max-w-6xl mx-auto mt-12 md:mt-20 pt-8 flex flex-col md:flex-row justify-between items-center text-[10px] text-on-surface-variant/15 uppercase tracking-luxury gap-4 md:gap-0">
                <div>&copy; {new Date().getFullYear()} Luxe Brew Coffee Co.</div>
                <div className="flex items-center gap-6 md:gap-8">
                    <a href="/visit" className="hover:text-on-surface-variant/40 transition-colors">Privacy Policy</a>
                    <a href="/visit" className="hover:text-on-surface-variant/40 transition-colors">Terms of Service</a>

                    {/* Back to Top */}
                    <button
                        onClick={scrollToTop}
                        className="w-8 h-8 rounded-full bg-surface-high/30 hover:bg-gold-400/20 flex items-center justify-center transition-all duration-300 hover:scale-110 group"
                        suppressHydrationWarning
                    >
                        <ArrowUp size={12} strokeWidth={1.5} className="text-on-surface-variant/30 group-hover:text-gold-400 transition-colors" />
                    </button>
                </div>
            </div>
        </footer>
    );
}
