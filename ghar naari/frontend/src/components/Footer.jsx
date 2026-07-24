import {
    FaLinkedinIn,
    FaFacebookF,
    FaInstagram,
    FaYoutube,
    FaWhatsapp,
} from "react-icons/fa";

import { Mail, MapPin } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { API_URL } from "../config";

export default function Footer() {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });
    const [submitting, setSubmitting] = useState(false);

    const socials = [

        { icon: FaInstagram, link: "https://www.instagram.com/ghar.naarii?igsh=MTkydTJqNmNpNDMyaQ==" },

    ];

    const whatsappNumber = "923355599225";

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const sendEmail = async (e) => {
        e.preventDefault();
        if (submitting) return;
        setSubmitting(true);

        try {
            const res = await fetch(`${API_URL}/api/contact`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });
            if (res.ok) {
                alert("Your message has been sent successfully!");
                setFormData({ name: "", email: "", subject: "", message: "" });
            } else {
                alert("Something went wrong. Please try again.");
            }
        } catch (err) {
            console.error(err);
            alert("Network error. Please try again.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <footer className="relative bg-[#2d1e16] text-[#f4dfba] pt-16 pb-8 px-4 sm:px-6 overflow-hidden border-t border-[#ca965c]/20">
            {/* Background Aesthetic Blur */}
            <div className="absolute top-0 left-[-10%] w-[350px] h-[350px] bg-[#876445]/20 blur-[100px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">

                    {/* COLUMN 1: BRAND DETAIL (English with Urdu Title) */}
                    <div className="md:col-span-4 flex flex-col items-center md:items-start text-center md:text-left">
                        {/* ⭐ ONLY BRAND NAME IN URDU ⭐ */}
                        <h2 className="text-4xl font-black text-[#eec373] tracking-tight mb-4" dir="rtl">
                            گھر ناری
                        </h2>
                        <p className="text-[#f4dfba]/80 text-sm leading-relaxed mb-6 max-w-sm font-medium">
                            We don't just create handcrafted bags—we weave sustainable livelihoods for talented women working from home, celebrating pure artistry and independence.
                        </p>

                        {/* Social Links */}
                        <div className="flex gap-3">
                            {socials.map((Soc, idx) => (
                                <a
                                    key={idx}
                                    href={Soc.link}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="w-10 h-10 rounded-full bg-[#876445]/40 flex items-center justify-center border border-[#ca965c]/30 text-[#eec373] hover:bg-[#eec373] hover:text-[#876445] transition-all duration-300 shadow-md"
                                >
                                    <Soc.icon size={16} />
                                </a>
                            ))}
                            {/* Whatsapp Shortcut */}
                            <a
                                href={`https://wa.me/${923355599225}?text=Hello%20Ghar%20Naari!%20I%20would%20like%20to%20inquire%20about%20your%20handcrafted%20bags.`}
                                target="_blank"
                                rel="noreferrer"
                                className="w-10 h-10 rounded-full bg-[#876445]/40 flex items-center justify-center border border-[#ca965c]/30 text-[#eec373] hover:bg-green-600 hover:text-white hover:border-transparent transition-all duration-300 shadow-md"
                            >
                                <FaWhatsapp size={18} />
                            </a>
                        </div>
                    </div>

                    {/* COLUMN 2: QUICK NAVIGATION LINKS */}
                    <div className="md:col-span-3 flex flex-col items-center md:items-start text-center md:text-left">
                        <h3 className="text-[#eec373] text-sm uppercase tracking-[2px] font-black mb-5">
                            Quick Links
                        </h3>
                        <ul className="space-y-3 text-sm font-medium">
                            <li><Link to="/" className="text-[#f4dfba]/70 hover:text-[#eec373] transition">Home</Link></li>
                            <li><Link to="/about-us" className="text-[#f4dfba]/70 hover:text-[#eec373] transition">Our Mission</Link></li>
                            <li><Link to="/products" className="text-[#f4dfba]/70 hover:text-[#eec373] transition">Our Collections</Link></li>
                        </ul>
                    </div>

                    {/* COLUMN 3: CONTACT FORM */}
                    <div className="md:col-span-5 bg-[#876445]/10 border border-[#ca965c]/20 rounded-3xl p-6 sm:p-8 shadow-inner">
                        <h3 className="text-lg font-bold text-white mb-1">
                            Contact Us
                        </h3>
                        <p className="text-[#f4dfba]/60 text-xs mb-5 font-medium">
                            Have questions or inquiries about our craft? Send a message.
                        </p>

                        <form onSubmit={sendEmail} className="space-y-4">
                            <div>
                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Your Name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 bg-black/20 border border-[#ca965c]/30 rounded-xl text-white text-sm placeholder-[#f4dfba]/40 focus:outline-none focus:border-[#eec373]"
                                />
                            </div>

                            <div>
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Email Address"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 bg-black/20 border border-[#ca965c]/30 rounded-xl text-white text-sm placeholder-[#f4dfba]/40 focus:outline-none focus:border-[#eec373]"
                                />
                            </div>

                            <div>
                                <textarea
                                    name="message"
                                    rows="3"
                                    placeholder="Your Message..."
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 bg-black/20 border border-[#ca965c]/30 rounded-xl text-white text-sm placeholder-[#f4dfba]/40 focus:outline-none focus:border-[#eec373] resize-none"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={submitting}
                                className={`w-full py-3 bg-[#b37e42] hover:bg-[#ca965c] text-white font-bold text-sm rounded-xl shadow-md transition-all duration-300 flex items-center justify-center gap-2 ${submitting ? "opacity-50 cursor-not-allowed" : ""
                                    }`}
                            >
                                {submitting ? (
                                    <>
                                        <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        Sending...
                                    </>
                                ) : (
                                    "Send Message"
                                )}
                            </button>
                        </form>
                    </div>

                </div>

                {/* BOTTOM LAYER */}
                <div className="border-t border-[#ca965c]/10 mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-[#f4dfba]/50 text-center">
                    <p>© {new Date().getFullYear()} Ghar Naari. All rights reserved.</p>
                    <p className="flex items-center gap-1">
                        Empowering women, preserving traditional handcrafted excellence.
                    </p>
                </div>
            </div>
        </footer>
    );
}