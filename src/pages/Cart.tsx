import React, { useState } from "react";
import Layout from "../components/Layout";
import { motion, AnimatePresence } from "motion/react";
import { useCart, useLanguage, useAuth } from "../App";
import { Trash2, Plus, Minus, CreditCard, Wallet, Smartphone, Truck, CheckCircle2, ArrowRight, ShieldCheck, Loader2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { db } from "../services/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { handleFirestoreError, OperationType } from "../services/firestoreUtils";

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
  const { t } = useLanguage();
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();
  const [paymentStep, setPaymentStep] = useState<'cart' | 'payment' | 'success'>('cart');
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'cod'>('upi');
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState("");

  const deliveryFee = cart.length > 0 ? 50 : 0;
  const platformFee = cart.length > 0 ? 15 : 0;
  const totalAmount = cartTotal + deliveryFee + platformFee;

  const handleCheckout = () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    setPaymentStep('payment');
  };

  const handlePayment = async () => {
    if (!user) return;
    setIsProcessing(true);
    setError("");

    try {
      const orderData = {
        customerId: user.id,
        farmerIds: Array.from(new Set(cart.map(item => item.farmerId))),
        items: cart.map(item => ({
          productId: item.id,
          name: item.name,
          quantity: item.quantity,
          price: item.price,
          farmerId: item.farmerId
        })),
        total: totalAmount,
        status: 'pending',
        createdAt: serverTimestamp(),
        paymentMethod
      };

      await addDoc(collection(db, "orders"), orderData);
      
      setPaymentStep('success');
      clearCart();
    } catch (err: any) {
      console.error("Order creation error:", err);
      setError("Failed to process order. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  if (paymentStep === 'success') {
    return (
      <Layout>
        <div className="min-h-[70vh] flex items-center justify-center px-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center bg-white p-12 rounded-[3rem] shadow-2xl border border-brand-secondary/20 max-w-lg w-full"
          >
            <div className="w-24 h-24 bg-brand-secondary/10 rounded-full flex items-center justify-center mx-auto mb-8">
              <CheckCircle2 className="w-12 h-12 text-brand-secondary" />
            </div>
            <h1 className="text-4xl font-black text-brand-primary mb-4 tracking-tighter">Order Placed!</h1>
            <p className="text-gray-500 mb-10 leading-relaxed text-lg">
              Your organic goodness is being prepared. Our AI-driven logistics network has assigned a delivery scout to your local farm.
            </p>
            <div className="space-y-4">
              <Link to="/marketplace" className="btn-primary w-full block text-center py-4 rounded-2xl">
                Continue Shopping
              </Link>
              <Link to="/" className="text-brand-secondary font-bold hover:underline block">
                Go to Home
              </Link>
            </div>
          </motion.div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <header className="mb-12">
          <h1 className="text-5xl md:text-6xl font-black text-brand-primary tracking-tighter mb-4">
            {paymentStep === 'cart' ? 'Your AI Basket' : 'Secure Checkout'}
          </h1>
          <p className="text-gray-500 font-medium">
            {paymentStep === 'cart' 
              ? `You have ${cart.length} unique items optimizing your health.` 
              : 'Choose your preferred secure payment gateway.'}
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left Column: Items or Payment Options */}
          <div className="lg:col-span-2 space-y-6">
            {paymentStep === 'cart' ? (
              <div className="space-y-6">
                {cart.length === 0 ? (
                  <div className="bg-gray-50 rounded-[2rem] p-12 text-center border-2 border-dashed border-gray-200">
                    <p className="text-xl text-gray-400 font-medium mb-6">Your basket is empty and looking for nutrients.</p>
                    <Link to="/marketplace" className="btn-primary inline-flex items-center gap-2">
                      Start Shopping <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                ) : (
                  <AnimatePresence mode="popLayout">
                    {cart.map((item) => (
                      <motion.div 
                        key={item.id}
                        layout
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-md transition-all flex flex-col sm:flex-row items-center gap-6"
                      >
                        <div className="w-24 h-24 rounded-2xl overflow-hidden shrink-0 bg-gray-50">
                          <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 min-w-0 text-center sm:text-left">
                          <h3 className="text-lg font-bold text-brand-primary truncate">{item.name}</h3>
                          <p className="text-sm text-gray-400 font-medium">{item.farmerName}</p>
                          <p className="text-brand-secondary font-black mt-1">₹ {item.price.toLocaleString('en-IN')}</p>
                        </div>
                        <div className="flex items-center gap-4 bg-gray-50 rounded-full px-2 py-1 border border-gray-100">
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-1 hover:bg-white rounded-full transition-colors text-gray-400 hover:text-brand-primary"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="w-8 text-center font-black text-brand-primary">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-1 hover:bg-white rounded-full transition-colors text-gray-400 hover:text-brand-primary"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="p-3 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-2xl transition-all"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                )}
              </div>
            ) : (
              <div className="space-y-6">
                <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm">
                  <h3 className="text-xl font-bold text-brand-primary mb-6 flex items-center gap-2">
                    <ShieldCheck className="w-6 h-6 text-brand-secondary" />
                    Select Payment Gateway
                  </h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <button 
                      onClick={() => setPaymentMethod('upi')}
                      className={`p-6 rounded-3xl border-2 transition-all flex flex-col items-center gap-4 ${paymentMethod === 'upi' ? 'border-brand-secondary bg-brand-secondary/5' : 'border-gray-100 hover:border-gray-200'}`}
                    >
                      <Smartphone className={`w-8 h-8 ${paymentMethod === 'upi' ? 'text-brand-secondary' : 'text-gray-400'}`} />
                      <span className="font-bold text-sm">UPI (GPay/PhonePe)</span>
                    </button>
                    
                    <button 
                      onClick={() => setPaymentMethod('card')}
                      className={`p-6 rounded-3xl border-2 transition-all flex flex-col items-center gap-4 ${paymentMethod === 'card' ? 'border-brand-secondary bg-brand-secondary/5' : 'border-gray-100 hover:border-gray-200'}`}
                    >
                      <CreditCard className={`w-8 h-8 ${paymentMethod === 'card' ? 'text-brand-secondary' : 'text-gray-400'}`} />
                      <span className="font-bold text-sm">Card (Visa/Master)</span>
                    </button>
                    
                    <button 
                      onClick={() => setPaymentMethod('cod')}
                      className={`p-6 rounded-3xl border-2 transition-all flex flex-col items-center gap-4 ${paymentMethod === 'cod' ? 'border-brand-secondary bg-brand-secondary/5' : 'border-gray-100 hover:border-gray-200'}`}
                    >
                      <Wallet className={`w-8 h-8 ${paymentMethod === 'cod' ? 'text-brand-secondary' : 'text-gray-400'}`} />
                      <span className="font-bold text-sm">Pay on Delivery</span>
                    </button>
                  </div>

                  {paymentMethod === 'upi' && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-8 p-6 bg-gray-50 rounded-2xl border border-gray-200">
                      <label className="block text-xs font-black uppercase tracking-widest text-gray-400 mb-2">Enter UPI ID</label>
                      <input type="text" placeholder="username@okaxis" className="w-full bg-white border border-gray-200 px-6 py-4 rounded-xl outline-none focus:ring-2 focus:ring-brand-secondary/30 transition-all font-mono" />
                    </motion.div>
                  )}

                  {paymentMethod === 'card' && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-8 space-y-4">
                      <div className="p-6 bg-gray-50 rounded-2xl border border-gray-200 space-y-4">
                        <div>
                          <label className="block text-xs font-black uppercase tracking-widest text-gray-400 mb-2">Card Number</label>
                          <input type="text" placeholder="•••• •••• •••• ••••" className="w-full bg-white border border-gray-200 px-6 py-4 rounded-xl outline-none focus:ring-2 focus:ring-brand-secondary/30 transition-all font-mono" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs font-black uppercase tracking-widest text-gray-400 mb-2">Expiry Date</label>
                            <input type="text" placeholder="MM/YY" className="w-full bg-white border border-gray-200 px-6 py-4 rounded-xl outline-none focus:ring-2 focus:ring-brand-secondary/30 transition-all font-mono" />
                          </div>
                          <div>
                            <label className="block text-xs font-black uppercase tracking-widest text-gray-400 mb-2">CVV</label>
                            <input type="password" placeholder="•••" className="w-full bg-white border border-gray-200 px-6 py-4 rounded-xl outline-none focus:ring-2 focus:ring-brand-secondary/30 transition-all font-mono" />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>

                <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm">
                  <h3 className="text-xl font-bold text-brand-primary mb-6 flex items-center gap-2">
                    <Truck className="w-6 h-6 text-brand-secondary" />
                    Shipping Address
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input type="text" placeholder="Full Name" className="bg-gray-50 border border-gray-200 px-6 py-4 rounded-xl outline-none focus:ring-2 focus:ring-brand-secondary/30 transition-all" />
                    <input type="text" placeholder="Phone Number" className="bg-gray-50 border border-gray-200 px-6 py-4 rounded-xl outline-none focus:ring-2 focus:ring-brand-secondary/30 transition-all" />
                    <input type="text" placeholder="Pin Code" className="bg-gray-50 border border-gray-200 px-6 py-4 rounded-xl outline-none focus:ring-2 focus:ring-brand-secondary/30 transition-all md:col-span-2" />
                    <textarea placeholder="Full Address with Landmark" rows={3} className="bg-gray-50 border border-gray-200 px-6 py-4 rounded-xl outline-none focus:ring-2 focus:ring-brand-secondary/30 transition-all md:col-span-2"></textarea>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-brand-primary text-white p-8 rounded-[3rem] shadow-2xl sticky top-32">
              <h3 className="text-2xl font-black mb-8 tracking-tighter">Summary</h3>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-gray-400 font-bold">
                  <span>Subtotal</span>
                  <span className="text-white">₹ {cartTotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-gray-400 font-bold">
                  <span>Delivery Fee</span>
                  <span className="text-brand-secondary">₹ {deliveryFee.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-gray-400 font-bold">
                  <span>Platform Fee</span>
                  <span className="text-white">₹ {platformFee.toLocaleString('en-IN')}</span>
                </div>
                <div className="pt-4 border-t border-white/10 flex justify-between items-end">
                  <span className="text-lg font-bold">Total Amount</span>
                  <span className="text-3xl font-black text-brand-secondary">₹ {totalAmount.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {error && (
                <div className="p-4 bg-red-50 text-red-500 rounded-2xl text-xs font-bold border border-red-100 mb-6">
                  {error}
                </div>
              )}

              {paymentStep === 'cart' ? (
                <button 
                  onClick={handleCheckout}
                  disabled={cart.length === 0}
                  className="w-full bg-brand-secondary text-white py-5 rounded-2xl text-lg font-black tracking-widest uppercase hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-brand-secondary/20 disabled:opacity-50 disabled:hover:scale-100"
                >
                  {isAuthenticated ? 'Proceed to Checkout' : 'Login to Checkout'}
                </button>
              ) : (
                <div className="space-y-4">
                  <button 
                    onClick={handlePayment}
                    disabled={isProcessing}
                    className="w-full bg-brand-secondary text-white py-5 rounded-2xl text-lg font-black tracking-widest uppercase hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-brand-secondary/20 disabled:opacity-50 disabled:hover:scale-100"
                  >
                    {isProcessing ? <Loader2 className="w-6 h-6 animate-spin mx-auto" /> : 'Pay Now'}
                  </button>
                  <button 
                    onClick={() => setPaymentStep('cart')}
                    disabled={isProcessing}
                    className="w-full bg-white/5 text-gray-400 py-4 rounded-2xl text-sm font-bold uppercase tracking-widest hover:bg-white/10 transition-all disabled:opacity-50"
                  >
                    Back to Basket
                  </button>
                </div>
              )}

              <div className="mt-8 flex items-center justify-center gap-4 text-[10px] uppercase font-black tracking-[0.2em] text-gray-500">
                <ShieldCheck className="w-4 h-4" />
                256-bit SSL SECURE
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
