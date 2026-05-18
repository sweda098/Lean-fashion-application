import { useState } from "react";
import { useAuth } from "./hooks/useAuth";
import { useDesigns } from "./hooks/useDesigns";
import { AuthModal } from "./components/AuthModal";
import { DarkDesignFeed } from "./components/customer/DarkDesignFeed";
import { CartPage } from "./components/customer/CartPage";
import { MyOrdersPage } from "./components/customer/MyOrdersPage";
import { PreBookingConfirmationModal } from "./components/customer/PreBookingConfirmationModal";
import { DesignerDashboard } from "./components/designer/DesignerDashboard";
import { AdminDashboard } from "./components/admin/AdminDashboard";
import { Toast, useToast } from "./components/Toast";
import { LogOut, Sparkles, ShoppingBag, Package } from "lucide-react";
import { motion } from "framer-motion";

type CustomerView = "feed" | "cart" | "orders";

export default function App() {
  const { currentUser, login, logout, signup, isAuthenticated } = useAuth();
  const {
    designs,
    preOrders,
    getDesignWithImage,
    toggleLike,
    hasLiked,
    createPreOrder,
    getCustomerPreOrders,
    addDesign,
    updateDesign,
    approveDesign,
    dropDesign,
    deleteDesign,
    confirmPreOrders,
    payForOrder,
  } = useDesigns();

  const [showAuthModal, setShowAuthModal] = useState(false);
  const [customerView, setCustomerView] = useState<CustomerView>("feed");
  const [showConfirmationModal, setShowConfirmationModal] = useState(false);
  const { toasts, removeToast, success, info } = useToast();

  const designsWithImages = designs.map(getDesignWithImage);

  const hasPreOrdered = (designId: string): boolean => {
    if (!currentUser) return false;
    return preOrders.some(
      (po) => po.designId === designId && po.customerId === currentUser.id,
    );
  };

  const handleLike = (designId: string) => {
    if (!currentUser) {
      setShowAuthModal(true);
      return;
    }
    toggleLike(designId, currentUser.id);
    const design = designs.find((d) => d.id === designId);
    if (design && !hasLiked(designId, currentUser.id)) {
      success("Design liked! You earned 10 points", 3000);
    }
  };

  const handleAddToCart = (designId: string) => {
    if (!currentUser) {
      setShowAuthModal(true);
      return;
    }
    if (!hasPreOrdered(designId)) {
      createPreOrder(designId, currentUser.id);
      const design = designs.find((d) => d.id === designId);
      success(`${design?.title} added to cart!`, 3000);
    }
  };

  const handleRemoveFromCart = (designId: string) => {
    info("Item removed from cart", 2000);
  };

  const handleConfirmPreOrder = () => {
    console.log("handleConfirmPreOrder called");
    if (!currentUser) {
      console.log("No current user");
      return;
    }
    console.log("Confirming pre-orders for user:", currentUser.id);
    confirmPreOrders(currentUser.id);
    setShowConfirmationModal(true);
  };

  const handleCloseConfirmationModal = () => {
    setShowConfirmationModal(false);
    success(
      "Pre-orders confirmed! We'll notify you about status updates",
      4000,
    );
    setCustomerView("orders");
  };

  const customerPreOrders = currentUser
    ? getCustomerPreOrders(currentUser.id)
        .map((order) => ({
          design: getDesignWithImage(
            designs.find((d) => d.id === order.designId)!,
          ),
          order,
        }))
        .filter((item) => item.design)
    : [];

  const pendingPreOrders = customerPreOrders.filter(
    (item) => item.order.status === "pending",
  );

  const cartCount = pendingPreOrders.filter(
    (item) => item.design.status === "demand-building",
  ).length;

  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      {/* Dark Premium Navigation Bar */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-[#0A0A0A] border-b border-white/10 sticky top-0 z-40 glass"
      >
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="flex items-center gap-3 cursor-pointer"
              onClick={() =>
                currentUser?.role === "customer" && setCustomerView("feed")
              }
            >
              <div className="flex items-center gap-2">
                <span className="text-2xl text-[#D4FF00] uppercase tracking-tighter">
                  LEAN
                </span>
                <span className="text-sm text-white/40">·</span>
                <span className="text-xs text-white/60 uppercase tracking-wider">
                  Fashion
                </span>
              </div>
            </motion.div>

            <div className="flex items-center gap-6">
              {isAuthenticated && currentUser ? (
                <>
                  {currentUser.role === "customer" && (
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setCustomerView("feed")}
                        className={`px-4 py-2 text-sm uppercase tracking-wider transition-all duration-300 ${
                          customerView === "feed"
                            ? "text-[#D4FF00] border-b-2 border-[#D4FF00]"
                            : "text-white/60 hover:text-white"
                        }`}
                      >
                        Collection
                      </button>
                      <button
                        onClick={() => setCustomerView("cart")}
                        className={`px-4 py-2 text-sm uppercase tracking-wider transition-all duration-300 flex items-center gap-2 ${
                          customerView === "cart"
                            ? "text-[#D4FF00] border-b-2 border-[#D4FF00]"
                            : "text-white/60 hover:text-white"
                        }`}
                      >
                        <ShoppingBag className="w-4 h-4" />
                        Cart
                        {cartCount > 0 && (
                          <span className="bg-[#D4FF00] text-black text-xs w-5 h-5 rounded-full flex items-center justify-center">
                            {cartCount}
                          </span>
                        )}
                      </button>
                      <button
                        onClick={() => setCustomerView("orders")}
                        className={`px-4 py-2 text-sm uppercase tracking-wider transition-all duration-300 flex items-center gap-2 ${
                          customerView === "orders"
                            ? "text-[#D4FF00] border-b-2 border-[#D4FF00]"
                            : "text-white/60 hover:text-white"
                        }`}
                      >
                        <Package className="w-4 h-4" />
                        Orders
                      </button>
                    </div>
                  )}

                  <div className="h-6 w-px bg-white/10"></div>

                  <div className="text-right">
                    <p className="text-sm text-white uppercase tracking-wider">
                      {currentUser.name}
                    </p>
                    <p className="text-xs text-white/40 uppercase tracking-wider">
                      {currentUser.role}
                    </p>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={logout}
                    className="flex items-center gap-2 px-4 py-2 border border-white/20 text-white text-sm uppercase tracking-wider hover:border-white/40 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </motion.button>
                </>
              ) : (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowAuthModal(true)}
                  className="px-6 py-2 bg-[#D4FF00] text-black text-sm uppercase tracking-wider hover:bg-white transition-all duration-300"
                >
                  Login / Sign Up
                </motion.button>
              )}
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Main Content */}
      {!isAuthenticated ? (
        <DarkDesignFeed
          user={null}
          designs={designsWithImages}
          preOrders={[]}
          onLike={handleLike}
          onAddToCart={handleAddToCart}
          hasLiked={() => false}
          hasPreOrdered={() => false}
          cartCount={0}
          onNavigateToCart={() => {}}
        />
      ) : (
        <>
          {currentUser?.role === "customer" && (
            <>
              {customerView === "feed" && (
                <DarkDesignFeed
                  user={currentUser}
                  designs={designsWithImages}
                  preOrders={customerPreOrders.map((item) => item.order)}
                  onLike={handleLike}
                  onAddToCart={handleAddToCart}
                  hasLiked={(designId) => hasLiked(designId, currentUser.id)}
                  hasPreOrdered={hasPreOrdered}
                  cartCount={cartCount}
                  onNavigateToCart={() => setCustomerView("cart")}
                />
              )}

              {customerView === "cart" && (
                <CartPage
                  cartItems={pendingPreOrders}
                  onRemoveFromCart={handleRemoveFromCart}
                  onConfirmPreOrder={handleConfirmPreOrder}
                  onClose={() => setCustomerView("feed")}
                />
              )}

              {customerView === "orders" && (
                <MyOrdersPage 
                  orders={customerPreOrders} 
                  onPayOrder={payForOrder}
                  onBrowse={() => setCustomerView("feed")} 
                />
              )}
            </>
          )}

          {currentUser?.role === "designer" && (
            <DesignerDashboard
              user={currentUser}
              designs={designsWithImages}
              onAddDesign={addDesign}
              onUpdateDesign={updateDesign}
              onDeleteDesign={deleteDesign}
            />
          )}

          {currentUser?.role === "admin" && (
            <AdminDashboard
              user={currentUser}
              designs={designsWithImages}
              onApproveDesign={approveDesign}
              onDropDesign={dropDesign}
            />
          )}
        </>
      )}

      {/* Auth Modal */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onLogin={login}
        onSignup={signup}
      />

      {/* Toast Notifications */}
      <Toast toasts={toasts} onRemove={removeToast} />

      {/* Pre-Booking Confirmation Modal */}
      <PreBookingConfirmationModal
        isOpen={showConfirmationModal}
        onClose={handleCloseConfirmationModal}
        orders={pendingPreOrders}
      />

    </div>
  );
}
