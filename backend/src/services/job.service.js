const repository = require("../repositories/graph.repository");

const getAllJobs = async () => {
    return repository.findAllJobs();
};

const getJobById = async (jobId) => {
    return repository.findJobById(jobId);
};

module.exports = {
    getAllJobs,
    getJobById
};