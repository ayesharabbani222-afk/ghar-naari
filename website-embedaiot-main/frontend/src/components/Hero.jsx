import { motion } from "framer-motion";
import FloatingBackground from "./FloatingBackground";

function Hero() {
    return (
        <section className="relative flex flex-col items-center justify-center text-center px-5 sm:px-6 min-h-[100vh] overflow-hidden bg-black pt-16">

            {/* Background Video — preload + high quality settings */}
            <video
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                className="absolute inset-0 w-full h-full object-cover pointer-events-none z-0"
                style={{ objectPosition: "center center", opacity: 0.75 }}
            >
                <source src="/ghar.mp4" type="video/mp4" />
            </video>

            {/* Cinematic overlay — previous style restored */}
            <div className="absolute inset-0 z-[1] pointer-events-none">
                {/* Top gradient — fades video behind navbar */}
                <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-black/70 to-transparent" />
                {/* Bottom gradient — lifts text legibility, stops at mid so brand text in video stays visible */}
                <div className="absolute bottom-0 left-0 right-0 h-[45%] bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
                {/* Subtle warm brand color wash */}
                <div className="absolute inset-0 bg-[#3a1f0d]/15" />
            </div>

            {/* Floating particles */}
            <div className="absolute inset-0 z-[2] pointer-events-none">
                <FloatingBackground />
            </div>

            {/* Hero Content */}
            <div className="relative z-[3] flex flex-col items-center max-w-4xl mx-auto mt-auto mb-24">

                {/* CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
                    className="flex flex-col sm:flex-row items-center gap-4"
                >
                    <a
                        href="/Products"
                        className="px-8 py-3 rounded-full bg-gradient-to-r from-[#9b6c4a] to-[#d0b08c] text-[#3a1f0d] font-bold text-sm shadow-lg hover:scale-105 transition-transform duration-200"
                    >
                        View Products
                    </a>

                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2, duration: 0.8 }}
                className="absolute bottom-6 left-1/2 -translate-x-1/2 z-[3] flex flex-col items-center gap-2"
            >
                <span className="text-[#fff6ea]/40 text-[10px] tracking-widest uppercase">Scroll</span>
                <div className="w-px h-8 bg-gradient-to-b from-[#d0b08c]/50 to-transparent animate-pulse" />
            </motion.div>

        </section>
    );
}

export default Hero;