import { useState } from 'react';
import { X } from 'lucide-react';
import { Design, DesignCategory } from '../../types';

interface AddDesignModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (design: Omit<Design, 'id' | 'createdAt' | 'currentLikes' | 'currentPreOrders' | 'status' | 'designerId' | 'designerName'>) => void;
}

export function AddDesignModal({ isOpen, onClose, onAdd }: AddDesignModalProps) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    imageUrl: '',
    category: 'regular' as DesignCategory,
    gender: 'unisex' as 'men' | 'women' | 'kids' | 'unisex',
    fabric: '',
    estimatedPrice: 0,
    estimatedDeliveryDays: 21,
    costEstimate: 0,
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const MAX_WIDTH = 600;
          const MAX_HEIGHT = 600;
          let width = img.width;
          let height = img.height;

          if (width > height) {
            if (width > MAX_WIDTH) {
              height *= MAX_WIDTH / width;
              width = MAX_WIDTH;
            }
          } else {
            if (height > MAX_HEIGHT) {
              width *= MAX_HEIGHT / height;
              height = MAX_HEIGHT;
            }
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.drawImage(img, 0, 0, width, height);
            const compressedBase64 = canvas.toDataURL('image/jpeg', 0.7);
            setFormData(prev => ({ ...prev, imageUrl: compressedBase64 }));
          }
        };
        img.src = event.target?.result as string;
      };
      reader.readAsDataURL(file);
    }
  };

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const minimumDemand = {
      regular: 50,
      niche: 20,
      experimental: 30,
    }[formData.category];

    const votingDays = {
      regular: 30,
      niche: 25,
      experimental: 45,
    }[formData.category];

    const votingEndsAt = new Date();
    votingEndsAt.setDate(votingEndsAt.getDate() + votingDays);

    onAdd({
      ...formData,
      minimumDemand,
      votingEndsAt,
    });

    // Reset form
    setFormData({
      title: '',
      description: '',
      imageUrl: '',
      category: 'regular',
      gender: 'unisex',
      fabric: '',
      estimatedPrice: 0,
      estimatedDeliveryDays: 21,
      costEstimate: 0,
    });
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-gray-900/95 border border-white/10 rounded-xl max-w-2xl w-full p-6 relative max-h-[90vh] overflow-y-auto shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white/60 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <h2 className="text-2xl mb-6 text-white">Create New Design</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm mb-1 text-white/80">Design Title *</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4FF00] text-white placeholder-white/40"
              required
            />
          </div>

          <div>
            <label className="block text-sm mb-1 text-white/80">Description *</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4FF00] text-white placeholder-white/40"
              rows={3}
              required
            />
          </div>

          <div>
            <label className="block text-sm mb-1 text-white/80">Design Image *</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4FF00] text-white file:bg-white/10 file:text-white file:border-none file:rounded file:px-2 file:py-1 file:mr-2"
              required
            />
            {formData.imageUrl && (
              <div className="mt-2">
                <img
                  src={formData.imageUrl}
                  alt="Design preview"
                  className="max-w-full h-48 object-cover rounded-lg border border-white/10"
                />
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm mb-1 text-white/80">Category *</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value as DesignCategory })}
                className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4FF00] text-white"
              >
                <option value="regular">Regular (Min: 50 orders)</option>
                <option value="niche">Niche Collection (Min: 20 orders)</option>
                <option value="experimental">Experimental (Min: 30 orders)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm mb-1 text-white/80">Gender Category *</label>
              <select
                value={formData.gender}
                onChange={(e) => setFormData({ ...formData, gender: e.target.value as any })}
                className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4FF00] text-white"
              >
                <option value="unisex">Unisex</option>
                <option value="men">Men</option>
                <option value="women">Women</option>
                <option value="kids">Kids</option>
              </select>
            </div>

            <div>
              <label className="block text-sm mb-1 text-white/80">Fabric *</label>
              <input
                type="text"
                value={formData.fabric}
                onChange={(e) => setFormData({ ...formData, fabric: e.target.value })}
                placeholder="e.g., Organic Cotton"
                className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4FF00] text-white placeholder-white/40"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-1 text-white/80">Estimated Price ($) *</label>
              <input
                type="number"
                value={formData.estimatedPrice || ''}
                onChange={(e) => setFormData({ ...formData, estimatedPrice: Number(e.target.value) })}
                className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4FF00] text-white placeholder-white/40"
                min="0"
                step="0.01"
                required
              />
            </div>

            <div>
              <label className="block text-sm mb-1 text-white/80">Cost Estimate ($) *</label>
              <input
                type="number"
                value={formData.costEstimate || ''}
                onChange={(e) => setFormData({ ...formData, costEstimate: Number(e.target.value) })}
                className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4FF00] text-white placeholder-white/40"
                min="0"
                step="0.01"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm mb-1 text-white/80">Estimated Delivery (days) *</label>
            <input
              type="number"
              value={formData.estimatedDeliveryDays || ''}
              onChange={(e) => setFormData({ ...formData, estimatedDeliveryDays: Number(e.target.value) })}
              className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4FF00] text-white placeholder-white/40"
              min="1"
              required
            />
          </div>

          <div className="bg-[#D4FF00]/10 border border-[#D4FF00]/20 rounded-lg p-3 text-sm text-white/80">
            <p className="mb-1">Voting period based on category:</p>
            <ul className="text-xs space-y-1">
              <li>• Regular: 30 days</li>
              <li>• Niche: 25 days</li>
              <li>• Experimental: 45 days (extended time)</li>
            </ul>
          </div>

          <div className="flex gap-2 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-white/10 text-white rounded-lg hover:bg-white/5 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-[#D4FF00] text-black rounded-lg hover:bg-white transition-colors"
            >
              Create Design
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
