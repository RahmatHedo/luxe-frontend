"use client";

import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import ProductList from "./components/ProductList";
import Contact from "./components/Contact";
import CartSidebar from "./components/CartSidebar";
import PaymentStatusModal from "./components/PaymentStatusModal";
import ProductQuickModal from "./components/ProductQuickModal";

const BE_URL = process.env.NEXT_PUBLIC_BE_URL || 'http://localhost:5000';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Cart State
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [checkoutForm, setCheckoutForm] = useState({ name: "", email: "", phone: "", address: "" });
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [showAllProducts, setShowAllProducts] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch(`${BE_URL}/api/products`);
        const data = await res.json();
        setProducts(data);
      } catch (error) {
        console.error('Failed to fetch products:', error);
      }
    };
    fetchProducts();
    
    const userStr = localStorage.getItem("user");
    if (userStr) {
      const user = JSON.parse(userStr);
      setCheckoutForm(prev => ({ ...prev, name: user.name || "", email: user.email || "" }));
    }
  }, []);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find(item => item.productId === product.id);
      if (existing) {
        return prev.map(item => item.productId === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { productId: product.id, product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (productId) => {
    setCart(prev => prev.filter(item => item.productId !== productId));
  };

  const updateQuantity = (productId, delta) => {
    setCart(prev => prev.map(item => {
      if (item.productId === productId) {
        const newQ = item.quantity + delta;
        return { ...item, quantity: newQ > 0 ? newQ : 1 };
      }
      return item;
    }));
  };

  const loadSnapScript = (clientKey) => {
    return new Promise((resolve) => {
      if (document.getElementById("midtrans-script")) {
        resolve();
        return;
      }
      const script = document.createElement("script");
      script.id = "midtrans-script";
      script.src = "https://app.sandbox.midtrans.com/snap/snap.js";
      script.setAttribute("data-client-key", clientKey);
      script.onload = () => resolve();
      document.body.appendChild(script);
    });
  };

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (cart.length === 0) return;
    setIsCheckingOut(true);

    try {
      const token = localStorage.getItem('token');
      const headers = { 'Content-Type': 'application/json' };
      if (token) headers['Authorization'] = `Bearer ${token}`;

      const res = await fetch(`${BE_URL}/api/transactions/checkout`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          items: cart.map(c => ({ productId: c.productId, quantity: c.quantity })),
          customerName: checkoutForm.name,
          customerEmail: checkoutForm.email,
          customerPhone: checkoutForm.phone,
          customerAddress: checkoutForm.address
        })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      // Load snap script - clientKey comes from BE env (not stored in FE)
      await loadSnapScript(data.clientKey);

      setIsCartOpen(false);
      window.snap.pay(data.token, {
        onSuccess: function () {
          setCart([]);
          setPaymentStatus('success');
        },
        onPending: function () {
          setCart([]);
          setPaymentStatus('pending');
        },
        onError: function () {
          setPaymentStatus('error');
        },
        onClose: function () {
          setPaymentStatus('cancelled');
        }
      });
    } catch (error) {
      console.error(error);
      alert(error.message || 'Checkout failed');
    } finally {
      setIsCheckingOut(false);
    }
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const displayedProducts = showAllProducts ? products : products.slice(0, 4);

  return (
    <div className="min-h-screen bg-black text-white scroll-smooth overflow-x-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-amber-900/20"></div>
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
      </div>

      <Navbar 
        cart={cart}
        setIsCartOpen={setIsCartOpen}
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
      />

      <Hero />
      <About />
      
      <ProductList 
        displayedProducts={displayedProducts}
        onProductClick={setSelectedProduct}
        addToCart={addToCart}
        showAllProducts={showAllProducts}
        setShowAllProducts={setShowAllProducts}
        totalProducts={products.length}
      />

      <Contact />

      <CartSidebar 
        isCartOpen={isCartOpen}
        setIsCartOpen={setIsCartOpen}
        cart={cart}
        removeFromCart={removeFromCart}
        updateQuantity={updateQuantity}
        cartTotal={cartTotal}
        checkoutForm={checkoutForm}
        setCheckoutForm={setCheckoutForm}
        handleCheckout={handleCheckout}
        isCheckingOut={isCheckingOut}
      />

      <ProductQuickModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={(product) => {
          addToCart(product);
        }}
      />

      <PaymentStatusModal
        status={paymentStatus}
        onClose={(action) => {
          setPaymentStatus(null);
          if (action === 'keep_cart') {
            setIsCartOpen(true);
          }
        }}
      />

      {/* FOOTER */}
      <footer className="relative border-t border-white/10 bg-black/80 backdrop-blur-xl z-10">
        <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h1 className="text-3xl font-bold tracking-[0.3em] bg-gradient-to-r from-amber-200 to-yellow-500 bg-clip-text text-transparent mb-2">LUXE</h1>
            <p className="text-gray-500 text-sm">© 2024 Luxe Perfume. The Essence of Elegance.</p>
          </div>
          <div className="flex gap-6">
            <a href="#" className="text-gray-500 hover:text-amber-300 transition-colors">Instagram</a>
            <a href="#" className="text-gray-500 hover:text-amber-300 transition-colors">Twitter</a>
            <a href="#" className="text-gray-500 hover:text-amber-300 transition-colors">Facebook</a>
          </div>
        </div>
      </footer>
    </div>
  );
}