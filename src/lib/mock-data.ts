import {
  PricingPlan,
  FeatureItem,
  Testimonial,
  Transaction,
  FAQItem,
  MetricCardData,
  ChartDataPoint,
} from '@/types';

export const BRAND_NAME = 'Finova';
export const BRAND_TAGLINE = 'Financial clarity for growing businesses.';

export const TRUSTED_COMPANIES = [
  { name: 'Northstar', industry: 'Fintech & Advisory' },
  { name: 'Vertex', industry: 'Enterprise SaaS' },
  { name: 'Lumio', industry: 'E-commerce Group' },
  { name: 'Brightline', industry: 'Logistics Tech' },
  { name: 'Arcwell', industry: 'Healthtech Solutions' },
];

export const KEY_METRICS: MetricCardData[] = [
  {
    id: 'm1',
    label: 'Revenue Tracked',
    value: '$2.4M+',
    change: '+34%',
    trend: 'up',
    timeframe: 'vs last year',
    subtext: 'Across active connected accounts',
  },
  {
    id: 'm2',
    label: 'Faster Reporting',
    value: '38%',
    change: 'Saved 15hrs/mo',
    trend: 'up',
    timeframe: 'average customer gain',
    subtext: 'Automated monthly closing workflows',
  },
  {
    id: 'm3',
    label: 'Transactions Analyzed',
    value: '12K+',
    change: '99.8% precision',
    trend: 'up',
    timeframe: 'processed per month',
    subtext: 'Smart categorization engine',
  },
  {
    id: 'm4',
    label: 'Platform Uptime',
    value: '99.9%',
    change: 'SOC2 Certified',
    trend: 'up',
    timeframe: 'guaranteed SLA',
    subtext: 'Bank-grade security standards',
  },
];

export const HOMEPAGE_FEATURES = [
  {
    id: 'f-revenue',
    iconName: 'TrendingUp',
    title: 'Revenue Tracking',
    description:
      'Monitor incoming revenue streams, recurring subscriptions, and payment trends in real time across multiple channels.',
  },
  {
    id: 'f-expense',
    iconName: 'CreditCard',
    title: 'Expense Management',
    description:
      'Automatically categorize operating costs, spot cash leaks, and eliminate manual spreadsheet reconciliation.',
  },
  {
    id: 'f-insights',
    iconName: 'BarChart3',
    title: 'Financial Insights',
    description:
      'Turn raw numbers into actionable growth recommendations with AI-assisted cash flow analysis and burn rate estimates.',
  },
  {
    id: 'f-reports',
    iconName: 'FileText',
    title: 'Automated Reports',
    description:
      'Generate monthly P&L summaries, balance sheets, and executive updates with a single click or schedule automated exports.',
  },
  {
    id: 'f-collab',
    iconName: 'Users',
    title: 'Team Collaboration',
    description:
      'Share financial clarity with department heads, advisors, and founders while maintaining strict granular permission control.',
  },
  {
    id: 'f-security',
    iconName: 'ShieldCheck',
    title: 'Secure Data',
    description:
      'Enterprise-grade 256-bit encryption, read-only data access, and SOC2 compliance keep your financial records protected.',
  },
];

export const DETAILED_FEATURES: FeatureItem[] = [
  {
    id: 'feat-rev-track',
    title: 'Real-Time Revenue Aggregation',
    category: 'visibility',
    categoryLabel: 'Financial Visibility',
    description:
      'Centralize payment gateways, bank feeds, and merchant accounts into one real-time revenue dashboard.',
    iconName: 'TrendingUp',
    benefits: [
      'Multi-currency balance reconciliation',
      'MRR & ARR growth cohort tracking',
      'Customer lifetime value forecasting',
    ],
    badge: 'Core Feature',
  },
  {
    id: 'feat-exp-mgmt',
    title: 'Smart Categorization & Expense Audit',
    category: 'visibility',
    categoryLabel: 'Financial Visibility',
    description:
      'Automatically group vendors, software subscriptions, and operational expenses to instantly highlight unnecessary spend.',
    iconName: 'PieChart',
    benefits: [
      'Duplicate charge detection',
      'Departmental budget allocation',
      'Recurring software vendor audit',
    ],
  },
  {
    id: 'feat-cashflow',
    title: 'Cash Flow Runway Predictor',
    category: 'visibility',
    categoryLabel: 'Financial Visibility',
    description:
      'Project future cash balances based on historic burn rates, scheduled invoices, and upcoming payroll requirements.',
    iconName: 'Activity',
    benefits: [
      'Scenario modeling (Best/Worst/Expected)',
      'Threshold warning notifications',
      '30-60-90 day liquidity view',
    ],
  },
  {
    id: 'feat-auto-rep',
    title: 'Automated Executive Reports',
    category: 'reporting',
    categoryLabel: 'Reporting',
    description:
      'Deliver automated board decks, investor updates, and tax-ready balance statements without spending weekend hours in Excel.',
    iconName: 'FileSpreadsheet',
    benefits: [
      'One-click PDF & CSV export',
      'Customizable financial KPI widgets',
      'Scheduled recurring email dispatches',
    ],
    badge: 'Popular',
  },
  {
    id: 'feat-cust-rep',
    title: 'Custom Financial Metrics & Breakdown',
    category: 'reporting',
    categoryLabel: 'Reporting',
    description:
      'Filter transactions by tag, project code, cost center, or geographic market to build custom financial views.',
    iconName: 'Sliders',
    benefits: [
      'Tag-based expense grouping',
      'Project margin analysis',
      'Tax deductible category tagging',
    ],
  },
  {
    id: 'feat-roles',
    title: 'Role-Based Access Control',
    category: 'collaboration',
    categoryLabel: 'Collaboration',
    description:
      'Grant view-only or department-specific access to team leads, external accountants, or board members with total privacy safety.',
    iconName: 'Lock',
    benefits: [
      'Granular read-only permissions',
      'Audit log for system activity',
      'Multi-organization workspace support',
    ],
  },
  {
    id: 'feat-comments',
    title: 'Transaction Annotations & Notes',
    category: 'collaboration',
    categoryLabel: 'Collaboration',
    description:
      'Tag team members directly on unexplained line items to resolve expense queries fast.',
    iconName: 'MessageSquare',
    benefits: [
      'Contextual inline commentary',
      'Receipt attachment upload',
      'Audit log trail for compliance',
    ],
  },
  {
    id: 'feat-benchmarks',
    title: 'Industry Benchmarking & Trends',
    category: 'insights',
    categoryLabel: 'Insights',
    description:
      'Compare your gross margins, customer acquisition costs, and operating overhead against anonymized industry benchmarks.',
    iconName: 'LineChart',
    benefits: [
      'SaaS & E-commerce benchmark metrics',
      'Gross margin optimization suggestions',
      'OPEX efficiency scorecards',
    ],
    badge: 'AI Powered',
  },
  {
    id: 'feat-alerts',
    title: 'Intelligent Budget Alerts',
    category: 'insights',
    categoryLabel: 'Insights',
    description:
      'Receive instant alerts when spend in any category exceeds historical averages by more than 15%.',
    iconName: 'Bell',
    benefits: [
      'Real-time Slack & Email alerts',
      'Custom threshold configuration',
      'Anomalous payment flagging',
    ],
  },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    tagline: 'Essential financial visibility for small teams and bootstrapped startups.',
    monthlyPrice: 19,
    annualPrice: 15,
    features: [
      'Basic financial dashboard',
      'Revenue & expense tracking',
      'Monthly P&L reporting',
      'Up to 3 bank/Stripe connections',
      '1 workspace included',
      'Standard email support',
    ],
    ctaText: 'Start with Starter',
    ctaVariant: 'outline',
  },
  {
    id: 'growth',
    name: 'Growth',
    tagline: 'Advanced analytics and automated workflow tools for expanding companies.',
    monthlyPrice: 49,
    annualPrice: 39,
    popular: true,
    features: [
      'Everything in Starter',
      'Advanced financial analytics & charts',
      'Automated weekly & monthly reports',
      'Unlimited account integrations',
      'Team collaboration (up to 5 users)',
      'Custom category rules & tags',
      'Priority chat & email support',
    ],
    ctaText: 'Start 14-day free trial',
    ctaVariant: 'primary',
  },
  {
    id: 'scale',
    name: 'Scale',
    tagline: 'Comprehensive control, custom reporting, and high-volume data capacity.',
    monthlyPrice: 99,
    annualPrice: 79,
    features: [
      'Everything in Growth',
      'Custom board-ready reporting suite',
      'Multiple company workspaces',
      'Role-based access & granular privacy',
      'Cash flow runway scenario modeling',
      'Automated CSV / Excel exports',
      'Dedicated account manager',
    ],
    ctaText: 'Talk to sales',
    ctaVariant: 'secondary',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote:
      'Finova completely transformed how we view our monthly cash flow. Before Finova, we spent days manually cross-referencing Stripe and bank feeds. Now our leadership team gets instant financial clarity every Monday morning.',
    name: 'Sarah Lin',
    role: 'Founder & CEO',
    company: 'Northstar Digital',
    metrics: 'Saved 18 hours/month on financial reconciliation',
    avatarInitials: 'SL',
    avatarBg: 'bg-blue-600',
  },
  {
    id: 't2',
    quote:
      'The expense tracking and automated vendor audits alone paid for our annual subscription within two weeks. We caught three redundant software subscriptions instantly.',
    name: 'Marcus Vance',
    role: 'Chief Operating Officer',
    company: 'Vertex Tech',
    metrics: 'Cut operating overhead by 14% in Q2',
    avatarInitials: 'MV',
    avatarBg: 'bg-emerald-600',
  },
  {
    id: 't3',
    quote:
      'As a growing agency with multiple client projects, having one clean dashboard for revenue and expenses keeps our profit margins healthy. It is easily the most intuitive SaaS platform we use.',
    name: 'Elena Rostova',
    role: 'Head of Finance',
    company: 'Lumio Creative',
    metrics: 'Improved gross margins from 42% to 58%',
    avatarInitials: 'ER',
    avatarBg: 'bg-indigo-600',
  },
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'general',
    question: 'What is Finova?',
    answer:
      'Finova is a modern financial monitoring platform built for small and growing businesses. It aggregates revenue, operational expenses, and key financial metrics into one clean, real-time dashboard so founders and finance teams can make confident, data-driven decisions.',
  },
  {
    id: 'faq-2',
    category: 'general',
    question: 'Who is Finova for?',
    answer:
      'Finova is designed for small business owners, startup founders, agency leads, and finance managers who need clear financial visibility without the complexity or cost of enterprise ERP software.',
  },
  {
    id: 'faq-3',
    category: 'features',
    question: 'Can I connect my existing financial data?',
    answer:
      'Yes. Finova supports easy integration with major merchant processors, credit cards, bank accounts, and billing systems (such as Stripe, QuickBooks, and bank feeds), letting you sync transactions automatically.',
  },
  {
    id: 'faq-4',
    category: 'pricing',
    question: 'Is Finova suitable for early-stage small businesses?',
    answer:
      'Absolutely. Our Starter plan ($19/mo) was created specifically for early-stage teams, sole proprietors, and bootstrapped companies needing clean expense and revenue tracking.',
  },
  {
    id: 'faq-5',
    category: 'collaboration',
    question: 'Can multiple team members use Finova?',
    answer:
      'Yes. Growth and Scale plans support multi-user team access. You can grant role-based permissions (such as view-only access for advisors or managers) while maintaining privacy over sensitive accounts.',
  },
  {
    id: 'faq-6',
    category: 'security',
    question: 'Is my financial data secure?',
    answer:
      'Security is our foundation. Finova uses bank-grade 256-bit AES encryption at rest and TLS 1.3 in transit. All financial connections use read-only OAuth authentication, meaning Finova never holds authority to initiate payments or move money.',
  },
  {
    id: 'faq-7',
    category: 'pricing',
    question: 'Can I cancel or change my subscription at any time?',
    answer:
      'Yes. You can upgrade, downgrade, or cancel your subscription whenever you wish directly from your account settings. There are no long-term contracts or hidden cancellation fees.',
  },
  {
    id: 'faq-8',
    category: 'features',
    question: 'Does Finova support exporting financial reports?',
    answer:
      'Yes. All plans allow export of financial summaries, monthly P&L breakdowns, and transaction lists in clean CSV, Excel, and PDF formats.',
  },
];

export const DASHBOARD_METRICS = [
  {
    title: 'Total Monthly Revenue',
    value: '$128,450.00',
    change: '+14.2%',
    changeType: 'positive' as const,
    period: 'vs previous month',
    icon: 'TrendingUp',
  },
  {
    title: 'Operating Expenses',
    value: '$42,180.00',
    change: '-3.1%',
    changeType: 'positive' as const,
    period: 'vs previous month',
    icon: 'CreditCard',
  },
  {
    title: 'Net Profit Margin',
    value: '$86,270.00',
    change: '+22.8%',
    changeType: 'positive' as const,
    period: 'Net margin 67.1%',
    icon: 'DollarSign',
  },
  {
    title: 'Cash Runway',
    value: '18.4 Months',
    change: '+2.1 mo',
    changeType: 'positive' as const,
    period: 'Based on $42k/mo burn',
    icon: 'ShieldCheck',
  },
];

export const CHART_MONTHLY_DATA: ChartDataPoint[] = [
  { month: 'Jan', revenue: 84000, expenses: 38000, netIncome: 46000 },
  { month: 'Feb', revenue: 92000, expenses: 39500, netIncome: 52500 },
  { month: 'Mar', revenue: 98000, expenses: 41000, netIncome: 57000 },
  { month: 'Apr', revenue: 105000, expenses: 40200, netIncome: 64800 },
  { month: 'May', revenue: 112000, expenses: 43500, netIncome: 68500 },
  { month: 'Jun', revenue: 118000, expenses: 41800, netIncome: 76200 },
  { month: 'Jul', revenue: 122000, expenses: 44100, netIncome: 77900 },
  { month: 'Aug', revenue: 128450, expenses: 42180, netIncome: 86270 },
];

export const SAMPLE_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx-101',
    date: '2026-08-25',
    description: 'Stripe Payout - Enterprise Plan Subscriptions',
    category: 'Customer Revenue',
    amount: 14250.0,
    type: 'income',
    status: 'completed',
    account: 'Primary Operating Account',
  },
  {
    id: 'tx-102',
    date: '2026-08-24',
    description: 'AWS Web Hosting Infrastructure & Cloud DB',
    category: 'Cloud Hosting & IT',
    amount: 2840.5,
    type: 'expense',
    status: 'completed',
    account: 'Corporate Visa *8821',
  },
  {
    id: 'tx-103',
    date: '2026-08-23',
    description: 'Google Workspace & Enterprise Security Suite',
    category: 'Software & Tools',
    amount: 620.0,
    type: 'expense',
    status: 'completed',
    account: 'Corporate Visa *8821',
  },
  {
    id: 'tx-104',
    date: '2026-08-21',
    description: 'Brightline Tech Contract Invoice #4092',
    category: 'Consulting Income',
    amount: 8500.0,
    type: 'income',
    status: 'completed',
    account: 'Primary Operating Account',
  },
  {
    id: 'tx-105',
    date: '2026-08-20',
    description: 'WeWork HQ Monthly Office Lease',
    category: 'Rent & Facilities',
    amount: 4500.0,
    type: 'expense',
    status: 'completed',
    account: 'Primary Operating Account',
  },
  {
    id: 'tx-106',
    date: '2026-08-18',
    description: 'Figma Organization Seats Renewal',
    category: 'Software & Tools',
    amount: 432.0,
    type: 'expense',
    status: 'completed',
    account: 'Corporate Visa *8821',
  },
  {
    id: 'tx-107',
    date: '2026-08-16',
    description: 'Vertex Advisory Services Retainer',
    category: 'Client Revenue',
    amount: 12000.0,
    type: 'income',
    status: 'pending',
    account: 'Primary Operating Account',
  },
  {
    id: 'tx-108',
    date: '2026-08-14',
    description: 'HubSpot Marketing Cloud Software',
    category: 'Marketing & Sales',
    amount: 1250.0,
    type: 'expense',
    status: 'completed',
    account: 'Corporate Visa *8821',
  },
];
