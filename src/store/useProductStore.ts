import { create } from 'zustand';
import { db, storage } from '@/utils/firebase/client';
import { 
    collection, 
    getDocs, 
    addDoc, 
    updateDoc, 
    deleteDoc, 
    doc, 
    query, 
    orderBy,
    setDoc
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

export interface ProductSize {
    size: string;
    inStock: boolean;
}

export interface Product {
    id: string;
    slug: string;
    title: string;
    price: number;
    description: string;
    fabric: string;
    images: string[];
    sizes: ProductSize[];
    stock: number;
    featured: boolean;
}

interface ProductStore {
    products: Product[];
    loading: boolean;
    loaded: boolean;
    fetchProducts: () => Promise<void>;
    addProduct: (product: Product) => Promise<void>;
    updateProduct: (id: string, updates: Partial<Product>) => Promise<void>;
    deleteProduct: (id: string) => Promise<void>;
    toggleFeatured: (id: string) => Promise<void>;
    uploadImage: (file: File) => Promise<string>;
    seedProducts: (products: Product[]) => Promise<void>;
}

export const useProductStore = create<ProductStore>()((set, get) => ({
    products: [],
    loading: false,
    loaded: false,

    fetchProducts: async () => {
        if (get().loaded) return;
        set({ loading: true });
        try {
            const productsRef = collection(db, 'products');
            const q = query(productsRef, orderBy('slug', 'asc'));
            const querySnapshot = await getDocs(q);
            
            let products: Product[] = querySnapshot.docs.map(doc => ({
                ...doc.data(),
                id: doc.id
            } as Product));

            // Initial seed if empty
            if (products.length === 0) {
                const seedData: Product[] = [
                    {
                        id: 'seed-1',
                        slug: 'abaya-salat-crepe',
                        title: 'Abaya de Prière en Crêpe',
                        price: 350,
                        description: 'Élégante abaya de prière en crêpe fluide et léger, conçue pour votre confort quotidien.',
                        fabric: 'Crêpe Premium',
                        images: [
                            '/products/abaya-salat-1.jpeg',
                            '/products/abaya-salat-2.jpeg',
                            '/products/abaya-salat-3.jpeg',
                            '/products/abaya-salat-4.jpeg',
                            '/products/abaya-salat-5.jpeg',
                            '/products/abaya-salat-6.jpeg',
                            '/products/abaya-salat-7.jpeg'
                        ],
                        sizes: [{ size: 'Standard', inStock: true }],
                        stock: 15,
                        featured: true
                    },
                    {
                        id: 'seed-2',
                        slug: 'jellaba-crepe-rbati',
                        title: 'Jellaba en Crêpe Terz Rbati',
                        price: 350,
                        description: 'Jellaba traditionnelle avec broderie Rbati authentique sur un crêpe de haute qualité.',
                        fabric: 'Crêpe de Soie',
                        images: [
                            '/products/jellaba-rbati-1.jpeg',
                            '/products/jellaba-rbati-2.jpeg',
                            '/products/jellaba-rbati-3.jpeg',
                            '/products/jellaba-rbati-4.jpeg',
                            '/products/jellaba-rbati-5.jpeg',
                            '/products/jellaba-rbati-6.jpeg',
                            '/products/jellaba-rbati-7.jpeg',
                            '/products/jellaba-rbati-8.jpeg',
                            '/products/jellaba-rbati-9.jpeg'
                        ],
                        sizes: [{ size: 'M', inStock: true }, { size: 'L', inStock: true }],
                        stock: 10,
                        featured: true
                    },
                    {
                        id: 'seed-3',
                        slug: 'jellaba-velours',
                        title: 'Jellaba en Velours',
                        price: 350,
                        description: 'Une pièce d\'exception en velours doux, alliant tradition et luxe moderne.',
                        fabric: 'Velours Royal',
                        images: [
                            '/products/jellaba-velours-1.jpeg',
                            '/products/jellaba-velours-2.jpeg',
                            '/products/jellaba-velours-3.jpeg',
                            '/products/jellaba-velours-4.jpeg'
                        ],
                        sizes: [{ size: 'M', inStock: true }, { size: 'L', inStock: true }],
                        stock: 8,
                        featured: true
                    },
                    {
                        id: 'seed-4',
                        slug: 'kimono-velours',
                        title: 'Kimono en Velours',
                        price: 350,
                        description: 'Kimono sophistiqué en velours raffiné, idéal pour sublimer vos tenues de soirée.',
                        fabric: 'Velours de Soie',
                        images: [
                            '/products/kimono-velours-1.jpeg',
                            '/products/kimono-velours-2.jpeg',
                            '/products/kimono-velours-3.jpeg',
                            '/products/kimono-velours-4.jpeg',
                            '/products/kimono-velours-5.jpeg',
                            '/products/kimono-velours-6.jpeg'
                        ],
                        sizes: [{ size: 'Standard', inStock: true }],
                        stock: 12,
                        featured: true
                    },
                    {
                        id: 'seed-5',
                        slug: 'robe-katifa-classy',
                        title: 'Robe Katifa avec Gants Classy',
                        price: 350,
                        description: 'Robe élégante en Katifa avec gants assortis, pour une allure distinguée et intemporelle.',
                        fabric: 'Katifa Premium',
                        images: [
                            '/products/robe-katifa-1.jpeg',
                            '/products/robe-katifa-2.jpeg',
                            '/products/robe-katifa-3.jpeg',
                            '/products/robe-katifa-4.jpeg',
                            '/products/robe-katifa-5.jpeg',
                            '/products/robe-katifa-6.jpeg',
                            '/products/robe-katifa-7.jpeg',
                            '/products/robe-katifa-8.jpeg'
                        ],
                        sizes: [{ size: 'S', inStock: true }, { size: 'M', inStock: true }, { size: 'L', inStock: true }],
                        stock: 20,
                        featured: true
                    }
                ];
                
                // Seed to Firestore in background
                get().seedProducts(seedData);
                products = seedData;
            }

            set({ products, loaded: true });
        } catch (err) {
            console.error('Failed to fetch products:', err);
        } finally {
            set({ loading: false });
        }
    },

    seedProducts: async (productsToSeed) => {
        try {
            for (const product of productsToSeed) {
                const productRef = doc(db, 'products', product.id);
                await setDoc(productRef, product);
            }
        } catch (err) {
            console.error('Failed to seed products:', err);
        }
    },

    addProduct: async (product) => {
        try {
            const docRef = await addDoc(collection(db, 'products'), product);
            const newProduct = { ...product, id: docRef.id };

            set((state) => ({
                products: [...state.products, newProduct],
            }));
        } catch (err) {
            console.error('Failed to add product:', err);
        }
    },

    updateProduct: async (id, updates) => {
        try {
            const productRef = doc(db, 'products', id);
            await updateDoc(productRef, updates);

            set((state) => ({
                products: state.products.map((p) =>
                    p.id === id ? { ...p, ...updates } : p
                ),
            }));
        } catch (err) {
            console.error('Failed to update product:', err);
        }
    },

    deleteProduct: async (id) => {
        try {
            const productRef = doc(db, 'products', id);
            await deleteDoc(productRef);

            set((state) => ({
                products: state.products.filter((p) => p.id !== id),
            }));
        } catch (err) {
            console.error('Failed to delete product:', err);
        }
    },

    toggleFeatured: async (id) => {
        const product = get().products.find((p) => p.id === id);
        if (!product) return;
        const newFeatured = !product.featured;

        try {
            const productRef = doc(db, 'products', id);
            await updateDoc(productRef, { featured: newFeatured });

            set((state) => ({
                products: state.products.map((p) =>
                    p.id === id ? { ...p, featured: newFeatured } : p
                ),
            }));
        } catch (err) {
            console.error('Failed to toggle featured:', err);
        }
    },

    uploadImage: async (file: File) => {
        try {
            const ext = file.name.split('.').pop();
            const fileName = `products/${Date.now()}-${Math.random().toString(36).substring(2, 7)}.${ext}`;
            const imageRef = ref(storage, fileName);
            
            await uploadBytes(imageRef, file);
            const url = await getDownloadURL(imageRef);
            return url;
        } catch (err) {
            console.error('Failed to upload image:', err);
            throw err;
        }
    },
}));
