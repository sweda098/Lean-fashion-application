import { useState } from 'react';
import { User, Design, ProductionBatch } from '../../types';
import { CheckCircle, XCircle, Package, TrendingDown, BarChart3 } from 'lucide-react';
import { ProductionApprovalCard } from './ProductionApprovalCard';
import { ReportsPanel } from './ReportsPanel';

interface AdminDashboardProps {
  user: User;
  designs: Design[];
  onApproveDesign: (designId: string, batchSize: number) => void;
  onDropDesign: (designId: string) => void;
}

export function AdminDashboard({
  user,
  designs,
  onApproveDesign,
  onDropDesign,
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<'pending' | 'approved' | 'reports'>('pending');

  const pendingDesigns = designs.filter(d => 
    d.status === 'demand-building' && d.currentPreOrders > 0
  );
  
  const approvedDesigns = designs.filter(d => d.status === 'approved');
  const droppedDesigns = designs.filter(d => d.status === 'dropped');
  
  const totalWasteReduction = designs.length > 0
    ? Math.round((1 - (approvedDesigns.length / designs.length)) * 100)
    : 0;

  const demandSuccessRate = designs.filter(d => d.status !== 'demand-building').length > 0
    ? Math.round((approvedDesigns.length / designs.filter(d => d.status !== 'demand-building').length) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      {/* Header */}
      <div className="bg-[#1A1A1A] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div>
            <h1 className="text-2xl mb-1 text-white uppercase tracking-wider">Admin Dashboard</h1>
            <p className="text-white/60 text-sm uppercase tracking-wider">
              Lean production control - Approve only validated demand
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-[#1A1A1A] rounded-lg p-5 border border-white/10">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-yellow-900/30 rounded-lg">
                <Package className="w-6 h-6 text-yellow-500" />
              </div>
              <div>
                <p className="text-sm text-white/60 uppercase tracking-wider">Pending Review</p>
                <p className="text-2xl text-white">{pendingDesigns.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-[#1A1A1A] rounded-lg p-5 border border-white/10">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-[#D4FF00]/10 rounded-lg">
                <CheckCircle className="w-6 h-6 text-[#D4FF00]" />
              </div>
              <div>
                <p className="text-sm text-white/60 uppercase tracking-wider">In Production</p>
                <p className="text-2xl text-white">{approvedDesigns.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-[#1A1A1A] rounded-lg p-5 border border-white/10">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-blue-900/30 rounded-lg">
                <TrendingDown className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <p className="text-sm text-white/60 uppercase tracking-wider">Waste Reduction</p>
                <p className="text-2xl text-white">{totalWasteReduction}%</p>
              </div>
            </div>
          </div>

          <div className="bg-[#1A1A1A] rounded-lg p-5 border border-white/10">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-purple-900/30 rounded-lg">
                <BarChart3 className="w-6 h-6 text-purple-400" />
              </div>
              <div>
                <p className="text-sm text-white/60 uppercase tracking-wider">Success Rate</p>
                <p className="text-2xl text-white">{demandSuccessRate}%</p>
              </div>
            </div>
          </div>
        </div>

        {/* Lean Principles Banner */}
        <div className="bg-[#D4FF00]/10 border border-[#D4FF00]/30 rounded-lg p-4 mb-6">
          <h3 className="text-sm mb-2 text-[#D4FF00] uppercase tracking-wider font-bold">
            Lean Manufacturing Principles
          </h3>
          <ul className="text-sm text-white/80 space-y-2 uppercase tracking-wider">
            <li>• Only produce what has validated customer demand</li>
            <li>• Start with small-batch production, scale if demand increases</li>
            <li>• Continuous improvement based on customer feedback</li>
            <li>• Eliminate waste by preventing overproduction</li>
          </ul>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setActiveTab('pending')}
            className={`px-6 py-3 rounded-lg transition-all duration-300 text-sm uppercase tracking-wider ${
              activeTab === 'pending'
                ? 'bg-[#D4FF00] text-black font-bold'
                : 'bg-[#1A1A1A] text-white/60 border border-white/10 hover:text-white hover:border-[#D4FF00]/50'
            }`}
          >
            Pending Approval ({pendingDesigns.length})
          </button>
          <button
            onClick={() => setActiveTab('approved')}
            className={`px-6 py-3 rounded-lg transition-all duration-300 text-sm uppercase tracking-wider ${
              activeTab === 'approved'
                ? 'bg-[#D4FF00] text-black font-bold'
                : 'bg-[#1A1A1A] text-white/60 border border-white/10 hover:text-white hover:border-[#D4FF00]/50'
            }`}
          >
            In Production ({approvedDesigns.length})
          </button>
          <button
            onClick={() => setActiveTab('reports')}
            className={`px-6 py-3 rounded-lg transition-all duration-300 text-sm uppercase tracking-wider ${
              activeTab === 'reports'
                ? 'bg-[#D4FF00] text-black font-bold'
                : 'bg-[#1A1A1A] text-white/60 border border-white/10 hover:text-white hover:border-[#D4FF00]/50'
            }`}
          >
            Reports & Analytics
          </button>
        </div>

        {/* Pending Designs */}
        {activeTab === 'pending' && (
          <div className="space-y-4">
            {pendingDesigns.length === 0 && (
              <div className="bg-[#1A1A1A] rounded-lg border border-white/10 p-8 text-center">
                <p className="text-white/60 uppercase tracking-wider">No designs pending approval at this time</p>
                <p className="text-xs text-white/40 mt-2 uppercase tracking-wider">
                  Designs will appear here when they receive customer demand
                </p>
              </div>
            )}
            {pendingDesigns.map(design => (
              <ProductionApprovalCard
                key={design.id}
                design={design}
                onApprove={onApproveDesign}
                onDrop={onDropDesign}
              />
            ))}
          </div>
        )}

        {/* Approved Designs */}
        {activeTab === 'approved' && (
          <div className="space-y-4">
            {approvedDesigns.length === 0 && (
              <div className="bg-[#1A1A1A] rounded-lg border border-white/10 p-8 text-center">
                <p className="text-white/60 uppercase tracking-wider">No designs in production yet</p>
              </div>
            )}
            {approvedDesigns.map(design => (
              <div key={design.id} className="bg-[#1A1A1A] rounded-lg border border-white/10 p-5 hover:border-[#D4FF00]/50 transition-colors">
                <div className="flex gap-4">
                  <div className="w-24 h-32 flex-shrink-0 bg-[#2A2A2A] rounded-lg overflow-hidden">
                    <img
                      src={design.imageUrl}
                      alt={design.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="text-lg mb-1 text-white uppercase tracking-wider">{design.title}</h3>
                        <p className="text-sm text-white/60 uppercase tracking-wider">by {design.designerName}</p>
                      </div>
                      <div className="bg-[#D4FF00]/10 text-[#D4FF00] px-3 py-1 rounded text-xs uppercase tracking-wider border border-[#D4FF00]/20">
                        In Production
                      </div>
                    </div>
                    <div className="grid grid-cols-4 gap-4 text-sm mt-6">
                      <div>
                        <p className="text-white/40 uppercase tracking-wider text-xs mb-1">Batch Size</p>
                        <p className="text-white font-mono">{design.currentPreOrders} units</p>
                      </div>
                      <div>
                        <p className="text-white/40 uppercase tracking-wider text-xs mb-1">Unit Price</p>
                        <p className="text-white font-mono">₹{design.estimatedPrice}</p>
                      </div>
                      <div>
                        <p className="text-white/40 uppercase tracking-wider text-xs mb-1">Total Revenue</p>
                        <p className="text-[#D4FF00] font-mono">
                          ₹{(design.currentPreOrders * design.estimatedPrice).toLocaleString()}
                        </p>
                      </div>
                      <div>
                        <p className="text-white/40 uppercase tracking-wider text-xs mb-1">Expected</p>
                        <p className="text-white font-mono">{design.estimatedDeliveryDays} days</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Reports */}
        {activeTab === 'reports' && (
          <ReportsPanel
            designs={designs}
            approvedDesigns={approvedDesigns}
            droppedDesigns={droppedDesigns}
          />
        )}
      </div>
    </div>
  );
}
