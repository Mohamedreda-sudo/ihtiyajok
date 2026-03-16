import { create } from 'zustand';
import { db } from '@/utils/firebase/client';
import { 
    collection, 
    getDocs, 
    addDoc, 
    updateDoc, 
    deleteDoc, 
    doc, 
    query, 
    orderBy,
    onSnapshot
} from 'firebase/firestore';

export interface OrderItem {
    id: string;
    slug: string;
    title: string;
    price: number;
    quantity: number;
    size?: string;
    image?: string;
}

export interface Order {
    id: string;
    date: string;
    customer: {
        name: string;
        phone: string;
        city: string;
        address: string;
    };
    items: OrderItem[];
    total: number;
    shipping: number;
    status: 'Pending' | 'Contacted' | 'Shipped' | 'Delivered' | 'Cancelled';
}

interface OrderStore {
    orders: Order[];
    loading: boolean;
    fetchOrders: () => Promise<void>;
    addOrder: (order: Omit<Order, 'id' | 'date' | 'status'>) => Promise<string>;
    updateOrderStatus: (id: string, status: Order['status']) => Promise<void>;
    deleteOrder: (id: string) => Promise<void>;
}

export const useOrderStore = create<OrderStore>()((set, get) => ({
    orders: [],
    loading: false,

    fetchOrders: async () => {
        set({ loading: true });
        try {
            const ordersRef = collection(db, 'orders');
            const q = query(ordersRef, orderBy('date', 'desc'));
            const querySnapshot = await getDocs(q);
            
            const orders = querySnapshot.docs.map(doc => ({
                ...doc.data(),
                id: doc.id
            } as Order));

            set({ orders });
        } catch (err) {
            console.error('Failed to fetch orders:', err);
        } finally {
            set({ loading: false });
        }
    },

    addOrder: async (orderData) => {
        try {
            const fullOrder = {
                ...orderData,
                date: new Date().toISOString(),
                status: 'Pending'
            };
            const docRef = await addDoc(collection(db, 'orders'), fullOrder);
            return docRef.id;
        } catch (err) {
            console.error('Failed to add order:', err);
            throw err;
        }
    },

    updateOrderStatus: async (id, status) => {
        try {
            const orderRef = doc(db, 'orders', id);
            await updateDoc(orderRef, { status });
            set((state) => ({
                orders: state.orders.map(o => o.id === id ? { ...o, status } : o)
            }));
        } catch (err) {
            console.error('Failed to update order status:', err);
        }
    },

    deleteOrder: async (id) => {
        try {
            await deleteDoc(doc(db, 'orders', id));
            set((state) => ({
                orders: state.orders.filter(o => o.id !== id)
            }));
        } catch (err) {
            console.error('Failed to delete order:', err);
        }
    }
}));
