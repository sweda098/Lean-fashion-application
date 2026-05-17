import { Design, PreOrder } from '../../types';
import { StatusBadge } from '../StatusBadge';
import { DemandProgress } from '../DemandProgress';
import { Package, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { PaymentModal } from './PaymentModal';

interface MyOrdersPageProps {
  orders: { design: Design; order: PreOrder }[];
  onPayOrder?: (orderId: string) => void;
  onBrowse?: () => void;
}

export function MyOrdersPage({ orders, onPayOrder, onBrowse }: MyOrdersPageProps) {
  const [paymentOrder, setPaymentOrder] = useState<{ design: Design; order: PreOrder } | null>(null);

  const pendingOrders = orders.filter(o => o.order.status === 'pending');
  const confirmedOrders = orders.filter(o => o.order.status === 'confirmed');
  const approvedOrders = orders.filter(o => o.order.status === 'approved' || o.order.status === 'in-production');
  const droppedOrders = orders.filter(o => o.order.status === 'dropped');

  const handlePaymentSuccess = (orderId: string) => {
    if (onPayOrder) {
      onPayOrder(orderId);
    }
    setPaymentOrder(null);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] py-12">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 pb-8 border-b border-white/10"
        >
          <h1 className="text-5xl md:text-6xl text-white mb-3 uppercase tracking-tight">
            MY ORDERS
          </h1>
          <p className="text-white/60 text-sm uppercase tracking-wider">
            Track Your Pre-Booked Designs
          </p>
        </motion.div>

        {orders.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#1A1A1A] border-2 border-white/10 p-16 text-center"
          >
            <Package className="w-20 h-20 text-white/20 mx-auto mb-6" />
            <h3 className="text-2xl text-white mb-3 uppercase tracking-wide">
              No orders yet
            </h3>
            <p className="text-white/60 mb-8 text-sm uppercase tracking-wider">
              Start exploring designs and pre-book your favorites
            </p>
            <button
              onClick={onBrowse}
              className="inline-block px-8 py-3 bg-[#D4FF00] text-black text-sm uppercase tracking-wider hover:bg-white transition-all duration-300"
            >
              Browse Collection
            </button>
          </motion.div>
        ) : (
          <div className="space-y-12">
            {/* Pending Orders */}
            {pendingOrders.length > 0 && (
              <div>
                <motion.h2
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-2xl md:text-3xl text-white mb-6 flex items-center gap-3 uppercase tracking-tight"
                >
                  <Clock className="w-6 h-6 text-[#D4FF00]" />
                  Awaiting Demand ({pendingOrders.length})
                </motion.h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {pendingOrders.map(({ design, order }, index) => (
                    <motion.div
                      key={order.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <OrderCard design={design} order={order} />
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* Confirmed Orders */}
            {confirmedOrders.length > 0 && (
              <div>
                <motion.h2
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-2xl md:text-3xl text-white mb-6 flex items-center gap-3 uppercase tracking-tight"
                >
                  <Package className="w-6 h-6 text-[#D4FF00]" />
                  Confirmed ({confirmedOrders.length})
                </motion.h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {confirmedOrders.map(({ design, order }, index) => (
                    <motion.div
                      key={order.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <OrderCard design={design} order={order} />
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* Approved Orders */}
            {approvedOrders.length > 0 && (
              <div>
                <motion.h2
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-2xl md:text-3xl text-white mb-6 flex items-center gap-3 uppercase tracking-tight"
                >
                  <Package className="w-6 h-6 text-[#D4FF00]" />
                  In Production ({approvedOrders.length})
                </motion.h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {approvedOrders.map(({ design, order }, index) => (
                    <motion.div
                      key={order.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <OrderCard 
                        design={design} 
                        order={order} 
                        onPayClick={() => setPaymentOrder({ design, order })} 
                      />
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* Dropped Orders */}
            {droppedOrders.length > 0 && (
              <div>
                <motion.h2
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-2xl md:text-3xl text-white mb-6 uppercase tracking-tight"
                >
                  Cancelled ({droppedOrders.length})
                </motion.h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {droppedOrders.map(({ design, order }, index) => (
                    <motion.div
                      key={order.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <OrderCard design={design} order={order} />
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <PaymentModal
        isOpen={paymentOrder !== null}
        onClose={() => setPaymentOrder(null)}
        onSuccess={handlePaymentSuccess}
        orderInfo={paymentOrder}
      />
    </div>
  );
}

function OrderCard({ design, order, onPayClick }: { design: Design; order: PreOrder; onPayClick?: () => void }) {
  return (
    <div className="bg-[#1A1A1A] border-2 border-white/10 hover:border-[#D4FF00] transition-all duration-300 overflow-hidden">
      <div className="flex gap-4 p-6">
        {/* Image */}
        <div className="w-28 h-36 flex-shrink-0 bg-[#2A2A2A] overflow-hidden border border-white/10">
          <img
            src={design.imageUrl}
            alt={design.title}
            className="w-full h-full object-cover grayscale-[30%] hover:grayscale-0 transition-all duration-500"
          />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="mb-3">
            <h3 className="text-lg text-white mb-2 uppercase tracking-wide">
              {design.title}
            </h3>
            <StatusBadge status={design.status} size="sm" />
          </div>

          <div className="grid grid-cols-2 gap-3 text-sm mb-4">
            <div>
              <p className="text-[10px] uppercase tracking-wider text-white/40 mb-1">Price</p>
              <p className="text-white">₹{design.estimatedPrice.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-wider text-white/40 mb-1">Delivery</p>
              <p className="text-white">{design.estimatedDeliveryDays} days</p>
            </div>
          </div>

          {/* Order Status */}
          {order.status === 'pending' && design.status === 'demand-building' && (
            <div className="space-y-2">
              <DemandProgress
                current={design.currentPreOrders}
                minimum={design.minimumDemand}
                showPercentage={true}
              />
              <p className="text-xs text-white/60 uppercase tracking-wider">
                Waiting for minimum demand
              </p>
            </div>
          )}

          {order.status === 'confirmed' && (
            <div className="bg-[#2A2A2A] border border-[#D4FF00]/30 p-3">
              <p className="text-xs text-[#D4FF00] uppercase tracking-wider">
                ✓ Pre-booking confirmed! Waiting for demand approval
              </p>
            </div>
          )}

          {order.status === 'approved' && (
            <div className="bg-[#2A2A2A] border border-[#D4FF00]/30 p-3 space-y-3">
              <p className="text-xs text-[#D4FF00] uppercase tracking-wider">
                ✓ Admin approved! Please complete payment.
              </p>
              <button
                onClick={onPayClick}
                className="w-full py-2 bg-[#D4FF00] text-black text-xs uppercase tracking-wider font-bold hover:bg-white transition-colors"
              >
                Pay Now
              </button>
            </div>
          )}

          {order.status === 'in-production' && (
            <div className="bg-[#2A2A2A] border border-[#D4FF00]/30 p-3 space-y-1">
              <p className="text-xs text-[#D4FF00] uppercase tracking-wider">
                🚀 Manufacturing in progress...
              </p>
              <p className="text-xs text-[#D4FF00] uppercase tracking-wider">
                Expected delivery in {design.estimatedDeliveryDays} days
              </p>
            </div>
          )}

          {order.status === 'dropped' && (
            <div className="bg-[#2A2A2A] border border-white/20 p-3">
              <p className="text-xs text-white/60 uppercase tracking-wider">
                Cancelled: Minimum demand not met
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}