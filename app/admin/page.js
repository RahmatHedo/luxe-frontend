"use client";

import { useEffect, useState } from "react";

const BE_URL = process.env.NEXT_PUBLIC_BE_URL || 'http://localhost:5000';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("products");
  const [products, setProducts] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [analytics, setAnalytics] = useState({ totalSales: 0, totalRevenue: 0, totalPending: 0, totalTransactions: 0 });
  
  const [newProduct, setNewProduct] = useState({ name: "", description: "", price: "", stock: "", imageUrl: "" });
  const [isSaving, setIsSaving] = useState(false);
  const [editProductId, setEditProductId] = useState(null);
  const [productToDelete, setProductToDelete] = useState(null);

  const fetchProducts = async () => {
    const res = await fetch(`${BE_URL}/api/products`);
    const data = await res.json();
    setProducts(data);
  };

  const fetchTransactions = async (token) => {
    const res = await fetch(`${BE_URL}/api/transactions`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    if (res.ok) {
      const data = await res.json();
      setTransactions(data);
    }
  };

  const fetchAnalytics = async (token) => {
    const res = await fetch(`${BE_URL}/api/transactions/analytics`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    if (res.ok) {
      const data = await res.json();
      setAnalytics(data);
    }
  };

  useEffect(() => {
    const userStr = localStorage.getItem("user");
    const token = localStorage.getItem("token");
    if (userStr && token) {
      const user = JSON.parse(userStr);
      if (user.role !== "ADMIN") {
        window.location.href = "/";
      } else {
        fetchProducts();
        fetchTransactions(token);
        fetchAnalytics(token);
      }
    } else {
      window.location.href = "/login";
    }
  }, []);

  const handleAddProduct = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    const token = localStorage.getItem("token");

    try {
      const method = editProductId ? "PUT" : "POST";
      const url = editProductId 
        ? `${BE_URL}/api/products/${editProductId}` 
        : `${BE_URL}/api/products`;

      await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          name: newProduct.name,
          description: newProduct.description,
          price: newProduct.price,
          stock: newProduct.stock,
          imageUrl: newProduct.imageUrl
        })
      });
      setNewProduct({ name: "", description: "", price: "", stock: "", imageUrl: "" });
      setEditProductId(null);
      fetchProducts();
    } catch (err) {
      console.error(err);
      alert("Failed to save product");
    } finally {
      setIsSaving(false);
    }
  };

  const handleEditClick = (p) => {
    setEditProductId(p.id);
    setNewProduct({
      name: p.name,
      description: p.description || "",
      price: p.price,
      stock: p.stock,
      imageUrl: p.imageUrl || ""
    });
    const mainArea = document.getElementById("admin-main-area");
    if (mainArea) mainArea.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const confirmDelete = async () => {
    if(!productToDelete) return;
    const token = localStorage.getItem("token");
    await fetch(`${BE_URL}/api/products/${productToDelete.id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` }
    });
    setProductToDelete(null);
    fetchProducts();
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <div className="flex h-screen bg-black text-white overflow-hidden">
      {/* Sidebar Admin */}
      <aside className="w-64 bg-zinc-950 border-r border-white/10 flex flex-col">
        <div className="p-6 border-b border-white/10">
          <h1 className="text-2xl font-bold text-amber-300 tracking-wider">Admin Panel</h1>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <button 
            onClick={() => setActiveTab('products')} 
            className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${activeTab === 'products' ? 'bg-amber-500 text-black font-bold' : 'hover:bg-white/5 text-gray-400 hover:text-white'}`}
          >
            Products
          </button>
          <button 
            onClick={() => setActiveTab('transactions')} 
            className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${activeTab === 'transactions' ? 'bg-amber-500 text-black font-bold' : 'hover:bg-white/5 text-gray-400 hover:text-white'}`}
          >
            Transactions
          </button>
          <button 
            onClick={() => setActiveTab('analytics')} 
            className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${activeTab === 'analytics' ? 'bg-amber-500 text-black font-bold' : 'hover:bg-white/5 text-gray-400 hover:text-white'}`}
          >
            Analytics
          </button>
        </nav>
        <div className="p-4 border-t border-white/10 space-y-2">
          <a href="/" className="block w-full text-center px-4 py-2 border border-white/20 rounded-lg hover:bg-white/5 text-gray-300 text-sm transition-colors">Back to Store</a>
          <button onClick={handleLogout} className="w-full px-4 py-2 bg-red-500/10 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-colors border border-red-500/30 text-sm">Logout</button>
        </div>
      </aside>

      {/* Main Content */}
      <main id="admin-main-area" className="flex-1 p-8 overflow-y-auto">
        
        {/* ANALYTICS TAB */}
        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold mb-6 border-b border-white/10 pb-2">Business Analytics</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-gradient-to-br from-green-500/20 to-green-900/20 p-6 rounded-2xl border border-green-500/30">
                <h3 className="text-green-400 font-semibold mb-2">Total Revenue</h3>
                <p className="text-4xl font-bold">Rp {analytics.totalRevenue.toLocaleString()}</p>
              </div>
              <div className="bg-gradient-to-br from-amber-500/20 to-amber-900/20 p-6 rounded-2xl border border-amber-500/30">
                <h3 className="text-amber-400 font-semibold mb-2">Successful Sales</h3>
                <p className="text-4xl font-bold">{analytics.totalSales} <span className="text-sm font-normal text-gray-400">items</span></p>
              </div>
              <div className="bg-gradient-to-br from-blue-500/20 to-blue-900/20 p-6 rounded-2xl border border-blue-500/30">
                <h3 className="text-blue-400 font-semibold mb-2">Pending Payments</h3>
                <p className="text-4xl font-bold">{analytics.totalPending}</p>
              </div>
            </div>
            <p className="text-gray-500 text-sm mt-4">Total recorded transactions in database: {analytics.totalTransactions}</p>
          </div>
        )}

        {/* PRODUCTS TAB */}
        {activeTab === 'products' && (
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/5 p-6 rounded-2xl border border-white/10 h-fit">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-amber-300">
                  {editProductId ? 'Edit Product' : 'Add New Product'}
                </h2>
                {editProductId && (
                  <button onClick={() => { setEditProductId(null); setNewProduct({ name: "", description: "", price: "", stock: "", imageUrl: "" }); }} className="text-xs text-gray-400 hover:text-white">Cancel</button>
                )}
              </div>
              <form onSubmit={handleAddProduct} className="space-y-4">
                <input type="text" placeholder="Product Name" required value={newProduct.name} onChange={(e) => setNewProduct({...newProduct, name: e.target.value})} className="w-full p-2 bg-black border border-white/20 rounded focus:border-amber-400 outline-none text-sm" />
                <textarea placeholder="Description" required rows="3" value={newProduct.description} onChange={(e) => setNewProduct({...newProduct, description: e.target.value})} className="w-full p-2 bg-black border border-white/20 rounded focus:border-amber-400 outline-none text-sm resize-none"></textarea>
                <input type="number" placeholder="Price (Rp)" required value={newProduct.price} onChange={(e) => setNewProduct({...newProduct, price: e.target.value})} className="w-full p-2 bg-black border border-white/20 rounded focus:border-amber-400 outline-none text-sm" />
                <div className="space-y-1">
                  <label className="text-xs text-gray-400">Image URL (Google Drive Public Link)</label>
                  <input type="text" placeholder="https://..." value={newProduct.imageUrl} onChange={(e) => setNewProduct({...newProduct, imageUrl: e.target.value})} className="w-full p-2 bg-black border border-white/20 rounded focus:border-amber-400 outline-none text-sm" />
                </div>
                <input type="number" placeholder="Stock" required value={newProduct.stock} onChange={(e) => setNewProduct({...newProduct, stock: e.target.value})} className="w-full p-2 bg-black border border-white/20 rounded focus:border-amber-400 outline-none text-sm" />
                <button type="submit" disabled={isSaving} className={`w-full py-3 bg-amber-500 text-black font-bold rounded hover:bg-amber-600 transition ${isSaving ? 'opacity-50' : ''}`}>
                  {isSaving ? 'Saving...' : (editProductId ? 'Update Product' : 'Add Product')}
                </button>
              </form>
            </div>

            <div className="md:col-span-2 bg-white/5 p-6 rounded-2xl border border-white/10">
              <h2 className="text-xl font-bold mb-4 text-amber-300">Manage Products</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/10 text-gray-400 text-sm">
                      <th className="p-3">Product Name</th>
                      <th className="p-3">Price</th>
                      <th className="p-3">Stock</th>
                      <th className="p-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map(p => (
                      <tr key={p.id} className="border-b border-white/5 hover:bg-white/5">
                        <td className="p-3 font-semibold">{p.name}</td>
                        <td className="p-3 text-amber-400">Rp {p.price.toLocaleString()}</td>
                        <td className="p-3">{p.stock}</td>
                        <td className="p-3">
                          <div className="flex gap-2">
                            <button onClick={() => handleEditClick(p)} className="text-xs bg-blue-500/20 text-blue-400 px-3 py-1 rounded hover:bg-blue-500 hover:text-white transition border border-blue-500/30">Edit</button>
                            <button onClick={() => setProductToDelete(p)} className="text-xs bg-red-500/20 text-red-500 px-3 py-1 rounded hover:bg-red-500 hover:text-white transition border border-red-500/30">Delete</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TRANSACTIONS TAB */}
        {activeTab === 'transactions' && (
          <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
            <h2 className="text-xl font-bold mb-6 text-amber-300">Transaction History</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-gray-400">
                    <th className="p-3">Date</th>
                    <th className="p-3">Customer</th>
                    <th className="p-3">Contact</th>
                    <th className="p-3">Product</th>
                    <th className="p-3">Amount</th>
                    <th className="p-3">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map(t => (
                    <tr key={t.id} className="border-b border-white/5 hover:bg-white/5">
                      <td className="p-3 text-gray-400">{new Date(t.createdAt).toLocaleDateString()}</td>
                      <td className="p-3">
                        <p className="font-semibold">{t.customerName || t.user?.name || "Guest"}</p>
                        <p className="text-xs text-gray-500">{t.customerEmail || t.user?.email || "No Email"}</p>
                      </td>
                      <td className="p-3">
                        <p>{t.customerPhone || "N/A"}</p>
                        <p className="text-xs text-gray-500 max-w-[150px] truncate" title={t.customerAddress}>{t.customerAddress || "N/A"}</p>
                      </td>
                      <td className="p-3">
                        {t.items?.map(item => (
                          <div key={item.id} className="mb-2">
                            <p className="font-medium">{item.product?.name || "Unknown"}</p>
                            <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                          </div>
                        ))}
                      </td>
                      <td className="p-3 font-bold">Rp {t.totalAmount.toLocaleString()}</td>
                      <td className="p-3">
                        <span className={`px-2 py-1 rounded text-xs font-bold ${
                          t.status === 'SUCCESS' ? 'bg-green-500/20 text-green-400 border border-green-500/30' :
                          t.status === 'FAILED' ? 'bg-red-500/20 text-red-400 border border-red-500/30' :
                          t.status === 'EXPIRED' ? 'bg-gray-500/20 text-gray-400 border border-gray-500/30' :
                          'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                        }`}>
                          {t.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

      </main>

      {/* Delete Confirmation Modal */}
      {productToDelete && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-white/10 p-6 rounded-2xl max-w-sm w-full shadow-2xl">
            <h3 className="text-xl font-bold text-red-400 mb-2">Delete Product</h3>
            <p className="text-gray-400 text-sm mb-6">
              Are you sure you want to delete <strong>{productToDelete.name}</strong>? This action cannot be undone.
            </p>
            <div className="flex gap-4">
              <button 
                onClick={() => setProductToDelete(null)}
                className="flex-1 py-2 rounded-lg border border-white/10 hover:bg-white/5 transition-colors text-sm"
              >
                Cancel
              </button>
              <button 
                onClick={confirmDelete}
                className="flex-1 py-2 rounded-lg bg-red-500 hover:bg-red-600 text-white font-bold transition-colors shadow-lg shadow-red-500/20 text-sm"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
