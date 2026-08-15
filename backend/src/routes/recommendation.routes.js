const express = require("express");

const {
    getRecommendedJobs,
    getProjectBasedRecommendations,
    getJobsThroughProjects
} = require("../controllers/recommendation.controller");

const router = express.Router();

router.get("/:candidateId", getRecommendedJobs);
router.get(
    "/:candidateId/projects",
    getProjectBasedRecommendations
);

router.get(
    "/:candidateId/projects/jobs",
    getJobsThroughProjects
);

module.exports = router;