import { Design } from '../../types';
import { TrendingUp, TrendingDown, DollarSign, Package } from 'lucide-react';

interface ReportsPanelProps {
  designs: Design[];
  approvedDesigns: Design[];
  droppedDesigns: Design[];
}

export function ReportsPanel({ designs, approvedDesigns, droppedDesigns }: ReportsPanelProps) {
  const totalDesigns = designs.length;
  const wasteReduction = totalDesigns > 0
    ? Math.round((droppedDesigns.length / totalDesigns) * 100)
    : 0;

  const completedVoting = designs.filter(d => d.status !== 'demand-building');
  const successRate = completedVoting.length > 0
    ? Math.round((approvedDesigns.length / completedVoting.length) * 100)
    : 0;

  const totalRevenue = approvedDesigns.reduce(
    (sum, d) => sum + (d.currentPreOrders * d.estimatedPrice),
    0
  );

  const totalCost = approvedDesigns.reduce(
    (sum, d) => sum + (d.currentPreOrders * d.costEstimate),
    0
  );

  const totalProfit = totalRevenue - totalCost;

  const totalUnitsProduced = approvedDesigns.reduce((sum, d) => sum + d.currentPreOrders, 0);
  const totalUnitsDropped = droppedDesigns.reduce((sum, d) => sum + d.currentPreOrders, 0);
  const unitsSaved = totalUnitsDropped;

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#1A1A1A] rounded-lg p-5 border border-white/10">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-5 h-5 text-[#D4FF00]" />
            <h3 className="text-xs text-white/60 uppercase tracking-wider">Demand Success Rate</h3>
          </div>
          <p className="text-3xl text-white font-mono mt-2">{successRate}%</p>
          <p className="text-xs text-white/40 mt-2 uppercase tracking-wider">
            {approvedDesigns.length} of {completedVoting.length} validated
          </p>
        </div>

        <div className="bg-[#1A1A1A] rounded-lg p-5 border border-white/10">
          <div className="flex items-center gap-2 mb-2">
            <TrendingDown className="w-5 h-5 text-blue-400" />
            <h3 className="text-xs text-white/60 uppercase tracking-wider">Waste Prevention</h3>
          </div>
          <p className="text-3xl text-white font-mono mt-2">{unitsSaved}</p>
          <p className="text-xs text-white/40 mt-2 uppercase tracking-wider">
            Units saved from overproduction
          </p>
        </div>

        <div className="bg-[#1A1A1A] rounded-lg p-5 border border-white/10">
          <div className="flex items-center gap-2 mb-2">
            <DollarSign className="w-5 h-5 text-purple-400" />
            <h3 className="text-xs text-white/60 uppercase tracking-wider">Total Profit</h3>
          </div>
          <p className="text-3xl text-[#D4FF00] font-mono mt-2">₹{totalProfit.toLocaleString()}</p>
          <p className="text-xs text-white/40 mt-2 uppercase tracking-wider">
            From {approvedDesigns.length} approved designs
          </p>
        </div>

        <div className="bg-[#1A1A1A] rounded-lg p-5 border border-white/10">
          <div className="flex items-center gap-2 mb-2">
            <Package className="w-5 h-5 text-orange-400" />
            <h3 className="text-xs text-white/60 uppercase tracking-wider">Units Produced</h3>
          </div>
          <p className="text-3xl text-white font-mono mt-2">{totalUnitsProduced}</p>
          <p className="text-xs text-white/40 mt-2 uppercase tracking-wider">
            Small-batch lean production
          </p>
        </div>
      </div>

      {/* Financial Summary */}
      <div className="bg-[#1A1A1A] rounded-lg border border-white/10 p-6">
        <h3 className="text-lg mb-6 text-white uppercase tracking-wider">Financial Summary</h3>
        <div className="space-y-4">
          <div className="flex justify-between items-center pb-4 border-b border-white/10">
            <span className="text-white/60 uppercase tracking-wider text-sm">Total Revenue</span>
            <span className="text-xl text-white font-mono">₹{totalRevenue.toLocaleString()}</span>
          </div>
          <div className="flex justify-between items-center pb-4 border-b border-white/10">
            <span className="text-white/60 uppercase tracking-wider text-sm">Total Production Cost</span>
            <span className="text-xl text-white font-mono">₹{totalCost.toLocaleString()}</span>
          </div>
          <div className="flex justify-between items-center pb-4 border-b border-white/10">
            <span className="text-[#D4FF00] uppercase tracking-wider text-sm">Net Profit</span>
            <span className="text-xl text-[#D4FF00] font-mono font-bold">₹{totalProfit.toLocaleString()}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-white/60 uppercase tracking-wider text-sm">Profit Margin</span>
            <span className="text-xl text-white font-mono">
              {totalRevenue > 0 ? ((totalProfit / totalRevenue) * 100).toFixed(1) : 0}%
            </span>
          </div>
        </div>
      </div>

      {/* Lean Impact Report */}
      <div className="bg-[#1A1A1A] rounded-lg border border-white/10 p-6">
        <h3 className="text-lg mb-6 text-white uppercase tracking-wider">Lean Manufacturing Impact</h3>
        <div className="space-y-4">
          <div className="bg-[#0A0A0A] border border-white/5 rounded p-5">
            <h4 className="text-sm mb-2 text-[#D4FF00] uppercase tracking-wider">Waste Reduction</h4>
            <p className="text-sm text-white/80 leading-relaxed">
              Prevented production of <strong className="text-white">{unitsSaved} units</strong> that would not have sold,
              saving approximately <strong className="text-[#D4FF00]">₹{(unitsSaved * 50).toLocaleString()}</strong> in potential waste.
            </p>
          </div>

          <div className="bg-[#0A0A0A] border border-white/5 rounded p-5">
            <h4 className="text-sm mb-2 text-blue-400 uppercase tracking-wider">Customer-Driven Production</h4>
            <p className="text-sm text-white/80 leading-relaxed">
              <strong className="text-white">{successRate}%</strong> of completed designs met customer demand thresholds,
              ensuring production only for validated market needs.
            </p>
          </div>

          <div className="bg-[#0A0A0A] border border-white/5 rounded p-5">
            <h4 className="text-sm mb-2 text-purple-400 uppercase tracking-wider">Continuous Improvement</h4>
            <p className="text-sm text-white/80 leading-relaxed">
              <strong className="text-white">{droppedDesigns.length} designs</strong> provided valuable market feedback
              for future iterations and improved customer understanding.
            </p>
          </div>
        </div>
      </div>

      {/* Design Performance Table */}
      <div className="bg-[#1A1A1A] rounded-lg border border-white/10 p-6">
        <h3 className="text-lg mb-6 text-white uppercase tracking-wider">Design Performance Breakdown</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-white/10">
              <tr>
                <th className="text-left p-4 text-white/40 uppercase tracking-wider text-xs font-normal">Design</th>
                <th className="text-left p-4 text-white/40 uppercase tracking-wider text-xs font-normal">Status</th>
                <th className="text-right p-4 text-white/40 uppercase tracking-wider text-xs font-normal">Pre-Orders</th>
                <th className="text-right p-4 text-white/40 uppercase tracking-wider text-xs font-normal">Revenue</th>
                <th className="text-right p-4 text-white/40 uppercase tracking-wider text-xs font-normal">Profit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {approvedDesigns.map(design => {
                const revenue = design.currentPreOrders * design.estimatedPrice;
                const cost = design.currentPreOrders * design.costEstimate;
                const profit = revenue - cost;
                
                return (
                  <tr key={design.id} className="hover:bg-white/5 transition-colors">
                    <td className="p-4 text-white uppercase tracking-wider">{design.title}</td>
                    <td className="p-4">
                      <span className="bg-[#D4FF00]/10 text-[#D4FF00] border border-[#D4FF00]/20 px-2 py-1 rounded text-xs uppercase tracking-wider">
                        Approved
                      </span>
                    </td>
                    <td className="p-4 text-right text-white font-mono">{design.currentPreOrders}</td>
                    <td className="p-4 text-right text-white font-mono">₹{revenue.toLocaleString()}</td>
                    <td className="p-4 text-right text-[#D4FF00] font-mono">₹{profit.toLocaleString()}</td>
                  </tr>
                );
              })}
              {droppedDesigns.map(design => (
                <tr key={design.id} className="hover:bg-white/5 transition-colors">
                  <td className="p-4 text-white/40 uppercase tracking-wider">{design.title}</td>
                  <td className="p-4">
                    <span className="bg-red-900/20 text-red-400 border border-red-900/30 px-2 py-1 rounded text-xs uppercase tracking-wider">
                      Dropped
                    </span>
                  </td>
                  <td className="p-4 text-right text-white/40 font-mono">{design.currentPreOrders}</td>
                  <td className="p-4 text-right text-white/40 font-mono">—</td>
                  <td className="p-4 text-right text-white/40 font-mono">—</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
