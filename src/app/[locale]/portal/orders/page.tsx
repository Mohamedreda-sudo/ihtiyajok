export default function AdminOrders() {
    const orders = [
        { id: "ORD-1029", date: "2024-05-12", customer: "Sarah M.", items: 2, total: "1,200 MAD", status: "Pending" },
        { id: "ORD-1028", date: "2024-05-11", customer: "Amina K.", items: 1, total: "3,500 MAD", status: "Shipped" },
        { id: "ORD-1027", date: "2024-05-10", customer: "Leila B.", items: 3, total: "850 MAD", status: "Contacted" },
        { id: "ORD-1026", date: "2024-05-09", customer: "Fatima Z.", items: 1, total: "420 MAD", status: "Delivered" },
    ];

    return (
        <div className="max-w-6xl mx-auto">
            <div className="flex justify-between items-end mb-8">
                <div>
                    <h1 className="text-2xl font-serif text-brand-text mb-1">Orders</h1>
                    <p className="text-sm text-neutral-500">Manage and preview all customer inquiry requests.</p>
                </div>
                <div className="flex gap-4">
                    <input type="text" placeholder="Search orders..." className="px-4 py-2 border border-neutral-200 text-sm outline-none focus:border-brand-text bg-white" />
                    <select className="px-4 py-2 border border-neutral-200 text-sm outline-none focus:border-brand-text bg-white">
                        <option>All Statuses</option>
                        <option>Pending</option>
                        <option>Contacted</option>
                        <option>Shipped</option>
                    </select>
                </div>
            </div>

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
                            {orders.map((order, i) => (
                                <tr key={i} className="border-b border-neutral-100 last:border-0 hover:bg-neutral-50 transition-colors">
                                    <td className="py-4 px-6 text-brand-text font-medium">{order.id}</td>
                                    <td className="py-4 px-6 text-neutral-500">{order.date}</td>
                                    <td className="py-4 px-6 text-neutral-800">{order.customer}</td>
                                    <td className="py-4 px-6 text-center text-neutral-600">{order.items}</td>
                                    <td className="py-4 px-6 text-right font-medium text-brand-text">{order.total}</td>
                                    <td className="py-4 px-6 text-center">
                                        <span className={`px-3 py-1 text-[10px] uppercase tracking-wider rounded-full font-medium ${order.status === 'Pending' ? 'bg-amber-100 text-amber-700' :
                                                order.status === 'Shipped' ? 'bg-emerald-100 text-emerald-700' :
                                                    order.status === 'Delivered' ? 'bg-neutral-200 text-neutral-700' :
                                                        'bg-blue-100 text-blue-700'
                                            }`}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="py-4 px-6 text-right">
                                        <button className="text-[10px] font-sans tracking-widest uppercase text-brand-text hover:text-brand-accent transition-colors underline decoration-brand-accent/30 underline-offset-4">
                                            Preview
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
