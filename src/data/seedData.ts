import { 
  JobExperience, 
  SkillCategory, 
  EducationQualification, 
  Certification, 
  VolunteerExperience, 
  PersonalInfo, 
  ReferenceInfo 
} from '../types';

export const ROBIUL_PERSONAL_INFO: PersonalInfo = {
  birthDate: "01 Jan, 2002",
  gender: "Male",
  maritalStatus: "Unmarried",
  nationality: "Bangladeshi",
  religion: "Islam",
  bloodGroup: "AB(+)",
  height: "1.65m",
  weight: "55kg",
  address: "Hossain Ali Dorvesh Bari, Rajibpur, Sonaimuri, Noakhali-3827, Bangladesh (Current: Gudarghat, Badda, Dhaka-1212)"
};

export const ROBIUL_EXPERIENCES: JobExperience[] = [
  {
    id: "exp_1",
    role: "Business Operations & Growth Manager (Digital Marketing)",
    company: "Galib's Laptop",
    location: "Dhaka",
    period: "1st May 2026 To Till Now",
    description: [
      "Leading business operation systems and strategic growth through data-driven digital marketing campaigns.",
      "Managing end-to-end Meta Marketing suite integrations, including Meta Pixel setup, Conversion API configuration for server-side event tracking, and advanced audience segmentation.",
      "Optimizing operational workflows and client engagement processes, enhancing sales conversion rates and digital brand visibility."
    ],
    achievements: [
      "Successfully integrated backend Conversion APIs to bypass cookie blockers and recover 20%+ lost marketing tracking data.",
      "Designed and launched digital funnels that significantly boosted operational leads and reduced customer acquisition costs."
    ],
    order: 1
  },
  {
    id: "exp_2",
    role: "Sales Representative (SR)",
    company: "Kohinoor Chemical Company Bangladesh Ltd.",
    location: "Dhaka",
    period: "1st May 2025 To 31 December 2025",
    description: [
      "Represented premium FMCG products at Bangladesh's oldest fast-moving consumer goods enterprise, driving territory expansion.",
      "Managed distributor logistics, ledger records, and customer accounts while maintaining absolute accuracy in financial receipts.",
      "Conducted detailed local market research and customer preference assessments to boost store placement shelf-share."
    ],
    achievements: [
      "Maintained key client relationships with zero churn, securing 100% of territory collection targets.",
      "Broadened retailer distribution list by adding several high-performing counters across Dhaka territories."
    ],
    order: 2
  },
  {
    id: "exp_3",
    role: "Sales Officer (SO)",
    company: "Anfords Bangladesh Ltd.",
    location: "Dhaka",
    period: "1st December 2023 To 30 April 2025",
    description: [
      "Supervised sales volume targets, wholesale channels, and secondary sales structures in assigned territories.",
      "Spearheaded business development by identifying, auditing, and organizing high-yield distributor networks.",
      "Executed local promotional campaigns and brand activations on the retail front to drive consumer pull."
    ],
    achievements: [
      "Averaged a monthly sales target achievement rate of 105% through tactical field coordination.",
      "Successfully onboarded 3 major corporate distributors, expanding brand coverage in competitive markets."
    ],
    order: 3
  },
  {
    id: "exp_4",
    role: "Area Sales Officer (ASO)",
    company: "Globe Soft Drinks Ltd.",
    location: "Dhaka",
    period: "1st December 2021 To 30 November 2023",
    description: [
      "Directed area sales distributions and coordinated logistics pipelines for a major Bangladeshi beverage company.",
      "Analyzed competitor promotions to design countermeasures and maintain trade shelf dominant positions.",
      "Prepared comprehensive daily, weekly, and monthly sales trend summaries and field reports for regional managers."
    ],
    achievements: [
      "Consistently recognized as a Top-Performing Area Sales Officer for exceeding sales milestones by 15% in Q3 2023.",
      "Streamlined logistics routing that reduced delivery times for master distributors by 12%."
    ],
    order: 4
  }
];

export const ROBIUL_SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "cat_sales_mktg",
    name: "Sales & Marketing",
    skills: [
      { name: "Field Sales & Territory Growth", proficiency: 95 },
      { name: "Distributor & Logistics Management", proficiency: 90 },
      { name: "Market Share Expansion", proficiency: 88 },
      { name: "Data Analytics & Forecasting", proficiency: 82 },
      { name: "Marketing Funnel", proficiency: 88 },
      { name: "Marketing Psychology", proficiency: 86 }
    ]
  },
  {
    id: "cat_digital_tools",
    name: "Digital Marketing Tools",
    skills: [
      { name: "Meta Ads (Ads Manager)", proficiency: 92 },
      { name: "Meta Pixel & Conversion API", proficiency: 90 },
      { name: "Google Ads & Keyword Planner", proficiency: 85 },
      { name: "Google Analytics 4 & Tag Manager", proficiency: 82 },
      { name: "Microsoft Clarity", proficiency: 88 },
      { name: "Mailchimp & WordPress Systems", proficiency: 80 },
      { name: "SEO Content Strategy & Copywriting", proficiency: 80 },
      { name: "Landing Page Optimization", proficiency: 85 }
    ]
  },
  {
    id: "cat_branding",
    name: "Branding",
    skills: [
      { name: "Brand Strategy & Positioning", proficiency: 90 },
      { name: "Brand Identity Design", proficiency: 88 },
      { name: "Visual Storytelling", proficiency: 85 },
      { name: "Brand Messaging & Voice", proficiency: 86 }
    ]
  },
  {
    id: "cat_accounting_finance",
    name: "Accounting & Finance",
    skills: [
      { name: "TallyPrime ERP", proficiency: 90 },
      { name: "Financial Statement Assessment", proficiency: 84 },
      { name: "Ledger Accounts (AR / AP)", proficiency: 88 },
      { name: "Financial Vouchers (Receipt, Payment, Contra)", proficiency: 92 }
    ]
  },
  {
    id: "cat_office_ai",
    name: "Office & Generative AI Tools",
    skills: [
      { name: "Advanced MS Excel (Pivot, VLOOKUP, XLOOKUP)", proficiency: 94 },
      { name: "Google Sheets & Document Systems", proficiency: 90 },
      { name: "Generative AI (ChatGPT, Claude, Gemini API)", proficiency: 92 },
      { name: "AI Productivity (Google AI Studio, Gamma, NotebookLM)", proficiency: 88 },
      { name: "Canva AI & Basic Video Editing", proficiency: 85 }
    ]
  }
];

export const ROBIUL_EDUCATION: EducationQualification[] = [
  {
    id: "edu_1",
    degree: "Bachelor of Business Studies (BBS)",
    institution: "Sonaimuri Government College, Noakhali",
    group: "Business Studies",
    periodOrYear: "3rd Year (Ongoing)",
    gpaOrStatus: "Active Academic Student",
    order: 1
  },
  {
    id: "edu_2",
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Kankirhat College, Noakhali",
    group: "Business Studies",
    periodOrYear: "Passed: 2021",
    gpaOrStatus: "",
    order: 2
  },
  {
    id: "edu_3",
    degree: "Secondary School Certificate (SSC)",
    institution: "Dattapara Nabadiganta High School, Noakhali",
    group: "Business Studies",
    periodOrYear: "Passed: 2019",
    gpaOrStatus: "",
    order: 3
  }
];

export const ROBIUL_CERTIFICATIONS: Certification[] = [
  {
    id: "cert_1",
    title: "Small Business Management Course",
    institution: "As-Sunnah Skill Development Institute",
    duration: "3 Months (Residential Intensive)",
    skillsGained: [
      "Practical Corporate Accounting & Ledger Bookkeeping using TallyPrime ERP",
      "Procurement workflows, purchasing procedures, and comparative vendor quotes audits",
      "Advanced Office management with MS Excel and cloud-based Google Workspace",
      "Deploying Generative AI tools (ChatGPT, Gemini, Claude) for administrative speed",
      "Digital Advertising funnels and introductory graphic & video media editing assets"
    ],
    description: "Comprehensive residential executive acceleration program focused on small enterprise scaling templates:"
  },
  {
    id: "cert_2",
    title: "Social Media Marketing",
    institution: "HP LIFE | HP Foundation",
    duration: "Presented 6/2/2026",
    skillsGained: [
      "Advertising successfully across digital and social platforms",
      "Creating highly effective social media marketing campaigns",
      "Designing highly targeted social media adverts for consumer audience behavior"
    ],
    description: "Gained structural skills covering advertising mechanics, strategic campaign setups, and high-conversion target audience setups on social channels.",
    credentialId: "2fc195cc-a7a3-49c0-aa73-337c163f70fe"
  },
  {
    id: "cert_3",
    title: "Introduction to Digital Business Skills",
    institution: "HP LIFE | HP Foundation",
    duration: "Presented 6/2/2026",
    skillsGained: [
      "Understanding the key drivers and foundations of the modern digital economy",
      "Five digital ways of modern working essential to business transformation of companies",
      "Deploying critical digital productivity practices and cloud-based tools for modern era jobs"
    ],
    description: "Explored operational fundamentals, modernization techniques, and modern cloud practices necessary to operate, adapt, and scale structures in the Digital Era.",
    credentialId: "c1bb0c4b-018f-4c02-8e39-4e0a7c6aecd0"
  },
  {
    id: "cert_4",
    title: "Marketing Benefits vs. Features",
    institution: "HP LIFE | HP Foundation",
    duration: "Presented 6/2/2026",
    skillsGained: [
      "Understanding the exact nuances of customer-centric benefits versus product features",
      "Promoting services or items organically to ensure maximum target client value",
      "Using professional marketing templates and structures to design persuasive copy"
    ],
    description: "Learned key principles of customer motivation, copy writing distinction, and using structured templates to convert technical specifications into compelling benefits.",
    credentialId: "ce0091b7-9897-4dd2-80d8-ca9904e0efce"
  }
];

export const ROBIUL_VOLUNTEER: VolunteerExperience[] = [
  {
    id: "vol_1",
    role: "Active Volunteer",
    organization: "As-Sunnah Foundation",
    descriptions: [
      "Coordinated massive food distribution programs during national emergencies and seasonal relief distribution events, managing inventory and high-pressure crowd logistics.",
      "Organized efficient logistics support and physical configurations for high-profile community sports activities and skill developmental initiatives.",
      "Collaborated with project managers to refine volunteer workflows, ensuring transparent record-keeping and material routing."
    ]
  }
];

export const ROBIUL_REFERENCES: ReferenceInfo[] = [];
