import React from "react";
import type { IconType } from "react-icons";

export interface Feature {
  // react-icons export components with the IconType signature
  icon: IconType;
  title: string;
  description: string;
  gradient: string;
}

export interface Step {
  number: string;
  title: string;
  description: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  avatar: string;
}

export interface PricingPlan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  popular?: boolean;
  cta: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface Integration {
  name: string;
  logo: string;
  category: string;
}