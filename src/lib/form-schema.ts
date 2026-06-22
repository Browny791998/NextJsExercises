import { z } from "zod"

export const formSchema = z.object({
  // Basic text inputs
  text: z.string().min(1, "Text is required"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  email: z.string().email("Invalid email address"),
  number: z.string().regex(/^\d+$/, "Must be a number").refine(val => parseInt(val) > 0, "Number must be greater than 0").refine(val => parseInt(val) <= 100, "Number must be less than 100"),
  tel: z.string().regex(/^\+?[\d\s-()]+$/, "Invalid phone number"),
  url: z.string().url("Invalid URL"),
  
  // Selection inputs
  checkbox: z.boolean(),
  radio: z.string().min(1, "Please select an option"),
  date: z.string().min(1, "Date is required"),
  time: z.string().min(1, "Time is required"),
  file: z.string().optional(),
  color: z.string().regex(/^#[0-9A-Fa-f]{6}$/, "Invalid color format"),
  range: z.string(),
  hidden: z.string(),
  
  // Textarea
  textarea: z.string().min(10, "Message must be at least 10 characters"),
  
  // Select
  select: z.string().min(1, "Please select an option"),
  groupedSelect: z.string().optional(),
  
  // Datalist (autocomplete)
  autocomplete: z.string().min(1, "Please enter or select a value"),
  
  // Multiple checkboxes
  interests: z.array(z.string()).min(1, "Please select at least one interest"),
  
  // Terms agreement
  terms: z.boolean().refine(val => val === true, "You must agree to the terms")
})

export type FormData = z.infer<typeof formSchema>
