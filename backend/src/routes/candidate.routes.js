const express = require("express");

const {
    getAllCandidates,
    getCandidateById
} = require("../controllers/candidate.controller");

const router = express.Router();

router.get("/", getAllCandidates);
router.get("/:candidateId", getCandidateById);

module.exports = router;