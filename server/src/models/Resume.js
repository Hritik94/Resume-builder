import mongoose from "mongoose";

const resumeSchema = new mongoose.Schema({
user: {
type: mongoose.Schema.Types.ObjectId,
ref: "User",
required: true,
index: true,
},

title: {
  type: String,
  required: [true, "Resume title is required"],
  trim: true,
  default: "Untitled Resume",
},

template: {
  type: String,
  enum: ["classic", "modern", "minimal"],
  default: "classic",
},

personalInfo: {
  fullName: { type: String, default: "" },
  email: { type: String, default: "" },
  phone: { type: String, default: "" },
  location: { type: String, default: "" },
  linkedIn: { type: String, default: "" },
  portfolio: { type: String, default: "" },
  summary: { type: String, default: "" },
},

education: [
  {
    institution: { type: String, default: "" },
    degree: { type: String, default: "" },
    fieldOfStudy: { type: String, default: "" },
    startDate: { type: String, default: "" },
    endDate: { type: String, default: "" },
    grade: { type: String, default: "" },
  },
],

experience: [
  {
    company: { type: String, default: "" },
    position: { type: String, default: "" },
    startDate: { type: String, default: "" },
    endDate: { type: String, default: "" },
    description: { type: String, default: "" },
  },
],

projects: [
  {
    name: { type: String, default: "" },
    description: { type: String, default: "" },
    technologies: [{ type: String }],
    projectLink: { type: String, default: "" },
  },
],

skills: {
  programmingLanguages: [{ type: String }],
  frameworks: [{ type: String }],
  tools: [{ type: String }],
  coreConcepts: [{ type: String }],
},

},
{
timestamps: true,
}
);

const Resume = mongoose.model("Resume", resumeSchema);

export default Resume;
