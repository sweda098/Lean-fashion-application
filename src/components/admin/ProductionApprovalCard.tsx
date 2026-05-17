import { useState } from 'react';
import { Design } from '../../types';
import { CheckCircle, XCircle, TrendingUp } from 'lucide-react';
import { DemandProgress } from '../DemandProgress';

interface ProductionApprovalCardProps {
  design: Design;
  onApprove: (designId: string, batchSize: number) => void;
  onDrop: (designId: string) => void;
}

export function ProductionApprovalCard({ design, onApprove, onDrop }: ProductionApprovalCardProps) {
  const [batchSize, setBatchSize] = useState(design.currentPreOrders);
  const [showConfirm, setShowConfirm] = useState<'approve' | 'drop' | null>(null);

  const estimatedRevenue = batchSize * design.estimatedPrice;
  const estimatedCost = batchSize * design.costEstimate;
  const estimatedProfit = estimatedRevenue - estimatedCost;
  const profitMargin = ((estimatedProfit / estimatedRevenue) * 100).toFixed(1);

  return (
    <div className="bg-[#1A1A1A] rounded-lg border border-white/10 overflow-hidden hover:border-[#D4FF00]/50 transition-colors">
      <div className="p-5">
        <div className="flex gap-4">
          {/* Image */}
          <div className="w-32 h-40 flex-shrink-0 bg-[#2A2A2A] rounded-lg overflow-hidden">
            <img
              src={design.imageUrl}
              alt={design.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Main Content */}
          <div className="flex-1">
            <div className="mb-3">
              <h3 className="text-lg mb-1 text-white uppercase tracking-wider">{design.title}</h3>
              <p className="text-sm text-white/60 uppercase tracking-wider">by {design.designerName}</p>
              <p className="text-sm text-white/40 mt-1 line-clamp-2 uppercase tracking-wider">{design.description}</p>
            </div>

            <div className="mb-4">
              <DemandProgress current={design.currentPreOrders} minimum={design.minimumDemand} showPercentage={true} />
            </div>

            <div className="grid grid-cols-3 gap-4 text-sm mb-4">
              <div className="bg-[#0A0A0A] p-3 rounded border border-white/5">
                <p className="text-white/40 text-xs uppercase tracking-wider mb-1">Current Pre-Orders</p>
                <p className="text-white text-lg font-mono">{design.currentPreOrders}</p>
              </div>
              <div className="bg-[#0A0A0A] p-3 rounded border border-white/5">
                <p className="text-white/40 text-xs uppercase tracking-wider mb-1">Minimum Required</p>
                <p className="text-white text-lg font-mono">{design.minimumDemand}</p>
              </div>
              <div className="bg-[#0A0A0A] p-3 rounded border border-white/5">
                <p className="text-white/40 text-xs uppercase tracking-wider mb-1">Category</p>
                <p className="text-white text-sm uppercase tracking-wider mt-1">{design.category}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Batch Size Control */}
        <div className="border-t border-white/10 pt-4 mt-4">
          <h4 className="text-sm mb-3 text-[#D4FF00] uppercase tracking-wider">Small-Batch Production Setup</h4>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-xs uppercase tracking-wider mb-2 text-white/60">
                Initial Batch Size (Lean Production)
              </label>
              <input
                type="number"
                value={batchSize}
                onChange={(e) => setBatchSize(Number(e.target.value))}
                min={design.currentPreOrders}
                className="w-full px-3 py-3 bg-[#0A0A0A] border border-white/20 rounded focus:outline-none focus:border-[#D4FF00] text-white font-mono"
              />
              <p className="text-xs text-white/40 mt-2 uppercase tracking-wider">
                Start small, scale if demand increases
              </p>
            </div>

            <div className="space-y-3 text-sm bg-[#0A0A0A] p-4 rounded border border-white/5">
              <div className="flex justify-between">
                <span className="text-white/60 uppercase tracking-wider text-xs">Estimated Revenue:</span>
                <span className="text-white font-mono">₹{estimatedRevenue.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/60 uppercase tracking-wider text-xs">Estimated Cost:</span>
                <span className="text-white font-mono">₹{estimatedCost.toLocaleString()}</span>
              </div>
              <div className="flex justify-between border-t border-white/10 pt-3">
                <span className="text-[#D4FF00] uppercase tracking-wider text-xs">Estimated Profit:</span>
                <span className="text-[#D4FF00] font-mono font-bold">₹{estimatedProfit.toLocaleString()} ({profitMargin}%)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        {!showConfirm && (
          <div className="flex gap-3 mt-6">
            <button
              onClick={() => setShowConfirm('approve')}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-[#D4FF00] text-black text-sm uppercase tracking-wider font-bold rounded hover:bg-white transition-colors"
            >
              <CheckCircle className="w-4 h-4" />
              Approve for Production
            </button>
            <button
              onClick={() => setShowConfirm('drop')}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-red-900/50 text-red-400 border border-red-900/50 text-sm uppercase tracking-wider font-bold rounded hover:bg-red-900/80 transition-colors"
            >
              <XCircle className="w-4 h-4" />
              Drop Design
            </button>
          </div>
        )}

        {/* Confirmation */}
        {showConfirm === 'approve' && (
          <div className="mt-6 bg-[#D4FF00]/10 border border-[#D4FF00]/30 rounded p-4">
            <p className="text-sm text-[#D4FF00] mb-4 uppercase tracking-wider">
              Confirm approval for production of {batchSize} units?
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => {
                  onApprove(design.id, batchSize);
                  setShowConfirm(null);
                }}
                className="flex-1 px-4 py-3 bg-[#D4FF00] text-black text-xs uppercase tracking-wider font-bold rounded hover:bg-white"
              >
                Confirm Approval
              </button>
              <button
                onClick={() => setShowConfirm(null)}
                className="flex-1 px-4 py-3 border border-white/20 text-white text-xs uppercase tracking-wider font-bold rounded hover:bg-white/10"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {showConfirm === 'drop' && (
          <div className="mt-6 bg-red-900/20 border border-red-900/50 rounded p-4">
            <p className="text-sm text-red-400 mb-4 uppercase tracking-wider">
              Confirm dropping this design? Customers will be notified.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => {
                  onDrop(design.id);
                  setShowConfirm(null);
                }}
                className="flex-1 px-4 py-3 bg-red-600 text-white text-xs uppercase tracking-wider font-bold rounded hover:bg-red-500"
              >
                Confirm Drop
              </button>
              <button
                onClick={() => setShowConfirm(null)}
                className="flex-1 px-4 py-3 border border-white/20 text-white text-xs uppercase tracking-wider font-bold rounded hover:bg-white/10"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
