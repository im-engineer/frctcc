import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, MapPin, CreditCard, Truck, Check, ShieldCheck } from 'lucide-react';
import { useApp } from '../App';

type Props = {
  navigate: (page: string) => void;
};

export function CheckoutPage({ navigate }: Props) {
  const { cart, user } = useApp();
  const [step, setStep] = useState(1);
  const [selectedAddress, setSelectedAddress] = useState('home');
  const [paymentMethod, setPaymentMethod] = useState('upi');

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = 0;
  const tax = Math.round(subtotal * 0.18);
  const total = subtotal + shipping + tax;

  const addresses = [
    { id: 'home', label: 'Home', address: '123 MG Road, Bangalore, Karnataka 560001', phone: '+91 98765 43210' },
    { id: 'office', label: 'Office', address: '456 Tech Park, Whitefield, Bangalore 560066', phone: '+91 98765 43210' },
  ];

  const payments = [
    { id: 'upi', name: 'UPI', icon: '📱' },
    { id: 'card', name: 'Credit/Debit Card', icon: '💳' },
    { id: 'netbanking', name: 'Net Banking', icon: '🏦' },
    { id: 'wallet', name: 'Wallets', icon: '💰' },
    { id: 'cod', name: 'Cash on Delivery', icon: '💵' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <div className="sticky top-0 z-40 glass-card border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <button onClick={() => navigate('cart')} className="flex items-center gap-2">
            <ArrowLeft size={20} />
            <span className="text-xl font-serif">Secure Checkout</span>
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Progress Steps */}
        <div className="mb-8 flex items-center justify-center gap-4">
          {[
            { num: 1, label: 'Address', icon: MapPin },
            { num: 2, label: 'Payment', icon: CreditCard },
            { num: 3, label: 'Review', icon: ShieldCheck },
          ].map((s, idx) => (
            <div key={s.num} className="flex items-center">
              <div className="flex flex-col items-center">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    step >= s.num
                      ? 'bg-gradient-to-r from-blue-600 to-blue-800 text-white'
                      : 'bg-slate-200 text-slate-500'
                  }`}
                >
                  {step > s.num ? <Check size={20} /> : <s.icon size={20} />}
                </div>
                <span className="text-sm mt-2">{s.label}</span>
              </div>
              {idx < 2 && <div className="w-24 h-0.5 bg-slate-200 mx-4" />}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="glass-card rounded-2xl p-6"
              >
                <h2 className="text-2xl font-serif mb-6">Delivery Address</h2>
                <div className="space-y-4">
                  {addresses.map((addr) => (
                    <label
                      key={addr.id}
                      className={`block p-4 rounded-xl border-2 cursor-pointer transition-all ${
                        selectedAddress === addr.id
                          ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20'
                          : 'border-slate-200 hover:border-blue-300'
                      }`}
                    >
                      <input
                        type="radio"
                        name="address"
                        checked={selectedAddress === addr.id}
                        onChange={() => setSelectedAddress(addr.id)}
                        className="mr-3"
                      />
                      <div className="inline-block">
                        <div className="font-semibold mb-1">{addr.label}</div>
                        <div className="text-sm text-slate-600 dark:text-slate-400">{addr.address}</div>
                        <div className="text-sm text-slate-600 dark:text-slate-400">{addr.phone}</div>
                      </div>
                    </label>
                  ))}
                  <button className="w-full py-3 rounded-xl border-2 border-dashed border-blue-400 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20">
                    + Add New Address
                  </button>
                </div>
                <button
                  onClick={() => setStep(2)}
                  className="w-full mt-6 py-4 rounded-full bg-gradient-to-r from-blue-600 to-blue-800 text-white font-semibold"
                >
                  Continue to Payment
                </button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="glass-card rounded-2xl p-6"
              >
                <h2 className="text-2xl font-serif mb-6">Payment Method</h2>
                <div className="space-y-3">
                  {payments.map((payment) => (
                    <label
                      key={payment.id}
                      className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                        paymentMethod === payment.id
                          ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20'
                          : 'border-slate-200 hover:border-blue-300'
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        checked={paymentMethod === payment.id}
                        onChange={() => setPaymentMethod(payment.id)}
                        className="w-5 h-5"
                      />
                      <span className="text-2xl">{payment.icon}</span>
                      <span className="font-medium">{payment.name}</span>
                    </label>
                  ))}
                </div>
                <div className="flex gap-4 mt-6">
                  <button
                    onClick={() => setStep(1)}
                    className="flex-1 py-4 rounded-full border-2 border-blue-600 text-blue-600 font-semibold"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => setStep(3)}
                    className="flex-1 py-4 rounded-full bg-gradient-to-r from-blue-600 to-blue-800 text-white font-semibold"
                  >
                    Review Order
                  </button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="glass-card rounded-2xl p-6"
              >
                <h2 className="text-2xl font-serif mb-6">Order Summary</h2>
                
                <div className="mb-6">
                  <h3 className="font-semibold mb-3">Items ({cart.length})</h3>
                  <div className="space-y-3">
                    {cart.map((item) => (
                      <div key={item.id} className="flex gap-4">
                        <img src={item.image} alt={item.name} className="w-20 h-24 object-cover rounded-lg" />
                        <div className="flex-1">
                          <h4 className="font-medium">{item.name}</h4>
                          <p className="text-sm text-slate-600">Size: {item.size} | Color: {item.color}</p>
                          <p className="text-sm">Qty: {item.quantity}</p>
                          <p className="font-semibold">₹{item.price * item.quantity}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t pt-4 mb-6">
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin size={18} className="text-blue-600" />
                    <span className="font-semibold">Delivery Address</span>
                  </div>
                  <p className="text-sm text-slate-600 ml-6">
                    {addresses.find(a => a.id === selectedAddress)?.address}
                  </p>
                </div>

                <div className="border-t pt-4 mb-6">
                  <div className="flex items-center gap-2 mb-2">
                    <CreditCard size={18} className="text-blue-600" />
                    <span className="font-semibold">Payment Method</span>
                  </div>
                  <p className="text-sm text-slate-600 ml-6">
                    {payments.find(p => p.id === paymentMethod)?.name}
                  </p>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={() => setStep(2)}
                    className="flex-1 py-4 rounded-full border-2 border-blue-600 text-blue-600 font-semibold"
                  >
                    Back
                  </button>
                  <button
                    onClick={() => {
                      alert('Order placed successfully!');
                      navigate('customer-dashboard');
                    }}
                    className="flex-1 py-4 rounded-full bg-gradient-to-r from-blue-600 to-blue-800 text-white font-semibold"
                  >
                    Place Order
                  </button>
                </div>
              </motion.div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="glass-card rounded-2xl p-6 sticky top-24">
              <h3 className="text-xl font-serif mb-4">Price Details</h3>
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-slate-600">Subtotal ({cart.length} items)</span>
                  <span className="font-semibold">₹{subtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Delivery</span>
                  <span className="text-green-600 font-semibold">FREE</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Tax (GST 18%)</span>
                  <span className="font-semibold">₹{tax}</span>
                </div>
                <div className="pt-3 border-t">
                  <div className="flex justify-between text-lg">
                    <span className="font-semibold">Total Amount</span>
                    <span className="font-bold text-blue-600">₹{total}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm text-green-600 bg-green-50 dark:bg-green-900/20 p-3 rounded-lg">
                <Check size={18} />
                <span>You save ₹{cart.reduce((sum, item) => sum + ((item.price * 0.2) * item.quantity), 0)} on this order</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
