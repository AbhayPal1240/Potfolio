export const profile = {
  name: "Abhay Pal",
  role: "Aspiring Data Analyst",
  location: "Bhopal, Madhya Pradesh, India",
  email: "abhaypal1240@gmail.com",
  phone: "7089576504",
  phoneHref: "tel:+917089576504",
  linkedin: "https://www.linkedin.com/in/abhay-pal-data-analytics",
  linkedinLabel: "linkedin.com/in/abhay-pal-data-analytics",
  objective:
    "Motivated and detail-oriented aspiring Data Analyst with knowledge of Advanced Excel, SQL, Power BI, and Python, along with professional training from Cybrom Institute. Skilled in data analysis, data visualization, problem-solving, and interpreting business data. Seeking an opportunity to apply my technical and analytical skills, gain practical experience, and contribute to organizational growth while continuously improving my knowledge.",
} as const;

export const toolkit = [
  { name: "Advanced Excel", note: "Pivot Tables, lookups, Power Query, dashboards" },
  { name: "SQL", note: "JOIN and GROUP BY queries to summarize business data" },
  { name: "Power BI", note: "KPIs, slicers, charts and DAX measures" },
  { name: "Python", note: "Pandas and Matplotlib for cleaning and analysis" },
] as const;

export type TimelineEntry = {
  kind: string;
  title: string;
  org: string;
  period: string;
  place: string;
  points: readonly string[];
};

export const timeline: readonly TimelineEntry[] = [
  {
    kind: "Professional training",
    title: "Data Analytics & Digital Marketing",
    org: "Cybrom Technology Pvt. Ltd.",
    period: "July 2026 – Present",
    place: "Bhopal",
    points: [
      "Learning Advanced Excel, SQL, Power BI, Python, data cleaning, data analysis, data visualization, Excel dashboards, and Generative AI",
      "Learning Digital Marketing: SEO, content marketing, and social media marketing",
      "Completing hands-on assignments and projects in data analysis and reporting",
    ],
  },
  {
    kind: "Work experience",
    title: "Junior Accountant",
    org: "Shiv Electronics",
    period: "Dec 2023 – Aug 2026",
    place: "Bhopal",
    points: [
      "Managed company accounts in Tally Prime, including bookkeeping, ledger management, and account reconciliation",
      "Filed GST returns on time and ensured compliance with statutory tax regulations",
      "Handled accounts payable and accounts receivable, including invoice management and payment tracking",
      "Maintained accurate financial records and supported month-end and year-end closing activities",
      "Prepared and cleaned financial data in Excel for reporting and review",
    ],
  },
];

export type Project = {
  id: "sales" | "ageing" | "eda";
  title: string;
  tools: readonly string[];
  points: readonly string[];
};

export const projects: readonly Project[] = [
  {
    id: "sales",
    title: "Sales Performance Dashboard",
    tools: ["Power BI", "Advanced Excel"],
    points: [
      "Built an interactive dashboard tracking sales, profit, and top-performing products and regions using KPIs, slicers, and charts",
      "Cleaned data with Power Query and created DAX measures for revenue growth and profit margin",
    ],
  },
  {
    id: "ageing",
    title: "Accounts Receivable & Payable Analysis",
    tools: ["Advanced Excel", "SQL"],
    points: [
      "Analyzed invoice and payment data using Pivot Tables and lookups to identify overdue receivables and payment delays",
      "Wrote SQL queries (JOIN, GROUP BY) to summarize outstanding balances and built an ageing dashboard in Excel",
    ],
  },
  {
    id: "eda",
    title: "Exploratory Data Analysis on a Retail Dataset",
    tools: ["Python", "Pandas", "Matplotlib"],
    points: [
      "Cleaned data by handling missing values, duplicates, and inconsistent formats",
      "Built visualizations to find sales patterns and customer trends, and summarized findings with recommendations",
    ],
  },
];

export const skillGroups = [
  {
    name: "Data & Analytics",
    items: [
      "Advanced Excel",
      "Excel Dashboards",
      "SQL",
      "Power BI",
      "Python",
      "Data Cleaning",
      "Data Analysis",
      "Data Visualization",
    ],
  },
  {
    name: "Accounting & Compliance",
    items: [
      "Tally Prime",
      "GST Filing",
      "Bookkeeping",
      "Ledger Management",
      "Account Reconciliation",
      "Accounts Payable",
      "Accounts Receivable",
      "Invoice Management",
      "Statutory Compliance",
    ],
  },
  { name: "Tools", items: ["Tally Prime", "Microsoft Excel", "MS Office"] },
  {
    name: "Other",
    items: [
      "Digital Marketing",
      "SEO",
      "Content Marketing",
      "Social Media Marketing",
      "Generative AI",
    ],
  },
] as const;

export const behavioralSkills = [
  "Analytical Thinking",
  "Problem-Solving",
  "Attention to Detail",
  "Time Management",
  "Communication",
  "Teamwork",
  "Willingness to Learn",
] as const;

export const education = [
  {
    degree: "Master of Business Administration (MBA)",
    school: "Barkatullah University",
    year: "Expected 2027",
    status: "Pursuing",
  },
  { degree: "Bachelor of Commerce (B.Com)", school: "Barkatullah University", year: "2024" },
  {
    degree: "ITI: Computer Operator & Programming Assistant (COPA)",
    school: "Government ITI",
    year: "2022",
  },
  {
    degree: "Higher Secondary (12th), Commerce",
    school: "Brilliant Convent High School",
    year: "2021",
  },
  { degree: "Secondary School (10th)", school: "Brilliant Convent High School", year: "2019" },
] as const;

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
] as const;
