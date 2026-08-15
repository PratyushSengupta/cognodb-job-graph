const express = require("express");

const {
    getAllJobs,
    getJobById
} = require("../controllers/job.controller");

const router = express.Router();

router.get("/", getAllJobs);
router.get("/:jobId", getJobById);

module.exports = router;