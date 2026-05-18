export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: UserRole;
  rewardPoints: number;
}

export type UserRole = "customer" | "designer" | "admin";

export interface Design {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  category: DesignCategory;
  gender?: "men" | "women" | "kids" | "unisex";
  fabric: string;
  estimatedPrice: number;
  estimatedDeliveryDays: number;
  costEstimate: number;
  minimumDemand: number;
  votingEndsAt: Date;
  createdAt: Date;
  designerId: string;
  designerName: string;
  currentLikes: number;
  currentPreOrders: number;
  status: DesignStatus;
  approvedAt?: Date;
}

export type DesignCategory = "regular" | "niche" | "experimental";

export type DesignStatus = "demand-building" | "approved" | "dropped";

export interface PreOrder {
  id: string;
  customerId: string;
  designId: string;
  createdAt: Date;
  status: PreOrderStatus;
}

export type PreOrderStatus =
  | "pending"
  | "confirmed"
  | "approved"
  | "dropped"
  | "in-production"
  | "shipped";

export interface Feedback {
  id: string;
  designId: string;
  customerId: string;
  customerName: string;
  comment: string;
  createdAt: Date;
}

export interface DemandAnalytics {
  designId: string;
  likes: number;
  preOrders: number;
  feedbackCount: number;
  demandPercentage: number;
}

export interface ProductionBatch {
  id: string;
  designId: string;
  batchSize: number;
  startDate: Date;
  estimatedCompletion: Date;
  status: "planning" | "in-production" | "completed" | "shipped";
}
