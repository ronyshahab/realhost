export type Theme = 'light' | 'dark';

export type Currency = 'USD' | 'EUR' | 'GBP' | 'INR';

export interface HostingProvider {
  id: string;
  name: string;
  logo: string;
  recommendedPlan: string;
  tier: 'Starter' | 'Pro' | 'Business' | 'Cloud';
  basePriceUSD: number;
  renewalPriceUSD: number;
  discountPercentage: number;
  matchScore: number;
  uptime: string;
  speedScore: number; // 0-100
  storage: string;
  bandwidth: string;
  visitorCapacity: string;
  freeDomain: boolean;
  freeSSL: boolean;
  moneyBackDays: number;
  support: string;
  dataCenters: string[];
  bestFor: string;
  cons: string[];
  pros: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  stars: number;
  quote: string;
  savedAmountUSD?: number;
  recommendedProvider: string;
}

export interface AiAnalysisCriteria {
  id: string;
  title: string;
  description: string;
  iconName: string;
  metric: string;
  importance: 'High' | 'Critical' | 'Medium';
}

export interface UserQuizAnswers {
  websiteType: string;
  monthlyVisitors: string;
  cms: string;
  budgetMonthlyUSD: number;
  primaryLocation: string;
  technicalLevel: 'Beginner' | 'Intermediate' | 'Advanced';
  performancePriority: 'Standard' | 'High Speed' | 'Enterprise';
}
