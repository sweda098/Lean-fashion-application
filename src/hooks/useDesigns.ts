import { useState, useEffect } from "react";
import { Design, PreOrder, Feedback, DemandAnalytics } from "../types";
import { mockDesigns, mockPreOrders, mockFeedback } from "../utils/mockData";

const IMAGE_MAP: Record<string, string> = {
  "summer-dress":
    "https://images.unsplash.com/photo-1658251007077-cbf0edfe1a2f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdW1tZXIlMjBkcmVzcyUyMGxpbmVufGVufDF8fHx8MTc2NzY3MDY2N3ww&ixlib=rb-4.1.0&q=80&w=1080",
  "tech-jacket":
    "https://images.unsplash.com/photo-1760205085595-6d688dcf14a3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwamFja2V0JTIwdXJiYW58ZW58MXx8fHwxNzY3NjcwNjY3fDA&ixlib=rb-4.1.0&q=80&w=1080",
  "silk-scarf":
    "https://images.unsplash.com/photo-1551028442-ee84b4d3a50a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaWxrJTIwc2NhcmYlMjBmYXNoaW9ufGVufDF8fHx8MTc2NzY3MDY2OHww&ixlib=rb-4.1.0&q=80&w=1080",
  "wool-coat":
    "https://images.unsplash.com/photo-1755214832310-074c4cc45372?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b29sJTIwY29hdCUyMGZhc2hpb258ZW58MXx8fHwxNzY3NjcwNjY4fDA&ixlib=rb-4.1.0&q=80&w=1080",
  "denim-jacket":
    "https://images.unsplash.com/photo-1537465978529-d23b17165b3b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZW5pbSUyMGphY2tldHxlbnwxfHx8fDE3Njc1OTUyMzR8MA&ixlib=rb-4.1.0&q=80&w=1080",
  "kids-dungarees":
    "https://images.unsplash.com/photo-1519457431-44ccd64a579b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
};

export function useDesigns() {
  const [designs, setDesigns] = useState<Design[]>(() => {
    const stored = localStorage.getItem("designs");
    if (stored) {
      const parsed = JSON.parse(stored);
      return parsed.map((d: any) => ({
        ...d,
        createdAt: new Date(d.createdAt),
        votingEndsAt: new Date(d.votingEndsAt),
        approvedAt: d.approvedAt ? new Date(d.approvedAt) : undefined,
      }));
    }
    return mockDesigns;
  });

  const [preOrders, setPreOrders] = useState<PreOrder[]>(() => {
    const stored = localStorage.getItem("preOrders");
    if (stored) {
      const parsed = JSON.parse(stored);
      return parsed.map((p: any) => ({
        ...p,
        createdAt: new Date(p.createdAt),
      }));
    }
    return mockPreOrders;
  });

  const [feedback, setFeedback] = useState<Feedback[]>(() => {
    const stored = localStorage.getItem("feedback");
    if (stored) {
      const parsed = JSON.parse(stored);
      return parsed.map((f: any) => ({
        ...f,
        createdAt: new Date(f.createdAt),
      }));
    }
    return mockFeedback;
  });

  const [likes, setLikes] = useState<Record<string, Set<string>>>(() => {
    const stored = localStorage.getItem("likes");
    if (stored) {
      const parsed = JSON.parse(stored);
      const result: Record<string, Set<string>> = {};
      Object.keys(parsed).forEach((key) => {
        result[key] = new Set(parsed[key]);
      });
      return result;
    }
    return {};
  });

  useEffect(() => {
    try {
      localStorage.setItem("designs", JSON.stringify(designs));
    } catch (e) {
      console.warn("Storage quota exceeded, could not save designs:", e);
    }
  }, [designs]);

  useEffect(() => {
    try {
      localStorage.setItem("preOrders", JSON.stringify(preOrders));
    } catch (e) {
      console.warn("Storage quota exceeded, could not save preOrders:", e);
    }
  }, [preOrders]);

  useEffect(() => {
    try {
      localStorage.setItem("feedback", JSON.stringify(feedback));
    } catch (e) {
      console.warn("Storage quota exceeded, could not save feedback:", e);
    }
  }, [feedback]);

  useEffect(() => {
    try {
      const likesObj: Record<string, string[]> = {};
      Object.keys(likes).forEach((key) => {
        likesObj[key] = Array.from(likes[key]);
      });
      localStorage.setItem("likes", JSON.stringify(likesObj));
    } catch (e) {
      console.warn("Storage quota exceeded, could not save likes:", e);
    }
  }, [likes]);

  const getDesignById = (id: string): Design | undefined => {
    return designs.find((d) => d.id === id);
  };

  const getDesignWithImage = (design: Design): Design => {
    return {
      ...design,
      imageUrl: IMAGE_MAP[design.imageUrl] || design.imageUrl,
    };
  };

  const toggleLike = (designId: string, userId: string) => {
    setLikes((prev) => {
      const newLikes = { ...prev };
      if (!newLikes[designId]) {
        newLikes[designId] = new Set();
      }
      if (newLikes[designId].has(userId)) {
        newLikes[designId].delete(userId);
      } else {
        newLikes[designId].add(userId);
      }
      return newLikes;
    });

    setDesigns((prev) =>
      prev.map((d) => {
        if (d.id === designId) {
          const isLiked = likes[designId]?.has(userId);
          return {
            ...d,
            currentLikes: isLiked ? d.currentLikes - 1 : d.currentLikes + 1,
          };
        }
        return d;
      }),
    );
  };

  const hasLiked = (designId: string, userId: string): boolean => {
    return likes[designId]?.has(userId) || false;
  };

  const createPreOrder = (designId: string, customerId: string) => {
    const newOrder: PreOrder = {
      id: `order-${Date.now()}`,
      customerId,
      designId,
      createdAt: new Date(),
      status: "pending",
    };
    setPreOrders((prev) => [...prev, newOrder]);

    setDesigns((prev) =>
      prev.map((d) => {
        if (d.id === designId) {
          return { ...d, currentPreOrders: d.currentPreOrders + 1 };
        }
        return d;
      }),
    );
  };

  const addFeedback = (
    designId: string,
    customerId: string,
    customerName: string,
    comment: string,
  ) => {
    const newFeedback: Feedback = {
      id: `feedback-${Date.now()}`,
      designId,
      customerId,
      customerName,
      comment,
      createdAt: new Date(),
    };
    setFeedback((prev) => [...prev, newFeedback]);
  };

  const getCustomerPreOrders = (customerId: string): PreOrder[] => {
    return preOrders.filter((po) => po.customerId === customerId);
  };

  const getDesignFeedback = (designId: string): Feedback[] => {
    return feedback.filter((f) => f.designId === designId);
  };

  const getDemandAnalytics = (designId: string): DemandAnalytics => {
    const design = designs.find((d) => d.id === designId);
    const designFeedback = feedback.filter((f) => f.designId === designId);

    if (!design) {
      return {
        designId,
        likes: 0,
        preOrders: 0,
        feedbackCount: 0,
        demandPercentage: 0,
      };
    }

    const demandPercentage =
      (design.currentPreOrders / design.minimumDemand) * 100;

    return {
      designId,
      likes: design.currentLikes,
      preOrders: design.currentPreOrders,
      feedbackCount: designFeedback.length,
      demandPercentage: Math.min(demandPercentage, 100),
    };
  };

  const addDesign = (
    design: Omit<
      Design,
      "id" | "createdAt" | "currentLikes" | "currentPreOrders" | "status"
    >,
  ) => {
    const newDesign: Design = {
      ...design,
      id: `design-${Date.now()}`,
      createdAt: new Date(),
      currentLikes: 0,
      currentPreOrders: 0,
      status: "demand-building",
    };
    setDesigns((prev) => [...prev, newDesign]);
  };

  const updateDesign = (designId: string, updates: Partial<Design>) => {
    setDesigns((prev) =>
      prev.map((d) => {
        if (d.id === designId) {
          return { ...d, ...updates };
        }
        return d;
      }),
    );
  };

  const approveDesign = (designId: string, batchSize: number) => {
    setDesigns((prev) =>
      prev.map((d) => {
        if (d.id === designId) {
          return {
            ...d,
            status: "approved" as const,
            approvedAt: new Date(),
          };
        }
        return d;
      }),
    );

    // Update all pre-orders for this design
    setPreOrders((prev) =>
      prev.map((po) => {
        if (po.designId === designId) {
          return { ...po, status: "approved" as const };
        }
        return po;
      }),
    );
  };

  const dropDesign = (designId: string) => {
    setDesigns((prev) =>
      prev.map((d) => {
        if (d.id === designId) {
          return { ...d, status: "dropped" as const };
        }
        return d;
      }),
    );

    setPreOrders((prev) =>
      prev.map((po) => {
        if (po.designId === designId) {
          return { ...po, status: "dropped" as const };
        }
        return po;
      }),
    );
  };

  const deleteDesign = (designId: string) => {
    setDesigns((prev) => prev.filter((d) => d.id !== designId));
    setPreOrders((prev) => prev.filter((po) => po.designId !== designId));
    setFeedback((prev) => prev.filter((f) => f.designId !== designId));
  };

  const confirmPreOrders = (customerId: string) => {
    setPreOrders((prev) =>
      prev.map((po) => {
        if (po.customerId === customerId && po.status === "pending") {
          return { ...po, status: "confirmed" as const };
        }
        return po;
      }),
    );
  };

  const payForOrder = (orderId: string) => {
    setPreOrders((prev) =>
      prev.map((po) => {
        if (po.id === orderId && po.status === "approved") {
          return { ...po, status: "in-production" as const };
        }
        return po;
      }),
    );
  };

  return {
    designs,
    preOrders,
    feedback,
    getDesignById,
    getDesignWithImage,
    toggleLike,
    hasLiked,
    createPreOrder,
    addFeedback,
    getCustomerPreOrders,
    getDesignFeedback,
    getDemandAnalytics,
    addDesign,
    updateDesign,
    approveDesign,
    dropDesign,
    deleteDesign,
    confirmPreOrders,
    payForOrder,
  };
}
