import { z } from "zod";

// Step 1: Personal Information Schema
export const personalInfoSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(1, "Phone number is required"),
});

// Step 2: Plan Selection Schema
export const planSelectionSchema = z.object({
  selectedPlan: z.string().min(1, "Please select a plan"),
  isYearly: z.boolean().default(false),
});

// Step 3: Add-ons Schema
export const addOnsSchema = z.object({
  selectedAddOns: z.array(z.string()).default([]),
});

// Combined Form Schema
export const formSchema = z.object({
  personalInfo: personalInfoSchema,
  planSelection: planSelectionSchema,
  addOns: addOnsSchema,
});
