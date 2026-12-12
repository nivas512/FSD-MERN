
const express = require("express");
const router = express.Router();

const {
    createProjects,
    getProjects,
    updateProjects,
    deleteProjects
} = require("../controller/projectscontroller");

// Create Project with Team Assignment
router.post("/", createProjects);

// Get All Projects with Team Details
router.get("/", getProjects);

// Update Project and Team Assignment
router.put("/:id", updateProjects);

// Delete Project
router.delete("/:id", deleteProjects);

module.exports = router;
