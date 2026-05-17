import { Design, PreOrder } from "../../types";
import { Check, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface PreBookingConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  orders: { design: Design; order: PreOrder }[];
}

export function PreBookingConfirmationModal({
  isOpen,
  onClose,
  orders,
}: PreBookingConfirmationModalProps) {
  const totalPrice = orders.reduce(
    (sum, item) => sum + item.design.estimatedPrice,
    0,
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-2xl bg-[#1A1A1A] border border-white/10 overflow-hidden"
          >
            {/* Header */}
            <div className="bg-[#D4FF00] px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center">
                  <Check className="w-6 h-6 text-[#D4FF00]" />
                </div>
                <h2 className="text-2xl text-black uppercase tracking-wide font-bold">
                  Pre Booking Confirmed!
                </h2>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-black/10 transition-colors"
              >
                <X className="w-5 h-5 text-black" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6">
              <p className="text-white/80 text-sm mb-6 uppercase tracking-wider">
                Your pre-bookings have been confirmed. Here's your order
                summary:
              </p>

              {/* Product Details */}
              <div className="space-y-4 mb-6 max-h-64 overflow-y-auto">
                {orders.map(({ design, order }) => (
                  <div
                    key={order.id}
                    className="flex gap-4 p-4 bg-[#2A2A2A] border border-white/10"
                  >
                    {/* Image */}
                    <div className="w-20 h-24 flex-shrink-0 bg-[#3A3A3A] overflow-hidden">
                      <img
                        src={design.imageUrl}
                        alt={design.title}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-white uppercase tracking-wide mb-1">
                        {design.title}
                      </h3>
                      <p className="text-white/60 text-sm mb-2">
                        {design.fabric}
                      </p>
                      <div className="flex items-center gap-4">
                        <div>
                          <p className="text-[10px] uppercase tracking-wider text-white/40">
                            Price
                          </p>
                          <p className="text-[#D4FF00] font-bold">
                            ₹{design.estimatedPrice.toLocaleString()}
                          </p>
                        </div>
                        <div>
                          <p className="text-[10px] uppercase tracking-wider text-white/40">
                            Delivery
                          </p>
                          <p className="text-white text-sm">
                            {design.estimatedDeliveryDays} days
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Total */}
              <div className="flex justify-between items-center py-4 border-t border-white/10 mb-6">
                <span className="text-white uppercase tracking-wider">
                  Total Amount
                </span>
                <span className="text-3xl text-[#D4FF00] font-bold">
                  ₹{totalPrice.toLocaleString()}
                </span>
              </div>

              {/* Message */}
              <div className="bg-[#2A2A2A] border border-white/10 p-4 mb-6">
                <p className="text-white/80 text-sm leading-relaxed">
                  ✓ We'll notify you about all status updates. Products will be
                  manufactured only if minimum demand is met.
                </p>
              </div>

              {/* Close Button */}
              <button
                onClick={onClose}
                className="w-full py-4 bg-[#D4FF00] text-black text-sm uppercase tracking-wider hover:bg-white transition-all duration-300"
              >
                View My Orders
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
