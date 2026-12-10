
const Team = require("../models/team");

// Create Team Member
const createTeam = async (req, res) => {
    try {

        const { name, email, phone, role, status } = req.body;

        const existingTeam = await Team.findOne({ email });

        if (existingTeam) {
            return res.status(400).json({
                success: false,
                message: "Email already exists"
            });
        }

        const newTeam = new Team({
            name,
            email,
            phone,
            role,
            status
        });

        await newTeam.save();

        res.status(201).json({
            success: true,
            message: "Team Member Added Successfully",
            team: newTeam
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Get All Team Members
const getTeam = async (req, res) => {
    try {

        const team = await Team.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            team
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Update Team Member
const updateTeam = async (req, res) => {
    try {

        const team = await Team.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!team) {
            return res.status(404).json({
                success: false,
                message: "Team Member Not Found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Team Member Updated Successfully",
            team
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Delete Team Member
const deleteTeam = async (req, res) => {
    try {

        const team = await Team.findByIdAndDelete(req.params.id);

        if (!team) {
            return res.status(404).json({
                success: false,
                message: "Team Member Not Found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Team Member Deleted Successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = {
    createTeam,
    getTeam,
    updateTeam,
    deleteTeam
};
