import { motion } from "framer-motion";
import { useState } from "react";

function WorkShowcase() {

    // ⭐ Featured Masterpiece Spotlight (Now running via a smooth embedded video)
    const featuredProject = {
        title: "The Heritage Tote Collection",
        desc: "A timeless marriage of raw structural canvas and meticulous heritage embroidery. Each individual pattern takes up to three weeks of dedicated home needlework by our master craftswomen, transforming vintage motifs into elite modern statements."
    };

    // ⚪ Other Crafted Categories
    const collections = [
        {
            title: "Traditional Cross-Stitch",
            desc: "Intricate geometric patterns passed down through generations, safely crafted at home.",
            img: "/naari2.png" // Replace with bag image paths when ready
        },
        {
            title: "The Botanical Needlework",
            desc: "Delicate flora and fauna embroidery styles capturing local wilderness stories.",
            img: "/naari6.png"
        },
        {
            title: "Handloom Jute Luxury",
            desc: "Heavy-duty eco-conscious fashion structures paired with fine artisanal threads.",
            img: "/anamta.jfif"
        }
    ];

    // 📄 Artisan Catalog View State
    const [showCatalog, setShowCatalog] = useState(false);
    const catalogImageUrl = "/brochure/8.png"; // Keep or swap out your catalog graphics later

    return (
        <section className="bg-[#876445] text-[#f4dfba] py-16 sm:py-24 px-4 sm:px-6 relative overflow-hidden">

            {/* Ambient Background Glow matching your warm color layers */}
            <div className="absolute top-0 right-[-10%] w-[500px] h-[500px] bg-[#ca965c]/10 blur-[130px] rounded-full pointer-events-none" />
            <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#b37e42]/10 blur-[130px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto relative z-10">

                {/* Section Header */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 sm:mb-14">
                    <div>
                        <span className="text-[#eec373] text-xs uppercase tracking-[3px] font-black mb-2 block">
                            Our Handcrafted Portfolio
                        </span>
                        <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
                            Featured Masterpieces
                        </h2>
                    </div>
                    <button
                        onClick={() => setShowCatalog(true)}
                        className="mt-4 sm:mt-0 px-6 py-3 border border-[#eec373] hover:bg-[#eec373] hover:text-[#876445] font-bold text-sm rounded-full transition-all duration-300 w-fit shadow-md"
                    >
                        View Full Lookbook
                    </button>
                </div>

                {/* 🌟 FEATURED SPLIT BANNER (Now dynamically playing your artisan production video) */}
                <div className="grid lg:grid-cols-12 gap-6 items-stretch mb-16">

                    {/* Left Column: Video Box instead of an image slider */}
                    <div className="lg:col-span-7 bg-[#2d1e16] rounded-[32px] overflow-hidden shadow-2xl relative border border-[#ca965c]/20 min-h-[300px] sm:min-h-[400px] aspect-video flex items-center justify-center">
                        <video
                            autoPlay
                            muted
                            loop
                            playsInline
                            preload="auto"
                            className="w-full h-full object-cover block"
                        >
                            <source src="/ourwork.mp4" type="video/mp4" />
                            Your browser does not support the video tag.
                        </video>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                    </div>

                    {/* Right Column: Narrative Block */}
                    <div className="lg:col-span-5 bg-[#b37e42] p-8 sm:p-10 rounded-[32px] flex flex-col justify-center text-white shadow-xl border border-[#ca965c]/30">
                        <span className="text-[#eec373] text-xs uppercase tracking-widest font-black mb-3 block">
                            Signature Selection
                        </span>
                        <h3 className="text-2xl sm:text-3.5xl font-black tracking-tight mb-4 leading-tight">
                            {featuredProject.title}
                        </h3>
                        <p className="text-[#f4dfba]/90 text-sm sm:text-base leading-relaxed font-medium mb-6">
                            {featuredProject.desc}
                        </p>
                        <div className="w-16 h-[2px] bg-[#eec373]/50 rounded-full" />
                    </div>

                </div>

                {/* ⚪ SECONDARY GALLERY: OTHER EMBROIDERED SERIES */}
                <div className="grid md:grid-cols-3 gap-6 sm:gap-8">

                    {collections.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            className="group relative bg-[#2d1e16] rounded-[28px] overflow-hidden aspect-[4/3] sm:aspect-square shadow-xl border border-[#ca965c]/10"
                        >
                            {/* Collection Showcase Frame */}
                            <img
                                src={item.img}
                                alt={item.title}
                                className="w-full h-full object-cover opacity-80 group-hover:scale-105 group-hover:opacity-60 transition duration-500"
                            />

                            {/* Warm Gradient Overlays */}
                            <div className="absolute inset-0 bg-gradient-to-t from-[#2d1e16] via-transparent to-transparent opacity-90" />

                            {/* Content Description */}
                            <div className="absolute bottom-0 p-5 sm:p-6 w-full">
                                <h3 className="text-lg sm:text-xl font-black text-white tracking-tight mb-1">
                                    {item.title}
                                </h3>
                                <p className="text-[#f4dfba]/80 text-xs sm:text-sm font-medium leading-relaxed max-w-xs transform group-hover:text-white transition duration-200">
                                    {item.desc}
                                </p>
                            </div>
                        </motion.div>
                    ))}

                </div>

            </div>

            {/* 📄 DYNAMIC CATALOG EXPANSION LOOKBOOK MODAL */}
            {showCatalog && (
                <div className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4 backdrop-blur-md">

                    <button
                        onClick={() => setShowCatalog(false)}
                        className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center bg-[#876445] text-[#f4dfba] text-xl rounded-full hover:bg-[#eec373] hover:text-[#876445] font-bold z-50 transition duration-200 shadow"
                    >
                        ✕
                    </button>

                    <div className="w-full max-w-3xl h-[92vh] bg-[#f4dfba] rounded-2xl overflow-auto shadow-2xl p-2 border border-[#ca965c]/30">
                        <img
                            src={catalogImageUrl}
                            alt="Artisan Collection Lookbook Catalog"
                            className="w-full h-auto object-contain rounded-xl"
                        />
                    </div>

                </div>
            )}
        </section>
    );
}

export default WorkShowcase;