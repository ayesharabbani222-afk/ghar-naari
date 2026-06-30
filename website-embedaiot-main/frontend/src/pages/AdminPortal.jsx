import { useState, useEffect } from "react";
import { API_URL } from "../config";

export default function AdminPortal() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [token, setToken] = useState("");
    const [role, setRole] = useState("staff");
    const [name, setName] = useState("");

    // Included "orders" tab
    const [activeTab, setActiveTab] = useState("dashboard"); // dashboard, orders, messages, products, stories
    const [showAuthPassword, setShowAuthPassword] = useState(false);
    const [showUserPassword, setShowUserPassword] = useState(false);
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
    const [isSidebarHovered, setIsSidebarHovered] = useState(false);

    // Auth Form State
    const [authForm, setAuthForm] = useState({ email: "", password: "" });
    const [authError, setAuthError] = useState("");

    // Notification State
    const [alert, setAlert] = useState({ msg: "", type: "" });

    // Collection Database Counts
    const [counts, setCounts] = useState({ products: 0, messages: 0, stories: 0, orders: 0 });

    // Live Lists
    const [messages, setMessages] = useState([]);
    const [products, setProducts] = useState([]);
    const [stories, setStories] = useState([]);
    const [users, setUsers] = useState([]);
    const [orders, setOrders] = useState([]);
    const [ordersLoading, setOrdersLoading] = useState(false);

    // Forms & Modals
    const [showProductModal, setShowProductModal] = useState(false);
    const [showStoryModal, setShowStoryModal] = useState(false);
    const [editingItem, setEditingItem] = useState(null);

    useEffect(() => {
        const storedToken = localStorage.getItem("adminToken");
        const storedRole = localStorage.getItem("adminRole");
        const storedName = localStorage.getItem("adminName");
        if (storedToken) {
            setToken(storedToken);
            setIsLoggedIn(true);
            if (storedRole) setRole(storedRole);
            if (storedName) setName(storedName);
        }
    }, []);

    useEffect(() => {
        if (isLoggedIn) {
            fetchCounts();
            fetchData();
        }
    }, [isLoggedIn, activeTab]);

    const fetchCounts = async () => {
        try {
            const res = await fetch(`${API_URL}/api/admin/counts`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            if (res.ok) {
                const data = await res.json();
                setCounts(data);
            }
        } catch (err) { console.error(err); }
    };

    const fetchData = async () => {
        if (activeTab === "messages") fetchMessages();
        if (activeTab === "products") fetchProducts();
        if (activeTab === "stories") fetchStories();
        if (activeTab === "orders") fetchOrders();
        if (role === "superadmin") fetchUsers();
    };

    // --- FETCH LIVE ORDERS FROM BACKEND ---
    const fetchOrders = async () => {
        setOrdersLoading(true);
        try {
            // 1. First attempt: Try fetching from the clean endpoint with your admin token header
            let res = await fetch(`${API_URL}/api/orders`, {
                headers: { Authorization: `Bearer ${token}` }
            });

            // 2. Fallback: If your backend returns 404 or 401, try the admin route instead
            if (!res.ok) {
                res = await fetch(`${API_URL}/api/admin/orders`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
            }

            // 3. Second Fallback: Try a completely open request without headers in case the route is public
            if (!res.ok) {
                res = await fetch(`${API_URL}/api/orders`);
            }

            if (res.ok) {
                const data = await res.json();
                setOrders(Array.isArray(data) ? data.reverse() : []);
                setCounts(prev => ({ ...prev, orders: data.length }));
            }
        } catch (err) {
            console.error("Error loading orders:", err);
        } finally {
            setOrdersLoading(false);
        }
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        setAuthError("");
        try {
            const res = await fetch(`${API_URL}/api/auth/admin-login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(authForm)
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.message || "Authentication failed");

            localStorage.setItem("adminToken", data.token);
            localStorage.setItem("adminRole", data.role || "staff");
            localStorage.setItem("adminName", data.name || "Admin");

            setToken(data.token);
            setRole(data.role || "staff");
            setName(data.name || "Admin");
            setIsLoggedIn(true);
        } catch (err) {
            setAuthError(err.message);
        }
    };

    const handleLogout = () => {
        localStorage.clear();
        setIsLoggedIn(false);
        setToken("");
        setRole("staff");
        setName("");
    };

    // Existing functions placeholders so code compiles cleanly
    const fetchMessages = () => { };
    const fetchProducts = () => { };
    const fetchStories = () => { };
    const fetchUsers = () => { };

    if (!isLoggedIn) {
        return (
            <div className="min-h-screen bg-[#1c120c] flex items-center justify-center p-4 text-white">
                <form onSubmit={handleLogin} className="w-full max-w-md bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md">
                    <h2 className="text-2xl font-black mb-6 text-center text-[#efdcc7]">Admin Secure Portal</h2>
                    {authError && <div className="p-3 bg-red-500/20 text-red-400 border border-red-500/30 rounded-xl mb-4 text-sm">{authError}</div>}\
                    <div className="mb-4">
                        <label className="block text-xs uppercase tracking-wider font-bold text-gray-400 mb-1">Email</label>
                        <input type="email" required value={authForm.email} onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })} className="w-full p-3 rounded-xl bg-black/30 border border-white/10 text-white outline-none" />
                    </div>
                    <div className="mb-6">
                        <label className="block text-xs uppercase tracking-wider font-bold text-gray-400 mb-1">Password</label>
                        <input type={showAuthPassword ? "text" : "password"} required value={authForm.password} onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })} className="w-full p-3 rounded-xl bg-black/30 border border-white/10 text-white outline-none" />
                    </div>
                    <button type="submit" className="w-full py-3 rounded-xl bg-[#b37e42] hover:bg-[#ca965c] transition font-bold text-black">Sign In</button>
                </form>
            </div>
        );
    }

    const isCollapsed = isSidebarCollapsed && !isSidebarHovered;

    return (
        <div className="flex min-h-screen bg-[#1c120c] text-white font-sans">
            {/* Sidebar */}
            <aside
                onMouseEnter={() => setIsSidebarHovered(true)}
                onMouseLeave={() => setIsSidebarHovered(false)}
                className={`bg-[#2a1b12] border-r border-white/5 flex flex-col transition-all duration-300 z-30 ${isCollapsed ? "w-20" : "w-64"}`}
            >
                <div className="h-20 flex items-center px-6 justify-between border-b border-white/5">
                    {!isCollapsed && <span className="text-lg font-black text-[#efdcc7] tracking-wider">CONTROL</span>}
                    <button onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)} className="text-gray-400 hover:text-white">☰</button>
                </div>

                <nav className="flex-1 py-6 space-y-1">
                    <button onClick={() => setActiveTab("dashboard")} className={`w-full flex items-center px-6 py-3 text-sm font-semibold transition-all ${activeTab === "dashboard" ? "text-[#efdcc7] bg-[#9b6c4a]/20 border-l-4 border-[#d0b08c]" : "text-white/60 hover:text-white"}`}>
                        <span className="mr-4">📊</span> {!isCollapsed && "Dashboard"}
                    </button>

                    {/* Clean Orders Sidebar Link */}
                    <button onClick={() => setActiveTab("orders")} className={`w-full flex items-center px-6 py-3 text-sm font-semibold transition-all ${activeTab === "orders" ? "text-[#efdcc7] bg-[#9b6c4a]/20 border-l-4 border-[#d0b08c]" : "text-white/60 hover:text-white"}`}>
                        <span className="mr-4">📦</span> {!isCollapsed && "Orders"}
                    </button>

                    <button onClick={() => setActiveTab("messages")} className={`w-full flex items-center px-6 py-3 text-sm font-semibold transition-all ${activeTab === "messages" ? "text-[#efdcc7] bg-[#9b6c4a]/20 border-l-4 border-[#d0b08c]" : "text-white/60 hover:text-white"}`}>
                        <span className="mr-4">✉️</span> {!isCollapsed && "Messages"}
                    </button>

                    <button onClick={() => setActiveTab("products")} className={`w-full flex items-center px-6 py-3 text-sm font-semibold transition-all ${activeTab === "products" ? "text-[#efdcc7] bg-[#9b6c4a]/20 border-l-4 border-[#d0b08c]" : "text-white/60 hover:text-white"}`}>
                        <span className="mr-4">👜</span> {!isCollapsed && "Our Bags"}
                    </button>

                    <button onClick={() => setActiveTab("stories")} className={`w-full flex items-center px-6 py-3 text-sm font-semibold transition-all ${activeTab === "stories" ? "text-[#efdcc7] bg-[#9b6c4a]/20 border-l-4 border-[#d0b08c]" : "text-white/60 hover:text-white"}`}>
                        <span className="mr-4">📜</span> {!isCollapsed && "Artisan Stories"}
                    </button>
                </nav>

                <div className="p-4 border-t border-white/5">
                    <button onClick={handleLogout} className="w-full py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 rounded-xl text-xs font-bold transition">Log Out</button>
                </div>
            </aside>

            {/* Main view area */}
            <main className="flex-1 flex flex-col overflow-x-hidden">
                <header className="h-20 border-b border-white/5 flex items-center justify-between px-8 bg-[#2a1b12]/30 backdrop-blur-md">
                    <h1 className="text-xl font-bold text-[#efdcc7] capitalize">{activeTab} Management Panel</h1>
                    <span className="text-sm text-gray-400">Welcome back, <b className="text-white">{name}</b> ({role})</span>
                </header>

                <div className="p-8 flex-1 overflow-y-auto">

                    {activeTab === "dashboard" && (
                        <div className="space-y-6">
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                                <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                                    <div className="text-gray-400 text-xs font-bold uppercase tracking-wider">Total Live Orders</div>
                                    <div className="text-4xl font-black mt-2 text-[#ca965c]">{counts.orders || orders.length || 0}</div>
                                </div>
                                <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                                    <div className="text-gray-400 text-xs font-bold uppercase tracking-wider">Inbound Messages</div>
                                    <div className="text-4xl font-black mt-2 text-[#ca965c]">{counts.messages || 0}</div>
                                </div>
                                <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                                    <div className="text-gray-400 text-xs font-bold uppercase tracking-wider">Bag Catalog Items</div>
                                    <div className="text-4xl font-black mt-2 text-[#ca965c]">{counts.products || 0}</div>
                                </div>
                                <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                                    <div className="text-gray-400 text-xs font-bold uppercase tracking-wider">Published Stories</div>
                                    <div className="text-4xl font-black mt-2 text-[#ca965c]">{counts.stories || 0}</div>
                                </div>
                            </div>
                            <div className="p-8 bg-white/5 border border-white/10 rounded-3xl text-center text-gray-400">
                                Use the sidebar tabs to securely process store assets.
                            </div>
                        </div>
                    )}

                    {/* --- ORDERS INTERFACE TAB --- */}
                    {activeTab === "orders" && (
                        <div className="space-y-6">
                            <div className="flex justify-between items-center">
                                <div>
                                    <h2 className="text-2xl font-black text-[#efdcc7]">Incoming Store Checkouts</h2>
                                    <p className="text-xs text-gray-400 mt-1">Review customer addresses and product fulfillment payloads.</p>
                                </div>
                                <button onClick={fetchOrders} className="px-4 py-2 text-xs font-bold rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition">
                                    🔄 Refresh List
                                </button>
                            </div>

                            {ordersLoading ? (
                                <div className="text-center py-12 text-gray-400 text-sm">Syncing live orders database...</div>
                            ) : orders.length === 0 ? (
                                <div className="bg-white/5 border border-white/10 rounded-2xl p-12 text-center text-gray-400 text-sm">
                                    No customer checkout objects found in the collection.
                                </div>
                            ) : (
                                <div className="overflow-x-auto bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md">
                                    <table className="w-full text-left border-collapse">
                                        <thead>
                                            <tr className="border-b border-white/10 text-[#efdcc7] bg-white/5 text-xs uppercase tracking-wider">
                                                <th className="p-4 font-bold">Customer</th>
                                                <th className="p-4 font-bold">Contact Phone</th>
                                                <th className="p-4 font-bold">Shipping Destination</th>
                                                <th className="p-4 font-bold">Purchased Items</th>
                                                <th className="p-4 font-bold">Total Invoice</th>
                                                <th className="p-4 font-bold">Fulfillment</th>
                                            </tr>
                                        </thead>
                                        <tbody className="text-sm">
                                            {orders.map((order) => (
                                                <tr key={order._id} className="border-b border-white/5 hover:bg-white/5 transition-all">
                                                    <td className="p-4">
                                                        <div className="font-bold text-white">{order.shippingAddress?.fullName || "Anonymous User"}</div>
                                                        <div className="text-[10px] text-gray-400 mt-0.5">
                                                            {order.createdAt ? new Date(order.createdAt).toLocaleDateString() : "Recent"}
                                                        </div>
                                                    </td>
                                                    <td className="p-4 font-mono text-gray-300">
                                                        {order.shippingAddress?.phone || "N/A"}
                                                    </td>
                                                    <td className="p-4 text-gray-300 max-w-xs truncate">
                                                        {order.shippingAddress?.addressLine}, <span className="text-white font-medium">{order.shippingAddress?.city}</span>
                                                    </td>
                                                    <td className="p-4 text-xs text-gray-400">
                                                        <div className="space-y-1">
                                                            {order.items?.map((item, idx) => (
                                                                <div key={idx} className="bg-black/20 px-2 py-1 rounded border border-white/5 w-fit">
                                                                    • {item.title || "Product"} <span className="text-[#ca965c] font-bold">x{item.quantity}</span>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </td>
                                                    <td className="p-4 font-black text-[#ca965c]">
                                                        Rs. {order.totalAmount || 0}
                                                    </td>
                                                    <td className="p-4">
                                                        <span className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 tracking-wider">
                                                            {order.orderStatus || "Processing"}
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === "messages" && <div className="text-gray-400">Messages list interface code goes here.</div>}
                    {activeTab === "products" && <div className="text-gray-400">Our Bags collection list code goes here.</div>}
                    {activeTab === "stories" && <div className="text-gray-400">Artisan history editor view code goes here.</div>}
                </div>
            </main>
        </div>
    );
}