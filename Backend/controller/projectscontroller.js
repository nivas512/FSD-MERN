
const Projects = require("../models/projects");

// Create Project
const createProjects = async (req, res) => {
    try {

        const {
            projectName,
            description,
            clientName,
            startDate,
            dueDate,
            status,
            priority,
            teamMembers
        } = req.body;

        const newProject = new Projects({
            projectName,
            description,
            clientName,
            startDate,
            dueDate,
            status,
            priority,
            teamMembers
        });

        await newProject.save();

        res.status(201).json({
            success: true,
            message: "Project Created Successfully",
            data: newProject
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Get All Projects
const getProjects = async (req, res) => {
    try {

        const projects = await Projects.find()
            .populate("teamMembers")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            data: projects
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Update Project
const updateProjects = async (req, res) => {
    try {

        const project = await Projects.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        ).populate("teamMembers");

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project Not Found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Project Updated Successfully",
            data: project
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Delete Project
const deleteProjects = async (req, res) => {
    try {

        const project = await Projects.findByIdAndDelete(req.params.id);

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project Not Found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Project Deleted Successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = {
    createProjects,
    getProjects,
    updateProjects,
    deleteProjects
};
