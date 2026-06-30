import { useEffect, useState, useContext } from "react";
import { API_URL, getImgUrl } from "../config";
import { CartContext } from "../context/CartContext";

export default function ProductsPage() {
    const [productList, setProductList] = useState([]);
    const { addToCart } = useContext(CartContext);

    useEffect(() => {
        fetch(`${API_URL}/api/products`)
            .then(res => {
                if (!res.ok) throw new Error("API error");
                return res.json();
            })
            .then(data => {
                if (Array.isArray(data)) {
                    const mapped = data.map(p => ({
                        id: p._id,
                        _id: p._id,
                        slug: p.slug,
                        name: p.title || p.name,
                        category: p.category,
                        image: getImgUrl(p.image),
                        description: p.description,
                        technologies: p.technologies || [],
                        features: p.features || [],
                        price: p.price || 0
                    }));
                    setProductList(mapped);
                }
            })
            .catch(err => console.error("Error fetching products:", err));
    }, []);

    return (
        <div className="bg-[#876445] text-[#f4dfba] min-h-screen pt-32 pb-24 px-4 sm:px-6 lg:px-20 relative overflow-hidden">
            {/* Soft decorative background element */}
            <div className="absolute top-0 right-[-10%] w-[500px] h-[500px] bg-[#ca965c]/10 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-[-10%] w-[500px] h-[500px] bg-[#b37e42]/10 blur-[120px] rounded-full pointer-events-none" />

            <section className="relative z-10 max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-12 text-center md:text-left">
                    <span className="text-[#eec373] text-xs uppercase tracking-[4px] font-black mb-2 block">
                        Our Handcrafted Treasures
                    </span>
                    <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
                        The Bag Collection
                    </h1>
                    <p className="text-[#f4dfba]/80 text-sm sm:text-base mt-3 max-w-2xl font-medium leading-relaxed">
                        Every bag is individually detailed with heritage hand embroidery by our exceptional women artisans working from home. Explore true artisan luxury.
                    </p>
                </div>

                {/* Products Grid Container */}
                {productList.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-20 bg-[#5a3a2a]/30 border border-[#ca965c]/20 rounded-3xl">
                        <p className="text-[#f4dfba]/60 font-medium text-base">
                            Our exclusive collection is loading...
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {productList.map((product) => (
                            <div
                                key={product.id}
                                className="bg-[#2d1e16] border border-[#ca965c]/20 rounded-[32px] overflow-hidden flex flex-col shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:border-[#eec373]/30 group"
                            >
                                {/* Bag Image Frame */}
                                <div className="w-full aspect-square bg-[#5a3a2a]/30 overflow-hidden relative border-b border-[#ca965c]/10">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                        onError={(e) => { e.target.src = "/placeholder-bag.png"; }}
                                    />
                                    {product.category && (
                                        <span className="absolute top-4 left-4 bg-[#b37e42] text-white text-[11px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full shadow-md">
                                            {product.category}
                                        </span>
                                    )}
                                </div>

                                {/* Content Details Block */}
                                <div className="p-6 sm:p-7 flex flex-col flex-1">
                                    <h3 className="text-xl font-black text-white tracking-tight mb-2 group-hover:text-[#eec373] transition duration-200">
                                        {product.name}
                                    </h3>

                                    {/* Product Description */}
                                    <p className="text-[#f4dfba]/70 text-sm font-medium leading-relaxed mb-6 flex-1 line-clamp-4">
                                        {product.description || "A beautifully crafted artisan bag featuring detailed custom hand needlework, constructed to support independent women entrepreneurs."}
                                    </p>

                                    {/* Price and Cart Row */}
                                    <div className="mt-auto pt-4 border-t border-[#ca965c]/10 flex items-center justify-between gap-4">
                                        <div className="flex flex-col">
                                            <span className="text-[#eec373] text-[10px] uppercase font-black tracking-widest">
                                                Price
                                            </span>
                                            <span className="text-xl font-black text-white">
                                                Rs. {product.price.toLocaleString()}
                                            </span>
                                        </div>

                                        {/* ⭐ Only Add To Cart Action exists now */}
                                        <button
                                            onClick={() => {
                                                addToCart(product);
                                                alert(`${product.name} has been added to your cart!`);
                                            }}
                                            className="px-6 py-3 rounded-xl bg-[#b37e42] text-white font-bold text-sm hover:bg-[#ca965c] transition-all duration-300 shadow-md transform active:scale-95"
                                        >
                                            Add to Cart
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
}