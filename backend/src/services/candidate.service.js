const repository = require("../repositories/graph.repository");

const getAllCandidates = async () => {
    return repository.findAllCandidates();
};

const getCandidateById = async (candidateId) => {
    return repository.findCandidateById(candidateId);
};

module.exports = {
    getAllCandidates,
    getCandidateById
};