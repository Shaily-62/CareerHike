import mongoose from "mongoose";

const studentProfileSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    phone: {
      type: String,
      trim: true,
      default: "",
    },

    location: {
      type: String,
      trim: true,
      default: "",
    },

    profileImage: {
      type: String,
      default: "",
    },

    education: [
      {
        institution: { type: String, trim: true },
        degree: { type: String, trim: true },
        fieldOfStudy: { type: String, trim: true },
        graduationYear: Number,
        cgpa: Number,
      },
    ],

    skills: [
      {
        type: String,
        trim: true,
      },
    ],

    experience: [
      {
        company: { type: String, trim: true },
        position: { type: String, trim: true },
        description: { type: String, trim: true },
        startDate: Date,
        endDate: Date,
        currentlyWorking: { type: Boolean, default: false },
      },
    ],

    projects: [
      {
        title: { type: String, trim: true },
        description: { type: String, trim: true },
        technologies: [String],
        projectUrl: String,
        githubUrl: String,
      },
    ],

    socialLinks: {
      linkedin: { type: String, default: "" },
      github: { type: String, default: "" },
      portfolio: { type: String, default: "" },
    },
    careerPreferences: {
      desiredRole: {
        type: String,
        trim: true,
        default: "",
      },
      jobType: {
        type: String,
        enum: ["internship", "full-time", "part-time", "freelance"],
        default: "internship",
      },
      preferredLocations: {
        type: [String],
        default: [],
      },
      workMode: {
        type: String,
        enum: ["any", "remote", "hybrid", "onsite"],
        default: "any",
      },
    },

    certifications: [
      {
        name: {
          type: String,
          trim: true,
          default: "",
        },
        issuingOrganization: {
          type: String,
          trim: true,
          default: "",
        },
        issueDate: {
          type: Date,
        },
        credentialUrl: {
          type: String,
          trim: true,
          default: "",
        },
      },
    ],
  },
  { timestamps: true },
);

const StudentProfile = mongoose.model("StudentProfile", studentProfileSchema);

export default StudentProfile;
