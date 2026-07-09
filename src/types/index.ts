export interface KpiMetric {
  id: string;
  title: string;
  value: string;
  delta: string;
  trend: 'up' | 'down' | 'neutral';
}

export interface ActivityItem {
  id: string;
  title: string;
  detail: string;
  time: string;
  status: 'success' | 'warning' | 'info';
}

export interface FeatureItem {
  id: string;
  name: string;
  summary: string;
  benefits: string[];
  workflows: string[];
  usagePercent: number;
}

export interface PricingPlan {
  id: string;
  name: string;
  priceMonthly: number;
  priceYearly: number;
  highlight: boolean;
  features: string[];
}

export interface ResourceItem {
  id: string;
  type: 'Article' | 'Tutorial' | 'FAQ' | 'Guide';
  title: string;
  summary: string;
  readTime: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  category: 'system' | 'billing' | 'product';
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  rating: number;
  review: string;
  outcome: string;
}
