
const mongoose = require("mongoose");

const teamSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    phone: {
        type: String,
        required: true
    },

    role: {
        type: String,
        required: true,
        enum: ["Admin", "Technician", "Manager", "Support"]
    },

    status: {
        type: String,
        default: "Active",
        enum: ["Active", "Inactive"]
    }

}, { timestamps: true });

const Team = mongoose.model("Team", teamSchema);

module.exports = Team;
