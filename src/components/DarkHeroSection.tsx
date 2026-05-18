import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Factory, Users, TrendingUp } from "lucide-react";
import { FashionBot } from "./chatbot/FashionBot";

export function DarkHeroSection() {
  const [showLearnMore, setShowLearnMore] = useState(false);
  return (
    <div className="relative min-h-screen bg-[#0A0A0A] overflow-hidden">
      {/* Large Typography Overlay */}
      <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-[clamp(4rem,15vw,18rem)] font-bold text-[#D4FF00] uppercase leading-none tracking-tighter"
          style={{ mixBlendMode: "difference" }}
        >
          STILLNESS
        </motion.h1>
      </div>

      {/* Background Image Grid */}
      <div className="grid grid-cols-3 gap-0 h-screen">
        {[1, 2, 3].map((index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            className="relative h-full overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0A0A0A]/80 z-10"></div>
            <img
              src={`https://images.unsplash.com/photo-${
                index === 1
                  ? "1539109136881-3be0616acf4b"
                  : index === 2
                    ? "1544441893-675973e31985"
                    : "1490578474895-699cd4e2cf59"
              }?w=800&h=1200&fit=crop`}
              alt={`Fashion ${index}`}
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 parallax-image"
            />
          </motion.div>
        ))}
      </div>

      {/* Bottom Content */}
      <div className="absolute bottom-0 left-0 right-0 p-8 z-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="max-w-7xl mx-auto"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <p className="text-[#D4FF00] text-sm uppercase tracking-wider mb-2">
                [ Built for Modern Life ]
              </p>
              <p className="text-white/60 text-sm leading-relaxed">
                This collection is a continuation of our study in minimal. We
                explore the possibility of understated urban structure.
              </p>
            </div>
            <div>
              <p className="text-[#D4FF00] text-sm uppercase tracking-wider mb-2">
                [ Japan ]
              </p>
              <p className="text-white/60 text-sm leading-relaxed">
                In a world driven by speed and spectacle, SS26 offers something
                rare: slowness, thoughtfulness, precision— a return to what
                clothing can and should be.
              </p>
            </div>
            <div className="flex items-center justify-end gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowLearnMore(true)}
                className="px-8 py-3 border border-white text-white text-sm uppercase tracking-wider hover:bg-white hover:text-black transition-all duration-300"
              >
                [ Learn More ]
              </motion.button>
              <FashionBot variant="inline" />
            </div>
          </div>
</motion.div>
      </div>

      {/* Learn More Modal */}
      <AnimatePresence>
        {showLearnMore && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowLearnMore(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-3xl bg-[#1A1A1A] border border-white/10 overflow-hidden"
            >
              {/* Header */}
              <div className="bg-[#D4FF00] px-6 py-4 flex items-center justify-between">
                <h2 className="text-2xl text-black uppercase tracking-wide font-bold">
                  Lean Fashion Platform
                </h2>
                <button
                  onClick={() => setShowLearnMore(false)}
                  className="p-2 hover:bg-black/10 transition-colors"
                >
                  <X className="w-5 h-5 text-black" />
                </button>
              </div>

              {/* Content */}
              <div className="p-6">
                <p className="text-white/80 text-lg mb-8 leading-relaxed">
                  Welcome to <span className="text-[#D4FF00] font-bold">LEAN FASHION</span> — a revolutionary 
                  <span className="text-[#D4FF00] font-bold"> demand validation system</span> that transforms how fashion is created and produced.
                </p>

                {/* Features */}
                <div className="grid md:grid-cols-3 gap-4 mb-8">
                  <div className="bg-[#2A2A2A] border border-white/10 p-4">
                    <Factory className="w-8 h-8 text-[#D4FF00] mb-3" />
                    <h3 className="text-white uppercase tracking-wide mb-2 text-sm">Demand-Driven</h3>
                    <p className="text-white/60 text-xs leading-relaxed">
                      Products are manufactured only when minimum demand is met, eliminating waste and overproduction.
                    </p>
                  </div>
                  <div className="bg-[#2A2A2A] border border-white/10 p-4">
                    <Users className="w-8 h-8 text-[#D4FF00] mb-3" />
                    <h3 className="text-white uppercase tracking-wide mb-2 text-sm">Community Powered</h3>
                    <p className="text-white/60 text-xs leading-relaxed">
                      Customers vote with their pre-orders, directly influencing which designs get produced.
                    </p>
                  </div>
                  <div className="bg-[#2A2A2A] border border-white/10 p-4">
                    <TrendingUp className="w-8 h-8 text-[#D4FF00] mb-3" />
                    <h3 className="text-white uppercase tracking-wide mb-2 text-sm">Sustainable</h3>
                    <p className="text-white/60 text-xs leading-relaxed">
                      Lean manufacturing principles ensure minimal environmental impact through precise production.
                    </p>
                  </div>
                </div>

                {/* How it works */}
                <div className="bg-[#2A2A2A] border border-white/10 p-4 mb-6">
                  <h3 className="text-white uppercase tracking-wide mb-4 text-sm font-bold">How It Works</h3>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-[#D4FF00] text-black text-xs font-bold flex items-center justify-center flex-shrink-0">1</div>
                      <p className="text-white/80 text-sm">Browse designs and add your favorites to the cart</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-[#D4FF00] text-black text-xs font-bold flex items-center justify-center flex-shrink-0">2</div>
                      <p className="text-white/80 text-sm">Confirm your pre-booking to reserve your items</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-[#D4FF00] text-black text-xs font-bold flex items-center justify-center flex-shrink-0">3</div>
                      <p className="text-white/80 text-sm">When minimum demand is reached, production begins</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-[#D4FF00] text-black text-xs font-bold flex items-center justify-center flex-shrink-0">4</div>
                      <p className="text-white/80 text-sm">Receive your custom-made fashion item</p>
                    </div>
                  </div>
                </div>

                {/* Close Button */}
                <button
                  onClick={() => setShowLearnMore(false)}
                  className="w-full py-4 bg-[#D4FF00] text-black text-sm uppercase tracking-wider hover:bg-white transition-all duration-300"
                >
                  Got It
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
