import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

export default function CartPage() {
    const { cart, removeFromCart, getCartTotal } = useContext(CartContext);

    return (
        /* MAIN BACKGROUND: Uses your base cream light theme (#f6f1e8) */
        <div className="bg-[#f6f1e8] text-[#55361f] min-h-screen pt-32 pb-24 px-4 sm:px-6 lg:px-20 relative overflow-hidden">
            {/* ACCENT GRADIENT: Blends soft cream into your warm beige (#e3d5c2) */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#f6f1e8] via-[#e3d5c2] to-[#f6f1e8] -z-10"></div>
            {/* AMBIENT GLOW: Subtle light drop using your mid-brown accent (#a57a51) */}
            <div className="absolute top-[-100px] right-[-100px] w-[500px] h-[500px] bg-[#a57a51]/10 blur-[150px] rounded-full -z-10"></div>

            <div className="max-w-5xl mx-auto">
                <h1 className="text-3xl sm:text-5xl font-black mb-10 text-[#55361f]">
                    Your <span className="text-[#a57a51]">Cart</span>
                </h1>

                {cart.length === 0 ? (
                    /* EMPTY STATE CARD: Soft border using your muted tan (#d0b08a) */
                    <div className="bg-white/60 border border-[#d0b08a]/40 rounded-3xl p-10 text-center backdrop-blur-md shadow-sm">
                        <h2 className="text-2xl font-bold mb-4 text-[#55361f]">Your cart is empty</h2>
                        <p className="text-[#a57a51] mb-8">Add some amazing products to your cart to get started.</p>
                        <Link to="/products">
                            <button className="px-8 py-3 rounded-xl bg-[#55361f] text-[#f6f1e8] font-bold hover:bg-[#a57a51] hover:scale-105 transition-all duration-300">
                                Browse Products
                            </button>
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* ITEM LIST */}
                        <div className="lg:col-span-2 flex flex-col gap-4">
                            {cart.map((item) => (
                                <div key={item._id || item.id} className="bg-white/70 border border-[#d0b08a]/30 rounded-3xl p-6 flex gap-6 items-center backdrop-blur-md shadow-sm">
                                    <div className="w-20 h-20 bg-[#f6f1e8] rounded-xl p-2 flex items-center justify-center border border-[#e3d5c2]">
                                        <img src={item.image} alt={item.name} className="max-h-full max-w-full object-contain" />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="font-bold text-lg text-[#55361f]">{item.name}</h3>
                                        <div className="text-[#a57a51] font-bold mt-1">Rs. {item.price} x {item.quantity}</div>
                                    </div>
                                    <button
                                        onClick={() => removeFromCart(item._id || item.id)}
                                        className="text-red-600 hover:text-red-700 font-bold px-4 py-2 rounded-xl hover:bg-red-50 transition-all"
                                    >
                                        Remove
                                    </button>
                                </div>
                            ))}
                        </div>

                        {/* ORDER SUMMARY CARD */}
                        <div className="bg-white/80 border border-[#d0b08a]/40 rounded-3xl p-8 h-fit backdrop-blur-md shadow-md">
                            <h2 className="text-2xl font-bold mb-6 border-b border-[#e3d5c2] pb-4 text-[#55361f]">Order Summary</h2>
                            <div className="flex justify-between mb-4 text-[#a57a51] font-medium">
                                <span>Subtotal</span>
                                <span className="text-[#55361f]">Rs. {getCartTotal()}</span>
                            </div>
                            <div className="flex justify-between mb-6 text-[#a57a51] font-medium">
                                <span>Shipping</span>
                                <span>Calculated at checkout</span>
                            </div>
                            <div className="flex justify-between items-center mb-8 border-t border-[#e3d5c2] pt-4">
                                <span className="text-xl font-bold text-[#55361f]">Total</span>
                                <span className="text-3xl font-black text-[#a57a51]">Rs. {getCartTotal()}</span>
                            </div>
                            <Link to="/checkout">
                                {/* SUBMIT BUTTON: Implements your primary deep brown (#55361f) and accent brown (#a57a51) */}
                                <button className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#55361f] to-[#a57a51] text-[#f6f1e8] font-bold text-lg hover:shadow-lg hover:scale-[1.02] transition-all duration-300">
                                    Proceed to Checkout
                                </button>
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}