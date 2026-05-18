import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CreditCard, X, ShieldCheck, Loader2, QrCode, Truck } from 'lucide-react';
import { Design, PreOrder } from '../../types';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (orderId: string) => void;
  orderInfo: { design: Design; order: PreOrder } | null;
}

type PaymentMethod = 'razorpay' | 'qr' | 'cod';

export function PaymentModal({ isOpen, onClose, onSuccess, orderInfo }: PaymentModalProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [method, setMethod] = useState<PaymentMethod>('razorpay');
  const [razorpayStatus, setRazorpayStatus] = useState<'idle' | 'initializing'>('idle');
  
  // Card state
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [name, setName] = useState('');

  // QR state
  const [transactionId, setTransactionId] = useState('');

  if (!orderInfo) return null;

  const { design, order } = orderInfo;

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (method === 'razorpay') {
      setRazorpayStatus('initializing');
      setIsProcessing(true);
      
      const res = await loadRazorpayScript();
      if (!res) {
        alert('Razorpay SDK failed to load. Please check your connection.');
        setIsProcessing(false);
        setRazorpayStatus('idle');
        return;
      }

      const options = {
        key: 'rzp_test_SqgyrmMYGjYykg', // User's Test API Key
        amount: design.estimatedPrice * 100, // amount in paise
        currency: 'INR',
        name: 'Lean Fashion Platform',
        description: `Payment for ${design.title}`,
        handler: function (response: any) {
          setIsProcessing(false);
          setRazorpayStatus('idle');
          onSuccess(order.id);
        },
        prefill: {
          name: 'Demo Customer',
          email: 'demo@blume.com',
          contact: '9999999999'
        },
        theme: {
          color: '#3399cc'
        },
        modal: {
          ondismiss: function() {
            setIsProcessing(false);
            setRazorpayStatus('idle');
          }
        }
      };

      const paymentObject = new (window as any).Razorpay(options);
      paymentObject.open();
      return;
    }

    setIsProcessing(true);
    // Simulate other payment processing
    setTimeout(() => {
      setIsProcessing(false);
      onSuccess(order.id);
      setTransactionId('');
      setMethod('razorpay');
    }, 2000);
  };

  const isFormValid = () => {
    if (method === 'razorpay') {
      return true;
    }
    if (method === 'qr') {
      return transactionId.length > 3;
    }
    if (method === 'cod') {
      return true;
    }
    return false;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-md bg-[#1A1A1A] border border-white/10 overflow-hidden max-h-[90vh] overflow-y-auto"
          >
            {/* Header */}
            <div className="bg-[#D4FF00] px-6 py-4 flex items-center justify-between sticky top-0 z-10">
              <div className="flex items-center gap-3">
                <CreditCard className="w-6 h-6 text-black" />
                <h2 className="text-xl text-black uppercase tracking-wide font-bold">
                  Complete Payment
                </h2>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-black/10 transition-colors"
                disabled={isProcessing}
              >
                <X className="w-5 h-5 text-black" />
              </button>
            </div>

            {/* Order Summary */}
            <div className="p-6 border-b border-white/10 bg-[#2A2A2A]">
              <div className="flex gap-4">
                <img 
                  src={design.imageUrl} 
                  alt={design.title} 
                  className="w-16 h-16 object-cover border border-white/10"
                />
                <div>
                  <h3 className="text-white font-medium uppercase tracking-wide">{design.title}</h3>
                  <p className="text-sm text-white/60 mb-2">{design.fabric}</p>
                  <p className="text-[#D4FF00] font-bold">₹{design.estimatedPrice.toLocaleString()}</p>
                </div>
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="flex border-b border-white/10">
              <button
                onClick={() => setMethod('razorpay')}
                className={`flex-1 py-3 text-xs uppercase tracking-wider font-bold flex flex-col items-center gap-2 transition-colors ${
                  method === 'razorpay' ? 'bg-[#3399cc] text-white' : 'text-white/60 hover:bg-white/5 hover:text-white'
                }`}
              >
                <CreditCard className="w-5 h-5" />
                Razorpay
              </button>
              <button
                onClick={() => setMethod('qr')}
                className={`flex-1 py-3 text-xs uppercase tracking-wider font-bold flex flex-col items-center gap-2 border-l border-white/10 transition-colors ${
                  method === 'qr' ? 'bg-[#D4FF00] text-black' : 'text-white/60 hover:bg-white/5 hover:text-white'
                }`}
              >
                <QrCode className="w-5 h-5" />
                QR Code
              </button>
              <button
                onClick={() => setMethod('cod')}
                className={`flex-1 py-3 text-xs uppercase tracking-wider font-bold flex flex-col items-center gap-2 border-l border-white/10 transition-colors ${
                  method === 'cod' ? 'bg-[#D4FF00] text-black' : 'text-white/60 hover:bg-white/5 hover:text-white'
                }`}
              >
                <Truck className="w-5 h-5" />
                COD
              </button>
            </div>

            {/* Payment Form */}
            <form onSubmit={handleSubmit} className="p-6">
              
              {/* RAZORPAY INTEGRATION */}
              {method === 'razorpay' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 text-center py-4">
                  <div className="w-16 h-16 bg-[#3399cc]/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-[#3399cc]/30">
                    <CreditCard className="w-8 h-8 text-[#3399cc]" />
                  </div>
                  
                  {razorpayStatus === 'idle' && (
                    <>
                      <h3 className="text-lg text-white uppercase tracking-wide mb-2">Pay with Razorpay</h3>
                      <p className="text-sm text-white/60 uppercase tracking-wider max-w-xs mx-auto">
                        You will be securely redirected to Razorpay checkout to complete your payment via UPI, Cards, or Netbanking.
                      </p>
                    </>
                  )}

                  {razorpayStatus === 'initializing' && (
                    <div className="flex flex-col items-center gap-3">
                      <Loader2 className="w-6 h-6 text-[#3399cc] animate-spin" />
                      <p className="text-sm text-[#3399cc] uppercase tracking-wider">Loading Razorpay...</p>
                    </div>
                  )}
                </motion.div>
              )}

              {/* QR CODE FORM */}
              {method === 'qr' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 text-center">
                  <div className="bg-white p-4 inline-block mx-auto rounded-lg">
                    {/* Placeholder for real QR code */}
                    <img 
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=pay-${design.estimatedPrice}`} 
                      alt="Payment QR Code"
                      className="w-40 h-40"
                    />
                  </div>
                  
                  <div className="text-sm text-white/80 uppercase tracking-wider">
                    <p className="mb-1">Scan to pay with any UPI App</p>
                    <p className="text-[#D4FF00] font-bold text-lg">₹{design.estimatedPrice.toLocaleString()}</p>
                  </div>

                  <div className="text-left">
                    <label className="block text-xs uppercase tracking-wider text-white/60 mb-2">
                      Transaction ID / UTR Number
                    </label>
                    <input
                      type="text"
                      required
                      value={transactionId}
                      onChange={(e) => setTransactionId(e.target.value)}
                      className="w-full bg-black border border-white/20 p-3 text-white focus:outline-none focus:border-[#D4FF00] transition-colors font-mono"
                      placeholder="e.g. 123456789012"
                    />
                  </div>
                </motion.div>
              )}

              {/* COD FORM */}
              {method === 'cod' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4 text-center py-6">
                  <div className="w-16 h-16 bg-[#2A2A2A] rounded-full flex items-center justify-center mx-auto mb-4 border border-white/10">
                    <Truck className="w-8 h-8 text-[#D4FF00]" />
                  </div>
                  <h3 className="text-lg text-white uppercase tracking-wide mb-2">Pay on Delivery</h3>
                  <p className="text-sm text-white/60 uppercase tracking-wider max-w-xs mx-auto">
                    You can pay in cash when the product is delivered to your address.
                  </p>
                  <div className="mt-6 bg-black p-4 border border-[#D4FF00]/30 text-left">
                    <p className="text-xs text-[#D4FF00] uppercase tracking-wider">
                      ✓ Please ensure you have exact change available on the delivery day.
                    </p>
                  </div>
                </motion.div>
              )}

              <div className="mt-6 flex items-center gap-2 text-xs text-white/40 justify-center">
                <ShieldCheck className="w-4 h-4" />
                <span className="uppercase tracking-wider">Payments are secure and encrypted</span>
              </div>

              <button
                type="submit"
                disabled={isProcessing || !isFormValid()}
                className={`w-full mt-6 py-4 uppercase tracking-wider font-bold transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 ${
                  method === 'razorpay' ? 'bg-[#3399cc] text-white hover:bg-[#287aa3]' : 'bg-[#D4FF00] text-black hover:bg-white'
                }`}
              >
                {razorpayStatus === 'initializing' ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Initializing...
                  </>
                ) : isProcessing ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Processing...
                  </>
                ) : method === 'razorpay' ? (
                  `Pay ₹${design.estimatedPrice.toLocaleString()} via Razorpay`
                ) : method === 'cod' ? (
                  'Confirm Order'
                ) : method === 'qr' ? (
                  'Verify Payment'
                ) : (
                  `Pay ₹${design.estimatedPrice.toLocaleString()}`
                )}
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
