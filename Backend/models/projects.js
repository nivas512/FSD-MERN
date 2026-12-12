
const mongoose = require("mongoose");

const projectsSchema = new mongoose.Schema({

    projectName: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    clientName: {
        type: String,
        required: true
    },

    startDate: {
        type: Date,
        required: true
    },

    dueDate: {
        type: Date,
        required: true
    },

    status: {
        type: String,
        enum: ["Pending", "In Progress", "Completed"],
        default: "Pending"
    },

    priority: {
        type: String,
        enum: ["Low", "Medium", "High"],
        default: "Low"
    },

    teamMembers: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Team"
        }
    ]

}, { timestamps: true });

const Projects = mongoose.model("Projects", projectsSchema);

module.exports = Projects;
