import { Service, Stat, Step, Solution, CaseStudy, Testimonial, TechItem, FAQItem } from './types';

export const services: Service[] = [
  {
    id: 'ai-agents',
    title: 'AI Agents',
    description: 'Custom AI agents that automate business tasks, make decisions, and work 24/7.',
    details: [
      'Multi-agent system coordination and logic routing',
      'Autonomous decision-making models with clear guardrails',
      'Continuous 24/7 task cycle and report execution',
      'Context-aware action execution and data harvesting'
    ],
    iconName: 'Cpu'
  },
  {
    id: 'ai-chatbots',
    title: 'AI Chatbots',
    description: 'Intelligent customer support and sales chatbots for websites, WhatsApp, Instagram, Facebook Messenger, and more.',
    details: [
      'Context-aware semantic knowledge base matching (RAG)',
      'Multi-channel messaging integration (WhatsApp, Instagram, etc.)',
      'Automated qualification and CRM synchronization',
      'Seamless human agent fallback rules and escalation'
    ],
    iconName: 'MessageSquare'
  },
  {
    id: 'ai-voice-agents',
    title: 'AI Voice Agents',
    description: 'Human-like AI voice assistants that answer calls, qualify leads, schedule appointments, and provide customer support.',
    details: [
      'Ultra-low latency speech synthesizers and voice synthesis',
      'Interactive outbound qualifying and screening systems',
      'Instant calendar sync and booking automation',
      'Safe integration with corporate telephony networks'
    ],
    iconName: 'Mic'
  },
  {
    id: 'workflow-automation',
    title: 'Workflow Automation',
    description: 'Automate repetitive processes using n8n, APIs, CRMs, and cloud applications.',
    details: [
      'Industrial-grade n8n and Make pipeline setups',
      'Custom API endpoints and secure webhooks handling',
      'Multi-source data synchronization and cleaning',
      'Elimination of manual entry points across all files'
    ],
    iconName: 'Workflow'
  },
  {
    id: 'ai-lead-generation',
    title: 'AI Lead Generation',
    description: 'Build AI systems that find, qualify, and organize high-quality leads automatically.',
    details: [
      'Autonomous prospect identification and signal harvesting',
      'Automated personalized outreach copy generation',
      'Strict ICP scoring and filtering algorithms',
      'Instant delivery to sales pipeline pipelines'
    ],
    iconName: 'Target'
  },
  {
    id: 'email-automation',
    title: 'Email Automation',
    description: 'Automate outreach, follow-ups, personalized email campaigns, and customer engagement.',
    details: [
      'Intelligent incoming message routing and categorization',
      'Automated custom-drafted response recommendations',
      'High-volume personalized outreach coordination',
      'Outbound latency and deliverability optimizations'
    ],
    iconName: 'Mail'
  },
  {
    id: 'appointment-booking',
    title: 'Appointment Booking Automation',
    description: 'AI assistants that schedule meetings and sync with Google Calendar, Outlook, and CRM platforms.',
    details: [
      'Real-time schedule lookup with no double-booking',
      'Dynamic rescheduling and cancellation assistants',
      'Automated text/email notification loops',
      'Instant contact history sync to client databases'
    ],
    iconName: 'Calendar'
  },
  {
    id: 'ecommerce-automation',
    title: 'E-commerce Automation',
    description: 'Automate customer support, product recommendations, abandoned cart recovery, inventory updates, and order management.',
    details: [
      'Automated checkout flow and tracking notifications',
      'RAG product recommendation assistants',
      'Abandoned cart recovery follow-up sequences',
      'Live warehouse and stock synchronization pipelines'
    ],
    iconName: 'ShoppingCart'
  },
  {
    id: 'crm-automation',
    title: 'CRM Automation',
    description: 'Connect and automate HubSpot, Salesforce, Zoho CRM, Pipedrive, and other CRM systems.',
    details: [
      'HubSpot, Salesforce, and Zoho standard connectors',
      'Automatic contact updates and pipeline progression',
      'Custom lead scoring based on agent findings',
      'Automated meeting summaries and call transcripts logging'
    ],
    iconName: 'Layers'
  },
  {
    id: 'document-ai',
    title: 'Document AI',
    description: 'Extract, analyze, summarize, and process PDFs, invoices, contracts, forms, and reports using AI.',
    details: [
      'OCR document structure extractions from files',
      'Intelligent line-item and data validation matches',
      'Compliance and critical contract date analyzers',
      'PDF-to-database semantic mapping setups'
    ],
    iconName: 'FileText'
  },
  {
    id: 'ai-data-analytics',
    title: 'AI Data Analytics',
    description: 'Turn business data into actionable insights with AI-powered dashboards and reporting.',
    details: [
      'Visual reporting engines and live charts',
      'Autonomous trend analysis and anomaly detection',
      'Custom database aggregations and summaries',
      'Instant exports of ready-to-use business intelligence'
    ],
    iconName: 'BarChart3'
  },
  {
    id: 'api-integrations',
    title: 'API Integrations',
    description: 'Connect your business with hundreds of apps and services through custom API integrations.',
    details: [
      'Robust custom endpoint and middleware creation',
      'Webhooks and real-time streaming connections',
      'Rigid schema validation and security firewalls',
      'Scalable cloud infrastructure hosting setup'
    ],
    iconName: 'Link'
  },
  {
    id: 'custom-ai-solutions',
    title: 'Custom AI Solutions',
    description: 'Tailor-made AI applications designed specifically for your business goals and workflows.',
    details: [
      'Proprietary model training and fine-tuning setups',
      'Private cloud instances for complete data safety',
      'Custom front-end controls and dashboard systems',
      'Tailored business logic integration blueprints'
    ],
    iconName: 'Sparkles'
  },
  {
    id: 'ai-consulting',
    title: 'AI Consulting',
    description: 'Identify automation opportunities and create an AI roadmap to improve efficiency and growth.',
    details: [
      'Detailed organizational readiness audits',
      'Feasibility and strict cost-benefit evaluations',
      'Prompt engineering custom team workshops',
      'Compliance, safety, and model liability assessments'
    ],
    iconName: 'Lightbulb'
  },
  {
    id: 'ai-maintenance-support',
    title: 'AI Maintenance & Support',
    description: 'Continuous monitoring, optimization, updates, and technical support for your AI systems.',
    details: [
      'Continuous pipeline latency and error-rate logging',
      'Regular LLM prompt optimization and updates',
      'API updates and token cost-management checks',
      'Dedicated support channels with prompt architect feedback'
    ],
    iconName: 'ShieldCheck'
  }
];

export const industries = [
  { name: 'Real Estate', iconName: 'Home' },
  { name: 'Healthcare', iconName: 'HeartPulse' },
  { name: 'E-commerce', iconName: 'ShoppingBag' },
  { name: 'Finance', iconName: 'Coins' },
  { name: 'Education', iconName: 'GraduationCap' },
  { name: 'Legal', iconName: 'Scale' },
  { name: 'Manufacturing', iconName: 'Factory' },
  { name: 'Logistics', iconName: 'Truck' },
  { name: 'Marketing Agencies', iconName: 'Megaphone' },
  { name: 'SaaS Companies', iconName: 'Cloud' },
  { name: 'Restaurants & Hospitality', iconName: 'Utensils' },
  { name: 'Small and Medium Businesses', iconName: 'Store' }
];

export const whyChooseUs = [
  {
    title: '24/7 AI Automation',
    description: 'Continuous pipelines that run around the clock, executing tasks, qualifying leads, and optimizing workflows with zero downtime.'
  },
  {
    title: 'Custom-Built Solutions',
    description: 'No generic formulas. We tailor-make every single agent and integration to match your exact systems, documents, and corporate rules.'
  },
  {
    title: 'Fast Deployment',
    description: 'We build with modern frameworks like n8n, Make, and reliable APIs, taking automations from diagram to production in record time.'
  },
  {
    title: 'Secure & Scalable Systems',
    description: 'Engineered for scalability and cloud security, ensuring your system handles volume spikes while keeping critical data ringfenced.'
  },
  {
    title: 'Seamless Integrations',
    description: 'Connect all your software seamlessly. We link HubSpot, Salesforce, WhatsApp, Slack, databases, and custom webhooks.'
  },
  {
    title: 'Enterprise-Grade Security',
    description: 'We implement rigorous encryption, access boundaries, and strict data privacy protocols so your information remains completely yours.'
  },
  {
    title: 'Dedicated Support',
    description: 'Continuous optimization, latency logging, API monitoring, and model tuning to ensure your AI gets smarter over time.'
  },
  {
    title: 'ROI-Focused Automation',
    description: 'Every solution is designed to deliver immediate value, trimming manual workloads, preventing human errors, and accelerating growth.'
  }
];

export const stats: Stat[] = [
  {
    label: 'Automations Built',
    value: '100+',
    subtext: 'Robust integrations in production'
  },
  {
    label: 'Avg. Time Saved',
    value: '80%',
    subtext: 'Reduction in manual, repetitive labor'
  },
  {
    label: 'System Availability',
    value: '24/7',
    subtext: 'Continuous AI operations'
  },
  {
    label: 'Productivity Lift',
    value: '10x',
    subtext: 'Accelerated output with lean teams'
  }
];

export const steps: Step[] = [
  {
    number: '01',
    title: 'Discovery Call',
    description: 'We analyze your current operations, identify immediate bottlenecks, and define clear automation goals with direct ROI projection.',
    highlight: 'Identify High-Value Targets'
  },
  {
    number: '02',
    title: 'Strategy & AI Planning',
    description: 'Our system architects design custom agents and system diagrams mapping how data, AI, and APIs will integrate into your company.',
    highlight: 'Comprehensive Architectural Blueprint'
  },
  {
    number: '03',
    title: 'Development',
    description: 'We build your agents, write standard API adapters, configure vectors databases, and fine-tune guardrails under rigid security tests.',
    highlight: 'Secure, Scalable Builds'
  },
  {
    number: '04',
    title: 'Launch',
    description: 'Seamless deployment directly into your workspace. We conduct extensive dry runs and employee training to ensure perfect onboarding.',
    highlight: 'Zero Downtime Deployment'
  },
  {
    number: '05',
    title: 'Continuous Optimization',
    description: 'We monitor agent latency, analyze logs, retrain models with fresh user interactions, and expand system features as your business scales.',
    highlight: 'Ongoing Performance Gains'
  }
];

export const featuredSolutions: Solution[] = [
  {
    title: 'AI Sales Agent',
    description: 'Autonomous agent that monitors inbound inquiries, personalizes pitches, and nurtures leads down the sales funnel.',
    category: 'Sales',
    benefits: ['90% faster reply times', 'Higher conversions'],
    iconName: 'TrendingUp'
  },
  {
    title: 'AI Customer Support',
    description: 'RAG-driven chatbot capable of answering deep product queries, processing simple refunds, and logging tickets.',
    category: 'Operations',
    benefits: ['65% support ticket reduction', 'Instant resolution'],
    iconName: 'ShieldAlert'
  },
  {
    title: 'AI Appointment Booking',
    description: 'Calendar bot that converses across SMS, Web, or email to schedule meetings directly in your sales calendar.',
    category: 'Marketing',
    benefits: ['Fills calendar automatically', 'No double-booking'],
    iconName: 'Calendar'
  },
  {
    title: 'Email Automation',
    description: 'Intelligent incoming email router and responder that categorizes requests and draft high-quality replies.',
    category: 'Productivity',
    benefits: ['Saves 3 hours daily', 'Zero missed opportunities'],
    iconName: 'Mail'
  },
  {
    title: 'Lead Qualification',
    description: 'Scrapes LinkedIn and crunch web signals to evaluate inbound signups based on your exact Ideal Customer Profile (ICP).',
    category: 'Marketing',
    benefits: ['Sifts noise instantly', 'Accurate buyer signals'],
    iconName: 'Target'
  },
  {
    title: 'Content Generation',
    description: 'Workflow that translates single content ideas into full blog structures, LinkedIn posts, and email newsletters matching your brand.',
    category: 'Operations',
    benefits: ['Consistent publishing schedule', 'Unified brand voice'],
    iconName: 'PenTool'
  },
  {
    title: 'Invoice Processing',
    description: 'Extract line items, validate against receipts, flag errors, and send payment approval requests to stakeholders.',
    category: 'Finance',
    benefits: ['Prevents accounting errors', '99.9% accuracy rate'],
    iconName: 'Receipt'
  },
  {
    title: 'Document AI',
    description: 'Parses complex multi-page PDFs, contracts, and tenders to extract critical compliance dates, milestones, and deliverables.',
    category: 'Operations',
    benefits: ['Eliminates manual reading', 'Instant semantic summaries'],
    iconName: 'FileText'
  }
];

export const caseStudies: CaseStudy[] = [
  {
    title: 'Real Estate Automation Suite',
    metric: 'Saved 120 hrs',
    label: 'per month',
    description: 'Successfully deployed an autonomous appointment booker and automated follow-up agent across SMS and WhatsApp.',
    outcome: 'Eliminated manual coordination and boosted client bookings by 38% in the first quarter.',
    industry: 'Real Estate'
  },
  {
    title: 'Healthcare Patient Assistant',
    metric: '40% Faster',
    label: 'response times',
    description: 'Engineered a HIPAA-compliant medical chatbot capable of parsing standard symptoms and directing users to appropriate clinics.',
    outcome: 'Drastically lightened reception desk workloads and reduced call abandonment rate to under 2%.',
    industry: 'Healthcare'
  },
  {
    title: 'E-commerce AI Support Fleet',
    metric: '-65% Tickets',
    label: 'support reduction',
    description: 'Integrated a highly robust RAG chatbot connecting Shopify checkout, inventory APIs, and Zendesk ticket workflows.',
    outcome: 'Resolved over 12,000 queries autonomously while maintaining an outstanding 4.8/5 CSAT rating.',
    industry: 'E-Commerce'
  }
];

export const testimonials: Testimonial[] = [
  {
    name: 'Sarah Jenkins',
    role: 'VP of Customer Experience',
    company: 'ScribeFlow Inc.',
    content: 'Zentrix AI completely revolutionized our support desk. The AI support agent they built resolves more than 60% of tickets on the first touch with extreme accuracy. Highly recommended!',
    rating: 5,
    avatarFallback: 'SJ'
  },
  {
    name: 'Marcus Chen',
    role: 'Founder & CEO',
    company: 'HyperScale Real Estate',
    content: 'The appointment booking system saves my small team hundreds of back-and-forth emails. We went from manual bookings to a streamlined pipeline that works 24/7 in our sleep.',
    rating: 5,
    avatarFallback: 'MC'
  },
  {
    name: 'Eleanor Vance',
    role: 'Director of Operations',
    company: 'Veritas Health',
    content: 'We had strict requirements around security, privacy, and speed. Zentrix AI delivered a gorgeous Patient Assistant that met every compliance bar while dramatically lowering our response delays.',
    rating: 5,
    avatarFallback: 'EV'
  },
  {
    name: 'David Miller',
    role: 'Chief Revenue Officer',
    company: 'Logix Supply',
    content: 'Our sales team is only focused on warm prospects now, thanks to the lead scoring pipeline Zentrix built. Our meeting-to-close ratio increased by 42% in under 60 days.',
    rating: 5,
    avatarFallback: 'DM'
  }
];

export const technologies: TechItem[] = [
  { name: 'OpenAI', category: 'LLM & Foundation', iconName: 'BrainCircuit' },
  { name: 'Claude', category: 'LLM & Foundation', iconName: 'Sparkles' },
  { name: 'Gemini', category: 'LLM & Foundation', iconName: 'Cpu' },
  { name: 'n8n', category: 'Workflow & Automation', iconName: 'Workflow' },
  { name: 'Make', category: 'Workflow & Automation', iconName: 'GitPullRequest' },
  { name: 'LangChain', category: 'AI Framework', iconName: 'Network' },
  { name: 'Python', category: 'Programming', iconName: 'Terminal' },
  { name: 'Node.js', category: 'Programming', iconName: 'Code2' },
  { name: 'FastAPI', category: 'Programming', iconName: 'Zap' },
  { name: 'Next.js', category: 'Web Framework', iconName: 'Layers' },
  { name: 'React', category: 'Web Framework', iconName: 'Atom' },
  { name: 'Tailwind CSS', category: 'Styling', iconName: 'Palette' },
  { name: 'Supabase', category: 'Database & Auth', iconName: 'CloudLightning' },
  { name: 'PostgreSQL', category: 'Database & Auth', iconName: 'Database' },
  { name: 'Docker', category: 'DevOps', iconName: 'Container' },
  { name: 'AWS', category: 'Infrastructure', iconName: 'Cloud' },
  { name: 'Google Cloud', category: 'Infrastructure', iconName: 'Globe' },
  { name: 'Pinecone', category: 'Vector Database', iconName: 'Server' },
  { name: 'Qdrant', category: 'Vector Database', iconName: 'FolderGit' },
  { name: 'ElevenLabs', category: 'Voice & Audio', iconName: 'Mic' },
  { name: 'Twilio', category: 'Voice & API', iconName: 'Phone' },
  { name: 'WhatsApp API', category: 'Voice & API', iconName: 'MessageCircle' },
  { name: 'HubSpot', category: 'CRM Integration', iconName: 'FolderHeart' },
  { name: 'Salesforce', category: 'CRM Integration', iconName: 'CloudSun' },
  { name: 'Zapier', category: 'Workflow & Automation', iconName: 'Shuffle' }
];

export const faqs: FAQItem[] = [
  {
    question: 'What industries does Zentrix AI serve?',
    answer: 'We serve high-growth companies across diverse sectors, including Real Estate, Healthcare, E-commerce, Finance, Education, Legal, Manufacturing, Logistics, Marketing Agencies, SaaS Companies, Restaurants & Hospitality, and Small and Medium Businesses.'
  },
  {
    question: 'How long does a typical AI implementation take?',
    answer: 'Depending on complexity, standard integrations can go live in 2 to 4 weeks. Advanced custom autonomous agents with complex API pipelines and deep RAG implementations typically range from 4 to 8 weeks.'
  },
  {
    question: 'Can your AI systems integrate with our existing software tools?',
    answer: 'Absolutely. We specialize in custom integrations. We build connectors for HubSpot, Salesforce, Zoho CRM, Pipedrive, Slack, Microsoft Teams, Zendesk, and any database via standard API endpoints.'
  },
  {
    question: 'How much does your automation service cost?',
    answer: 'Every business has unique needs, which is why we offer custom scopes based on the complexity and projected ROI mapped out during our discovery phase. We provide transparent, flat-fee pricing for development and scalable monthly maintenance retainers.'
  },
  {
    question: 'Do you provide ongoing support after deployment?',
    answer: 'Yes, we provide continuous monitoring, optimizations, updates, and dedicated technical support to ensure your AI systems remain aligned with API upgrades and continue to perform with high efficiency.'
  },
  {
    question: 'How secure is our corporate and customer data?',
    answer: 'Data custody and enterprise security are our top priorities. We build with secure API protocols, strict data isolation boundaries, role-based keys, and design fully compliant pipelines so your proprietary data is never leaked or used for public training.'
  }
];
