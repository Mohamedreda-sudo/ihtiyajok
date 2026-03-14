"use client";
import { useEffect } from 'react';
import { Package, TrendingUp, AlertCircle, Star, StarOff } from 'lucide-react';
import { useProductStore } from '@/store/useProductStore';

export default function AdminDashboard() {
    const products = useProductStore((s) => s.products);
    const toggleFeatured = useProductStore((s) => s.toggleFeatured);
    const fetchProducts = useProductStore((s) => s.fetchProducts);

    useEffect(() => { fetchProducts(); }, [fetchProducts]);

    const totalProducts = products.length;
    const featuredCount = products.filter((p) => p.featured).length;
    const lowStockItems = products.filter((p) => p.stock > 0 && p.stock <= 3);
    const outOfStockItems = products.filter((p) => p.stock === 0);
    const totalRevenuePotential = products.reduce((sum, p) => sum + p.price * p.stock, 0);

    const stats = [
        { label: "Total Products", value: totalProducts.toString(), trend: `${featuredCount} featured`, icon: <Package className="w-5 h-5 text-blue-600" /> },
        { label: "Inventory Value", value: `${totalRevenuePotential.toLocaleString()} MAD`, trend: "Potential revenue", icon: <TrendingUp className="w-5 h-5 text-emerald-600" /> },
        { label: "Low Stock", value: `${lowStockItems.length} Item${lowStockItems.length !== 1 ? 's' : ''}`, trend: lowStockItems.length > 0 ? "Needs attention" : "All good", icon: <AlertCircle className="w-5 h-5 text-amber-600" /> },
        { label: "Out of Stock", value: `${outOfStockItems.length} Item${outOfStockItems.length !== 1 ? 's' : ''}`, trend: outOfStockItems.length > 0 ? "Needs restocking" : "All items available", icon: <AlertCircle className="w-5 h-5 text-rose-600" /> },
    ];

    return (
        <div className="flex flex-col gap-8 max-w-6xl mx-auto">
            <div>
                <h1 className="text-2xl font-serif text-brand-text mb-1">Dashboard Overview</h1>
                <p className="text-sm text-neutral-500">Welcome back. Here is what's happening today.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat, i) => (
                    <div key={i} className="bg-white p-6 border border-neutral-200 shadow-sm flex flex-col gap-4">
                        <div className="flex justify-between items-start">
                            <span className="text-[10px] uppercase tracking-widest text-neutral-500">{stat.label}</span>
                            {stat.icon}
                        </div>
                        <div>
                            <p className="text-2xl font-serif text-brand-text">{stat.value}</p>
                            <p className="text-xs text-neutral-400 mt-1">{stat.trend}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Featured Products Management */}
                <div className="lg:col-span-2 bg-white border border-neutral-200 shadow-sm p-6">
                    <div className="flex justify-between items-center mb-6">
                        <div>
                            <h2 className="text-lg font-serif text-brand-text">Featured Products</h2>
                            <p className="text-xs text-neutral-400 mt-1">Toggle which products appear on the home page</p>
                        </div>
                    </div>
                    <div className="flex flex-col gap-3">
                        {products.map((product) => (
                            <div key={product.id} className="flex items-center justify-between p-4 border border-neutral-100 hover:bg-neutral-50 transition-colors">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 bg-neutral-100 rounded-sm overflow-hidden shrink-0">
                                        {product.images[0] && (
                                            <img src={product.images[0]} alt="" className="w-full h-full object-cover" />
                                        )}
                                    </div>
                                    <div>
                                        <p className="text-sm font-medium text-brand-text">{product.title}</p>
                                        <p className="text-xs text-neutral-400">{product.price} MAD • {product.stock} in stock</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => toggleFeatured(product.id)}
                                    className={`flex items-center gap-2 px-4 py-2 text-[10px] uppercase tracking-widest font-sans border transition-colors ${
                                        product.featured
                                            ? 'border-amber-300 bg-amber-50 text-amber-700 hover:bg-amber-100'
                                            : 'border-neutral-200 text-neutral-500 hover:bg-neutral-100'
                                    }`}
                                >
                                    {product.featured ? <Star className="w-3.5 h-3.5 fill-current" /> : <StarOff className="w-3.5 h-3.5" />}
                                    {product.featured ? 'Featured' : 'Not Featured'}
                                </button>
                            </div>
                        ))}
                        {products.length === 0 && (
                            <p className="text-sm text-neutral-400 text-center py-8">No products yet. Add products from the Inventory page.</p>
                        )}
                    </div>
                </div>

                {/* Inventory Alerts */}
                <div className="bg-white border border-neutral-200 shadow-sm p-6">
                    <h2 className="text-lg font-serif text-brand-text mb-6">Inventory Alerts</h2>
                    <div className="flex flex-col gap-4">
                        {[...lowStockItems, ...outOfStockItems].length === 0 ? (
                            <p className="text-sm text-neutral-400 text-center py-8">All products are well stocked ✓</p>
                        ) : (
                            [...lowStockItems, ...outOfStockItems].map((item) => (
                                <div key={item.id} className="flex justify-between items-center p-4 border border-rose-100 bg-rose-50/30">
                                    <div>
                                        <p className="text-sm font-medium text-brand-text leading-tight">{item.title}</p>
                                        <p className="text-xs text-neutral-500 mt-1">Stock: {item.stock}</p>
                                    </div>
                                    <span className={`text-[9px] px-2 py-1 uppercase tracking-wider border font-medium ${
                                        item.stock === 0 ? 'border-rose-300 text-rose-700 bg-rose-100' : 'border-amber-300 text-amber-700 bg-amber-100'
                                    }`}>
                                        {item.stock === 0 ? 'Out of Stock' : 'Low Stock'}
                                    </span>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
