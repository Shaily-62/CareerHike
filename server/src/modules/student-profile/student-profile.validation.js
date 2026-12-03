import { z } from "zod";

const educationSchema = z.object({
  institution: z.string().trim().optional(),
  degree: z.string().trim().optional(),
  fieldOfStudy: z.string().trim().optional(),
  graduationYear: z.number().int().min(1950).max(2100).optional(),
  cgpa: z.number().min(0).max(10).optional(),
});

const experienceSchema = z.object({
  company: z.string().trim().optional(),
  position: z.string().trim().optional(),
  description: z.string().trim().optional(),
  startDate: z.coerce.date().optional(),
  endDate: z.coerce.date().optional(),
  currentlyWorking: z.boolean().optional(),
});

const projectSchema = z.object({
  title: z.string().trim().optional(),
  description: z.string().trim().optional(),
  technologies: z.array(z.string().trim()).optional(),
  projectUrl: z.string().trim().optional(),
  githubUrl: z.string().trim().optional(),
});

export const updateStudentProfileSchema = z.object({
  phone: z.string().trim().max(20).optional(),
  location: z.string().trim().max(100).optional(),
  education: z.array(educationSchema).optional(),
  skills: z.array(z.string().trim()).optional(),
  experience: z.array(experienceSchema).optional(),
  projects: z.array(projectSchema).optional(),
  socialLinks: z
    .object({
      linkedin: z.string().trim().optional(),
      github: z.string().trim().optional(),
      portfolio: z.string().trim().optional(),
    })
    .optional(),
});

const careerPreferencesSchema = z.object({
  desiredRole: z.string().trim().max(100).optional(),
  jobType: z
    .enum(["internship", "full-time", "part-time", "freelance"])
    .optional(),
  preferredLocations: z.array(z.string().trim().max(100)).optional(),
  workMode: z.enum(["any", "remote", "hybrid", "onsite"]).optional(),
});

const certificationSchema = z.object({
  name: z.string().trim().max(150).optional(),
  issuingOrganization: z.string().trim().max(150).optional(),
  issueDate: z.coerce.date().optional(),
  credentialUrl: z.string().trim().max(500).optional(),
});
