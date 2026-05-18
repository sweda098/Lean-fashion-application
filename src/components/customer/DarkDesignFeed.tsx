import { useState } from 'react';
import { User, Design, PreOrder } from '../../types';
import { DarkProductCard } from '../DarkProductCard';
import { DarkHeroSection } from '../DarkHeroSection';
import { DarkAvailableNowSection } from '../DarkAvailableNowSection';
import { DarkBrandMotto } from '../DarkBrandMotto';
import { DesignDetailsModal } from './DesignDetailsModal';
import { ShoppingBag } from 'lucide-react';
import { motion } from 'motion/react';

interface DarkDesignFeedProps {
  user: User | null;
  designs: Design[];
  preOrders: PreOrder[];
  onLike: (designId: string) => void;
  onAddToCart: (designId: string) => void;
  hasLiked: (designId: string) => boolean;
  hasPreOrdered: (designId: string) => boolean;
  cartCount: number;
  onNavigateToCart: () => void;
}

export function DarkDesignFeed({
  user,
  designs,
  preOrders,
  onLike,
  onAddToCart,
  hasLiked,
  hasPreOrdered,
  cartCount,
  onNavigateToCart,
}: DarkDesignFeedProps) {
  const [selectedDesign, setSelectedDesign] = useState<Design | null>(null);
  const [selectedGender, setSelectedGender] = useState<'all' | 'men' | 'women' | 'kids'>('all');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'regular' | 'niche' | 'experimental'>('all');
  const [sortBy, setSortBy] = useState<'none' | 'price-asc' | 'price-desc' | 'demand-desc'>('none');

  const activeDesigns = designs.filter(d => d.status !== 'dropped');

  // Filter & Sort designs dynamically
  const filteredDesigns = activeDesigns
    .filter(design => {
      const matchesGender = selectedGender === 'all'
        ? true
        : design.gender === selectedGender || design.gender === 'unisex' || !design.gender;
      const matchesCategory = selectedCategory === 'all'
        ? true
        : design.category === selectedCategory;
      return matchesGender && matchesCategory;
    })
    .sort((a, b) => {
      if (sortBy === 'price-asc') return a.estimatedPrice - b.estimatedPrice;
      if (sortBy === 'price-desc') return b.estimatedPrice - a.estimatedPrice;
      if (sortBy === 'demand-desc') return b.currentPreOrders - a.currentPreOrders;
      return 0;
    });

  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      {/* Hero Section */}
      <DarkHeroSection />

      {/* Available Now Section */}
      <DarkAvailableNowSection />

      {/* Categories & Filter Bar */}
      <div className="bg-[#0A0A0A] border-y border-white/10 sticky top-[72px] z-30" id="products">
        <div className="max-w-[1600px] mx-auto px-4 md:px-8 py-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          
          {/* Gender Navigation Tabs */}
          <div className="flex items-center gap-6 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
            {(['all', 'men', 'women', 'kids'] as const).map((gender) => (
              <button
                key={gender}
                onClick={() => setSelectedGender(gender)}
                className={`text-sm uppercase tracking-[0.2em] font-bold transition-all duration-300 relative py-2 shrink-0 ${
                  selectedGender === gender
                    ? 'text-[#D4FF00]'
                    : 'text-white/40 hover:text-white'
                }`}
              >
                {gender}
                {selectedGender === gender && (
                  <motion.div
                    layoutId="activeGenderBorder"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#D4FF00]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Filters & Sorting Panel */}
          <div className="flex flex-wrap items-center gap-4">
            {/* Category Filter dropdown */}
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase tracking-wider text-white/40">Category:</span>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value as any)}
                className="bg-[#1A1A1A] text-white text-xs uppercase tracking-wider px-3 py-2 border border-white/10 rounded-none focus:outline-none focus:border-[#D4FF00] cursor-pointer"
              >
                <option value="all">All Styles</option>
                <option value="regular">Regular</option>
                <option value="niche">Niche</option>
                <option value="experimental">Experimental</option>
              </select>
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase tracking-wider text-white/40">Sort By:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-[#1A1A1A] text-white text-xs uppercase tracking-wider px-3 py-2 border border-white/10 rounded-none focus:outline-none focus:border-[#D4FF00] cursor-pointer"
              >
                <option value="none">Default</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="demand-desc">High Demand</option>
              </select>
            </div>
          </div>

        </div>
      </div>

      {/* Product Grid Section */}
      <div className="bg-[#0A0A0A] py-12">
        <div className="max-w-[1600px] mx-auto px-4 md:px-8">
          {filteredDesigns.length === 0 ? (
            <div className="text-center py-20 border border-dashed border-white/10">
              <p className="text-white/40 text-sm uppercase tracking-widest">[ No Products Found Matching Selection ]</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 stagger-children">
              {filteredDesigns.map((design, index) => (
                <div 
                  key={design.id} 
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <DarkProductCard
                    design={design}
                    onLike={() => onLike(design.id)}
                    onAddToCart={() => onAddToCart(design.id)}
                    onViewDetails={() => setSelectedDesign(design)}
                    hasLiked={hasLiked(design.id)}
                    hasPreOrdered={hasPreOrdered(design.id)}
                    showActions={!!user}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Brand Motto Section */}
      <DarkBrandMotto />

      {/* Floating Cart Button */}
      {user && cartCount > 0 && (
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={onNavigateToCart}
          className="fixed bottom-8 right-8 bg-[#D4FF00] text-black p-5 shadow-2xl z-40 hover:bg-white transition-colors duration-300 border-2 border-[#D4FF00]"
        >
          <div className="relative">
            <ShoppingBag className="w-7 h-7" />
            <span className="absolute -top-3 -right-3 bg-black text-[#D4FF00] text-xs w-6 h-6 flex items-center justify-center font-bold border-2 border-[#D4FF00]">
              {cartCount}
            </span>
          </div>
        </motion.button>
      )}

      {/* Design Details Modal */}
      {selectedDesign && user && (
        <DesignDetailsModal
          design={selectedDesign}
          isOpen={!!selectedDesign}
          onClose={() => setSelectedDesign(null)}
          onLike={() => onLike(selectedDesign.id)}
          onAddToCart={() => onAddToCart(selectedDesign.id)}
          hasLiked={hasLiked(selectedDesign.id)}
          hasPreOrdered={hasPreOrdered(selectedDesign.id)}
          userId={user.id}
          userName={user.name}
        />
      )}
    </div>
  );
}