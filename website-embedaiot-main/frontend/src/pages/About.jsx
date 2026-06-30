import { motion } from "framer-motion";
import {
    Heart,
    Sparkles,
    Scissors,
    ShoppingBag,
    Check
} from "lucide-react";

function About() {
    const coreValues = [
        {
            icon: <Heart className="text-[#eec373]" size={36} />,
            title: "Artisan Empowerment",
            desc: "Providing sustainable livelihoods to brilliant craftswomen working comfortably from home, giving them the economic independence they deserve."
        },
        {
            icon: <Scissors className="text-[#eec373]" size={36} />,
            title: "100% Handcrafted",
            desc: "Every dynamic silhouette, structural stitch, and exquisite strand of hand embroidery tells a rich story of timeless cultural heritage."
        },
        {
            icon: <Sparkles className="text-[#eec373]" size={36} />,
            title: "Preserving Heritage",
            desc: "Reviving vintage generational needlework techniques and artistic expressions that would otherwise be lost to automated modern factories."
        },
        {
            icon: <ShoppingBag className="text-[#eec373]" size={36} />,
            title: "Conscious Fashion",
            desc: "Blending ethically sourced raw fabrics with high-quality artistic design to create sustainable bags that empower communities."
        }
    ];

    return (
        <section className="relative w-full min-h-screen pt-36 overflow-hidden bg-[#876445]">
            {/* Ambient Background Blur Highlights */}
            <div className="absolute top-[-5%] left-[-5%] w-[500px] h-[500px] bg-[#eec373]/10 blur-[130px] rounded-full pointer-events-none" />
            <div className="absolute top-[30%] right-[-5%] w-[500px] h-[500px] bg-[#ca965c]/10 blur-[130px] rounded-full pointer-events-none" />

            {/* SECTION 1: HERO OVERVIEW (Rich Classic Brown Base) */}
            <div className="max-w-7xl mx-auto px-6 lg:px-20 text-center relative z-10 mb-24">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="text-[#eec373] text-sm uppercase tracking-[4px] font-extrabold mb-3 block">
                        Our Soulful Journey
                    </span>
                    <h1 className="text-4xl sm:text-6xl font-black mb-8 tracking-tight text-white drop-shadow-md">
                        Crafting Bags, <br />
                        <span className="bg-gradient-to-r from-[#eec373] to-[#f4dfba] text-transparent bg-clip-text">
                            Empowering Women
                        </span>
                    </h1>
                    <p className="text-[#f4dfba]/90 text-lg sm:text-xl max-w-3xl mx-auto leading-relaxed font-medium">
                        We don't just create luxury bags—we weave pathways to financial freedom. By bringing hand embroidery workshops directly to the doorsteps of talented women with zero market exposure, we celebrate silent artistry right from their homes.
                    </p>
                </motion.div>
            </div>

            {/* SECTION 2: ARTISAN STORY SPLIT (Beautiful Alternating Light Sand Contrast Canvas) */}
            <div className="w-full bg-[#f4dfba] text-[#876445] py-24 border-t border-b border-[#ca965c]/30 relative z-10">
                <div className="max-w-7xl mx-auto px-6 lg:px-20 grid md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-3xl sm:text-4xl font-black text-[#5a3a2a] mb-6 tracking-tight">
                            Stitched with Love, <br />Grown in Hope
                        </h2>
                        <p className="text-[#876445] text-base leading-relaxed mb-6 font-medium">
                            Behind every beautiful color blend, intricate lace stitch, and custom handle structure lies the determination of a mother, sister, or daughter. Many of our master embroidery artists live in remote areas with restricted mobility and no traditional employment channels.
                        </p>
                        <p className="text-[#876445] text-base leading-relaxed mb-6 font-medium">
                            Our mission bridges that gap. We handle raw premium fabric logistics, thread distributions, and modern quality standards while they showcase their incredible inherited skills safely from their own rooms.
                        </p>

                        <div className="flex flex-col gap-3 mt-6">
                            <div className="flex items-center gap-3">
                                <div className="bg-[#b37e42] p-1.5 rounded-full text-[#f4dfba] shadow-sm"><Check size={14} strokeWidth={3} /></div>
                                <span className="text-sm font-bold text-[#5a3a2a]">Fair Wages Delivered Direct to Households</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="bg-[#b37e42] p-1.5 rounded-full text-[#f4dfba] shadow-sm"><Check size={14} strokeWidth={3} /></div>
                                <span className="text-sm font-bold text-[#5a3a2a]">Traditional Fine Needlework Protection</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="bg-[#b37e42] p-1.5 rounded-full text-[#f4dfba] shadow-sm"><Check size={14} strokeWidth={3} /></div>
                                <span className="text-sm font-bold text-[#5a3a2a]">100% Transparent Financial Inclusion</span>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="bg-gradient-to-br from-[#876445] to-[#5a3a2a] border-2 border-[#ca965c]/20 rounded-[40px] p-8 md:p-10 shadow-2xl flex flex-col justify-center text-center relative overflow-hidden group"
                    >
                        <div className="absolute top-0 right-0 w-32 h-32 bg-[#eec373]/5 rounded-full blur-xl pointer-events-none" />
                        <span className="text-6xl font-black text-[#eec373] mb-2 block tracking-tight drop-shadow-sm">50+</span>
                        <span className="text-sm font-extrabold text-[#f4dfba] uppercase tracking-[2px] mb-6 block">Artisans Empowered</span>
                        <p className="text-[#f4dfba]/90 italic text-base leading-relaxed font-medium">
                            "This platform gave me my first personal income without requiring me to leave my children alone at home. Every knot I finish pays for my daughter's education."
                        </p>
                        <div className="w-12 h-[2px] bg-[#eec373]/30 mx-auto my-5 rounded-full" />
                        <span className="text-xs font-black uppercase text-[#eec373] tracking-widest">— Kaneez, Embroidery Master</span>
                    </motion.div>
                </div>
            </div>

            {/* SECTION 3: CORE VALUE PILLARS (Deep Premium Dark Contrast Block) */}
            <div className="py-28 bg-[#2d1e16] border-b border-[#ca965c]/10 relative z-10 w-full">
                <div className="max-w-7xl mx-auto px-6 lg:px-20">
                    <div className="text-center mb-20">
                        <span className="text-[#ca965c] text-xs uppercase tracking-[3px] font-black mb-2 block">Our Standards</span>
                        <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">What Guides Our Hands</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {coreValues.map((val, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: idx * 0.1 }}
                                className="bg-[#876445]/20 border border-[#ca965c]/20 rounded-3xl p-6 hover:border-[#eec373]/40 transition duration-300 shadow-xl backdrop-blur-xs group"
                            >
                                <div className="mb-5 bg-[#876445]/40 w-fit p-3 rounded-2xl group-hover:scale-105 transition duration-300 shadow-inner">
                                    {val.icon}
                                </div>
                                <h3 className="text-xl font-extrabold text-white mb-3 tracking-tight group-hover:text-[#eec373] transition duration-200">
                                    {val.title}
                                </h3>
                                <p className="text-[#f4dfba]/80 text-sm leading-relaxed font-medium">
                                    {val.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default About;