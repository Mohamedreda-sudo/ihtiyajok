"use client";
import { useEffect, useState } from 'react';
import { useOrderStore, Order } from '@/store/useOrderStore';
import { Eye, X, Calendar, User, MapPin, Phone, Package, CreditCard, ChevronRight } from 'lucide-react';

export default function AdminOrders() {
    const { orders, loading, fetchOrders, updateOrderStatus } = useOrderStore();
    const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

    useEffect(() => {
        fetchOrders();
    }, [fetchOrders]);

    const getStatusStyles = (status: Order['status']) => {
        switch (status) {
            case 'Pending': return 'bg-amber-100 text-amber-700';
            case 'Shipped': return 'bg-emerald-100 text-emerald-700';
            case 'Delivered': return 'bg-neutral-200 text-neutral-700';
            case 'Cancelled': return 'bg-rose-100 text-rose-700';
            default: return 'bg-blue-100 text-blue-700';
        }
    };

    return (
        <div className="max-w-6xl mx-auto">
            <div className="flex justify-between items-end mb-8">
                <div>
                    <h1 className="text-2xl font-serif text-brand-text mb-1">Orders</h1>
                    <p className="text-sm text-neutral-500">Manage and preview all customer inquiry requests.</p>
                </div>
                <div className="flex gap-4">
                    <input type="text" placeholder="Search orders..." className="px-4 py-2 border border-neutral-200 text-sm outline-none focus:border-brand-text bg-white" />
                </div>
            </div>

            {loading && orders.length === 0 ? (
                <div className="py-20 text-center text-neutral-400">Loading orders...</div>
            ) : orders.length === 0 ? (
                <div className="bg-white border border-neutral-200 shadow-sm py-20 text-center text-neutral-400">
                    No orders found.
                </div>
            ) : (
                <div className="bg-white border border-neutral-200 shadow-sm">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-neutral-50 border-b border-neutral-200">
                                    <th className="py-4 px-6 text-[10px] uppercase tracking-widest text-neutral-500 font-medium whitespace-nowrap">Order ID</th>
                                    <th className="py-4 px-6 text-[10px] uppercase tracking-widest text-neutral-500 font-medium whitespace-nowrap">Date</th>
                                    <th className="py-4 px-6 text-[10px] uppercase tracking-widest text-neutral-500 font-medium whitespace-nowrap">Customer</th>
                                    <th className="py-4 px-6 text-[10px] uppercase tracking-widest text-neutral-500 font-medium whitespace-nowrap text-center">Items</th>
                                    <th className="py-4 px-6 text-[10px] uppercase tracking-widest text-neutral-500 font-medium whitespace-nowrap text-right">Total</th>
                                    <th className="py-4 px-6 text-[10px] uppercase tracking-widest text-neutral-500 font-medium whitespace-nowrap text-center">Status</th>
                                    <th className="py-4 px-6 text-[10px] uppercase tracking-widest text-neutral-500 font-medium whitespace-nowrap text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="text-sm">
                                {orders.map((order) => (
                                    <tr key={order.id} className="border-b border-neutral-100 last:border-0 hover:bg-neutral-50 transition-colors">
                                        <td className="py-4 px-6 text-brand-text font-medium text-xs">#{order.id.slice(-6).toUpperCase()}</td>
                                        <td className="py-4 px-6 text-neutral-500">{new Date(order.date).toLocaleDateString()}</td>
                                        <td className="py-4 px-6 text-neutral-800">{order.customer.name}</td>
                                        <td className="py-4 px-6 text-center text-neutral-600">{order.items.reduce((acc, item) => acc + item.quantity, 0)}</td>
                                        <td className="py-4 px-6 text-right font-medium text-brand-text">{order.total + (order.shipping || 0)} MAD</td>
                                        <td className="py-4 px-6 text-center">
                                            <span className={`px-3 py-1 text-[10px] uppercase tracking-wider rounded-full font-medium ${getStatusStyles(order.status)}`}>
                                                {order.status}
                                            </span>
                                        </td>
                                        <td className="py-4 px-6 text-right">
                                            <button 
                                                onClick={() => setSelectedOrder(order)}
                                                className="text-[10px] font-sans tracking-widest uppercase text-brand-text hover:text-brand-accent transition-colors underline decoration-brand-accent/30 underline-offset-4"
                                            >
                                                Preview
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* Order Detail Modal */}
            {selectedOrder && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
                    <div className="bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl border border-neutral-200">
                        {/* Modal Header */}
                        <div className="flex justify-between items-center p-6 border-b border-neutral-200 sticky top-0 bg-white z-10">
                            <div>
                                <h2 className="text-lg font-serif text-brand-text">Order Details</h2>
                                <p className="text-[10px] uppercase tracking-widest text-neutral-400 font-sans">#{selectedOrder.id.toUpperCase()}</p>
                            </div>
                            <button onClick={() => setSelectedOrder(null)} className="p-2 hover:bg-neutral-100 rounded transition-colors">
                                <X className="w-5 h-5 text-neutral-500" />
                            </button>
                        </div>

                        {/* Modal Body */}
                        <div className="p-8 space-y-8">
                            {/* Grid Info */}
                            <div className="grid grid-cols-2 gap-8">
                                <div className="space-y-4">
                                    <div className="flex items-center gap-3">
                                        <User className="w-4 h-4 text-neutral-400" />
                                        <div>
                                            <p className="text-[9px] uppercase tracking-widest text-neutral-400 font-sans">Customer</p>
                                            <p className="text-sm font-medium text-brand-text">{selectedOrder.customer.name}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Phone className="w-4 h-4 text-neutral-400" />
                                        <div>
                                            <p className="text-[9px] uppercase tracking-widest text-neutral-400 font-sans">Phone</p>
                                            <p className="text-sm font-medium text-brand-text">{selectedOrder.customer.phone}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Calendar className="w-4 h-4 text-neutral-400" />
                                        <div>
                                            <p className="text-[9px] uppercase tracking-widest text-neutral-400 font-sans">Date</p>
                                            <p className="text-sm font-medium text-brand-text">{new Date(selectedOrder.date).toLocaleString()}</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <div className="flex items-start gap-3">
                                        <MapPin className="w-4 h-4 text-neutral-400 mt-1" />
                                        <div>
                                            <p className="text-[9px] uppercase tracking-widest text-neutral-400 font-sans">Shipping Address</p>
                                            <p className="text-sm font-medium text-brand-text">{selectedOrder.customer.city}</p>
                                            <p className="text-xs text-neutral-500 mt-1">{selectedOrder.customer.address}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Status Section */}
                            <div className="bg-neutral-50 p-6 flex items-center justify-between border border-neutral-100">
                                <div>
                                    <p className="text-[9px] uppercase tracking-widest text-neutral-400 font-sans mb-2">Current Status</p>
                                    <select 
                                        value={selectedOrder.status}
                                        onChange={(e) => updateOrderStatus(selectedOrder.id, e.target.value as any)}
                                        className="bg-white border border-neutral-200 px-4 py-2 text-xs outline-none focus:border-brand-text"
                                    >
                                        <option value="Pending">Pending</option>
                                        <option value="Contacted">Contacted</option>
                                        <option value="Shipped">Shipped</option>
                                        <option value="Delivered">Delivered</option>
                                        <option value="Cancelled">Cancelled</option>
                                    </select>
                                </div>
                                <div className="text-right">
                                    <span className={`px-4 py-1.5 text-[10px] uppercase tracking-[0.2em] rounded-full font-medium ${getStatusStyles(selectedOrder.status)}`}>
                                        {selectedOrder.status}
                                    </span>
                                </div>
                            </div>

                            {/* Items Table */}
                            <div>
                                <p className="text-[9px] uppercase tracking-widest text-neutral-400 font-sans mb-4">Order Summary</p>
                                <div className="space-y-4">
                                    {selectedOrder.items.map((item, idx) => (
                                        <div key={idx} className="flex gap-4 items-center">
                                            <div className="w-16 h-16 bg-neutral-100 flex-shrink-0">
                                                {item.image && <img src={item.image} alt="" className="w-full h-full object-cover" />}
                                            </div>
                                            <div className="flex-1">
                                                <p className="text-sm font-medium text-brand-text">{item.title}</p>
                                                <p className="text-xs text-neutral-400">
                                                    {item.size ? `Size: ${item.size} | ` : ''} 
                                                    {item.quantity} x {item.price} MAD
                                                </p>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-sm font-medium text-brand-text">{item.price * item.quantity} MAD</p>
                                            </div>
                                        </div>
                                    ))}
                                    
                                    <div className="pt-4 border-t border-neutral-100 space-y-2">
                                        <div className="flex justify-between text-xs text-neutral-500">
                                            <span>Subtotal</span>
                                            <span>{selectedOrder.total} MAD</span>
                                        </div>
                                        <div className="flex justify-between text-xs text-neutral-500">
                                            <span>Shipping</span>
                                            <span>{selectedOrder.shipping || 0} MAD</span>
                                        </div>
                                        <div className="flex justify-between text-sm font-serif text-brand-text pt-2 border-t border-neutral-100">
                                            <span>Total</span>
                                            <span className="font-bold">{selectedOrder.total + (selectedOrder.shipping || 0)} MAD</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Modal Footer */}
                        <div className="flex justify-end p-6 border-t border-neutral-200 sticky bottom-0 bg-white">
                            <button 
                                onClick={() => setSelectedOrder(null)}
                                className="px-8 py-3 bg-brand-text text-white text-[10px] uppercase tracking-widest font-sans hover:bg-brand-text/90 transition-colors"
                            >
                                Close Preview
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
