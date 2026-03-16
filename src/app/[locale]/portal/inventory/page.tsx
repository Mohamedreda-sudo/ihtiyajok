"use client";
import { useState, useRef, useEffect } from 'react';
import { Trash2, Pencil, Plus, X, Upload, GripVertical } from 'lucide-react';
import { useProductStore, Product, ProductSize } from '@/store/useProductStore';

function generateSlug(title: string) {
    return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

function generateId() {
    return 'prod-' + Date.now() + '-' + Math.random().toString(36).substring(2, 7);
}

interface ProductFormData {
    title: string;
    price: string;
    description: string;
    fabric: string;
    stock: string;
    sizes: ProductSize[];
    images: string[];
}

const EMPTY_FORM: ProductFormData = {
    title: '',
    price: '',
    description: '',
    fabric: '',
    stock: '',
    sizes: [{ size: '', inStock: true }],
    images: [],
};

export default function AdminInventory() {
    const products = useProductStore((s) => s.products);
    const addProduct = useProductStore((s) => s.addProduct);
    const updateProduct = useProductStore((s) => s.updateProduct);
    const deleteProduct = useProductStore((s) => s.deleteProduct);
    const fetchProducts = useProductStore((s) => s.fetchProducts);
    const uploadImage = useProductStore((s) => s.uploadImage);

    useEffect(() => { fetchProducts(); }, [fetchProducts]);

    const [showModal, setShowModal] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [form, setForm] = useState<ProductFormData>(EMPTY_FORM);
    const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
    const [isUploading, setIsUploading] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const openAddModal = () => {
        setEditingId(null);
        setForm(EMPTY_FORM);
        setShowModal(true);
    };

    const openEditModal = (product: Product) => {
        setEditingId(product.id);
        setForm({
            title: product.title,
            price: product.price.toString(),
            description: product.description,
            fabric: product.fabric,
            stock: product.stock.toString(),
            sizes: product.sizes.length > 0 ? product.sizes : [{ size: '', inStock: true }],
            images: product.images,
        });
        setShowModal(true);
    };

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (!files) return;
        setIsUploading(true);

        const newImages: string[] = [];
        for (let i = 0; i < files.length; i++) {
            try {
                const url = await uploadImage(files[i]);
                newImages.push(url);
            } catch (err) {
                console.error('Failed to upload image:', err);
            }
        }

        setForm((f) => ({ ...f, images: [...f.images, ...newImages] }));
        setIsUploading(false);
        if (fileInputRef.current) fileInputRef.current.value = '';
    };

    const removeImage = (index: number) => {
        setForm((f) => ({ ...f, images: f.images.filter((_, i) => i !== index) }));
    };

    const addSizeRow = () => {
        setForm((f) => ({ ...f, sizes: [...f.sizes, { size: '', inStock: true }] }));
    };

    const updateSize = (index: number, field: keyof ProductSize, value: string | boolean) => {
        setForm((f) => ({
            ...f,
            sizes: f.sizes.map((s, i) => (i === index ? { ...s, [field]: value } : s)),
        }));
    };

    const removeSize = (index: number) => {
        setForm((f) => ({ ...f, sizes: f.sizes.filter((_, i) => i !== index) }));
    };

    const [isSaving, setIsSaving] = useState(false);
    const [saveSuccess, setSaveSuccess] = useState(false);

    const handleSave = async () => {
        if (!form.title.trim() || !form.price.trim()) return;
        setIsSaving(true);

        const sizes = form.sizes.filter((s) => s.size.trim() !== '');
        const productData: Omit<Product, 'id'> = {
            slug: generateSlug(form.title),
            title: form.title.trim(),
            price: parseFloat(form.price) || 0,
            description: form.description.trim(),
            fabric: form.fabric.trim(),
            images: form.images,
            sizes,
            stock: parseInt(form.stock) || 0,
            featured: false,
        };

        try {
            if (editingId) {
                await updateProduct(editingId, productData);
            } else {
                await addProduct({ ...productData, id: generateId() });
            }
            setSaveSuccess(true);
            setTimeout(() => {
                setShowModal(false);
                setForm(EMPTY_FORM);
                setEditingId(null);
                setSaveSuccess(false);
            }, 1000);
        } catch (err) {
            console.error('Failed to save product:', err);
        } finally {
            setIsSaving(false);
        }
    };

    const handleDelete = async (id: string) => {
        await deleteProduct(id);
        setDeleteConfirm(null);
    };

    const getStockStatus = (stock: number) => {
        if (stock === 0) return { label: 'Out of Stock', cls: 'border-rose-300 text-rose-700 bg-rose-100' };
        if (stock <= 3) return { label: 'Low Stock', cls: 'border-amber-300 text-amber-700 bg-amber-100' };
        return { label: 'In Stock', cls: 'border-emerald-300 text-emerald-700 bg-emerald-100' };
    };

    return (
        <div className="max-w-6xl mx-auto">
            <div className="flex justify-between items-end mb-8">
                <div>
                    <h1 className="text-2xl font-serif text-brand-text mb-1">Inventory Management</h1>
                    <p className="text-sm text-neutral-500">Add products, update details, and manage stock levels.</p>
                </div>
                <button
                    onClick={openAddModal}
                    className="bg-brand-text text-white px-6 py-3 font-sans uppercase tracking-widest text-xs hover:bg-brand-text/90 transition-colors flex items-center gap-2"
                >
                    <Plus className="w-4 h-4" /> Add Product
                </button>
            </div>

            {/* Products Table */}
            <div className="bg-white border border-neutral-200 shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-neutral-50 border-b border-neutral-200">
                                <th className="py-4 px-6 text-[10px] uppercase tracking-widest text-neutral-500 font-medium whitespace-nowrap">Product</th>
                                <th className="py-4 px-6 text-[10px] uppercase tracking-widest text-neutral-500 font-medium whitespace-nowrap">Fabric</th>
                                <th className="py-4 px-6 text-[10px] uppercase tracking-widest text-neutral-500 font-medium whitespace-nowrap">Price</th>
                                <th className="py-4 px-6 text-[10px] uppercase tracking-widest text-neutral-500 font-medium whitespace-nowrap">Stock</th>
                                <th className="py-4 px-6 text-[10px] uppercase tracking-widest text-neutral-500 font-medium whitespace-nowrap text-center">Status</th>
                                <th className="py-4 px-6 text-[10px] uppercase tracking-widest text-neutral-500 font-medium whitespace-nowrap text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm">
                            {products.length === 0 && (
                                <tr>
                                    <td colSpan={6} className="py-16 text-center text-neutral-400">
                                        No products yet. Click "Add Product" to get started.
                                    </td>
                                </tr>
                            )}
                            {products.map((product) => {
                                const status = getStockStatus(product.stock);
                                return (
                                    <tr key={product.id} className="border-b border-neutral-100 last:border-0 hover:bg-neutral-50 transition-colors">
                                        <td className="py-4 px-6 text-brand-text font-medium">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 bg-neutral-100 rounded-sm overflow-hidden shrink-0">
                                                    {product.images[0] && (
                                                        <img src={product.images[0]} alt="" className="w-full h-full object-cover" />
                                                    )}
                                                </div>
                                                <div>
                                                    <span className="block">{product.title}</span>
                                                    <span className="text-[10px] text-neutral-400">{product.images.length} image{product.images.length !== 1 ? 's' : ''}</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-4 px-6 text-neutral-500">{product.fabric}</td>
                                        <td className="py-4 px-6 text-neutral-800">{product.price} MAD</td>
                                        <td className="py-4 px-6 text-neutral-600">{product.stock} units</td>
                                        <td className="py-4 px-6 text-center">
                                            <span className={`px-3 py-1 text-[9px] uppercase tracking-widest border font-medium ${status.cls}`}>
                                                {status.label}
                                            </span>
                                        </td>
                                        <td className="py-4 px-6 text-right">
                                            <div className="flex items-center justify-end gap-3">
                                                <button
                                                    onClick={() => openEditModal(product)}
                                                    className="p-2 text-neutral-500 hover:text-brand-text hover:bg-neutral-100 rounded transition-colors"
                                                    title="Edit"
                                                >
                                                    <Pencil className="w-4 h-4" />
                                                </button>
                                                {deleteConfirm === product.id ? (
                                                    <div className="flex items-center gap-2">
                                                        <button
                                                            onClick={() => handleDelete(product.id)}
                                                            className="px-3 py-1 bg-red-600 text-white text-[10px] uppercase tracking-wider hover:bg-red-700 transition-colors"
                                                        >
                                                            Confirm
                                                        </button>
                                                        <button
                                                            onClick={() => setDeleteConfirm(null)}
                                                            className="px-3 py-1 border border-neutral-300 text-neutral-600 text-[10px] uppercase tracking-wider hover:bg-neutral-100 transition-colors"
                                                        >
                                                            Cancel
                                                        </button>
                                                    </div>
                                                ) : (
                                                    <button
                                                        onClick={() => setDeleteConfirm(product.id)}
                                                        className="p-2 text-neutral-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                                                        title="Delete"
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                    </button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Add/Edit Modal */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
                    <div className="bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl border border-neutral-200">
                        {/* Modal Header */}
                        <div className="flex justify-between items-center p-6 border-b border-neutral-200 sticky top-0 bg-white z-10">
                            <h2 className="text-lg font-serif text-brand-text">
                                {editingId ? 'Edit Product' : 'Add New Product'}
                            </h2>
                            <button onClick={() => setShowModal(false)} className="p-2 hover:bg-neutral-100 rounded transition-colors">
                                <X className="w-5 h-5 text-neutral-500" />
                            </button>
                        </div>

                        {/* Modal Body */}
                        <div className="p-6 flex flex-col gap-6">
                            {/* Title */}
                            <div className="flex flex-col gap-2">
                                <label className="text-[10px] uppercase tracking-widest text-neutral-500 font-sans">Product Name *</label>
                                <input
                                    type="text"
                                    value={form.title}
                                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                                    className="w-full p-3 border border-neutral-200 outline-none focus:border-brand-text transition-colors text-sm font-sans"
                                    placeholder="e.g. Abaya Soie de Médine"
                                />
                            </div>

                            {/* Price + Stock */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="flex flex-col gap-2">
                                    <label className="text-[10px] uppercase tracking-widest text-neutral-500 font-sans">Price (MAD) *</label>
                                    <input
                                        type="number"
                                        value={form.price}
                                        onChange={(e) => setForm({ ...form, price: e.target.value })}
                                        className="w-full p-3 border border-neutral-200 outline-none focus:border-brand-text transition-colors text-sm font-sans"
                                        placeholder="450"
                                    />
                                </div>
                                <div className="flex flex-col gap-2">
                                    <label className="text-[10px] uppercase tracking-widest text-neutral-500 font-sans">Total Stock</label>
                                    <input
                                        type="number"
                                        value={form.stock}
                                        onChange={(e) => setForm({ ...form, stock: e.target.value })}
                                        className="w-full p-3 border border-neutral-200 outline-none focus:border-brand-text transition-colors text-sm font-sans"
                                        placeholder="10"
                                    />
                                </div>
                            </div>

                            {/* Fabric */}
                            <div className="flex flex-col gap-2">
                                <label className="text-[10px] uppercase tracking-widest text-neutral-500 font-sans">Fabric</label>
                                <input
                                    type="text"
                                    value={form.fabric}
                                    onChange={(e) => setForm({ ...form, fabric: e.target.value })}
                                    className="w-full p-3 border border-neutral-200 outline-none focus:border-brand-text transition-colors text-sm font-sans"
                                    placeholder="e.g. Soie de Médine"
                                />
                            </div>

                            {/* Description */}
                            <div className="flex flex-col gap-2">
                                <label className="text-[10px] uppercase tracking-widest text-neutral-500 font-sans">Description</label>
                                <textarea
                                    value={form.description}
                                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                                    rows={3}
                                    className="w-full p-3 border border-neutral-200 outline-none focus:border-brand-text transition-colors text-sm font-sans resize-none"
                                    placeholder="Product description..."
                                />
                            </div>

                            {/* Images */}
                            <div className="flex flex-col gap-3">
                                <label className="text-[10px] uppercase tracking-widest text-neutral-500 font-sans">
                                    Product Images ({form.images.length})
                                </label>

                                {/* Image Grid */}
                                {form.images.length > 0 && (
                                    <div className="grid grid-cols-4 gap-3">
                                        {form.images.map((img, i) => (
                                            <div key={i} className="relative aspect-square bg-neutral-100 group overflow-hidden">
                                                <img src={img} alt="" className="w-full h-full object-cover" />
                                                <button
                                                    onClick={() => removeImage(i)}
                                                    className="absolute top-1 right-1 bg-red-600 text-white w-6 h-6 flex items-center justify-center rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                                                >
                                                    <X className="w-3 h-3" />
                                                </button>
                                                <span className="absolute bottom-1 left-1 bg-black/60 text-white text-[9px] px-1.5 py-0.5 font-sans">
                                                    {i + 1}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {/* Upload Button */}
                                <button
                                    type="button"
                                    onClick={() => fileInputRef.current?.click()}
                                    disabled={isUploading}
                                    className="border-2 border-dashed border-neutral-300 hover:border-brand-text p-6 flex flex-col items-center gap-2 transition-colors cursor-pointer"
                                >
                                    <Upload className="w-5 h-5 text-neutral-400" />
                                    <span className="text-xs text-neutral-500">
                                        {isUploading ? 'Processing...' : 'Click to upload images'}
                                    </span>
                                    <span className="text-[10px] text-neutral-400">
                                        Supports: JPG, PNG, WebP — Multiple files allowed
                                    </span>
                                </button>
                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    multiple
                                    accept="image/*"
                                    onChange={handleImageUpload}
                                    className="hidden"
                                />
                            </div>

                            {/* Sizes */}
                            <div className="flex flex-col gap-3">
                                <label className="text-[10px] uppercase tracking-widest text-neutral-500 font-sans">Sizes</label>
                                {form.sizes.map((s, i) => (
                                    <div key={i} className="flex items-center gap-3">
                                        <input
                                            type="text"
                                            value={s.size}
                                            onChange={(e) => updateSize(i, 'size', e.target.value)}
                                            className="flex-1 p-2 border border-neutral-200 outline-none focus:border-brand-text text-sm font-sans"
                                            placeholder="e.g. 52, S, M"
                                        />
                                        <label className="flex items-center gap-2 text-xs text-neutral-600 cursor-pointer select-none">
                                            <input
                                                type="checkbox"
                                                checked={s.inStock}
                                                onChange={(e) => updateSize(i, 'inStock', e.target.checked)}
                                                className="accent-brand-text"
                                            />
                                            In Stock
                                        </label>
                                        <button
                                            onClick={() => removeSize(i)}
                                            className="p-1.5 text-neutral-400 hover:text-red-600 transition-colors"
                                        >
                                            <X className="w-4 h-4" />
                                        </button>
                                    </div>
                                ))}
                                <button
                                    onClick={addSizeRow}
                                    className="text-xs text-brand-text hover:text-brand-accent transition-colors self-start underline underline-offset-4"
                                >
                                    + Add Size
                                </button>
                            </div>
                        </div>

                        {/* Modal Footer */}
                        <div className="flex justify-end gap-4 p-6 border-t border-neutral-200 sticky bottom-0 bg-white">
                            <button
                                onClick={() => setShowModal(false)}
                                className="px-6 py-3 border border-neutral-300 text-neutral-600 text-xs uppercase tracking-widest font-sans hover:bg-neutral-50 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleSave}
                                disabled={!form.title.trim() || !form.price.trim() || isSaving || isUploading}
                                className="px-6 py-3 bg-brand-text text-white text-xs uppercase tracking-widest font-sans hover:bg-brand-text/90 transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2"
                            >
                                {isSaving ? 'Saving...' : saveSuccess ? 'Saved!' : editingId ? 'Save Changes' : 'Add Product'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
