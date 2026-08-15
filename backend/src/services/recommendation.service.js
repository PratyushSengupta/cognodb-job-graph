const repository = require("../repositories/graph.repository");

const getRecommendedJobs = async (candidateId) => {
    return repository.findRecommendedJobs(candidateId);
};

const getProjectBasedRecommendations = async (candidateId) => {
    return repository.findProjectBasedRecommendations(candidateId);
};

const getJobsThroughProjects = async (candidateId) => {
    return repository.findJobsThroughProjects(candidateId);
};

module.exports = {
    getRecommendedJobs,
    getProjectBasedRecommendations,
    getJobsThroughProjects
};