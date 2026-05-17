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

type PaymentMethod = 'stripe' | 'qr' | 'cod';

export function PaymentModal({ isOpen, onClose, onSuccess, orderInfo }: PaymentModalProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [method, setMethod] = useState<PaymentMethod>('stripe');
  const [stripeStatus, setStripeStatus] = useState<'idle' | 'redirecting' | 'verifying'>('idle');
  
  // Card state
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [name, setName] = useState('');

  // QR state
  const [transactionId, setTransactionId] = useState('');

  if (!orderInfo) return null;

  const { design, order } = orderInfo;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (method === 'stripe') {
      setStripeStatus('redirecting');
      setIsProcessing(true);
      
      // Simulate redirecting to Stripe Payment Link
      setTimeout(() => {
        // In a real app, you would use: window.location.href = "YOUR_STRIPE_LINK";
        // Here we open a dummy link in a new tab so they don't lose their place
        window.open('https://buy.stripe.com/test_5kQ00i52B8I0aIueULds400', '_blank');
        
        setStripeStatus('verifying');
        
        // Simulate Stripe Webhook verifying the payment in the background
        setTimeout(() => {
          setIsProcessing(false);
          setStripeStatus('idle');
          onSuccess(order.id);
          setTransactionId('');
          setMethod('stripe');
        }, 5000);
      }, 1500);
      return;
    }

    setIsProcessing(true);
    // Simulate other payment processing
    setTimeout(() => {
      setIsProcessing(false);
      onSuccess(order.id);
      setTransactionId('');
      setMethod('stripe');
    }, 2000);
  };

  const isFormValid = () => {
    if (method === 'stripe') {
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
                onClick={() => setMethod('stripe')}
                className={`flex-1 py-3 text-xs uppercase tracking-wider font-bold flex flex-col items-center gap-2 transition-colors ${
                  method === 'stripe' ? 'bg-[#635BFF] text-white' : 'text-white/60 hover:bg-white/5 hover:text-white'
                }`}
              >
                <CreditCard className="w-5 h-5" />
                Stripe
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
              
              {/* STRIPE INTEGRATION */}
              {method === 'stripe' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 text-center py-4">
                  <div className="w-16 h-16 bg-[#635BFF]/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-[#635BFF]/30">
                    <CreditCard className="w-8 h-8 text-[#635BFF]" />
                  </div>
                  
                  {stripeStatus === 'idle' && (
                    <>
                      <h3 className="text-lg text-white uppercase tracking-wide mb-2">Pay Securely with Stripe</h3>
                      <p className="text-sm text-white/60 uppercase tracking-wider max-w-xs mx-auto">
                        You will be securely redirected to Stripe checkout to complete your payment.
                      </p>
                    </>
                  )}

                  {stripeStatus === 'redirecting' && (
                    <div className="flex flex-col items-center gap-3">
                      <Loader2 className="w-6 h-6 text-[#635BFF] animate-spin" />
                      <p className="text-sm text-[#635BFF] uppercase tracking-wider">Connecting to Stripe...</p>
                    </div>
                  )}

                  {stripeStatus === 'verifying' && (
                    <div className="flex flex-col items-center gap-3">
                      <Loader2 className="w-6 h-6 text-[#D4FF00] animate-spin" />
                      <p className="text-sm text-[#D4FF00] uppercase tracking-wider">Awaiting Payment Confirmation...</p>
                      <p className="text-xs text-white/40 uppercase tracking-wider mt-2">
                        Complete the payment in the new tab. This window will automatically detect success.
                      </p>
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
                  method === 'stripe' ? 'bg-[#635BFF] text-white hover:bg-[#5851E5]' : 'bg-[#D4FF00] text-black hover:bg-white'
                }`}
              >
                {stripeStatus === 'redirecting' ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Connecting...
                  </>
                ) : stripeStatus === 'verifying' ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Verifying...
                  </>
                ) : isProcessing ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Processing...
                  </>
                ) : method === 'stripe' ? (
                  `Pay ₹${design.estimatedPrice.toLocaleString()} with Stripe`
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
