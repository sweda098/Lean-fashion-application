import { Design } from '../types';
import { Heart } from 'lucide-react';
import { motion } from 'motion/react';

interface DarkProductCardProps {
  design: Design;
  onLike?: () => void;
  onAddToCart?: () => void;
  onViewDetails?: () => void;
  hasLiked?: boolean;
  hasPreOrdered?: boolean;
  showActions?: boolean;
}

export function DarkProductCard({
  design,
  onLike,
  onAddToCart,
  onViewDetails,
  hasLiked = false,
  hasPreOrdered = false,
  showActions = true,
}: DarkProductCardProps) {
  // Mock color variants
  const colors = ['#000000', '#4A4A4A', '#E8E8E8'];
  const colorCount = Math.floor(Math.random() * 3) + 1;
  const availableColors = colors.slice(0, colorCount);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="group relative border-2 border-white/20 hover:border-[#D4FF00] transition-all duration-300"
    >
      {/* Product Name Header */}
      <div className="bg-[#2A2A2A] border-b-2 border-white/20 p-4 relative">
        <h3 className="text-[#D4FF00] text-sm md:text-base uppercase tracking-wider font-bold">
          {design.title}
        </h3>
        
        {/* Circular Badge for Special Items */}
        {design.status === 'approved' && (
          <div className="absolute -top-6 -right-6 w-16 h-16 rounded-full border-2 border-white/20 bg-[#1A1A1A] flex items-center justify-center">
            <svg className="w-8 h-8 text-[#D4FF00] animate-spin-slow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2L12 6M12 18L12 22M6 12L2 12M22 12L18 12M4.93 4.93L7.76 7.76M16.24 16.24L19.07 19.07M4.93 19.07L7.76 16.24M16.24 7.76L19.07 4.93" />
            </svg>
          </div>
        )}
      </div>

      {/* Image Container */}
      <div 
        className="relative aspect-[3/4] bg-[#2A2A2A] overflow-hidden cursor-pointer"
        onClick={onViewDetails}
      >
        <img
          src={design.imageUrl}
          alt={design.title}
          className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105 grayscale-[30%] group-hover:grayscale-0"
        />
        
        {/* Overlay on Hover */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileHover={{ opacity: 1, scale: 1 }}
            className="text-white text-sm uppercase tracking-wider border-2 border-white px-6 py-3 hover:bg-white hover:text-black transition-all duration-300"
          >
            View Details
          </motion.div>
        </div>

        {/* Like Button */}
        {showActions && design.status === 'demand-building' && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onLike?.();
            }}
            className={`absolute top-4 right-4 p-2 border transition-all duration-300 ${
              hasLiked
                ? 'bg-[#D4FF00] text-black border-[#D4FF00]'
                : 'bg-black/60 text-white border-white/30 hover:bg-[#D4FF00] hover:text-black hover:border-[#D4FF00]'
            }`}
          >
            <Heart className={`w-4 h-4 ${hasLiked ? 'fill-current' : ''}`} />
          </button>
        )}

        {/* Demand Status Badge */}
        {design.status === 'demand-building' && (
          <div className="absolute top-4 left-4 bg-black/90 backdrop-blur-sm border border-white/20 px-3 py-1.5 text-[10px] text-white uppercase tracking-wider">
            {Math.round((design.currentPreOrders / design.minimumDemand) * 100)}% Funded
          </div>
        )}
      </div>

      {/* Bottom Bar */}
      <div className="bg-[#2A2A2A] border-t-2 border-white/20 p-4 flex items-center justify-between">
        {/* Color Dots */}
        <div className="flex items-center gap-2">
          {availableColors.map((color, index) => (
            <button
              key={index}
              className="w-4 h-4 rounded-full border-2 border-white/40 hover:border-white transition-all hover:scale-110"
              style={{ backgroundColor: color }}
              title={`Color ${index + 1}`}
            />
          ))}
        </div>

        {/* Price */}
        <div className="text-white text-base md:text-lg font-medium tracking-wide">
          ₹{design.estimatedPrice.toLocaleString()}
        </div>
      </div>

      {/* Add to Cart Button */}
      {showActions && design.status === 'demand-building' && (
        <motion.button
          onClick={(e) => {
            e.stopPropagation();
            onAddToCart?.();
          }}
          disabled={hasPreOrdered}
          whileHover={{ scale: hasPreOrdered ? 1 : 1.02 }}
          whileTap={{ scale: hasPreOrdered ? 1 : 0.98 }}
          className={`w-full py-3.5 text-sm uppercase tracking-wider font-bold transition-all duration-300 border-t-2 ${
            hasPreOrdered
              ? 'bg-[#2A2A2A] text-[#808080] border-white/10 cursor-not-allowed'
              : 'bg-[#D4FF00] text-black border-[#D4FF00] hover:bg-white'
          }`}
        >
          {hasPreOrdered ? '[ IN CART ]' : '[ PRE-BOOK NOW ]'}
        </motion.button>
      )}
    </motion.div>
  );
}