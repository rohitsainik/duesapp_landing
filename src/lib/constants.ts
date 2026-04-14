// src/lib/constants.ts

import { Feature,Stat,Step,Testimonial,PricingPlan ,FAQ } from "@/types/page";
import { FaUserShield, FaMoneyCheckAlt, FaChartLine, FaClipboardList, FaDatabase, FaTachometerAlt } from "react-icons/fa";

export const FEATURES: Feature[] = [
  {
    icon: FaUserShield,
    title: "User Management",
    description:
      "Admin asaani se naye users bana sakta hai, unhe update kar sakta hai aur role-based permissions ke saath securely manage kar sakta hai.",
    gradient: "from-purple-500 to-purple-700",
  },
  {
    icon: FaMoneyCheckAlt,
    title: "Loan Assignment",
    description:
      "Users ko loan dena ab bilkul aasaan — amount, duration aur repayment schedule sab kuch ek hi jagah set karo.",
    gradient: "from-indigo-500 to-indigo-700",
  },
  {
    icon: FaChartLine,
    title: "Repayment Tracking",
    description:
      "EMI status, upcoming payments aur overdue amounts — sab real-time mein track karo, koi cheez miss nahi hogi.",
    gradient: "from-violet-500 to-violet-700",
  },
  {
    icon: FaClipboardList,
    title: "Transaction Records",
    description:
      "Har deposit, repayment aur disbursement ka poora record admin dashboard mein easily dekh sakte ho.",
    gradient: "from-pink-500 to-purple-600",
  },
  {
    icon: FaDatabase,
    title: "Centralized Data",
    description:
      "Saare users aur loans ka data ek jagah securely stored hai — kabhi bhi, kahin se bhi access karo.",
    gradient: "from-blue-500 to-blue-700",
  },
  {
    icon: FaTachometerAlt,
    title: "Analytics Dashboard",
    description:
      "Active loans, repayments aur user activity — sab ka real-time analysis ek hi dashboard view mein milega.",
    gradient: "from-purple-600 to-indigo-600",
  },
];


export const STEPS: Step[] = [
  {
    number: "01",
    title: "Add a User",
    description:
      "The admin creates a new user profile with all necessary details, permissions, and verification data.",
  },
  {
    number: "02",
    title: "Assign a Loan",
    description:
      "After reviewing eligibility, the admin issues a loan to the user with defined terms, amount, and repayment plan.",
  },
  {
    number: "03",
    title: "User Makes Repayments",
    description:
      "The user repays the loan through scheduled EMIs or direct payments — all automatically tracked in the system.",
  },
  {
    number: "04",
    title: "Monitor and Track Progress",
    description:
      "Admins can easily view loan statuses, repayment history, and outstanding balances through the dashboard.",
  },
];



export const STATS: Stat[] = [
  { value: "500+", label: "Active Users" },
  { value: "$1.2M", label: "Loans Processed" },
  { value: "98%", label: "Repayment Success Rate" },
  { value: "24/7", label: "Support Availability" },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Sarah Johnson",
    role: "Loan Applicant",
    company: "Self-employed",
    content: "This platform made managing my loans simple and stress-free!",
    rating: 5,
    avatar: "/avatars/sarah.jpg",
  },
  {
    name: "Michael Lee",
    role: "Admin",
    company: "Finance Corp",
    content: "I can easily keep track of all user loans and repayments in one place.",
    rating: 4,
    avatar: "/avatars/michael.jpg",
  },
  {
    name: "Emily Davis",
    role: "Loan Applicant",
    company: "Startup Founder",
    content: "Fast approvals and transparent tracking helped me grow my business.",
    rating: 5,
    avatar: "/avatars/emily.jpg",
  },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: "Basic",
    price: "$0",
    period: "per month",
    description: "For small businesses and individuals starting out.",
    features: [
      "User management",
      "Loan applications",
      "Basic reporting",
    ],
    cta: "Get Started",
  },
  {
    name: "Pro",
    price: "$49",
    period: "per month",
    description: "Advanced features for growing loan portfolios.",
    features: [
      "All Basic features",
      "Repayment tracking",
      "Custom reporting",
      "Priority support",
    ],
    popular: true,
    cta: "Upgrade Now",
  },
  {
    name: "Enterprise",
    price: "Contact us",
    period: "",
    description: "Custom solutions tailored for large organizations.",
    features: [
      "All Pro features",
      "Dedicated account manager",
      "Custom integrations",
      "SLAs & compliance",
    ],
    cta: "Contact Sales",
  },
];

export const FAQS: FAQ[] = [
  {
    question: "How do I apply for a loan?",
    answer:
      "Once registered, users can fill out a loan application form on their dashboard and submit it for approval.",
  },
  {
    question: "What are the repayment options?",
    answer:
      "Users can repay loans via multiple methods including bank transfer, credit card, or auto-debit.",
  },
  {
    question: "Can admins track loan status in real time?",
    answer:
      "Yes, admins have a dashboard that provides live updates on loan statuses and repayments.",
  },
  {
    question: "Is my data secure?",
    answer:
      "We use industry-standard encryption and security protocols to protect your data at all times.",
  },
];