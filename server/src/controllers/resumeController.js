
import Resume from "../models/Resume.js";

//   Create a new resume
//   POST /api/resumes
export const createResume = async (req, res) => {
  try {
    const {title, template, personalInfo, education, experience, projects, skills,} = req.body;

    // Create a resume for the currently logged-in user
    const resume = await Resume.create({
      user: req.user.id,
      title: title || "Untitled Resume",
      template: template || "modern",
      personalInfo: personalInfo || {},
      education: education || [],
      experience: experience || [],
      projects: projects || [],
      skills: skills || [],
    });

    res.status(201).json({
      success: true,
      message: "Resume created successfully",
      resume,
    });
  } catch (error) {
    console.error("Create resume error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to create resume",
    });
  }
};


//    Get all resumes belonging to the logged-in user
//   GET /api/resumes

export const getMyResumes = async (req, res) => {
  try {
    const resumes = await Resume.find({
      user: req.user.id,
    }).sort({ updatedAt: -1 });   // Sort by most recently updated

    res.status(200).json({
      success: true,
      count: resumes.length,
      resumes,
    });
  } catch (error) {
    console.error("Get resumes error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to fetch resumes",
    });
  }
};


//   Get a single resume by ID
//  GET /api/resumes/:id

export const getResumeById = async (req, res) => {
  try {
    const resume = await Resume.findOne({     //check if the resume belongs to the logged-in user
      _id: req.params.id,
      user: req.user.id,
    });

    if (!resume) {
      return res.status(404).json({
        success: false,
        message: "Resume not found",
      });
    }

    res.status(200).json({
      success: true,
      resume,
    });
  } catch (error) {
    // Invalid MongoDB ObjectId
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid resume ID",
      });
    }

    console.error("Get resume error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to fetch resume",
    });
  }
};


// Update an existing resume
// PUT /api/resumes/:id

export const updateResume = async (req, res) => {
  try {
    const {title,template,personalInfo,education,experience,projects,skills,} = req.body;

    // Find the resume belonging to the logged-in user
    const resume = await Resume.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!resume) {
      return res.status(404).json({
        success: false,
        message: "Resume not found",
      });
    }

    // Update only the fields provided in the request
    if (title !== undefined) resume.title = title;
    if (template !== undefined) resume.template = template;
    if (personalInfo !== undefined) resume.personalInfo = personalInfo;
    if (education !== undefined) resume.education = education;
    if (experience !== undefined) resume.experience = experience;
    if (projects !== undefined) resume.projects = projects;
    if (skills !== undefined) resume.skills = skills;

    await resume.save();

    res.status(200).json({
      success: true,
      message: "Resume updated successfully",
      resume,
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid resume ID",
      });
    }

    console.error("Update resume error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to update resume",
    });
  }
};


//  Delete a resume
//   DELETE /api/resumes/:id
export const deleteResume = async (req, res) => { 
  try {
    // Find the resume belonging to the logged-in user
    const resume = await Resume.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!resume) {
      return res.status(404).json({
        success: false,
        message: "Resume not found",
      });
    }

    // Delete the resume
    await resume.deleteOne();

    res.status(200).json({
      success: true,
      message: "Resume deleted successfully",
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid resume ID",
      });
    }

    console.error("Delete resume error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to delete resume",
    });
  }
};










