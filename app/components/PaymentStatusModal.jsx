import React from 'react';

const statusConfig = {
  success: {
    icon: (
      <svg className="w-16 h-16 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Payment Successful!',
    message: 'Thank you for your purchase. Your order has been confirmed and will be processed shortly.',
    badge: 'PAID',
    badgeColor: 'bg-green-500/20 text-green-400 border-green-500/30',
    glowColor: 'bg-green-500/10',
    borderColor: 'border-green-500/30',
    buttonText: 'Continue Shopping',
    buttonClass: 'bg-green-500 hover:bg-green-400 shadow-green-500/30',
  },
  pending: {
    icon: (
      <svg className="w-16 h-16 text-amber-400 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Payment Pending',
    message: 'Your payment is being processed. We will notify you once the transaction is complete. Please check your email.',
    badge: 'PENDING',
    badgeColor: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
    glowColor: 'bg-amber-500/10',
    borderColor: 'border-amber-500/30',
    buttonText: 'Back to Store',
    buttonClass: 'bg-amber-500 hover:bg-amber-400 shadow-amber-500/30',
  },
  error: {
    icon: (
      <svg className="w-16 h-16 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Payment Failed',
    message: 'Something went wrong with your payment. Please try again or contact support if the problem persists.',
    badge: 'FAILED',
    badgeColor: 'bg-red-500/20 text-red-400 border-red-500/30',
    glowColor: 'bg-red-500/10',
    borderColor: 'border-red-500/30',
    buttonText: 'Try Again',
    buttonClass: 'bg-red-500 hover:bg-red-400 shadow-red-500/30',
  },
  cancelled: {
    icon: (
      <svg className="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
      </svg>
    ),
    title: 'Payment Cancelled',
    message: 'You closed the payment window. Your cart items are still saved — you can continue your purchase anytime.',
    badge: 'CANCELLED',
    badgeColor: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
    glowColor: 'bg-gray-500/10',
    borderColor: 'border-gray-500/30',
    buttonText: 'Return to Cart',
    buttonClass: 'bg-white/10 hover:bg-white/20 border border-white/20',
  },
};

export default function PaymentStatusModal({ status, onClose }) {
  if (!status) return null;

  const config = statusConfig[status];
  if (!config) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-[100] flex items-center justify-center p-6">
      {/* Background glow effect */}
      <div className={`absolute w-64 h-64 rounded-full blur-3xl opacity-20 ${config.glowColor}`}></div>

      <div
        className={`relative bg-zinc-950 border ${config.borderColor} rounded-3xl max-w-md w-full p-8 shadow-2xl text-center`}
        style={{ animation: 'slideUp 0.3s ease-out' }}
      >
        {/* Decorative top line */}
        <div className={`absolute top-0 left-1/2 -translate-x-1/2 h-0.5 w-32 rounded-full opacity-60 ${
          status === 'success' ? 'bg-green-400' :
          status === 'pending' ? 'bg-amber-400' :
          status === 'error' ? 'bg-red-400' : 'bg-gray-400'
        }`}></div>

        {/* Icon */}
        <div className="flex justify-center mb-6 mt-2">
          {config.icon}
        </div>

        {/* Badge */}
        <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold tracking-widest border mb-4 ${config.badgeColor}`}>
          {config.badge}
        </span>

        {/* Title */}
        <h2 className="text-2xl font-bold text-white mb-3">{config.title}</h2>

        {/* Message */}
        <p className="text-gray-400 text-sm leading-relaxed mb-8">{config.message}</p>

        {/* Actions */}
        <div className="flex gap-3">
          {status === 'cancelled' && (
            <button
              onClick={onClose}
              className="flex-1 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold transition-all shadow-lg shadow-amber-500/20"
            >
              Go Back to Cart
            </button>
          )}
          <button
            onClick={() => {
              onClose(status === 'cancelled' ? 'keep_cart' : 'clear');
            }}
            className={`flex-1 py-3 rounded-xl text-white font-bold transition-all shadow-lg ${config.buttonClass}`}
          >
            {config.buttonText}
          </button>
        </div>
      </div>

      <style jsx global>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
