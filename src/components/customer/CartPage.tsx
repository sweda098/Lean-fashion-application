import { Design, PreOrder } from "../../types";
import { X, ShoppingBag } from "lucide-react";
import { StatusBadge } from "../StatusBadge";
import { DemandProgress } from "../DemandProgress";
import { motion } from "framer-motion";

interface CartPageProps {
  cartItems: { design: Design; order: PreOrder }[];
  onRemoveFromCart: (designId: string) => void;
  onConfirmPreOrder: () => void;
  onClose?: () => void;
}

export function CartPage({
  cartItems,
  onRemoveFromCart,
  onConfirmPreOrder,
  onClose,
}: CartPageProps) {
  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.design.estimatedPrice,
    0,
  );

  return (
    <div className="min-h-screen bg-[#0A0A0A] py-12">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-12 pb-8 border-b border-white/10"
        >
          <div>
            <h1 className="text-5xl md:text-6xl text-white mb-2 uppercase tracking-tight">
              PRE-BOOK CART
            </h1>
            <p className="text-white/60 text-sm uppercase tracking-wider">
              Limited Production / Customer-Driven Manufacturing
            </p>
          </div>
        </motion.div>

        {cartItems.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#1A1A1A] border border-white/10 p-16 text-center"
          >
            <ShoppingBag className="w-20 h-20 text-white/20 mx-auto mb-6" />
            <h3 className="text-2xl text-white mb-3 uppercase tracking-wide">
              Your cart is empty
            </h3>
            <p className="text-white/60 mb-8 text-sm uppercase tracking-wider">
              Start exploring the collection
            </p>
            <button
              onClick={onClose}
              className="inline-block px-8 py-3 bg-[#D4FF00] text-black text-sm uppercase tracking-wider hover:bg-white transition-all duration-300"
            >
              Browse Collection
            </button>
          </motion.div>
        ) : (
          <>
            {/* Cart Items */}
            <div className="space-y-6 mb-8">
              {cartItems.map(({ design, order }, index) => (
                <motion.div
                  key={design.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-[#1A1A1A] border border-white/10 hover-border overflow-hidden"
                >
                  <div className="flex gap-6 p-6">
                    {/* Image */}
                    <div className="w-32 h-40 flex-shrink-0 bg-[#2A2A2A] overflow-hidden">
                      <img
                        src={design.imageUrl}
                        alt={design.title}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <h3 className="text-xl text-white uppercase tracking-wide mb-2">
                            {design.title}
                          </h3>
                          <p className="text-white/60 text-sm mb-3">
                            {design.fabric}
                          </p>
                          <div className="inline-block bg-[#D4FF00] px-3 py-1 text-[10px] text-black uppercase tracking-wider">
                            {design.status === "demand-building"
                              ? "Awaiting Demand"
                              : "Approved"}
                          </div>
                        </div>
                        <div className="flex items-start gap-6 ml-4">
                          <div className="text-right">
                            <p className="text-2xl text-white">
                              ₹{design.estimatedPrice.toLocaleString()}
                            </p>
                          </div>
                          <button
                            onClick={() => onRemoveFromCart(design.id)}
                            className="p-2 hover:bg-[#2A2A2A] transition-colors text-white/60 hover:text-white"
                          >
                            <X className="w-5 h-5" />
                          </button>
                        </div>
                      </div>

                      {/* Demand Progress */}
                      {design.status === "demand-building" && (
                        <div className="mt-4">
                          <DemandProgress
                            current={design.currentPreOrders}
                            minimum={design.minimumDemand}
                            showPercentage={true}
                          />
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Summary Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-[#1A1A1A] border border-white/10 p-8"
            >
              <div className="border-b border-white/10 pb-6 mb-6">
                <div className="flex justify-between items-center text-sm mb-3">
                  <span className="text-white/60 uppercase tracking-wider">
                    Items
                  </span>
                  <span className="text-white">{cartItems.length}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xl text-white uppercase tracking-wide">
                    Total
                  </span>
                  <span className="text-3xl text-[#D4FF00]">
                    ₹{totalPrice.toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="bg-[#2A2A2A] border border-white/10 p-4 mb-6">
                <p className="text-white/80 text-sm leading-relaxed">
                  ⚠️ <strong>Important:</strong> These are pre-bookings.
                  Products will be manufactured only if minimum demand is met.
                  You'll be notified about all status changes.
                </p>
              </div>

              <button
                onClick={() => {
                  console.log("Confirm button clicked");
                  onConfirmPreOrder();
                }}
                disabled={cartItems.length === 0}
                className="w-full py-4 bg-[#D4FF00] text-black text-sm uppercase tracking-wider hover:bg-white transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Confirm Pre-Bookings
              </button>
            </motion.div>
          </>
        )}
      </div>
    </div>
  );
}
