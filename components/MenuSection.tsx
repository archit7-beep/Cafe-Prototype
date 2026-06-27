'use client';
import { motion } from 'framer-motion';

export default function MenuSection() {
    const espressoItems = [
        { name: "Velluto Nero", desc: "Espresso, dark chocolate, silk foam, gold dust", price: "$8.50", isNew: false },
        { name: "Gold Arabica", desc: "Single-origin, honey process, floral notes", price: "$6.00", isNew: true },
        { name: "Midnight Roast", desc: "Smoky oak, heavy body, cocoa finish", price: "$9.00", isNew: false },
        { name: "Cortado Dorado", desc: "Equal parts espresso and steamed milk, cinnamon dust", price: "$7.00", isNew: true },
    ];

    const patisserieItems = [
        { name: "Pistachio Silk Tart", desc: "Roasted pistachio, white chocolate ganache", price: "$12.00", isNew: false },
        { name: "Dark Cherry Eclair", desc: "70% cocoa, preserved cherries, gold leaf", price: "$9.50", isNew: false },
        { name: "Opera Cake", desc: "Almond sponge, coffee buttercream, ganache", price: "$10.50", isNew: true },
        { name: "Crème Brûlée", desc: "Tahitian vanilla bean, caramelized sugar crust", price: "$11.00", isNew: false },
    ];

    return (
        <section id="menu" className="relative z-10 bg-surface py-24 md:py-36 px-5 md:px-8 overflow-hidden">
            {/* Background Texture */}
            <div className="absolute inset-0 bg-[url('/images/menu_bg.png')] bg-cover bg-center opacity-[0.03] pointer-events-none mix-blend-overlay" />

            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16 md:mb-28"
                >
                    <p className="text-[11px] uppercase tracking-luxury text-gold-400/50 font-medium mb-4">Curated for the Connoisseur</p>
                    <h2 className="text-gradient-gold font-serif text-4xl md:text-6xl italic">Seasonal Offerings</h2>

                    {/* Diamond Ornament */}
                    <div className="diamond-ornament mt-8 md:mt-10">
                        <span className="w-2 h-2 bg-gold-400/40 rotate-45 block" />
                    </div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-32">

                    {/* Espresso Bar */}
                    <div>
                        <h3 className="text-xl md:text-2xl text-on-surface font-serif pb-4 md:pb-6 mb-6 md:mb-10 tracking-wide italic bg-surface-low px-5 md:px-6 py-3 md:py-4 rounded-xl">
                            Espresso Bar
                        </h3>
                        <div className="space-y-0">
                            {espressoItems.map((item, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -15 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.08 }}
                                    className="group cursor-pointer py-5 md:py-6 hover:pl-3 transition-all duration-300"
                                >
                                    <div className="flex items-baseline">
                                        <h4 className="text-base md:text-lg text-on-surface font-serif group-hover:text-gold-400 transition-colors duration-300 flex items-center gap-2.5">
                                            {item.name}
                                            {item.isNew && (
                                                <span className="text-[8px] uppercase tracking-luxury bg-gold-400 text-[#151312] px-2.5 py-0.5 rounded-full font-bold not-italic">New</span>
                                            )}
                                        </h4>
                                        <span className="dotted-leader" />
                                        <span className="text-gold-400 font-bold text-sm md:text-base whitespace-nowrap">{item.price}</span>
                                    </div>
                                    <p className="text-on-surface-variant/35 text-xs md:text-sm italic mt-1.5 group-hover:text-on-surface-variant/50 transition-colors">{item.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Patisserie */}
                    <div>
                        <h3 className="text-xl md:text-2xl text-on-surface font-serif pb-4 md:pb-6 mb-6 md:mb-10 tracking-wide italic bg-surface-low px-5 md:px-6 py-3 md:py-4 rounded-xl">
                            Patisserie
                        </h3>
                        <div className="space-y-0">
                            {patisserieItems.map((item, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: 15 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.08 }}
                                    className="group cursor-pointer py-5 md:py-6 hover:pl-3 transition-all duration-300"
                                >
                                    <div className="flex items-baseline">
                                        <h4 className="text-base md:text-lg text-on-surface font-serif group-hover:text-gold-400 transition-colors duration-300 flex items-center gap-2.5">
                                            {item.name}
                                            {item.isNew && (
                                                <span className="text-[8px] uppercase tracking-luxury bg-gold-400 text-[#151312] px-2.5 py-0.5 rounded-full font-bold not-italic">New</span>
                                            )}
                                        </h4>
                                        <span className="dotted-leader" />
                                        <span className="text-gold-400 font-bold text-sm md:text-base whitespace-nowrap">{item.price}</span>
                                    </div>
                                    <p className="text-on-surface-variant/35 text-xs md:text-sm italic mt-1.5 group-hover:text-on-surface-variant/50 transition-colors">{item.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
