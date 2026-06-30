import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { API_URL } from "../config";

export default function CheckoutPage() {
    const { cart, getCartTotal, clearCart } = useContext(CartContext);
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const [address, setAddress] = useState({
        fullName: "",
        phone: "",
        addressLine: "",
        city: "",
        email: "" // Added email capture field for the automated confirmation emails
    });

    const SHIPPING_FEE = 300;
    const subtotal = getCartTotal();
    const finalTotal = subtotal + SHIPPING_FEE;

    const handleChange = (e) => {
        setAddress({ ...address, [e.target.name]: e.target.value });
    };

    const handlePlaceOrder = async (e) => {
        e.preventDefault();
        setLoading(true);

        const orderPayload = {
            items: cart.map(item => ({
                productId: item._id || item.id,
                title: item.name,
                quantity: Number(item.quantity),
                priceAtPurchase: Number(item.price)
            })),
            shippingFee: SHIPPING_FEE,
            totalAmount: finalTotal, // Subtotal + 300 Shipping
            shippingAddress: address
        };

        try {
            const response = await fetch(`${API_URL}/api/orders/place-order`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(orderPayload)
            });

            const data = await response.json();

            if (response.ok) {
                alert("Order placed successfully! Confirmation email sent.");
                clearCart();
                navigate("/");
            } else {
                alert(data.error || "Something went wrong while saving your order.");
            }
        } catch (error) {
            console.error("Checkout error:", error);
            alert("Failed to connect to backend server.");
        } finally {
            setLoading(false);
        }
    };

    if (cart.length === 0) {
        return (
            <div className="min-h-screen bg-[#1c120c] text-white flex flex-col items-center justify-center p-6">
                <h2 className="text-2xl font-black mb-4 text-[#efdcc7]">Your bag is empty</h2>
                <button onClick={() => navigate("/products")} className="px-6 py-3 bg-[#b37e42] hover:bg-[#ca965c] text-black font-bold rounded-xl transition">
                    Browse Bags Collection
                </button>
            </div>
        );
    }

    return (
        <div className="bg-[#1c120c] text-white min-h-screen pt-28 pb-16 px-4 sm:px-6 lg:px-16">
            <div className="max-w-6xl mx-auto">
                <h1 className="text-3xl font-black mb-8 text-[#efdcc7]">Secure Checkout</h1>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* Left Panel: Customer Shipping Information */}
                    <form onSubmit={handlePlaceOrder} className="lg:col-span-7 bg-[#2a1b12] border border-white/5 rounded-3xl p-6 sm:p-8 space-y-5">
                        <h2 className="text-lg font-bold text-[#efdcc7] border-b border-white/5 pb-2">1. Delivery Address Details</h2>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs uppercase tracking-wider font-bold text-gray-400 mb-1">Full Name</label>
                                <input type="text" name="fullName" required value={address.fullName} onChange={handleChange} className="w-full p-3 bg-black/30 border border-white/10 rounded-xl outline-none text-white focus:border-[#ca965c] transition" placeholder="John Doe" />
                            </div>
                            <div>
                                <label className="block text-xs uppercase tracking-wider font-bold text-gray-400 mb-1">Phone Number</label>
                                <input type="tel" name="phone" required value={address.phone} onChange={handleChange} className="w-full p-3 bg-black/30 border border-white/10 rounded-xl outline-none text-white focus:border-[#ca965c] transition" placeholder="03XXXXXXXXX" />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs uppercase tracking-wider font-bold text-gray-400 mb-1">Email Address (For Confirmation Mail)</label>
                            <input type="email" name="email" required value={address.email} onChange={handleChange} className="w-full p-3 bg-black/30 border border-white/10 rounded-xl outline-none text-white focus:border-[#ca965c] transition" placeholder="name@domain.com" />
                        </div>

                        <div>
                            <label className="block text-xs uppercase tracking-wider font-bold text-gray-400 mb-1">Street Address</label>
                            <input type="text" name="addressLine" required value={address.addressLine} onChange={handleChange} className="w-full p-3 bg-black/30 border border-white/10 rounded-xl outline-none text-white focus:border-[#ca965c] transition" placeholder="House / Apartment #, Street Name, Area" />
                        </div>

                        <div>
                            <label className="block text-xs uppercase tracking-wider font-bold text-gray-400 mb-1">City</label>
                            <input type="text" name="city" required value={address.city} onChange={handleChange} className="w-full p-3 bg-black/30 border border-white/10 rounded-xl outline-none text-white focus:border-[#ca965c] transition" placeholder="Lahore, Karachi, Islamabad..." />
                        </div>

                        {/* Payment Selection Indicator */}
                        <div className="pt-4">
                            <h2 className="text-lg font-bold text-[#efdcc7] border-b border-white/5 pb-2 mb-3">2. Payment Method</h2>
                            <div className="p-4 bg-black/20 border border-[#ca965c]/40 rounded-xl flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="w-4 h-4 rounded-full bg-[#ca965c] flex items-center justify-center">
                                        <div className="w-1.5 h-1.5 rounded-full bg-black"></div>
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-white">Cash on Delivery (COD)</p>
                                        <p className="text-xs text-gray-400">Pay securely in cash upon receiving your delivery package.</p>
                                    </div>
                                </div>
                                <span className="text-xs bg-[#ca965c]/10 text-[#ca965c] font-bold px-2.5 py-1 rounded-md border border-[#ca965c]/20">Selected</span>
                            </div>
                        </div>

                        <button type="submit" disabled={loading} className="w-full mt-4 py-4 rounded-xl bg-[#b37e42] hover:bg-[#ca965c] text-black font-black text-lg transition tracking-wide disabled:opacity-50">
                            {loading ? "Processing Order Request..." : "Confirm & Place Order"}
                        </button>
                    </form>

                    {/* Right Panel: Checkout Invoice Summary Calculation */}
                    <div className="lg:col-span-5 space-y-6">
                        <div className="bg-[#2a1b12] border border-white/5 rounded-3xl p-6">
                            <h2 className="text-lg font-bold text-[#efdcc7] mb-4 pb-2 border-b border-white/5">Order Summary</h2>

                            <div className="max-h-60 overflow-y-auto space-y-4 pr-1">
                                {cart.map((item) => (
                                    <div key={item._id || item.id} className="flex justify-between items-center border-b border-white/5 pb-3">
                                        <div className="flex items-center gap-3">
                                            <img src={item.image} alt={item.name} className="w-12 h-12 object-contain bg-black/40 border border-white/5 rounded-lg p-1" />
                                            <div>
                                                <p className="font-semibold text-sm text-white">{item.name}</p>
                                                <p className="text-xs text-gray-400">Quantity: {item.quantity}</p>
                                            </div>
                                        </div>
                                        <div className="font-bold text-[#ca965c] text-sm">
                                            Rs. {Number(item.price) * Number(item.quantity)}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Mathematical Calculation Block Details */}
                            <div className="mt-4 pt-4 space-y-2 text-sm text-gray-300">
                                <div className="flex justify-between">
                                    <span>Subtotal</span>
                                    <span className="text-white font-medium">Rs. {subtotal}</span>
                                </div>
                                <div className="flex justify-between border-b border-white/5 pb-3">
                                    <span>Standard Delivery Charges</span>
                                    <span className="text-amber-500 font-bold">Rs. {SHIPPING_FEE}</span>
                                </div>
                                <div className="flex justify-between items-center pt-3">
                                    <span className="text-base text-gray-300">Total Invoice Bill</span>
                                    <span className="text-2xl font-black text-[#efdcc7]">Rs. {finalTotal}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}