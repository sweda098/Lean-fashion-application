import { useState } from 'react';
import { User, Design } from '../../types';
import { Plus, TrendingUp, ThumbsUp, ShoppingBag, MessageCircle } from 'lucide-react';
import { DesignAnalyticsCard } from './DesignAnalyticsCard';
import { AddDesignModal } from './AddDesignModal';

interface DesignerDashboardProps {
  user: User;
  designs: Design[];
  onAddDesign: (design: Omit<Design, 'id' | 'createdAt' | 'currentLikes' | 'currentPreOrders' | 'status'>) => void;
  onUpdateDesign: (designId: string, updates: Partial<Design>) => void;
  onDeleteDesign: (designId: string) => void;
}

export function DesignerDashboard({
  user,
  designs,
  onAddDesign,
  onUpdateDesign,
  onDeleteDesign,
}: DesignerDashboardProps) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [filter, setFilter] = useState<'all' | 'demand-building' | 'approved' | 'dropped'>('all');

  const myDesigns = designs.filter(d => d.designerId === user.id);
  
  const filteredDesigns = myDesigns.filter(d => {
    if (filter === 'all') return true;
    return d.status === filter;
  });

  const stats = {
    total: myDesigns.length,
    demandBuilding: myDesigns.filter(d => d.status === 'demand-building').length,
    approved: myDesigns.filter(d => d.status === 'approved').length,
    dropped: myDesigns.filter(d => d.status === 'dropped').length,
    totalLikes: myDesigns.reduce((sum, d) => sum + d.currentLikes, 0),
    totalPreOrders: myDesigns.reduce((sum, d) => sum + d.currentPreOrders, 0),
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      {/* Header */}
      <div className="bg-[#0A0A0A] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl mb-1 text-white">Designer Studio</h1>
              <p className="text-white/60">
                Create and manage your designs, track real-time demand
              </p>
            </div>
            <button
              onClick={() => setShowAddModal(true)}
              className="flex items-center gap-2 px-4 py-2 bg-[#D4FF00] text-black rounded-lg hover:bg-white transition-colors"
            >
              <Plus className="w-5 h-5" />
              New Design
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white/5 rounded-lg p-5 border border-white/10">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-[#D4FF00]/20 rounded-lg">
                <TrendingUp className="w-6 h-6 text-[#D4FF00]" />
              </div>
              <div>
                <p className="text-sm text-white/60">Total Designs</p>
                <p className="text-2xl text-white">{stats.total}</p>
              </div>
            </div>
          </div>

          <div className="bg-white/5 rounded-lg p-5 border border-white/10">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-[#D4FF00]/20 rounded-lg">
                <ThumbsUp className="w-6 h-6 text-[#D4FF00]" />
              </div>
              <div>
                <p className="text-sm text-white/60">Total Likes</p>
                <p className="text-2xl text-white">{stats.totalLikes}</p>
              </div>
            </div>
          </div>

          <div className="bg-white/5 rounded-lg p-5 border border-white/10">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-[#D4FF00]/20 rounded-lg">
                <ShoppingBag className="w-6 h-6 text-[#D4FF00]" />
              </div>
              <div>
                <p className="text-sm text-white/60">Total Pre-Orders</p>
                <p className="text-2xl text-white">{stats.totalPreOrders}</p>
              </div>
            </div>
          </div>

          <div className="bg-white/5 rounded-lg p-5 border border-white/10">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-[#D4FF00]/20 rounded-lg">
                <MessageCircle className="w-6 h-6 text-[#D4FF00]" />
              </div>
              <div>
                <p className="text-sm text-white/60">Approved</p>
                <p className="text-2xl text-white">{stats.approved}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Info Banner */}
        <div className="bg-[#D4FF00]/10 border border-[#D4FF00]/20 rounded-lg p-4 mb-6">
          <h3 className="text-sm mb-2 text-[#D4FF00]">
            Designer Tips
          </h3>
          <ul className="text-sm text-white/80 space-y-1">
            <li>• <strong>Regular designs</strong> need 50+ pre-orders for production</li>
            <li>• <strong>Niche collections</strong> have lower thresholds (20+) for specialized items</li>
            <li>• <strong>Experimental designs</strong> get extended voting time to build demand</li>
            <li>• Monitor feedback to improve designs during the voting period</li>
          </ul>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              filter === 'all'
                ? 'bg-[#D4FF00] text-black'
                : 'bg-white/5 text-white border border-white/10 hover:bg-white/10'
            }`}
          >
            All ({stats.total})
          </button>
          <button
            onClick={() => setFilter('demand-building')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              filter === 'demand-building'
                ? 'bg-[#D4FF00] text-black'
                : 'bg-white/5 text-white border border-white/10 hover:bg-white/10'
            }`}
          >
            Active ({stats.demandBuilding})
          </button>
          <button
            onClick={() => setFilter('approved')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              filter === 'approved'
                ? 'bg-[#D4FF00] text-black'
                : 'bg-white/5 text-white border border-white/10 hover:bg-white/10'
            }`}
          >
            Approved ({stats.approved})
          </button>
          <button
            onClick={() => setFilter('dropped')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              filter === 'dropped'
                ? 'bg-[#D4FF00] text-black'
                : 'bg-white/5 text-white border border-white/10 hover:bg-white/10'
            }`}
          >
            Dropped ({stats.dropped})
          </button>
        </div>

        {/* Designs Grid */}
        <div className="grid grid-cols-1 gap-4">
          {filteredDesigns.map(design => (
            <DesignAnalyticsCard
              key={design.id}
              design={design}
              onUpdate={(updates) => onUpdateDesign(design.id, updates)}
              onDelete={() => onDeleteDesign(design.id)}
            />
          ))}
        </div>

        {filteredDesigns.length === 0 && (
          <div className="text-center py-12 bg-white/5 rounded-lg border border-white/10">
            <p className="text-white/60 mb-4">No designs found in this category</p>
            {filter === 'all' && (
              <button
                onClick={() => setShowAddModal(true)}
                className="text-[#D4FF00] hover:text-white transition-colors"
              >
                Create your first design
              </button>
            )}
          </div>
        )}
      </div>

      {/* Add Design Modal */}
      <AddDesignModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAdd={(design) => {
          onAddDesign({
            ...design,
            designerId: user.id,
            designerName: user.name,
          });
          setShowAddModal(false);
        }}
      />
    </div>
  );
}
