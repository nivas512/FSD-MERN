
const express = require("express");
const router = express.Router();

const {
    createTeam,
    getTeam,
    updateTeam,
    deleteTeam
} = require("../controller/teamcontroller");

router.post("/", createTeam);

router.get("/", getTeam);

router.put("/:id", updateTeam);

router.delete("/:id", deleteTeam);

module.exports = router;
