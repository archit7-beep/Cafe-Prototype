'use client';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { MapPin, Clock, Phone, Mail } from 'lucide-react';

export default function VisitPage() {
    const hours = [
        { day: 'Monday — Friday', time: '7:00 AM — 10:00 PM' },
        { day: 'Saturday', time: '8:00 AM — 11:00 PM' },
        { day: 'Sunday', time: '9:00 AM — 8:00 PM' },
    ];

    return (
        <main className="bg-surface min-h-screen text-on-surface">
            <Navbar />

            {/* Hero */}
            <section className="relative h-[60vh] md:h-[70vh] flex items-end overflow-hidden">
                <div className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: "url('/images/coffee_shop_interior.png')" }} />
                <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/50 to-surface/20" />

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="relative z-10 px-5 md:px-8 pb-12 md:pb-16 max-w-6xl mx-auto w-full mt-10 md:mt-0"
                >
                    <p className="text-[10px] md:text-[11px] uppercase tracking-luxury text-gold-400/50 font-medium mb-2 md:mb-3">Come Find Us</p>
                    <h1 className="text-4xl md:text-7xl font-serif text-gradient-gold italic">Visit</h1>
                </motion.div>
            </section>

            {/* Main Content */}
            <section className="py-16 md:py-24 px-5 md:px-8">
                <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24">

                    {/* Left: Location Info */}
                    <div>
                        {/* Address */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="mb-10 md:mb-14"
                        >
                            <div className="flex items-center gap-2 mb-3 md:mb-4">
                                <MapPin size={14} strokeWidth={1.5} className="text-gold-400/50" />
                                <p className="text-[10px] md:text-[11px] uppercase tracking-luxury text-gold-400/50 font-medium">Address</p>
                            </div>
                            <p className="text-on-surface text-lg md:text-xl font-serif">
                                27 Rue de la Paix<br />
                                75002 Paris, France
                            </p>
                        </motion.div>

                        {/* Opening Hours — no borders, spacing only */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="mb-10 md:mb-14"
                        >
                            <div className="flex items-center gap-2 mb-4 md:mb-6">
                                <Clock size={14} strokeWidth={1.5} className="text-gold-400/50" />
                                <p className="text-[10px] md:text-[11px] uppercase tracking-luxury text-gold-400/50 font-medium">Opening Hours</p>
                            </div>
                            <div className="space-y-0">
                                {hours.map((h, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, x: -10 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.1 + i * 0.08 }}
                                        className="flex items-baseline py-3 md:py-4"
                                    >
                                        <span className="text-on-surface/60 text-xs md:text-sm font-medium">{h.day}</span>
                                        <span className="dotted-leader" />
                                        <span className="text-gold-400 text-xs md:text-sm font-bold whitespace-nowrap">{h.time}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Contact */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                        >
                            <p className="text-[10px] md:text-[11px] uppercase tracking-luxury text-gold-400/50 font-medium mb-4 md:mb-5">Contact</p>
                            <div className="space-y-3">
                                <a href="tel:+33145678900" className="flex items-center gap-3 text-on-surface-variant/40 hover:text-on-surface transition-colors text-xs md:text-sm">
                                    <Phone size={14} strokeWidth={1.5} className="text-gold-400/40" />
                                    +33 1 45 67 89 00
                                </a>
                                <a href="mailto:hello@luxebrew.com" className="flex items-center gap-3 text-on-surface-variant/40 hover:text-on-surface transition-colors text-xs md:text-sm">
                                    <Mail size={14} strokeWidth={1.5} className="text-gold-400/40" />
                                    hello@luxebrew.com
                                </a>
                            </div>
                        </motion.div>
                    </div>

                    {/* Right: Reservation Form — tonal, no borders */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.15 }}
                        className="bg-surface-low rounded-2xl p-6 md:p-12"
                    >
                        <h3 className="text-xl md:text-2xl font-serif text-on-surface mb-2 italic">Reserve A Table</h3>
                        <p className="text-on-surface-variant/25 text-xs md:text-sm mb-8 md:mb-10">We'd love to prepare for your visit.</p>

                        <form className="space-y-5 md:space-y-7">
                            <FloatingInput label="Full Name" type="text" id="name" />
                            <FloatingInput label="Email Address" type="email" id="email" />

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-4">
                                <FloatingInput label="Date" type="date" id="date" />
                                <FloatingInput label="Time" type="time" id="time" />
                            </div>

                            <FloatingInput label="Number of Guests" type="number" id="guests" />

                            <button
                                type="submit"
                                className="shimmer w-full bg-gold-400 hover:bg-gold-bright text-[#151312] font-bold uppercase tracking-luxury text-[10px] md:text-[11px] py-4 rounded-full transition-all glow-gold mt-2 md:mt-4"
                            >
                                Reserve
                            </button>
                        </form>
                    </motion.div>

                </div>
            </section>

            {/* Map Section */}
            <section className="px-5 md:px-8 pb-12 md:pb-20">
                <div className="max-w-6xl mx-auto rounded-2xl overflow-hidden relative group ambient-shadow">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.5537067817655!2d2.328!3d48.8698!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDjCsDUyJzExLjMiTiAywrAxOSc0MC44IkU!5e0!3m2!1sen!2sfr!4v1234567890"
                        className="w-full h-[300px] md:h-[400px]"
                        style={{ border: 0, filter: 'invert(0.9) hue-rotate(180deg) saturate(0.3) brightness(0.6)' }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    />
                    {/* Overlay with address */}
                    <div className="absolute bottom-4 left-4 md:bottom-6 md:left-6 bg-surface/90 backdrop-blur-[20px] p-4 md:p-5 rounded-xl">
                        <p className="text-on-surface font-serif text-sm md:text-base">27 Rue de la Paix</p>
                        <p className="text-on-surface-variant/30 text-[10px] md:text-xs mt-1">75002 Paris, France</p>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}

function FloatingInput({ label, type, id }: { label: string, type: string, id: string }) {
    return (
        <div className="relative">
            <input
                type={type}
                id={id}
                placeholder=" "
                className="peer w-full bg-surface-high/30 rounded-xl px-4 md:px-5 pt-5 pb-2 text-xs md:text-sm text-on-surface outline-none focus:bg-surface-high/60 transition-all duration-500 focus:shadow-[0_0_20px_rgba(212,175,55,0.04)] placeholder-transparent border-b border-outline-variant/20 focus:border-gold-400/40"
            />
            <label
                htmlFor={id}
                className="absolute left-4 md:left-5 top-1/2 -translate-y-1/2 text-on-surface-variant/25 text-[10px] md:text-xs uppercase tracking-luxury transition-all duration-300 pointer-events-none
                peer-focus:top-2.5 peer-focus:translate-y-0 peer-focus:text-[8px] md:peer-focus:text-[9px] peer-focus:text-gold-400/60
                peer-[:not(:placeholder-shown)]:top-2.5 peer-[:not(:placeholder-shown)]:translate-y-0 peer-[:not(:placeholder-shown)]:text-[8px] md:peer-[:not(:placeholder-shown)]:text-[9px]"
            >
                {label}
            </label>
        </div>
    );
}
