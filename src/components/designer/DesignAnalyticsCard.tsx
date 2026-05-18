import { useState } from "react";
import { Design } from "../../types";
import { StatusBadge } from "../StatusBadge";
import { DemandProgress } from "../DemandProgress";
import { useDesigns } from "../../hooks/useDesigns";
import {
  Heart,
  ShoppingBag,
  MessageCircle,
  Edit,
  ChevronDown,
  ChevronUp,
  Trash2,
} from "lucide-react";

interface DesignAnalyticsCardProps {
  design: Design;
  onUpdate: (updates: Partial<Design>) => void;
  onDelete: () => void;
}

export function DesignAnalyticsCard({
  design,
  onUpdate,
  onDelete,
}: DesignAnalyticsCardProps) {
  const { getDemandAnalytics, getDesignFeedback } = useDesigns();
  const [isExpanded, setIsExpanded] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editedPrice, setEditedPrice] = useState(design.estimatedPrice);
  const [editedDescription, setEditedDescription] = useState(
    design.description,
  );

  const analytics = getDemandAnalytics(design.id);
  const feedback = getDesignFeedback(design.id);

  const handleSaveEdit = () => {
    onUpdate({
      estimatedPrice: editedPrice,
      description: editedDescription,
    });
    setIsEditing(false);
  };

  const categoryThresholds = {
    regular: 50,
    niche: 20,
    experimental: 30,
  };

  return (
    <div className="bg-gradient-to-br from-white/5 to-white/10 rounded-xl border-2 border-white/20 shadow-2xl hover:shadow-[#D4FF00]/40 hover:border-[#D4FF00]/70 hover:ring-4 hover:ring-[#D4FF00]/30 hover:scale-[1.03] transition-all duration-500 overflow-hidden backdrop-blur-sm relative group">
      {/* Enhanced glow effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#D4FF00]/10 via-[#D4FF00]/5 to-[#D4FF00]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl"></div>
      <div className="relative z-10 p-5">
        <div className="flex gap-4">
          {/* Image */}
          <div className="w-32 h-32 flex-shrink-0 bg-gradient-to-br from-white/10 to-white/5 rounded-xl overflow-hidden border border-white/20 shadow-lg">
            <img
              src={design.imageUrl}
              alt={design.title}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>

          {/* Main Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-lg text-white">{design.title}</h3>
                  <StatusBadge status={design.status} size="sm" />
                </div>
                {!isEditing ? (
                  <p className="text-sm text-white/60 line-clamp-2">
                    {design.description}
                  </p>
                ) : (
                  <textarea
                    value={editedDescription}
                    onChange={(e) => setEditedDescription(e.target.value)}
                    className="w-full px-2 py-1 bg-white/5 border border-white/10 rounded text-sm text-white placeholder-white/40"
                    rows={2}
                  />
                )}
              </div>
              <div className="flex items-center gap-3 ml-2">
                {design.status === "demand-building" && (
                  <button
                    onClick={() => {
                      if (isEditing) {
                        handleSaveEdit();
                      } else {
                        setIsEditing(true);
                      }
                    }}
                    className="text-[#D4FF00] hover:text-white text-sm flex items-center gap-1 transition-colors"
                  >
                    <Edit className="w-4 h-4" />
                    {isEditing ? "Save" : "Edit"}
                  </button>
                )}
                <button
                  onClick={() => {
                    if (window.confirm("Are you sure you want to delete this design?")) {
                      onDelete();
                    }
                  }}
                  className="text-red-500 hover:text-red-400 text-sm flex items-center gap-1 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete
                </button>
              </div>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-3">
              <div>
                <p className="text-xs text-white/40">Category</p>
                <p className="text-sm text-white capitalize">
                  {design.category}
                </p>
              </div>
              <div>
                <p className="text-xs text-white/40">Gender</p>
                <p className="text-sm text-white capitalize">
                  {design.gender || 'unisex'}
                </p>
              </div>
              <div>
                <p className="text-xs text-white/40">Price</p>
                {!isEditing ? (
                  <p className="text-sm text-white">${design.estimatedPrice}</p>
                ) : (
                  <input
                    type="number"
                    value={editedPrice}
                    onChange={(e) => setEditedPrice(Number(e.target.value))}
                    className="w-20 px-2 py-1 bg-white/5 border border-white/10 rounded text-sm text-white"
                  />
                )}
              </div>
              <div>
                <p className="text-xs text-white/40">Threshold</p>
                <p className="text-sm text-white">
                  {categoryThresholds[design.category]} orders
                </p>
              </div>
              <div>
                <p className="text-xs text-white/40">Voting Ends</p>
                <p className="text-sm text-white">
                  {design.votingEndsAt.toLocaleDateString()}
                </p>
              </div>
            </div>

            {/* Analytics */}
            <div className="flex items-center gap-6 text-sm">
              <div className="flex items-center gap-1 text-white/60">
                <Heart className="w-4 h-4" />
                <span>{analytics.likes} likes</span>
              </div>
              <div className="flex items-center gap-1 text-white/60">
                <ShoppingBag className="w-4 h-4" />
                <span>{analytics.preOrders} pre-orders</span>
              </div>
              <div className="flex items-center gap-1 text-white/60">
                <MessageCircle className="w-4 h-4" />
                <span>{analytics.feedbackCount} feedback</span>
              </div>
            </div>
          </div>
        </div>

        {/* Demand Progress */}
        {design.status === "demand-building" && (
          <div className="mt-4">
            <DemandProgress
              current={design.currentPreOrders}
              minimum={design.minimumDemand}
            />
          </div>
        )}

        {/* Success Message */}
        {design.status === "approved" && (
          <div className="mt-4 bg-[#D4FF00]/10 border border-[#D4FF00]/20 rounded-lg p-3">
            <p className="text-sm text-[#D4FF00]">
              ✓ Congratulations! This design has been approved for production.
            </p>
          </div>
        )}

        {/* Dropped Message */}
        {design.status === "dropped" && (
          <div className="mt-4 bg-white/5 border border-white/10 rounded-lg p-3">
            <p className="text-sm text-white/60">
              This design didn't meet the minimum demand threshold. Consider
              revising and re-launching.
            </p>
          </div>
        )}

        {/* Expand Button */}
        {feedback.length > 0 && (
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="mt-3 flex items-center gap-1 text-sm text-[#D4FF00] hover:text-white transition-colors"
          >
            {isExpanded ? (
              <>
                <ChevronUp className="w-4 h-4" />
                Hide feedback
              </>
            ) : (
              <>
                <ChevronDown className="w-4 h-4" />
                View {feedback.length} feedback comments
              </>
            )}
          </button>
        )}
      </div>

      {/* Expanded Feedback */}
      {isExpanded && feedback.length > 0 && (
        <div className="border-t border-white/10 bg-white/5 p-5">
          <h4 className="text-sm mb-3 text-white">Customer Feedback</h4>
          <div className="space-y-3">
            {feedback.map((f) => (
              <div
                key={f.id}
                className="bg-white/5 rounded-lg p-3 border border-white/10"
              >
                <p className="text-sm mb-1 text-white/60">{f.customerName}</p>
                <p className="text-sm text-white">{f.comment}</p>
                <p className="text-xs text-white/40 mt-1">
                  {f.createdAt.toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
