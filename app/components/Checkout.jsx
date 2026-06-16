import React, { useState } from "react";

const Checkout = ({ product }) => {
  const [quantity, setQuantity] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  const [showForm, setShowForm] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");

  const decreaseQuantity = () => {
    setQuantity((prevState) => (quantity > 1 ? prevState - 1 : 1));
  };

  const increaseQuantity = () => {
    setQuantity((prevState) => prevState + 1);
  };

  const handleCheckoutClick = () => {
    // If logged in, we can proceed directly using their stored name/email, 
    // or just show the form anyway for guests
    const userStr = localStorage.getItem("user");
    if (userStr) {
      const user = JSON.parse(userStr);
      setCustomerName(user.name || "");
      setCustomerEmail(user.email || "");
      setShowForm(true); // Always show form to get Phone and Address
    } else {
      setShowForm(true);
    }
  };

  const processCheckout = async (nameToUse, emailToUse, phoneToUse, addressToUse) => {
    setIsLoading(true);
    try {
      const data = {
        productId: product.id,
        quantity: quantity,
        customerName: nameToUse || customerName,
        customerEmail: emailToUse || customerEmail,
        customerPhone: phoneToUse || customerPhone,
        customerAddress: addressToUse || customerAddress,
      };

      const token = localStorage.getItem('token');
      const response = await fetch("http://localhost:5000/api/transactions/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token && { "Authorization": `Bearer ${token}` })
        },
        body: JSON.stringify(data)
      });

      if (!response.ok) {
        throw new Error("Failed to checkout");
      }

      const requestData = await response.json();
      setShowForm(false);
      
      if (window.snap) {
        window.snap.pay(requestData.token);
      } else {
        alert("Midtrans snap is not loaded.");
      }
    } catch (error) {
      console.error(error);
      alert("Checkout failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const submitForm = (e) => {
    e.preventDefault();
    processCheckout(customerName, customerEmail, customerPhone, customerAddress);
  };

  if (showForm) {
    return (
      <form onSubmit={submitForm} className="mt-4 space-y-3 bg-black/50 p-4 rounded-xl border border-amber-300/20">
        <h4 className="text-sm text-amber-300 font-bold mb-2">Checkout Details</h4>
        <input 
          type="text" 
          placeholder="Full Name" 
          required 
          value={customerName} 
          onChange={(e) => setCustomerName(e.target.value)}
          className="w-full p-2 text-sm bg-black border border-white/20 rounded focus:border-amber-400 outline-none"
        />
        <input 
          type="email" 
          placeholder="Email Address" 
          required 
          value={customerEmail} 
          onChange={(e) => setCustomerEmail(e.target.value)}
          className="w-full p-2 text-sm bg-black border border-white/20 rounded focus:border-amber-400 outline-none"
        />
        <input 
          type="tel" 
          placeholder="Phone Number (e.g. 0812...)" 
          required 
          value={customerPhone} 
          onChange={(e) => setCustomerPhone(e.target.value)}
          className="w-full p-2 text-sm bg-black border border-white/20 rounded focus:border-amber-400 outline-none"
        />
        <textarea 
          placeholder="Complete Delivery Address" 
          required 
          rows="2"
          value={customerAddress} 
          onChange={(e) => setCustomerAddress(e.target.value)}
          className="w-full p-2 text-sm bg-black border border-white/20 rounded focus:border-amber-400 outline-none resize-none"
        ></textarea>
        <div className="flex gap-2 mt-2">
          <button type="button" onClick={() => setShowForm(false)} className="flex-1 py-2 text-xs border border-white/20 rounded hover:bg-white/10 transition">Cancel</button>
          <button type="submit" disabled={isLoading} className="flex-1 py-2 text-xs bg-amber-500 text-black font-bold rounded hover:bg-amber-600 transition">
            {isLoading ? "Loading..." : "Pay Now"}
          </button>
        </div>
      </form>
    );
  }

  return (
    <div className="flex items-center justify-between">
      <div className="flex sm:gap-3 gap-2">
        <button
          className="transition-all hover:opacity-75 text-lg"
          onClick={decreaseQuantity}
          disabled={isLoading}
        >
          ➖
        </button>

        <input
          type="number"
          id="quantity"
          value={quantity}
          className="h-9 w-14 text-black rounded text-center border border-gray-300"
          onChange={(e) => setQuantity(Number(e.target.value))}
          disabled={isLoading}
          min="1"
        />

        <button
          className="transition-all hover:opacity-75 text-lg"
          onClick={increaseQuantity}
          disabled={isLoading}
        >
          ➕
        </button>
      </div>

      <button
        className={`rounded bg-indigo-500 px-4 py-2 text-sm font-medium transition hover:scale-105 hover:bg-indigo-600 ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
        onClick={handleCheckoutClick}
        disabled={isLoading}
      >
        {isLoading ? 'Processing...' : 'Checkout'}
      </button>
    </div>
  );
};

export default Checkout;
