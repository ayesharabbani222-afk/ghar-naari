import { useEffect, useState, useContext } from "react";
import { NavLink } from "react-router-dom";
import { CartContext } from "../context/CartContext";

function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [drawerOpen, setDrawerOpen] = useState(false);
    const { cart } = useContext(CartContext);
    const cartCount = cart ? cart.length : 0;

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        document.body.style.overflow = drawerOpen ? "hidden" : "";
        return () => { document.body.style.overflow = ""; };
    }, [drawerOpen]);

    const closeDrawer = () => setDrawerOpen(false);

    const navLinks = [
        { to: "/", label: "Home" },
        { to: "/products", label: "Products" },
        { to: "/about-us", label: "About Us" },
        { to: "/admin", label: "Admin" },
    ];

    return (
        <>
            {/* ── NAVBAR HEADER ── */}
            <nav className={`
                fixed top-0 left-0 w-full z-50
                px-6 sm:px-12 transition-all duration-300 ease-in-out
                flex justify-between items-center h-20
                ${scrolled
                    ? "bg-[#5a3a2a] shadow-lg border-b border-[#9b6c4a]/20 h-16"
                    : "bg-transparent border-b border-white/5"}
            `}>

                {/* Left: Logo Section */}
                <div className="flex items-center z-10">
                    <NavLink to="/">
                        <img
                            src="/logonew.png"
                            alt="logo"
                            // Increased heights and added drop-shadow filter to make the gold/script logo clear anywhere
                            className={`w-auto object-contain transition-all duration-300 filter drop-shadow-[0_2px_4px_rgba(255,255,255,0.15)] brightness-[1.25] ${scrolled ? "h-36 sm:h-36" : "h-36 sm:h-36"
                                }`}
                        />
                    </NavLink>
                </div>

                {/* Center: Absolute Dead-Center Navigation Links */}
                <ul className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 gap-8 text-sm font-semibold items-center tracking-wide">
                    {navLinks.map(({ to, label }) => (
                        <li key={to}>
                            <NavLink
                                to={to}
                                className={({ isActive }) =>
                                    isActive
                                        ? "text-[#efdcc7] border-b-2 border-[#d0b08c] pb-1 font-bold"
                                        : "text-[#fff6ea]/80 hover:text-[#fff6ea] transition duration-200"
                                }
                            >
                                {label}
                            </NavLink>
                        </li>
                    ))}
                </ul>

                {/* Right: Actions Section */}
                <div className="flex items-center gap-4 z-10">
                    {/* Professional Cart Icon */}
                    <NavLink
                        to="/cart"
                        className={({ isActive }) => `
                            relative p-2 rounded-full transition duration-200 text-[#fff6ea]/80 hover:bg-white/10 hover:text-[#fff6ea]
                            ${isActive ? "scale-105 text-[#fff6ea]" : ""}
                        `}
                        aria-label="View Cart"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth="2"
                            stroke="currentColor"
                            className="w-6 h-6"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
                        </svg>

                        {/* Floating Item Count Badge */}
                        {cartCount > 0 && (
                            <span className={`absolute top-0 right-0 text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border shadow-sm transition-colors duration-300
                                ${scrolled
                                    ? "bg-[#9b6c4a] text-[#fff6ea] border-[#5a3a2a]/30"
                                    : "bg-[#5a3a2a] text-[#fff6ea] border-[#efdcc7]/30"}`}
                            >
                                {cartCount}
                            </span>
                        )}
                    </NavLink>

                    {/* Mobile Hamburger Icon */}
                    <button
                        className="md:hidden flex flex-col justify-center items-center gap-[4px] w-9 h-9 rounded-lg bg-white/5 border border-white/10"
                        onClick={() => setDrawerOpen(o => !o)}
                        aria-label="Toggle menu"
                    >
                        <span className={`block w-5 h-[2px] bg-[#fff6ea] transition-all duration-300 ${drawerOpen ? "rotate-45 translate-y-[6px]" : ""}`} />
                        <span className={`block w-5 h-[2px] bg-[#fff6ea] transition-all duration-300 ${drawerOpen ? "opacity-0" : ""}`} />
                        <span className={`block w-5 h-[2px] bg-[#fff6ea] transition-all duration-300 ${drawerOpen ? "-rotate-45 -translate-y-[6px]" : ""}`} />
                    </button>
                </div>
            </nav>

            {/* ── MOBILE BACKDROP OVERLAY ── */}
            {drawerOpen && (
                <div onClick={closeDrawer} className="fixed inset-0 bg-black/60 z-[998] backdrop-blur-xs" />
            )}

            {/* ── MOBILE SIDEBAR DRAWER ── */}
            <div
                style={{ transform: drawerOpen ? "translateX(0)" : "translateX(-100%)" }}
                className="fixed top-0 left-0 h-full w-[75vw] max-w-[260px] bg-[#5a3a2a] border-r border-[#9b6c4a]/20 z-[999] transition-transform duration-300 ease-in-out flex flex-col md:hidden"
            >
                <div className="flex items-center justify-between p-4 border-b border-[#9b6c4a]/10">
                    <img src="/logonew.png" alt="logo" className="h-10 object-contain brightness-[1.25]" />
                    <button
                        onClick={closeDrawer}
                        className="w-8 h-8 flex items-center justify-center rounded-lg bg-[#fff6ea]/10 text-[#fff6ea]"
                    >
                        ✕
                    </button>
                </div>

                <div className="py-2 flex-1 overflow-y-auto">
                    {navLinks.map(({ to, label }) => (
                        <NavLink
                            key={to}
                            to={to}
                            onClick={closeDrawer}
                            className={({ isActive }) => `
                                flex items-center px-6 py-3.5 text-sm font-semibold transition-all
                                ${isActive
                                    ? "text-[#efdcc7] bg-[#9b6c4a]/20 border-l-4 border-[#d0b08c]"
                                    : "text-[#fff6ea]/70 hover:text-[#fff6ea]"}
                            `}
                        >
                            {label}
                        </NavLink>
                    ))}

                    <NavLink
                        to="/cart"
                        onClick={closeDrawer}
                        className={({ isActive }) => `
                            flex items-center justify-between px-6 py-3.5 text-sm font-semibold transition-all
                            ${isActive
                                ? "text-[#efdcc7] bg-[#9b6c4a]/20 border-l-4 border-[#d0b08c]"
                                : "text-[#fff6ea]/70 hover:text-[#fff6ea]"}
                        `}
                    >
                        <span className="flex items-center gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-5 h-5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
                            </svg>
                            Cart
                        </span>
                        {cartCount > 0 && (
                            <span className="bg-[#9b6c4a] text-[#fff6ea] px-2.5 py-0.5 rounded-full text-xs font-bold">
                                {cartCount}
                            </span>
                        )}
                    </NavLink>
                </div>
            </div>
        </>
    );
}

export default Navbar;