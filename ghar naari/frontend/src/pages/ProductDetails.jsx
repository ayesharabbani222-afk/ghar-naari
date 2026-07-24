import { useParams, Link } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import { API_URL, getImgUrl } from "../config";
import { CartContext } from "../context/CartContext";

export default function ProductDetails() {
    const { slug } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const { addToCart } = useContext(CartContext);

    useEffect(() => {
        setLoading(true);
        fetch(`${API_URL}/api/products/slug/${slug}`)
            .then(res => {
                if (!res.ok) throw new Error("API error");
                return res.json();
            })
            .then(data => {
                if (data) {
                    const mapped = {
                        id: data._id,
                        _id: data._id,
                        slug: data.slug,
                        name: data.title || data.name,
                        category: data.category,
                        image: getImgUrl(data.image),
                        description: data.description,
                        technologies: data.technologies || [],
                        features: data.features || [],
                        price: data.price || 0
                    };
                    setProduct(mapped);
                } else {
                    setProduct(null);
                }
                setLoading(false);
            })
            .catch(err => {
                console.error("Error loading product detail from DB:", err);
                setProduct(null);
                setLoading(false);
            });
    }, [slug]);

    if (loading) {
        return (
            <div className="bg-black text-white min-h-screen pt-32 text-center text-xl font-bold">
                Loading product details...
            </div>
        );
    }

    if (!product) {
        return (
            <div className="bg-black text-white min-h-screen pt-32 text-center">
                <h2 className="text-2xl font-bold text-red-400 mb-4">Product Not Found!</h2>
                <Link to="/products" className="text-amber-400 hover:underline">Return to Shop</Link>
            </div>
        );
    }

    return (
        <div className="bg-black text-white min-h-screen pt-32 pb-24 overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-r from-[#031426] via-[#02111f] to-[#07384d] -z-10" />

            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-20 grid md:grid-cols-2 gap-12 items-center py-12">
                <div className="flex flex-col gap-6">
                    <span className="text-amber-500 uppercase tracking-[4px] text-sm font-semibold">{product.category}</span>
                    <h1 className="text-3xl sm:text-6xl font-black tracking-tight leading-none">{product.name}</h1>
                    <p className="text-gray-400 text-base sm:text-lg leading-relaxed">{product.description}</p>

                    <div className="text-3xl font-black text-amber-400 my-2">
                        Rs. {product.price}
                    </div>

                    <div className="flex flex-wrap gap-2 mb-4">
                        {product.technologies.map((tech, index) => (
                            <span key={index} className="px-3 py-1 text-xs font-semibold bg-white/10 text-white rounded-full border border-white/10">
                                {tech}
                            </span>
                        ))}
                    </div>

                    <button
                        onClick={() => {
                            addToCart(product);
                            alert(`${product.name} added to cart!`);
                        }}
                        className="w-full sm:w-fit px-10 py-4 rounded-2xl bg-gradient-to-r from-amber-400 to-yellow-500 text-black font-bold text-lg hover:scale-[1.02] transition-all duration-300 shadow-lg shadow-amber-500/10"
                    >
                        Add To Cart
                    </button>
                </div>

                <div className="w-full flex items-center justify-center p-6 bg-white/5 border border-white/10 rounded-[30px] backdrop-blur-md">
                    <div className="relative w-full h-96 flex items-center justify-center">
                        <img src={product.image} alt={product.name} className="max-h-full max-w-full object-contain rounded-2xl" />
                    </div>
                </div>
            </section>

            {product.features && product.features.length > 0 && (
                <section className="py-12 sm:py-24 px-4 sm:px-6 lg:px-20">
                    <div className="max-w-7xl mx-auto">
                        <div className="mb-16">
                            <p className="text-amber-500 uppercase tracking-[4px] mb-4 text-sm">Product Features</p>
                            <h2 className="text-4xl font-black">Smart Features & Capabilities</h2>
                        </div>
                        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">
                            {product.features.map((feature, index) => (
                                <div key={index} className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-amber-500/40 transition-all duration-300">
                                    <div className="text-amber-500 text-3xl sm:text-5xl font-black mb-6">0{index + 1}</div>
                                    <h3 className="text-xl font-semibold leading-relaxed">{feature}</h3>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </div>
    );
}