import { useState, useEffect } from "react";
import { Design, PreOrder, Feedback } from "../types";

const API_BASE = "http://localhost:5000/api";

export function useDesigns() {
  const [designs, setDesigns] = useState<Design[]>([]);
  const [preOrders, setPreOrders] = useState<PreOrder[]>([]);
  const [feedback, setFeedback] = useState<Feedback[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchDesigns();
    fetchPreOrders();
    fetchFeedback();
  }, []);

  const fetchDesigns = async () => {
    try {
      const response = await fetch(`${API_BASE}/designs`);
      const data = await response.json();
      setDesigns(data);
    } catch (error) {
      console.error("Error fetching designs:", error);
    }
  };

  const fetchPreOrders = async () => {
    try {
      const response = await fetch(`${API_BASE}/preorders`);
      const data = await response.json();
      setPreOrders(data);
    } catch (error) {
      console.error("Error fetching preorders:", error);
    }
  };

  const fetchFeedback = async () => {
    try {
      const response = await fetch(`${API_BASE}/feedback`);
      const data = await response.json();
      setFeedback(data);
    } catch (error) {
      console.error("Error fetching feedback:", error);
    }
  };

  const getDesignWithImage = (design: Design): Design => {
    return design;
  };

  const toggleLike = async (designId: string, userId: string) => {
    setLoading(true);
    try {
      const design = designs.find((d) => d.id === designId);
      if (!design) return;

      const hasLiked = design.likes?.includes(userId);
      const updatedLikes = hasLiked
        ? design.likes.filter((id) => id !== userId)
        : [...(design.likes || []), userId];

      const updatedDesign = {
        ...design,
        likes: updatedLikes,
        currentLikes: hasLiked
          ? design.currentLikes - 1
          : design.currentLikes + 1,
      };

      await fetch(`${API_BASE}/designs/${designId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedDesign),
      });

      setDesigns((prev) =>
        prev.map((d) => (d.id === designId ? updatedDesign : d)),
      );
    } catch (error) {
      console.error("Error toggling like:", error);
    } finally {
      setLoading(false);
    }
  };

  const hasLiked = (designId: string, userId: string): boolean => {
    const design = designs.find((d) => d.id === designId);
    return design?.likes?.includes(userId) || false;
  };

  const createPreOrder = async (designId: string, customerId: string) => {
    setLoading(true);
    try {
      const newPreOrder = {
        id: `${designId}-${customerId}-${Date.now()}`,
        designId,
        customerId,
        status: "pending",
        createdAt: new Date(),
      };

      await fetch(`${API_BASE}/preorders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newPreOrder),
      });

      setPreOrders((prev) => [...prev, newPreOrder]);

      setDesigns((prev) =>
        prev.map((design) => {
          if (design.id === designId) {
            return {
              ...design,
              currentPreOrders: design.currentPreOrders + 1,
            };
          }
          return design;
        }),
      );
    } catch (error) {
      console.error("Error creating preorder:", error);
    } finally {
      setLoading(false);
    }
  };

  const getCustomerPreOrders = (customerId: string): PreOrder[] => {
    return preOrders.filter((po) => po.customerId === customerId);
  };

  const addDesign = async (
    design: Omit<
      Design,
      "id" | "createdAt" | "currentLikes" | "currentPreOrders" | "status"
    >,
  ) => {
    setLoading(true);
    try {
      const newDesign = {
        ...design,
        id: `design-${Date.now()}`,
        createdAt: new Date(),
        currentLikes: 0,
        currentPreOrders: 0,
        status: "demand-building",
        likes: [],
      };

      await fetch(`${API_BASE}/designs`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newDesign),
      });

      setDesigns((prev) => [...prev, newDesign]);
    } catch (error) {
      console.error("Error adding design:", error);
    } finally {
      setLoading(false);
    }
  };

  const updateDesign = async (designId: string, updates: Partial<Design>) => {
    setLoading(true);
    try {
      const design = designs.find((d) => d.id === designId);
      if (!design) return;

      const updatedDesign = { ...design, ...updates };

      await fetch(`${API_BASE}/designs/${designId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedDesign),
      });

      setDesigns((prev) =>
        prev.map((d) => (d.id === designId ? updatedDesign : d)),
      );
    } catch (error) {
      console.error("Error updating design:", error);
    } finally {
      setLoading(false);
    }
  };

  const approveDesign = (designId: string) => {
    updateDesign(designId, { status: "approved" });
  };

  const dropDesign = (designId: string) => {
    updateDesign(designId, { status: "dropped" });
  };

  const deleteDesign = async (designId: string) => {
    setLoading(true);
    try {
      await fetch(`${API_BASE}/designs/${designId}`, {
        method: "DELETE",
      });
      setDesigns((prev) => prev.filter((d) => d.id !== designId));
      setPreOrders((prev) => prev.filter((po) => po.designId !== designId));
      setFeedback((prev) => prev.filter((f) => f.designId !== designId));
    } catch (error) {
      console.error("Error deleting design:", error);
    } finally {
      setLoading(false);
    }
  };

  const addFeedback = async (feedback: Omit<Feedback, "id" | "createdAt">) => {
    setLoading(true);
    try {
      const newFeedback = {
        ...feedback,
        id: `feedback-${Date.now()}`,
        createdAt: new Date(),
      };

      await fetch(`${API_BASE}/feedback`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newFeedback),
      });

      setFeedback((prev) => [...prev, newFeedback]);
    } catch (error) {
      console.error("Error adding feedback:", error);
    } finally {
      setLoading(false);
    }
  };

  return {
    designs,
    preOrders,
    feedback,
    loading,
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
    addFeedback,
  };
}
