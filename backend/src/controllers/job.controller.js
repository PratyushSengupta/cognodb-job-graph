const jobService = require("../services/job.service");

const getAllJobs = async (req, res, next) => {
    try {
        const records = await jobService.getAllJobs();

        const jobs = records.map((record) => {
            return {
                job: record.get("j").properties,
                company: record.get("c").properties,
                skills: record.get("skills").map((skill) => skill.properties)
            };
        });

        res.status(200).json({
            success: true,
            data: jobs
        });
    } catch (error) {
        next(error);
    }
};

const getJobById = async (req, res, next) => {
    try {
        const { jobId } = req.params;

        const records = await jobService.getJobById(jobId);

        if (records.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Job not found"
            });
        }

        const record = records[0];

        res.status(200).json({
            success: true,
            data: {
                job: record.get("j").properties,
                company: record.get("c").properties,
                skills: record.get("skills").map((skill) => skill.properties)
            }
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getAllJobs,
    getJobById
};