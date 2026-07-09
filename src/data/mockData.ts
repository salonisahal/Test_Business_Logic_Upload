import { ActivityItem, FeatureItem, KpiMetric, NotificationItem, PricingPlan, ResourceItem, TestimonialItem } from '../types';

export const kpiMetrics: KpiMetric[] = [
  { id: 'k1', title: 'Customers', value: '1,248', delta: '+8.2%', trend: 'up' },
  { id: 'k2', title: 'Revenue', value: '$94.2k', delta: '+12.4%', trend: 'up' },
  { id: 'k3', title: 'Projects', value: '312', delta: '+2.1%', trend: 'up' },
  { id: 'k4', title: 'Engagement', value: '78%', delta: '-1.8%', trend: 'down' },
  { id: 'k5', title: 'Uptime', value: '99.98%', delta: '0.0%', trend: 'neutral' },
];

export const activities: ActivityItem[] = [
  { id: 'a1', title: 'New enterprise trial', detail: 'Apex Studio started a trial', time: '2m ago', status: 'success' },
  { id: 'a2', title: 'Invoice paid', detail: 'Invoice #5523 paid', time: '18m ago', status: 'info' },
  { id: 'a3', title: 'Automation warning', detail: 'Sync delay detected', time: '1h ago', status: 'warning' },
  { id: 'a4', title: 'New workspace', detail: 'Nova Labs invited 5 seats', time: '2h ago', status: 'success' },
  { id: 'a5', title: 'Usage milestone', detail: '10k actions processed', time: '4h ago', status: 'info' },
];

export const features: FeatureItem[] = [
  {
    id: 'f1',
    name: 'Analytics',
    summary: 'Unified insights with real-time KPI tracking.',
    benefits: ['Live dashboards', 'Custom cohorts', 'Goal tracking'],
    workflows: ['Connect sources', 'Define KPIs', 'Share reports'],
    usagePercent: 86,
  },
  {
    id: 'f2',
    name: 'Automation',
    summary: 'Trigger workflows with no-code rules.',
    benefits: ['Workflow templates', 'Multi-step approvals', 'Audit logs'],
    workflows: ['Choose trigger', 'Add conditions', 'Deploy workflow'],
    usagePercent: 72,
  },
  {
    id: 'f3',
    name: 'Collaboration',
    summary: 'Align teams with shared workspaces.',
    benefits: ['Live comments', 'Role-based access', 'Shared notes'],
    workflows: ['Invite teams', 'Assign owners', 'Review updates'],
    usagePercent: 64,
  },
];

export const pricingPlans: PricingPlan[] = [
  {
    id: 'p1',
    name: 'Starter',
    priceMonthly: 19,
    priceYearly: 190,
    highlight: false,
    features: ['Up to 3 projects', 'Community support', 'Basic automations'],
  },
  {
    id: 'p2',
    name: 'Professional',
    priceMonthly: 49,
    priceYearly: 490,
    highlight: true,
    features: ['Unlimited projects', 'Priority support', 'Advanced analytics'],
  },
  {
    id: 'p3',
    name: 'Enterprise',
    priceMonthly: 99,
    priceYearly: 990,
    highlight: false,
    features: ['Dedicated success', 'Custom SLAs', 'Security reviews'],
  },
];

export const resources: ResourceItem[] = [
  { id: 'r1', type: 'Article', title: 'Scaling your customer onboarding', summary: 'Playbook for improving activation.', readTime: '6 min' },
  { id: 'r2', type: 'Guide', title: 'Automation recipes for SaaS teams', summary: 'Reusable workflows to save hours.', readTime: '9 min' },
  { id: 'r3', type: 'FAQ', title: 'How billing works', summary: 'Answers to common billing questions.', readTime: '4 min' },
  { id: 'r4', type: 'Tutorial', title: 'Build your first dashboard', summary: 'Create live KPIs in minutes.', readTime: '8 min' },
  { id: 'r5', type: 'Article', title: 'Improving retention with insights', summary: 'Spot churn before it happens.', readTime: '5 min' },
];

export const notifications: NotificationItem[] = [
  { id: 'n1', title: 'Plan upgraded', message: 'Professional plan activated.', time: 'Today', read: false, category: 'billing' },
  { id: 'n2', title: 'Weekly report ready', message: 'Your weekly KPI report is live.', time: 'Yesterday', read: false, category: 'product' },
  { id: 'n3', title: 'Security update', message: 'New SSO policy available.', time: '2d ago', read: true, category: 'system' },
  { id: 'n4', title: 'Invoice sent', message: 'Invoice #5523 sent to billing.', time: '3d ago', read: true, category: 'billing' },
];

export const testimonials: TestimonialItem[] = [
  { id: 't1', name: 'Avery Stone', role: 'VP Operations', company: 'Brightline', rating: 5, review: 'We doubled productivity in two weeks.', outcome: '+32% output' },
  { id: 't2', name: 'Jordan Lee', role: 'Head of Growth', company: 'Pulse', rating: 4, review: 'Clean workflows and clear insights.', outcome: '+18% retention' },
  { id: 't3', name: 'Riley Chen', role: 'Product Lead', company: 'Northwind', rating: 5, review: 'The dashboards keep everyone aligned.', outcome: '+25% adoption' },
];
