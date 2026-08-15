const { driver } = require("../config/database");

const {
    getAllCandidates,
    getCandidateById
} = require("../queries/candidate.queries");

const {
    getAllJobs,
    getJobById
} = require("../queries/job.queries");

const {
    getRecommendedJobs,
    getProjectBasedRecommendations,
    getJobsThroughProjects
} = require("../queries/recommendation.queries");

const executeQuery = async (query, parameters = {}) => {
    const session = driver.session();

    try {
        const result = await session.run(query, parameters);
        return result.records;
    } finally {
        await session.close();
    }
};

const findAllCandidates = async () => {
    return executeQuery(getAllCandidates);
};

const findCandidateById = async (candidateId) => {
    return executeQuery(getCandidateById, {
        candidateId
    });
};

const findAllJobs = async () => {
    return executeQuery(getAllJobs);
};

const findJobById = async (jobId) => {
    return executeQuery(getJobById, {
        jobId
    });
};

const findRecommendedJobs = async (candidateId) => {
    return executeQuery(getRecommendedJobs, {
        candidateId
    });
};

const findProjectBasedRecommendations = async (candidateId) => {
    return executeQuery(getProjectBasedRecommendations, {
        candidateId
    });
};

const findJobsThroughProjects = async (candidateId) => {
    return executeQuery(getJobsThroughProjects, {
        candidateId
    });
};

module.exports = {
    findAllCandidates,
    findCandidateById,
    findAllJobs,
    findJobById,
    findRecommendedJobs,
    findProjectBasedRecommendations,
    findJobsThroughProjects
};